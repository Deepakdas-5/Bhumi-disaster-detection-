import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* ✅ Login FIRST */}
      <Stack.Screen name="index" />

      {/* ✅ Tabs AFTER login */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
C:\Users\MOHAMMED ANSHAD\OneDrive\Desktop\Bhumi\app\(tabs)\_layout.tsx