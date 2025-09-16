import {Text, View} from 'react-native';
import {NavigationProp} from '@react-navigation/native';
import Button from '../components/Button';

function ProfileScreen({navigation}: {navigation: NavigationProp<any>}) {
  return (
    <View>
      <Text>Profile Screen</Text>
      <Button title="Go to Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

export default ProfileScreen;
