import { Stack } from "expo-router";

export default function ChatLayout() {
  return (
    <Stack>
      <Stack.Screen name="[room]" options={{ headerShown: false, contentStyle: {
        backgroundColor: 'lightblue'
      } }} />
    </Stack>
  );
}
