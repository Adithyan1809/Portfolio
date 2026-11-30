import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  { files: ['studio/*.js'], languageOptions: { globals: globals.browser } },
  { files: ['tools/*.js'], languageOptions: { globals: globals.node } },
];
