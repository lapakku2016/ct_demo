import {StyleSheet, View} from 'react-native';
import {MD2Colors, Text} from 'react-native-paper';

function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MD2Colors.white,
  },
});

export default HomeScreen;
