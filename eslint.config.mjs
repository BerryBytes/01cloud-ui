// ESLint 9 flat config, ported from the old .eslintrc (ESLint 6 + babel-eslint).
// Rules that ESLint 7-9 added to eslint:recommended, or whose defaults changed,
// are set back to their ESLint 6 behaviour so the upgrade itself adds no errors.
import js from '@eslint/js';
import react from 'eslint-plugin-react';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import globals from 'globals';

export default [
  {
    ignores: ['build/**', 'coverage/**', 'node_modules/**', 'public/**'],
  },
  js.configs.recommended,
  react.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
        ...globals.es2021,
      },
    },
    linterOptions: {
      // ESLint 6 did not report unused eslint-disable comments.
      reportUnusedDisableDirectives: 'off',
    },
    settings: {
      react: {
        createClass: 'createReactClass',
        pragma: 'React',
        fragment: 'Fragment',
        version: 'detect',
        flowVersion: '0.53',
      },
      propWrapperFunctions: [
        'forbidExtraProps',
        { property: 'freeze', object: 'Object' },
        { property: 'myFavoriteWrapper' },
      ],
      linkComponents: ['Hyperlink', { name: 'Link', linkAttribute: 'to' }],
    },
    rules: {
      // Rules carried over from .eslintrc.
      'no-multiple-empty-lines': [2, { max: 1, maxEOF: 0, maxBOF: 0 }],
      eqeqeq: [2],
      'no-use-before-define': [2, { functions: false }],
      semi: [0, 'never'],
      'react/prefer-es6-class': 0,
      'react/jsx-filename-extension': 0,
      'react/jsx-indent': [0],
      'react/prop-types': [0],
      'class-methods-use-this': [0],
      'no-undef': [1],
      'no-case-declarations': [1],
      'no-return-assign': [1],
      'no-param-reassign': [0],
      'no-shadow': [2],
      camelcase: [0],
      'no-underscore-dangle': [0, 'always'],
      'no-useless-concat': [2],
      'no-lone-blocks': [2],
      'no-useless-constructor': [2],
      'no-self-compare': [2],
      'no-mixed-operators': [2],
      'no-whitespace-before-property': [2],
      'react/jsx-pascal-case': [
        2,
        { allowAllCaps: true, ignore: ['AddonInstallForm_New', 'NotificationIcon_New'] },
      ],
      'react/jsx-closing-tag-location': 'error',
      'react/jsx-closing-bracket-location': [2, 'tag-aligned'],
      'react/jsx-indent-props': [0, 2],
      'jsx-a11y/label-has-associated-control': [0],
      'jsx-a11y/no-autofocus': [0],
      'jsx-a11y/click-events-have-key-events': [0],
      'jsx-a11y/no-static-element-interactions': [0],
      'jsx-a11y/no-noninteractive-element-interactions': [0],

      // ESLint 6 parity: added to eslint:recommended in ESLint 7-9, or defaults changed.
      'no-unused-vars': [2, { vars: 'all', args: 'after-used', caughtErrors: 'none', ignoreRestSiblings: false }],
      'no-constant-binary-expression': 0,
      'no-unsafe-optional-chaining': 0,
      'no-loss-of-precision': 0,
      'no-nonoctal-decimal-escape': 0,
      'no-unused-private-class-members': 0,
      'no-empty-static-block': 0,
      'no-new-native-nonconstructor': 0,
      'no-unexpected-multiline': 0,
      'no-useless-backreference': 0,
      'no-import-assign': 0,
      'no-dupe-else-if': 0,
      'no-setter-return': 0,
      'require-atomic-updates': 0,
      'no-constant-condition': [2, { checkLoops: true }],
    },
  },
];
