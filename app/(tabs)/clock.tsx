import { View, Text } from "react-native";

export default function time() {
  return (
    <View>
      <Text>Time</Text>
      <Text className="text-2xl !text-primary-primary_dark font-extrabold">
        {new Date().toLocaleTimeString()}
      </Text>
    </View>
  );
}
