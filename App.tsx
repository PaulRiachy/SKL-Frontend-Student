/**
 * SKL Student app root. C04/C05: shows the temporary theme gallery from @skl/shared.
 * C08 replaces this with <AppRoot role="student" /> from shared (providers + navigation).
 *
 * @format
 */
import { I18nProvider, ThemeGallery } from '@skl/shared/index';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { APP_ROLE } from './src/config';

function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <I18nProvider>
          <ThemeGallery initialRole={APP_ROLE} />
        </I18nProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default App;
