import { Stack } from "expo-router";
import { Platform } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,

        // 🔑 Important for responsive layouts
        contentStyle: {
          flex: 1,

          // Web full-height fix
          ...(Platform.OS === "web" && {
            minHeight: "100vh",
          }),
        },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="home" /> {/* ✅ Home screen added */}
    </Stack>
  );
}
