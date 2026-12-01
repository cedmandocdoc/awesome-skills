# Sizing Market

## Overview

How to find, for one trade in one market, how many such businesses there are, what they pay today, who decides to buy, and what makes them buy now: the inputs to [idea-contract.md](./idea-contract.md) → **Ranking** → Demand, Money and Buyer. Used by [creating-idea.md](./creating-idea.md) → step 5.

## Guidelines

### 1. Count the businesses

1. Take the official count closest to the trade: the statistics office's establishment counts by industry code, then the trade's regulator or licensing register.
2. Write each count with its source, its year, and what it counts (formal-sector survey, full list, licensed professionals, accredited facilities). A count of professionals or a wider industry group is a proxy; say so.
3. No count found → Demand scores 1 and **Market** says so.

### 2. Price what they pay today

| Part | How |
| --- | --- |
| Tools | The prices from **Tools the trade uses**, per business per month, before tax unless the page says otherwise |
| Staff time | The hours a week the workaround takes (from the quotes, or a job post's duties) × the market's wage |
| Fees | What the workaround costs per transaction (payment fees, SMS, commissions), when the quotes name one |

Money is the sum per business per month, shown as its arithmetic.

### 3. Name the buyer

Who decides and who pays, by the trade's usual size; whether the person with the pain is that person; who else is asked (the accountant for anything that issues invoices or keeps books). A buyer inferred from firm size is written as inferred.

### 4. Name the trigger

What makes the pain urgent now: a deadline, a new rule, a season, growth to a second branch, a dispute.

### Market data: Philippines

Checked 2026-11-27; re-check a figure older than a year before it scores.

| Need | Source | How |
| --- | --- | --- |
| Count by kind of business | PSA ASPBI 2022 (formal sector) on OpenSTAT; no key, CSV | `curl -s -H "Content-Type: application/json" -d '{"query":[{"code":"Geolocation","selection":{"filter":"item","values":["0"]}},{"code":"Data Items","selection":{"filter":"item","values":["0"]}}],"response":{"format":"csv"}}' https://openstat.psa.gov.ph/PXWeb/api/v1/en/DB/2D/2022/<table>.px`; Geolocation `0` Philippines, `1` NCR, `5` Central Luzon, `6` CALABARZON, `10` Central Visayas, `14` Davao |
| The table per section | OpenSTAT `2D/2022` | G retail and motor repair `0012D4BAG00` · H transport `0022D4BAH00` · I accommodation and food `0032D4BAI00` · J ICT `0042D4BAJ00` · M professional, vets, accounting `0072D4BAM00` · N security, travel, rentals `0082D4BAN00` · P education `0092D4BAP00` · Q health `0102D4BAQ00` · R recreation, sports `0112D4BAR00` · S wellness, laundry, repair `0122D4BAS00`; none for manufacturing or construction |
| Full-list scale | PSA 2024 List of Establishments, via DTI: 1,236,908 MSMEs; micro 90.66 %, small 8.60 %, medium 0.37 % | The ASPBI counts 1.5–9× fewer than the full list by section; an estimate at full-list scale = the ASPBI count × the section's MSMEs (1,236,908 × its share: G 48.74 %, I 15.41 %, C 11.27 %, S 7.04 %, Q 2.60 %, R 1.72 %, N 1.38 %, M 1.37 %, P 1.21 %, H 1.09 %, J 0.88 %, F 0.45 %) ÷ the ASPBI section total, labelled an estimate |
| Registers | PRC annual report (registered and valid-ID professionals), PhilHealth accredited-provider lists, TESDA providers, DOT accreditation, PCAB licences | Each as a PDF or page; counts professionals or licences, not businesses |
| Wage | NCR minimum ₱755 a day (from 26 Sep 2026; about ₱19,600 a month at 26 days); an admin or secretary ₱17,000–21,000 a month; other regions lower | The regional wage board's latest order |
| Tool price anchors | Local tools about ₱1,500–2,300 a month per business; payroll about ₱80–150 per employee a month; most prices exclude 12 % VAT | The vendors' pricing pages |
| Payments | QR Ph on GCash or Maya about 1 %; cards about 3.1–3.5 %; QR Ph cannot charge a subscription automatically | The provider's fee page |
| Buyer | Micro and small firms: the owner decides and pays (inferred; no survey measures it). Medium firms: the owner signs; finance or HR evaluates | — |
| Triggers | BIR e-invoicing from 31 Dec 2026 for computerised-accounting users and online sellers (micro taxpayers exempt; invoices made in spreadsheets don't count); DOLE money claims | BIR and DOLE issuances |

## References

- PSA OpenSTAT API root: https://openstat.psa.gov.ph/PXWeb/api/v1/en/DB
- DTI MSME statistics: https://www.dti.gov.ph/dti-knowledge-hub/dti-statistics/dti-msme-statistics/
- PRC 2024 annual report: https://www.prc.gov.ph/sites/default/files/2024%20PRC%20Annual%20Report%20(1).pdf
