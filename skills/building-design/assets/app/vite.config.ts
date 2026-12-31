import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// @ts-ignore: plain JavaScript, shared with check.mjs
import { tokens } from "./viewer/tokens.mjs";

export default defineConfig({ plugins: [react(), tokens()] });
