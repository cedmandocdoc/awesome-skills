#!/usr/bin/env node
// Check every quote of an idea root against its saved page, and each problem's evidence gate.
//   node check-quotes.mjs <idea-root>
// Reads evidence/quotes.json and evidence/pages/; writes each quote's status back,
// writes evidence/quotes.md, and prints one gate line per problem.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const KINDS = {
  owner: "business",
  manager: "business",
  staff: "business",
  practitioner: "business",
  association: "business",
  employer: "business",
  customer: "customer",
};
const MAX_WORDS = 40;
const RECENT_MONTHS = 24;
const GATE = { quotes: 3, sites: 2, speakers: 3 };

function normalize(text) {
  return text
    .normalize("NFKC")
    .replace(/[‘’‚‛′`]/g, "'")
    .replace(/[“”„‟″]/g, '"')
    .replace(/[‐-―−]/g, "-")
    .replace(/[​-‍﻿]/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

function segments(text) {
  return text
    .split(/\s*(?:…|\.\.\.)\s*/)
    .map(normalize)
    .filter(Boolean);
}

function findInOrder(parts, haystack) {
  let from = 0;
  let first = -1;
  for (const part of parts) {
    const at = haystack.indexOf(part, from);
    if (at < 0) return -1;
    if (first < 0) first = at;
    from = at + part.length;
  }
  return first;
}

function monthsAgo(date, today) {
  const match = /^(\d{4})(?:-(\d{2}))?/.exec(date ?? "");
  if (!match) return Infinity;
  const year = Number(match[1]);
  const month = match[2] ? Number(match[2]) : 12;
  return (today.getFullYear() - year) * 12 + (today.getMonth() + 1 - month);
}

// A job post's duty line counts toward sites only when its `workaround` (the tool or artefact) is in its own words.
function countsForSites(quote) {
  if (quote.kind !== "employer") return true;
  const workaround = normalize(quote.workaround ?? "");
  return Boolean(workaround) && normalize(quote.text).includes(workaround);
}

function speakerKey(quote) {
  return quote.speaker_id ? `id:${String(quote.speaker_id).trim().toLowerCase()}` : normalize(quote.speaker);
}

function count(n, word) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function cell(text) {
  return String(text ?? "").replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
}

function main() {
  const root = process.argv[2];
  if (!root) {
    console.error("Usage: node check-quotes.mjs <idea-root>");
    process.exit(1);
  }
  const evidence = join(root, "evidence");
  const quotesPath = join(evidence, "quotes.json");
  const indexPath = join(evidence, "pages", "index.json");
  if (!existsSync(quotesPath)) {
    console.error(`No ${quotesPath}`);
    process.exit(1);
  }
  const data = JSON.parse(readFileSync(quotesPath, "utf8"));
  const pages = new Map((existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : []).map((p) => [p.id, p]));
  const pageText = new Map();
  const today = new Date();

  for (const quote of data.quotes ?? []) {
    delete quote.offset;
    const page = pages.get(quote.page);
    const words = segments(quote.text ?? "").join(" ").split(" ").filter(Boolean).length;
    if (!quote.problem || !quote.text || !quote.speaker || !(quote.kind in KINDS)) quote.status = "missing-fields";
    else if (!page) quote.status = "no-page";
    else if (!page.reachable) quote.status = "page-unreachable";
    else if (words > MAX_WORDS) quote.status = "too-long";
    else {
      if (!pageText.has(page.id)) {
        const file = join(evidence, "pages", `${page.id}.txt`);
        pageText.set(page.id, existsSync(file) ? normalize(readFileSync(file, "utf8")) : "");
      }
      const at = findInOrder(segments(quote.text), pageText.get(page.id));
      quote.status = at >= 0 ? "verified" : "not-found";
      if (at >= 0) quote.offset = at;
    }
  }

  const lines = [];
  const md = ["# Quotes", "", `Checked ${today.toISOString().slice(0, 10)} by check-quotes.mjs. Only verified quotes count toward a problem's gate.`, ""];
  for (const problem of data.problems ?? []) {
    const verified = (data.quotes ?? []).filter((q) => q.problem === problem.id && q.status === "verified");
    const seen = new Set();
    let modelRead = 0;
    const counted = verified.filter((q) => {
      const key = normalize(q.text);
      if (seen.has(key)) return false;
      seen.add(key);
      if (KINDS[q.kind] === "customer" && !problem.customer_facing) return false;
      if (pages.get(q.page)?.fetcher === "webfetch") {
        modelRead += 1;
        if (modelRead > 1) return false;
      }
      return true;
    });
    const sites = new Set(counted.filter(countsForSites).map((q) => pages.get(q.page).site));
    const speakers = new Set(counted.map(speakerKey));
    const business = counted.some((q) => KINDS[q.kind] === "business");
    const recent = counted.some((q) => monthsAgo(q.date, today) <= RECENT_MONTHS);
    const fails = [];
    if (counted.length < GATE.quotes) fails.push("quotes");
    if (sites.size < GATE.sites) fails.push("sites");
    if (speakers.size < GATE.speakers) fails.push("speakers");
    if (!business) fails.push("business side");
    if (!recent) fails.push("recent");
    problem.gate = fails.length ? "fails" : "passes";
    const gate = `${count(counted.length, "quote")} · ${count(sites.size, "site")} · ${count(speakers.size, "speaker")} · ${fails.length ? `fails: ${fails.join(", ")}` : "passes"}`;
    lines.push(`${problem.id} ${problem.title}: ${gate}`);

    md.push(`## ${problem.id} — ${cell(problem.title)}`, "", gate, "");
    if (verified.length) {
      md.push("| Quote | English | Speaker | Kind | Date | Source |", "| --- | --- | --- | --- | --- | --- |");
      for (const q of verified) {
        const page = pages.get(q.page);
        const flag =
          (page.fetcher === "webfetch" ? " (model-read)" : page.fetcher === "pasted" ? " (pasted)" : "") +
          (counted.includes(q) ? (countsForSites(q) ? "" : " (not counted toward sites)") : " (not counted)");
        const source = page.url.startsWith("pasted:") ? cell(page.url) : `[${cell(page.site)}](${page.url})`;
        md.push(`| "${cell(q.text)}" | ${cell(q.en)} | ${cell(q.speaker)} | ${q.kind} | ${cell(q.date)} | ${source}${flag} |`);
      }
      md.push("");
    }
  }
  writeFileSync(quotesPath, `${JSON.stringify(data, null, 2)}\n`);

  const failed = (data.quotes ?? []).filter((q) => q.status !== "verified");
  if (failed.length) {
    md.push("## Not verified", "", "| Quote | Problem | Page | Status |", "| --- | --- | --- | --- |");
    for (const q of failed) md.push(`| "${cell(q.text)}" | ${cell(q.problem)} | ${cell(q.page)} | ${q.status} |`);
    md.push("");
  }
  writeFileSync(join(evidence, "quotes.md"), `${md.join("\n")}\n`);

  const verifiedCount = (data.quotes ?? []).length - failed.length;
  console.log(lines.join("\n"));
  console.log(`\n${verifiedCount} of ${(data.quotes ?? []).length} quotes verified; quotes.md written.`);
}

main();
