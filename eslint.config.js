import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import prettierConfig from '@vue/eslint-config-prettier';
import globals from 'globals';

const isProduction = process.env.NODE_ENV === 'production';

export default [
  // src/scanned holds example scan results as data
  { ignores: ['dist/**', 'e2e/**', 'public/**', 'src/scanned/**'] },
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
    // Route views are only referenced from the router, never as HTML-like tags
    files: ['src/views/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    files: ['*.config.js', '.prettierrc.js'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
];
