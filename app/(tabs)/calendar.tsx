import { View, Text } from '@/components/Themed';
import { StyleSheet } from 'react-native';

export default function Calendar() {
  return (
    <>
      <View style={style.container}>
        <Text style={style.title}>Calendar</Text>
      </View>
    </>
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
