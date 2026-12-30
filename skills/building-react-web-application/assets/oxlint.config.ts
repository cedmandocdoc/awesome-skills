import queryPlugin from "@tanstack/eslint-plugin-query";
import routerPlugin from "@tanstack/eslint-plugin-router";
import { defineConfig } from "oxlint";

const layer = (from: string, ...to: string[]) => ({
  from: { element: { type: from } },
  allow: to.map((type) => ({ to: { element: { type } } })),
});

export default defineConfig({
  options: { denyWarnings: true },
  plugins: ["react", "typescript", "oxc", "import", "jsx-a11y", "unicorn"],
  jsPlugins: [
    "@tanstack/eslint-plugin-query",
    "@tanstack/eslint-plugin-router",
    "eslint-plugin-boundaries",
    { name: "react-js", specifier: "eslint-plugin-react" },
  ],
  ignorePatterns: ["dist", "src/routeTree.gen.ts"],
  settings: {
    react: { version: "19.0" },
    "import/resolver": { typescript: true },
    "boundaries/elements": [
      { type: "routes", pattern: "src/routes" },
      { type: "feature", pattern: "src/features/*" },
      { type: "common", pattern: "src/common/*" },
      { type: "ui", pattern: "src/ui" },
      { type: "api", pattern: "src/api/*" },
      { type: "libs", pattern: "src/libs" },
    ],
  },
  rules: {
    ...queryPlugin.configs.recommendedStrict.rules,
    ...routerPlugin.configs["react-recommended"].rules,
    "react/rules-of-hooks": "error",
    "react/exhaustive-deps": "error",
    "react/only-export-components": ["error", { allowConstantExport: true }],
    "react-js/jsx-no-leaked-render": ["error", { validStrategies: ["ternary", "coerce"] }],
    "typescript/no-explicit-any": "error",
    "typescript/no-non-null-assertion": "error",
    "no-empty": "error",
    "no-param-reassign": ["error", { props: true }],
    "unicorn/no-array-sort": "error",
    "import/no-cycle": "error",
    "unicorn/filename-case": ["error", { cases: { camelCase: true, pascalCase: true } }],
    "max-lines": ["error", { max: 300, skipBlankLines: true, skipComments: true }],
    "no-restricted-imports": [
      "error",
      { patterns: [{ group: ["@base-ui/react", "@base-ui/react/*"], message: "Import it from @/ui." }] },
    ],
    "boundaries/dependencies": [
      "error",
      {
        default: "disallow",
        policies: [
          layer("routes", "feature", "common", "ui"),
          layer("feature", "common", "ui", "api", "libs"),
          layer("common", "common", "ui", "api", "libs"),
          layer("ui", "libs"),
          layer("api", "libs"),
          {
            disallow: { to: { element: { types: ["feature", "common"], fileInternalPath: "*/**" } } },
            message: "This file is private to its module.",
          },
        ],
      },
    ],
  },
  overrides: [
    { files: ["src/routes/**"], rules: { "unicorn/filename-case": "off", "react/only-export-components": "off" } },
    { files: ["src/ui/**"], rules: { "no-restricted-imports": "off" } },
  ],
});
