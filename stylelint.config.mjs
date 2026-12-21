/**
 * CSS linting: Stylelint's standard config, adjusted for Tailwind CSS v4's CSS-first syntax.
 * Only v4 directives and functions are allowed; v3-era ones (@tailwind, @config, @screen,
 * theme()) are rejected so the stylesheet stays on the v4 API.
 */

/** @type {import("stylelint").Config} */
const config = {
  extends: ["stylelint-config-standard"],
  ignoreFiles: [".next/**", "out/**", "build/**", "node_modules/**", "playwright-report/**", "test-results/**"],
  rules: {
    "at-rule-no-unknown": [
      true,
      {
        // https://tailwindcss.com/docs/functions-and-directives
        ignoreAtRules: ["theme", "source", "utility", "variant", "custom-variant", "apply", "reference", "plugin"],
      },
    ],
    "at-rule-disallowed-list": [
      // Tailwind v3 directives: use @import "tailwindcss", CSS-first @theme, and breakpoint variants.
      ["tailwind", "config", "screen", "variants", "responsive"],
      { message: (name) => `@${name} is Tailwind v3 syntax; use the v4 CSS-first equivalent` },
    ],
    "function-no-unknown": [true, { ignoreFunctions: ["--alpha", "--spacing"] }],
    "function-disallowed-list": [
      ["theme"],
      { message: () => "theme() is deprecated in Tailwind v4; use the theme variable, e.g. var(--color-accent)" },
    ],
    // `@import "tailwindcss"` is the documented v4 form.
    "import-notation": "string",
  },
};

export default config;
