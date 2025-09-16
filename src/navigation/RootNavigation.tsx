import {createStackNavigator} from '@react-navigation/stack';

// @screeens
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';

// @types
export type RootStackParamList = {
  Home: undefined;
  Profile: undefined;
};

// @create stack navigator
const Stack = createStackNavigator<RootStackParamList>();

function RootNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

export default RootNavigation;
