import {Text, StyleSheet, TouchableOpacity} from 'react-native';

type ButtonProps = {
  title: string;
  onPress: () => void;
};

function Button({title, onPress}: ButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'purple',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 9,
  },
  text: {
    color: 'white',
    fontSize: 32,
  },
});

export default Button;
