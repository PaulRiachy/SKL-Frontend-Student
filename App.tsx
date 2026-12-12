/**
 * SKL Student app root (C08): providers, session and navigation come from @skl/shared (ARCHITECTURE §4–5).
 *
 * @format
 */
import { AppRoot } from '@skl/shared/index';
import { APP_ROLE, APP_VERSION } from './src/config';
import { StudentDrawer } from './src/navigation/StudentDrawer';

function App() {
  return <AppRoot role={APP_ROLE} drawer={StudentDrawer} appVersion={APP_VERSION} />;
}

export default App;
