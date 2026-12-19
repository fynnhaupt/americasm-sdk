import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: globals.node,
      parserOptions: { tsconfigRootDir: import.meta.dirname }
    },
    rules: { '@typescript-eslint/no-unused-vars': 'warn' }
  },
  globalIgnores(['node_modules/**', 'core/**'])
]);

export default eslintConfig;
