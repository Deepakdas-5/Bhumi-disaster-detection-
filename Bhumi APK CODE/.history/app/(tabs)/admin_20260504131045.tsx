import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  ScrollView,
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

  // 🔘 DASHBOARD NAV
  const goToDashboard = () => {
    router.push("/dashboard");
  };

  // 🔥 UPDATE FUNCTION (REUSABLE)
  const updateValue = async (field: string, value: string) => {
    if (!value) {
      Alert.alert("Error", "Enter a value");
      return;
    }

    try {
      await updateDoc(ref, {
        [field]: Number(value),
      });
      Alert.alert("✅ Updated successfully");
    } catch (e) {
      Alert.alert("❌ Update failed");
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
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

      {/* CARD COMPONENT */}
      <View style={styles.card}>
        <Text style={styles.label}>AX Alert Level</Text>
        <TextInput
          value={ax}
          onChangeText={setAx}
          keyboardType="numeric"
          placeholder="Enter AX limit"
          style={styles.input}
        />
        <TouchableOpacity
          style={styles.updateBtn}
          onPress={() => updateValue("alert_level_ax", ax)}
        >
          <Text style={styles.buttonText}>Update AX</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>AY Alert Level</Text>
        <TextInput
          value={ay}
          onChangeText={setAy}
          keyboardType="numeric"
          placeholder="Enter AY limit"
          style={styles.input}
        />
        <TouchableOpacity
          style={styles.updateBtn}
          onPress={() => updateValue("alert_level_ay", ay)}
        >
          <Text style={styles.buttonText}>Update AY</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Vibration Alert</Text>
        <TextInput
          value={vibration}
          onChangeText={setVibration}
          keyboardType="numeric"
          placeholder="Enter vibration limit"
          style={styles.input}
        />
        <TouchableOpacity
          style={styles.updateBtn}
          onPress={() =>
            updateValue("alert_level_vibration", vibration)
          }
        >
          <Text style={styles.buttonText}>Update Vibration</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Water Level Alert</Text>
        <TextInput
          value={water}
          onChangeText={setWater}
          keyboardType="numeric"
          placeholder="Enter water threshold"
          style={styles.input}
        />
        <TouchableOpacity
          style={styles.updateBtn}
          onPress={() => updateValue("water_threshold", water)}
        >
          <Text style={styles.buttonText}>Update Water</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 15,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },

  logoutBtn: {
    backgroundColor: "#EF4444",
    padding: 10,
    borderRadius: 8,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  dashboardBtn: {
    backgroundColor: "#22C55E",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#1E293B",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  label: {
    color: "#94A3B8",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#0F172A",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },

  updateBtn: {
    backgroundColor: "#3B82F6",
    padding: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});