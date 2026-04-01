import {createStackNavigator} from '@react-navigation/stack';

// @Screen
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// @types
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// @Stack Navigator
const AuthStack = createStackNavigator<AuthStackParamList>();

// @Auth Navigation Comp
function AuthNavigation() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
        name="Login"
        component={LoginScreen}
        options={{headerShown: false}}
      />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

export default AuthNavigation;
