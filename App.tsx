import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

// @navigation
import DrawerNavigation from './src/navigation/DrawerNavigation';

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <SafeAreaProvider>
        <DrawerNavigation />
      </SafeAreaProvider>
    </NavigationContainer>
  );
}

export default App;
