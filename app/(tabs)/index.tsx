import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

export default function Home() {
  return (
    <View style={style.container}>
      <Text style={style.title}>Home</Text>
    </View>
  );
}
const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  title: {
    color: 'purple',
    fontSize: 50,
    fontWeight: 'bold'
  }
});
