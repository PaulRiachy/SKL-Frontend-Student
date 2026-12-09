/* eslint-env jest */
// Jest setup: mocks for native modules that have no JS implementation under Jest.
// Extend here as C04–C09 start using more native libraries.

require('react-native-gesture-handler/jestSetup');

// react-native-config: values come from the native BuildConfig, so give Jest the .env.mock values.
jest.mock('react-native-config', () => ({ __esModule: true, default: { APP_ROLE: 'student', API_MODE: 'mock' } }));

// SafeAreaProvider renders nothing until native insets arrive: use the library's own mock.
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

// react-native-mmkv v4 imports Nitro, whose native module throws under Jest: use an in-memory store.
jest.mock('react-native-mmkv', () => {
  const stores = new Map();
  const createMMKV = ({ id = 'mmkv.default' } = {}) => {
    if (!stores.has(id)) {
      const data = new Map();
      stores.set(id, {
        set: (k, v) => {
          data.set(k, v);
        },
        getString: k => (typeof data.get(k) === 'string' ? data.get(k) : undefined),
        getNumber: k => (typeof data.get(k) === 'number' ? data.get(k) : undefined),
        getBoolean: k => (typeof data.get(k) === 'boolean' ? data.get(k) : undefined),
        contains: k => data.has(k),
        remove: k => data.delete(k),
        getAllKeys: () => [...data.keys()],
        clearAll: () => data.clear(),
        addOnValueChangedListener: () => ({ remove: () => {} }),
      });
    }
    return stores.get(id);
  };
  return { __esModule: true, createMMKV };
});

// react-native-restart is a native TurboModule: record restarts instead (C05).
jest.mock('react-native-restart', () => ({ __esModule: true, default: { restart: jest.fn(), Restart: jest.fn() } }));

// react-native-keychain (C08): an in-memory Keychain, one entry per service. `__reset()` for tests.
jest.mock('react-native-keychain', () => {
  const entries = new Map();
  const key = options => (options && options.service) || 'default';
  return {
    __esModule: true,
    ACCESSIBLE: { AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY: 'AccessibleAfterFirstUnlockThisDeviceOnly' },
    setGenericPassword: jest.fn(async (username, password, options) => {
      entries.set(key(options), { username, password, service: key(options), storage: 'mock' });
      return { service: key(options), storage: 'mock' };
    }),
    getGenericPassword: jest.fn(async options => entries.get(key(options)) || false),
    resetGenericPassword: jest.fn(async options => entries.delete(key(options))),
    __reset: () => entries.clear(),
    __entries: entries,
  };
});

// Reanimated 4 (drawer, bottom sheet): the library's own Jest mock.
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

// react-native-launch-arguments (C09, Detox launch args): no args unless a test sets them with `__setArgs`.
jest.mock('react-native-launch-arguments', () => {
  let args = {};
  return {
    __esModule: true,
    LaunchArguments: { value: () => args },
    __setArgs: next => {
      args = next;
    },
  };
});

// react-native-haptic-feedback (C10): a TurboModule; record triggers so tests can assert haptics.
jest.mock('react-native-haptic-feedback', () => {
  const trigger = jest.fn();
  return { __esModule: true, default: { trigger }, trigger };
});

// react-native-calendar-events (C15, exam "Add to calendar"): a TurboModule. Permission granted and
// saves succeed by default; tests override with mockResolvedValueOnce.
jest.mock('react-native-calendar-events', () => {
  const api = {
    checkPermissions: jest.fn(() => Promise.resolve('authorized')),
    requestPermissions: jest.fn(() => Promise.resolve('authorized')),
    saveEvent: jest.fn(() => Promise.resolve('evt-1')),
  };
  return { __esModule: true, default: api };
});

// @react-native-community/netinfo (C11, OfflineBanner): the library's own mock (always connected).
jest.mock('@react-native-community/netinfo', () => require('@react-native-community/netinfo/jest/netinfo-mock.js'));

// react-native-image-picker (C16, homework hand-in): camera and photos. A 1.2 MB JPEG by default;
// tests override with mockResolvedValueOnce ({ didCancel: true }, { errorCode: 'camera_unavailable' }).
jest.mock('react-native-image-picker', () => {
  const photo = { assets: [{ uri: 'file:///photo.jpg', fileName: 'photo.jpg', type: 'image/jpeg', fileSize: 1_200_000 }] };
  return {
    __esModule: true,
    launchCamera: jest.fn(() => Promise.resolve(photo)),
    launchImageLibrary: jest.fn(() => Promise.resolve(photo)),
  };
});

// @react-native-documents/picker (C16): one PDF by default; a cancel throws OPERATION_CANCELED.
jest.mock('@react-native-documents/picker', () => {
  const errorCodes = { OPERATION_CANCELED: 'OPERATION_CANCELED' };
  return {
    __esModule: true,
    errorCodes,
    types: { pdf: 'application/pdf', images: 'image/*', allFiles: '*/*' },
    isErrorWithCode: e => !!e && typeof e === 'object' && 'code' in e,
    pick: jest.fn(() =>
      Promise.resolve([{ uri: 'content://doc/work.pdf', name: 'work.pdf', type: 'application/pdf', size: 1_572_864 }]),
    ),
  };
});
