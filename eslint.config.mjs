import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import * as mdx from 'eslint-plugin-mdx';

export default defineConfig(
  { ignores: ['out', 'playwright-report', 'test-results'] },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  mdx.flatCodeBlocks,
  {
    languageOptions: {
      globals: globals.nodeBuiltin,
    },
  },
  {
    // Callbacks passed to `page.evaluate()` run in the browser
    files: ['tests/e2e/**/*.mjs'],
    languageOptions: {
      globals: { ...globals.nodeBuiltin, ...globals.browser },
    },
  },
  {
    // fazilon.uz static site: plain browser scripts
    files: ['fazilon/**/*.js'],
    ignores: ['fazilon/functions/**'],
    languageOptions: {
      sourceType: 'script',
      globals: globals.browser,
    },
  },
  {
    // fazilon.uz Cloudflare Pages Functions (ES modules, Workers runtime)
    files: ['fazilon/functions/**/*.js'],
    languageOptions: {
      sourceType: 'module',
      globals: globals.serviceworker,
    },
  },
  {
    files: ['**/*.{md,mdx}/*.cjs'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
  {
    ...mdx.flat,
    processor: mdx.createRemarkProcessor({ lintCodeBlocks: true }),
    rules: {
      ...mdx.flat.rules,
      'no-irregular-whitespace': 'off',
    },
  }
);
