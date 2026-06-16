import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { db } from "../firebase/firebaseConfig";

export default function Dashboard() {
  const [waterLevel, setWaterLevel] = useState(0);
  const [temperature, setTemperature] = useState(0);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "sensorData", "latest"), (docSnap) => {
      const data = docSnap.data();

      setWaterLevel(data.waterLevel);
      setTemperature(data.temperature);

      if (data.waterLevel > data.alertLevel) {
        Alert.alert("⚠ Flood Alert", "Water level crossed safe limit");
      }
    });

    return unsub;
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live Sensor Data</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Water Level</Text>
        <Text style={styles.value}>{waterLevel}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Temperature</Text>
        <Text style={styles.value}>{temperature}°C</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F4F6FA",
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 4,
  },

  label: {
    fontSize: 16,
    color: "#555",
  },

  value: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 5,
  },
});
