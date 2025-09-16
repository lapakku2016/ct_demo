import {createStackNavigator} from '@react-navigation/stack';

// @Screen
import HomeScreen from '../screens/HomeScreen';

// @types
export type MainStackParamList = {
  Home: undefined;
};

// @Stack Navigator
const MainStack = createStackNavigator<MainStackParamList>();

// @Auth Navigation Comp
function MainNavigation() {
  return (
    <MainStack.Navigator>
      <MainStack.Screen name="Home" component={HomeScreen} />
    </MainStack.Navigator>
  );
}

export default MainNavigation;
