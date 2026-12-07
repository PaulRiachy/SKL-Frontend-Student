/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { applyDirectionOnBoot, apiMode, initI18n, installMocks } from '@skl/shared/index';
import App from './App';
import { name as appName } from './app.json';

// C05: language before the first render (MMKV override → device → en), then fix the layout
// direction (restarts once if it does not match the language).
initI18n();
applyDirectionOnBoot();

// C07: the in-process mock backend answers every endpoint that isn't live (API-LAYER §3–4).
if (apiMode() !== 'live') {
  installMocks();
}

AppRegistry.registerComponent(appName, () => App);
