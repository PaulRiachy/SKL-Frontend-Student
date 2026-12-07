const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');
const sharedRoot = require('./shared-path');

const appModules = path.resolve(__dirname, 'node_modules');

/**
 * Metro configuration (ARCHITECTURE §2: local link mode).
 * Shared has no node_modules, so every package is resolved from the app: ONE copy of React.
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  watchFolders: [sharedRoot],
  resolver: {
    nodeModulesPaths: [appModules],
    extraNodeModules: {
      react: path.join(appModules, 'react'),
      'react-native': path.join(appModules, 'react-native'),
    },
    blockList: [
      /SKL-Frontend-Shared[\\/]node_modules[\\/].*/,
      /[\\/]shared[\\/]node_modules[\\/].*/,
    ],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
