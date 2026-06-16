// app/_layout.tsx

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function RootLayout() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const role = await AsyncStorage.getItem("userRole");

      if (role === "admin") {
        router.replace("/(tabs)/admin");
      } else if (role === "user") {
        router.replace("/(tabs)/dashboard");
      }
    } catch (e) {
      console.log("Login check error:", e);
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Show loader while checking login
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
1