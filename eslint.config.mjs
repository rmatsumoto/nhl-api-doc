import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import unicorn from "eslint-plugin-unicorn";
import tailwind from "eslint-plugin-better-tailwindcss";
import playwright from "eslint-plugin-playwright";

/**
 * - JavaScript/TypeScript: ESLint's recommended rules plus typescript-eslint's type-aware ones.
 * - React and Next.js: eslint-config-next, which brings eslint-plugin-react-hooks v7 with the
 *   React Compiler rules (purity, refs, set-state-in-effect, ...), jsx-a11y and @next/next.
 * - Modern ECMAScript: unicorn's "unopinionated" set (prefer .at(), replaceAll, structuredClone,
 *   node: imports, for-of, ...) without its naming and formatting opinions.
 * - Tailwind CSS v4 classes: better-tailwindcss, checked against src/app/globals.css.
 * - e2e/: Playwright's recommended rules.
 */
export default defineConfig([
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx,mts}"],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
  },
  unicorn.configs.unopinionated,
  {
    rules: {
      // Style preferences rather than modern-syntax rules; they made code harder to read.
      "unicorn/prefer-ternary": "off",
      // Contradicts unicorn/prefer-global-this for window APIs; keep the explicit globalThis.
      "unicorn/no-unnecessary-global-this": "off",
      // Number("96px") is NaN; CSS lengths from getComputedStyle need parseFloat.
      "unicorn/prefer-number-coercion": "off",
    },
  },
  {
    // Next.js types redirects()/rewrites() as returning promises; async is the documented form.
    files: ["next.config.ts"],
    rules: { "@typescript-eslint/require-await": "off" },
  },
  {
    files: ["src/**/*.tsx"],
    extends: [tailwind.configs["recommended-error"]],
    // detectComponentClasses: classes defined in globals.css under @layer components count as known.
    settings: { "better-tailwindcss": { entryPoint: "src/app/globals.css", detectComponentClasses: true } },
    rules: {
      // Line wrapping is formatting, not correctness; leave it to the editor.
      "better-tailwindcss/enforce-consistent-line-wrapping": "off",
    },
  },
  {
    files: ["e2e/**/*.ts"],
    extends: [playwright.configs["flat/recommended"]],
  },
  globalIgnores([".yarn/**", ".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
]);
