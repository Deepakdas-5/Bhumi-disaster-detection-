import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { db } from "../../firebase/firebaseConfig";

export default function AdminScreen() {
  const router = useRouter();

  const [ax, setAx] = useState("");
  const [ay, setAy] = useState("");
  const [vibration, setVibration] = useState("");
  const [water, setWater] = useState("");

  const ref = doc(db, "sensorData", "latest");

  // 🔴 LOGOUT
  const handleLogout = async () => {
    await AsyncStorage.removeItem("userRole");
    router.replace("/");
  };

  // 🔘 GO TO DASHBOARD
  const goToDashboard = () => {
    router.push("/dashboard");
  };

  // 🔹 UPDATE AX
  const updateAX = async () => {
    if (!ax) return Alert.alert("Enter AX value");

    try {
      console.log("Updating AX:", ax);

      await updateDoc(ref, {
        alert_level_ax: Number(ax),
      });

      Alert.alert("✅ AX updated");
      setAx("");
    } catch (error) {
      console.log("ERROR:", error);
      Alert.alert("❌ Error updating AX");
    }
  };

  // 🔹 UPDATE AY
  const updateAY = async () => {
    if (!ay) return Alert.alert("Enter AY value");

    try {
      console.log("Updating AY:", ay);

      await updateDoc(ref, {
        alert_level_ay: Number(ay),
      });

      Alert.alert("✅ AY updated");
      setAy("");
    } catch (error) {
      console.log("ERROR:", error);
      Alert.alert("❌ Error updating AY");
    }
  };

  // 🔹 UPDATE VIBRATION
  const updateVibration = async () => {
    if (!vibration) return Alert.alert("Enter vibration value");

    try {
      console.log("Updating Vibration:", vibration);

      await updateDoc(ref, {
        alert_level_vibration: Number(vibration),
      });

      Alert.alert("✅ Vibration updated");
      setVibration("");
    } catch (error) {
      console.log("ERROR:", error);
      Alert.alert("❌ Error updating Vibration");
    }
  };

  // 🔹 UPDATE WATER
  const updateWater = async () => {
    if (!water) return Alert.alert("Enter water value");

    try {
      console.log("Updating Water:", water);

      await updateDoc(ref, {
        water_threshold: Number(water), // ✅ FIXED FIELD NAME
      });

      Alert.alert("✅ Water level updated");
      setWater("");
    } catch (error) {
      console.log("ERROR:", error);
      Alert.alert("❌ Error updating Water");
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔴 LOGOUT */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Admin Panel</Text>

      {/* 🔘 DASHBOARD */}
      <TouchableOpacity style={styles.dashboardBtn} onPress={goToDashboard}>
        <Text style={styles.buttonText}>Go to Dashboard</Text>
      </TouchableOpacity>

      {/* AX */}
      <TextInput
        placeholder="AX Alert Level"
        value={ax}
        onChangeText={setAx}
        keyboardType="numeric"
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={updateAX}>
        <Text style={styles.buttonText}>Update AX</Text>
      </TouchableOpacity>

      {/* AY */}
      <TextInput
        placeholder="AY Alert Level"
        value={ay}
        onChangeText={setAy}
        keyboardType="numeric"
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={updateAY}>
        <Text style={styles.buttonText}>Update AY</Text>
      </TouchableOpacity>

      {/* VIBRATION */}
      <TextInput
        placeholder="Vibration Alert Level"
        value={vibration}
        onChangeText={setVibration}
        keyboardType="numeric"
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={updateVibration}>
        <Text style={styles.buttonText}>Update Vibration</Text>
      </TouchableOpacity>

      {/* WATER */}
      <TextInput
        placeholder="Water Level Alert"
        value={water}
        onChangeText={setWater}
        keyboardType="numeric"
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={updateWater}>
        <Text style={styles.buttonText}>Update Water</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F4F6FA",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  // 🔴 LOGOUT
  logoutBtn: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "red",
    padding: 10,
    borderRadius: 8,
    zIndex: 1000,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  // 🔘 DASHBOARD
  dashboardBtn: {
    backgroundColor: "green",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#4A6CF7",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
