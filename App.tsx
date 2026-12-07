/**
 * SKL Student app root. C03 smoke screen: renders a component imported from @skl/shared.
 * C08 replaces this with <AppRoot role="student" /> from shared (providers + navigation).
 *
 * @format
 */
import { SharedHello } from '@skl/shared/index';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import Config from 'react-native-config';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { APP_ROLE } from './src/config';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <SharedHello role={APP_ROLE} apiMode={Config.API_MODE} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default App;
