/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { applyDirectionOnBoot, initI18n } from '@skl/shared/index';
import App from './App';
import { name as appName } from './app.json';

// C05: language before the first render (MMKV override → device → en), then fix the layout
// direction (restarts once if it does not match the language).
initI18n();
applyDirectionOnBoot();

AppRegistry.registerComponent(appName, () => App);
