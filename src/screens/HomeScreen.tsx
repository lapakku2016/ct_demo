import {Text, View} from 'react-native';
import {NavigationProp} from '@react-navigation/native';
import Button from '../components/Button';

function HomeScreen({navigation}: {navigation: NavigationProp<any>}) {
  return (
    <View>
      <Text>Home Screen</Text>
      <Button
        title="Go to Profile"
        onPress={() => {
          navigation.navigate('Profile');
        }}
      />
    </View>
  );
}

export default HomeScreen;
