// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import svelteParser from 'svelte-eslint-parser';
import globals from 'globals';

export default [js.configs.recommended, {
  ignores: [
    '**/node_modules',
    '**/.svelte-kit',
    '**/build',
    '**/dist',
    '**/ios',
    '**/android',
    '**/DerivedData',
  ]
}, // JavaScript files
{
  files: ['**/*.js', '**/*.mjs'],
  languageOptions: {
    globals: {
      ...globals.browser,
      ...globals.node
    }
  },
  rules: {
    'indent': ['error', 2],
    'quotes': ['error', 'single'],
    'no-trailing-spaces': 'error',
    'no-multiple-empty-lines': ['error', {
      max: 2,
      maxEOF: 0,
      maxBOF: 0
    }]
  }
}, // TypeScript files
{
  files: ['**/*.ts'],
  languageOptions: {
    parser: typescriptParser,
    parserOptions: {
      ecmaVersion: 2022,
      sourceType: 'module'
    },
    globals: {
      ...globals.browser,
      ...globals.node
    }
  },
  plugins: {
    '@typescript-eslint': typescript
  },
  rules: {
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['error', {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_'
    }],
    'indent': ['error', 2],
    'quotes': ['error', 'single'],
    'no-trailing-spaces': 'error',
    'no-multiple-empty-lines': ['error', {
      max: 2,
      maxEOF: 0,
      maxBOF: 0
    }]
  }
}, // TypeScript declaration files
{
  files: ['**/*.d.ts'],
  rules: {
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': 'off'
  }
}, // Svelte files
{
  files: ['**/*.svelte'],
  languageOptions: {
    parser: svelteParser,
    parserOptions: {
      parser: typescriptParser
    },
    globals: {
      ...globals.browser
    }
  },
  plugins: {
    svelte
  },
  rules: {
    ...svelte.configs.recommended.rules,
    'indent': ['error', 2],
    'quotes': ['error', 'single'],
    'no-trailing-spaces': 'error',
    'no-multiple-empty-lines': ['error', {
      max: 2,
      maxEOF: 0,
      maxBOF: 0
    }]
  }
}, ...storybook.configs["flat/recommended"]];