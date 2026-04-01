import {useState} from 'react';
import {StyleSheet, View, Image} from 'react-native';
import {
  TextInput,
  Text,
  Button,
  HelperText,
  MD2Colors,
  Dialog,
  Portal,
} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '@react-navigation/native';
import * as Yup from 'yup';
import {LoginScheme} from '../utils/auth-validation';
import {useUserStore} from '../store/user-store';

// @types
import {AuthStackParamList} from '../navigations/AuthNavigation';
type LoginScreenProp = NavigationProp<AuthStackParamList, 'Login'>;

function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>();
  const {setUser, id} = useUserStore();
  const navigation = useNavigation<LoginScreenProp>();

  // @events
  const onButtonLogin = async () => {
    setLoading(true);
    try {
      const user = {email, password};
      await LoginScheme.validate(user, {abortEarly: false});

      // @fecth api -> check if user exist
      const response = await fetch(
        `https://json-server-production-8960.up.railway.app/users?email=${email}&password=${password}`,
        {
          method: 'GET',
        },
      );
      const data = await response.json(); // [{}]
      console.log(data);
      if (!data.length) {
        setErrors(['User not found']);
        setShowDialog(true);
        return;
      }
      setUser(data[0]);
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        setErrors(error.errors);
      }
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const onVisible = () => {
    setVisible(!visible);
  };
  const onRegister = () => {
    navigation.navigate('Register');
  };

  console.log('username:', id);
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
        disabled={loading}
        outlineStyle={{borderColor: MD2Colors.blue500}}
        onChangeText={text => setEmail(text)}
      />
      <TextInput
        mode="outlined"
        label="Password"
        value={password}
        disabled={loading}
        onChangeText={text => setPassword(text)}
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
        loading={loading}
        disabled={loading}
        contentStyle={{backgroundColor: MD2Colors.blue500}}
        onPress={onButtonLogin}>
        Login
      </Button>
      <HelperText type="error">
        {errors?.map(error => error?.message || error + '\n')}
      </HelperText>
      <View style={styles.linkContainer}>
        <Text style={styles.linkTitle}>Don't have account?</Text>
        <Text
          style={styles.linkRegister}
          onPress={onRegister}
          disabled={loading}>
          Register
        </Text>
      </View>
      <Portal>
        <Dialog visible={showDialog} onDismiss={() => setShowDialog(false)}>
          <Dialog.Title>Alert</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">{errors?.join(', ')}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowDialog(false)}>Done</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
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
