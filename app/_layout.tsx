import { Stack } from 'expo-router';
import '../global.css';
export const unstable_settings = {
  initialRouteName: '(tabs)'
};

export default function RootLayout() {
  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      <Stack.Screen name="Page1" options={{ title: 'Page 1' }} />
    </Stack>
  );
}
