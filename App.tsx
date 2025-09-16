import React from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {MD2Colors, PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';

// @Navigation
import RootNavigation from './src/navigations/RootNavigation';

function useStatusBarStyle(): {
  backgroundColor: string;
  barStyle: 'light-content' | 'dark-content';
} {
  const isDarkMode = useColorScheme() === 'dark';
  return {
    backgroundColor: isDarkMode ? MD2Colors.blue900 : MD2Colors.blue50,
    barStyle: isDarkMode ? 'light-content' : 'dark-content',
  };
}

function App(): React.JSX.Element {
  const styles = useStatusBarStyle();
  return (
    <NavigationContainer>
      <SafeAreaProvider>
        <StatusBar
          barStyle={styles.barStyle}
          backgroundColor={styles.backgroundColor}
        />
        <PaperProvider>
          <RootNavigation />
        </PaperProvider>
      </SafeAreaProvider>
    </NavigationContainer>
  );
}

export default App;
