const reactNativeConfig = require('@react-native/eslint-config/flat');

module.exports = [
  {
    ignores: ['android/**', 'ios/**', 'vendor/**'],
  },
  ...reactNativeConfig,
  {
    // These two Flow rules call an API that ESLint 9 removed; this project has no Flow code.
    rules: {
      'ft-flow/define-flow-type': 'off',
      'ft-flow/use-flow-type': 'off',
    },
  },
];
