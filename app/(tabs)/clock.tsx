import { View, Text } from '@/components/Themed';
import { StyleSheet } from 'react-native';

export default function time() {
  return (
    <View style={style.container}>
      <Text style={style.title}>Time</Text>
      <Text className="text-sm font-bold color-red">{new Date().toLocaleTimeString()}</Text>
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
