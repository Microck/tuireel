import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: [
            "eslint.config.mjs",
            // scripts
            "scripts/acceptance-stability.ts",
            "scripts/benchmark.ts",
            "scripts/generate-branding.ts",
            "scripts/publish-smoke.ts",
            "scripts/verify-brand-system.ts",
            // package configs
            "packages/cli/tsup.config.ts",
            "packages/core/tsup.config.ts",
            "packages/core/vitest.config.ts",
            // cli tests
            "packages/cli/test/commands.test.ts",
            "packages/cli/test/inspect-command.test.ts",
            // core tests
            "packages/core/test/acceptance/pacing.acceptance.ts",
            "packages/core/test/acceptance/readability.acceptance.ts",
            "packages/core/test/acceptance/smooth-output.acceptance.ts",
            "packages/core/test/capture-fidelity-runtime.test.ts",
            "packages/core/test/config.test.ts",
            "packages/core/test/delivery-profiles.test.ts",
            "packages/core/test/diagnostics/inspect.test.ts",
            "packages/core/test/ffmpeg.test.ts",
            "packages/core/test/pacing/beats.test.ts",
            "packages/core/test/pacing/profiles.test.ts",
            "packages/core/test/presets/resolve.test.ts",
            "packages/core/test/resolver.test.ts",
            "packages/core/test/session-theme.test.ts",
            "packages/core/test/set-env.test.ts",
            "packages/core/test/themes.test.ts",
            "packages/core/test/timing-contract.test.ts",
            "packages/core/test/timing.test.ts",
            "packages/core/test/type-step.test.ts",
          ],
          maximumDefaultProjectFileMatchCount_THIS_WILL_SLOW_DOWN_LINTING:
            30,
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "no-useless-escape": "warn",
      "preserve-caught-error": "off",
    },
  },
  {
    ignores: ["dist/", "node_modules/", ".turbo/", ".tuireel/", "opensrc/", "docs/"],
  },
);
