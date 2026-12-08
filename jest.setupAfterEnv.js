/* eslint-env jest */
// Runs after the test framework (C09): per-test resets for globals that tests may patch.
const { I18nManager } = require('react-native');

// renderWithProviders({ rtl }) / setRTLForTests patch I18nManager.isRTL: never leak RTL into the next test.
afterEach(() => {
  Object.defineProperty(I18nManager, 'isRTL', { value: false, configurable: true });
});
