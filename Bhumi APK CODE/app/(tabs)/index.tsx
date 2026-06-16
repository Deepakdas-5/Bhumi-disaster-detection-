import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { auth } from "../../firebase/firebaseConfig";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true); // 🔥 loading state

  // 🔥 AUTO LOGIN (PERSISTENCE)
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
      console.log(e);
    } finally {
      setLoading(false); // stop loader
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Enter email & password");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const user = userCredential.user;

      // 🔐 ROLE LOGIC
      if (user.email === "admin@gmail.com") {
        await AsyncStorage.setItem("userRole", "admin");
        router.replace("/(tabs)/admin");
      } else if (user.email === "user@gmail.com") {
        await AsyncStorage.setItem("userRole", "user");
        router.replace("/(tabs)/dashboard");
      } else {
        Alert.alert("Access Denied ❌", "Only authorized users allowed");
      }
    } catch (error: any) {
      Alert.alert("Login Failed", error.message);
    }
  };

  // 🔥 SHOW LOADER WHILE CHECKING LOGIN
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#4A6CF7" />
      </View>
    );
  }

  return (
    <ImageBackground
      source={require("../../assets/images/login-background.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      {/* 🌑 Overlay */}
      <View style={styles.overlay} />

      <View style={styles.container}>
        <Text style={styles.title}>Bhumi</Text>
        <Text style={styles.subtitle}>Disaster Monitoring System</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#ddd"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#ddd"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  container: {
    margin: 20,
    padding: 25,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 25,
    color: "#ddd",
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    color: "#fff",
  },

  button: {
    backgroundColor: "#4A6CF7",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
