import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "previews/nestora/.next/**",
    "previews/nestora/next-env.d.ts",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // The vendored skill tools use their own runtime and tooling.
  globalIgnores([".agents/skills/statechart/scripts/**", ".agents/skills/taste-skill/**"]),
]);

export default eslintConfig;
