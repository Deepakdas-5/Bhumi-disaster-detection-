import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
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
    await AsyncStorage.removeItem("userRole"); // ✅ FIXED
    router.replace("/");
  };

  // 🔘 NAVIGATION
  const goToDashboard = () => {
    router.push("/(tabs)/dashboard"); // ✅ FIXED ROUTE
  };

  // 🔥 UPDATE FUNCTION
  const updateField = async (field: string, value: string) => {
    if (!value) {
      Alert.alert("Error", "Enter a value");
      return;
    }

    try {
      await updateDoc(ref, {
        [field]: Number(value),
      });
      Alert.alert("✅ Updated successfully");
    } catch (error: any) {
      console.log("Firebase Error:", error);
      Alert.alert("❌ Update failed", error.message);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/admin-background.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Admin Panel</Text>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* DASHBOARD BUTTON */}
        <TouchableOpacity style={styles.dashboardBtn} onPress={goToDashboard}>
          <Text style={styles.buttonText}>Go to Dashboard</Text>
        </TouchableOpacity>

        {/* AX */}
        <View style={styles.card}>
          <Text style={styles.label}>AX Alert Level</Text>
          <TextInput
            placeholder="Enter AX"
            placeholderTextColor="#ccc"
            value={ax}
            onChangeText={setAx}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => updateField("alert_level_ax", ax)}
          >
            <Text style={styles.buttonText}>Update AX</Text>
          </TouchableOpacity>
        </View>

        {/* AY */}
        <View style={styles.card}>
          <Text style={styles.label}>AY Alert Level</Text>
          <TextInput
            placeholder="Enter AY"
            placeholderTextColor="#ccc"
            value={ay}
            onChangeText={setAy}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => updateField("alert_level_ay", ay)}
          >
            <Text style={styles.buttonText}>Update AY</Text>
          </TouchableOpacity>
        </View>

        {/* VIBRATION */}
        <View style={styles.card}>
          <Text style={styles.label}>Vibration Alert</Text>
          <TextInput
            placeholder="Enter vibration"
            placeholderTextColor="#ccc"
            value={vibration}
            onChangeText={setVibration}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              updateField("alert_level_vibration", vibration)
            }
          >
            <Text style={styles.buttonText}>Update Vibration</Text>
          </TouchableOpacity>
        </View>

        {/* WATER */}
        <View style={styles.card}>
          <Text style={styles.label}>Water Level Alert</Text>
          <TextInput
            placeholder="Enter water level"
            placeholderTextColor="#ccc"
            value={water}
            onChangeText={setWater}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              updateField("alert_level_waterLevel", water)
            }
          >
            <Text style={styles.buttonText}>Update Water</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },

  container: {
    padding: 20,
    paddingTop: 60,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },

  logoutBtn: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 10,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  dashboardBtn: {
    backgroundColor: "green",
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "center",
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  label: {
    color: "#fff",
    marginBottom: 10,
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#4A6CF7",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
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
    await AsyncStorage.removeItem("userRole"); // ✅ FIXED
    router.replace("/");
  };

  // 🔘 NAVIGATION
  const goToDashboard = () => {
    router.push("/(tabs)/dashboard"); // ✅ FIXED ROUTE
  };

  // 🔥 UPDATE FUNCTION
  const updateField = async (field: string, value: string) => {
    if (!value) {
      Alert.alert("Error", "Enter a value");
      return;
    }

    try {
      await updateDoc(ref, {
        [field]: Number(value),
      });
      Alert.alert("✅ Updated successfully");
    } catch (error: any) {
      console.log("Firebase Error:", error);
      Alert.alert("❌ Update failed", error.message);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/admin-background.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Admin Panel</Text>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* DASHBOARD BUTTON */}
        <TouchableOpacity style={styles.dashboardBtn} onPress={goToDashboard}>
          <Text style={styles.buttonText}>Go to Dashboard</Text>
        </TouchableOpacity>

        {/* AX */}
        <View style={styles.card}>
          <Text style={styles.label}>AX Alert Level</Text>
          <TextInput
            placeholder="Enter AX"
            placeholderTextColor="#ccc"
            value={ax}
            onChangeText={setAx}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => updateField("alert_level_ax", ax)}
          >
            <Text style={styles.buttonText}>Update AX</Text>
          </TouchableOpacity>
        </View>

        {/* AY */}
        <View style={styles.card}>
          <Text style={styles.label}>AY Alert Level</Text>
          <TextInput
            placeholder="Enter AY"
            placeholderTextColor="#ccc"
            value={ay}
            onChangeText={setAy}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => updateField("alert_level_ay", ay)}
          >
            <Text style={styles.buttonText}>Update AY</Text>
          </TouchableOpacity>
        </View>

        {/* VIBRATION */}
        <View style={styles.card}>
          <Text style={styles.label}>Vibration Alert</Text>
          <TextInput
            placeholder="Enter vibration"
            placeholderTextColor="#ccc"
            value={vibration}
            onChangeText={setVibration}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              updateField("alert_level_vibration", vibration)
            }
          >
            <Text style={styles.buttonText}>Update Vibration</Text>
          </TouchableOpacity>
        </View>

        {/* WATER */}
        <View style={styles.card}>
          <Text style={styles.label}>Water Level Alert</Text>
          <TextInput
            placeholder="Enter water level"
            placeholderTextColor="#ccc"
            value={water}
            onChangeText={setWater}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              updateField("alert_level_waterLevel", water)
            }
          >
            <Text style={styles.buttonText}>Update Water</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },

  container: {
    padding: 20,
    paddingTop: 60,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },

  logoutBtn: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 10,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  dashboardBtn: {
    backgroundColor: "green",
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "center",
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  label: {
    color: "#fff",
    marginBottom: 10,
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#4A6CF7",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});