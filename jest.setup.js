/* eslint-env jest */
// Jest setup: mocks for native modules that have no JS implementation under Jest.
// Extend here as C04–C09 start using more native libraries.

require('react-native-gesture-handler/jestSetup');

// react-native-config: values come from the native BuildConfig, so give Jest the .env.mock values.
jest.mock('react-native-config', () => ({ __esModule: true, default: { APP_ROLE: 'student', API_MODE: 'mock' } }));

// SafeAreaProvider renders nothing until native insets arrive: use the library's own mock.
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
