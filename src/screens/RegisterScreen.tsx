import {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {TextInput, Button, MD2Colors} from 'react-native-paper';

function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [visible, setVisible] = useState(false);

  // @events
  const onButtonLogin = () => {
    const user = {email, password};
    console.log(user);
  };
  const onVisible = () => {
    setVisible(!visible);
  };

  return (
    <View style={styles.container}>
      <TextInput
        mode="outlined"
        label="Username"
        value={username}
        outlineStyle={{borderColor: MD2Colors.blue500}}
        onChangeText={text => setUsername(text)}
      />
      <TextInput
        mode="outlined"
        label="Email"
        value={email}
        outlineStyle={{borderColor: MD2Colors.blue500}}
        onChangeText={text => setEmail(text)}
      />
      <TextInput
        mode="outlined"
        label="Password"
        value={password}
        secureTextEntry={!visible}
        outlineStyle={{borderColor: MD2Colors.blue500}}
        onChangeText={text => setPassword(text)}
        right={
          <TextInput.Icon
            icon={visible ? 'eye-off' : 'eye'}
            onPress={onVisible}
          />
        }
      />
      <TextInput
        mode="outlined"
        label="Confirm Password"
        value={confirmPassword}
        secureTextEntry={!visible}
        onChangeText={text => setConfirmPassword(text)}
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
        Register
      </Button>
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
});
export default RegisterScreen;
