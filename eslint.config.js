import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import prettierConfig from '@vue/eslint-config-prettier';
import globals from 'globals';

const isProduction = process.env.NODE_ENV === 'production';

export default [
  { ignores: ['dist/**', 'e2e/**', 'public/**'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  prettierConfig,
  {
    languageOptions: {
      globals: { ...globals.browser },
    },
    rules: {
      'no-console': isProduction ? 'error' : 'off',
      'no-debugger': isProduction ? 'error' : 'off',
    },
  },
  {
    files: ['*.config.js', '.prettierrc.js'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
];
