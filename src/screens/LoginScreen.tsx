import {useState} from 'react';
import {StyleSheet, View, Image} from 'react-native';
import {TextInput, Text, Button, MD2Colors} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '@react-navigation/native';

// @types
import {AuthStackParamList} from '../navigations/AuthNavigation';
type LoginScreenProp = NavigationProp<AuthStackParamList, 'Login'>;

function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const navigation = useNavigation<LoginScreenProp>();

  // @events
  const onEmailChange = (text: string) => {
    setEmail(text);
  };
  const onPassChange = (text: string) => {
    setPassword(text);
  };
  const onButtonLogin = () => {
    const user = {email, password};
    console.log(user);
  };
  const onVisible = () => {
    setVisible(!visible);
  };
  const onRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require('../../assets/images/auth-image.jpg')}
      />
      <Text variant="headlineLarge">Login Screen</Text>
      <TextInput
        mode="outlined"
        label="Email"
        value={email}
        outlineStyle={{borderColor: MD2Colors.blue500}}
        onChangeText={onEmailChange}
      />
      <TextInput
        mode="outlined"
        label="Password"
        value={password}
        onChangeText={onPassChange}
        secureTextEntry={!visible}
        outlineStyle={{borderColor: MD2Colors.blue500}}
        right={
          <TextInput.Icon
            icon={visible ? 'eye-off' : 'eye'}
            onPress={onVisible}
          />
        }
      />
      <Button
        mode="contained"
        contentStyle={{backgroundColor: MD2Colors.blue500}}
        onPress={onButtonLogin}>
        Login
      </Button>
      <View style={styles.linkContainer}>
        <Text style={styles.linkTitle}>Don't have account?</Text>
        <Text style={styles.linkRegister} onPress={onRegister}>
          Register
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MD2Colors.white,
    padding: 16,
    gap: '2%',
  },
  image: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  linkContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  linkTitle: {
    fontSize: 16,
  },
  linkRegister: {
    fontSize: 16,
    padding: 4,
    color: MD2Colors.blue700,
    fontWeight: 'bold',
  },
});
export default LoginScreen;
