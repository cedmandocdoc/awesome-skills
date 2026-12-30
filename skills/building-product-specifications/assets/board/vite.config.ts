import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// @ts-ignore: plain JavaScript, shared with check.mjs
import { tokens } from "./viewer/tokens.mjs";

// The specs stand one folder up.
export default defineConfig({ plugins: [react(), tokens()], server: { fs: { allow: [".."] } } });
