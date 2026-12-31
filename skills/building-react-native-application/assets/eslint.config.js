const queryPlugin = require("@tanstack/eslint-plugin-query");
const expoConfig = require("eslint-config-expo/flat");
const boundaries = require("eslint-plugin-boundaries");
const checkFile = require("eslint-plugin-check-file");
const { defineConfig } = require("eslint/config");

const layer = (from, ...to) => ({
  from: { element: { type: from } },
  allow: to.map((type) => ({ to: { element: { type } } })),
});

module.exports = defineConfig([
  { ignores: ["dist", ".expo", "ios", "android"] },
  expoConfig,
  queryPlugin.configs["flat/recommended-strict"],
  {
    files: ["App.tsx", "src/**/*.{ts,tsx}"],
    plugins: { boundaries, "check-file": checkFile },
    settings: {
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
      "react/jsx-no-leaked-render": ["error", { validStrategies: ["ternary", "coerce"] }],
      "@typescript-eslint/no-empty-object-type": ["error", { allowInterfaces: "with-single-extends" }],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "no-empty": "error",
      "no-param-reassign": ["error", { props: true }],
      "no-restricted-properties": [
        "error",
        { property: "sort", message: "It changes the original list. Use toSorted." },
      ],
      "import/no-cycle": "error",
      "check-file/filename-naming-convention": [
        "error",
        { "src/**/*.{ts,tsx}": "+([a-zA-Z0-9])" },
        { ignoreMiddleExtensions: true },
      ],
      "max-lines": ["error", { max: 300, skipBlankLines: true, skipComments: true }],
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["@rn-primitives/*"], message: "Import it from @/ui." }] },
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
  },
  { files: ["App.tsx", "src/ui/**"], rules: { "no-restricted-imports": "off" } },
]);
