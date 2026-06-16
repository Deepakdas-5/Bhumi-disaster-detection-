import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { db } from "../../firebase/firebaseConfig";

export default function Dashboard() {
  const router = useRouter();

  const [sensor, setSensor] = useState<any>({});
  const [flood, setFlood] = useState<any>({});

  // 🔴 LOGOUT FIXED
  const handleLogout = async () => {
    await AsyncStorage.removeItem("userRole"); // ✅ FIXED
    router.replace("/");
  };

  // 🔥 FIRESTORE REALTIME
  useEffect(() => {
    const unsub1 = onSnapshot(doc(db, "sensorData", "latest"), (snap) => {
      if (snap.exists()) {
        setSensor(snap.data());
      }
    });

    const unsub2 = onSnapshot(doc(db, "flood_alerts", "latest"), (snap) => {
      if (snap.exists()) {
        setFlood(snap.data());
      }
    });

    return () => {
      unsub1();
      unsub2();
    };
  }, []);

  // 🔥 CARD COMPONENT
  const Card = ({ label, value }: any) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{label}</Text>
      <Text style={styles.cardValue}>{value ?? "0"}</Text>
    </View>
  );

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1561484930-998b6a7b22e8",
      }}
      style={styles.container}
      blurRadius={2}
    >
      {/* 🔴 LOGOUT */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Bhumi Monitoring System</Text>

      {/* 🔥 GRID */}
      <View style={styles.grid}>
        <Card label="AX" value={sensor?.ax} />
        <Card label="AY" value={sensor?.ay} />
        <Card label="AZ" value={sensor?.az} />
        <Card label="Vibration" value={sensor?.vibration} />
        <Card label="Water Level" value={sensor?.waterLevel} />
        <Card label="Flood Level" value={flood?.alert_level || "LOW"} />
        <Card label="Flood Alert" value={flood?.alert ? "TRUE" : "FALSE"} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },

  // 🔴 LOGOUT
  logoutBtn: {
    position: "absolute",
    top: 50,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 10,
    zIndex: 10,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  // 🔥 GRID
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  // 🔥 CARD
  card: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },

  cardTitle: {
    color: "#ddd",
    fontSize: 14,
  },

  cardValue: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 5,
  },
});

export default function Dashboard() {
  const router = useRouter();

  const [sensor, setSensor] = useState<any>({});
  const [flood, setFlood] = useState<any>({});

  // 🔴 LOGOUT FIXED
  const handleLogout = async () => {
    await AsyncStorage.removeItem("userRole"); // ✅ FIXED
    router.replace("/");
  };

  // 🔥 FIRESTORE REALTIME
  useEffect(() => {
    const unsub1 = onSnapshot(doc(db, "sensorData", "latest"), (snap) => {
      if (snap.exists()) {
        setSensor(snap.data());
      }
    });

    const unsub2 = onSnapshot(doc(db, "flood_alerts", "latest"), (snap) => {
      if (snap.exists()) {
        setFlood(snap.data());
      }
    });

    return () => {
      unsub1();
      unsub2();
    };
  }, []);

  // 🔥 CARD COMPONENT
  const Card = ({ label, value }: any) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{label}</Text>
      <Text style={styles.cardValue}>{value ?? "0"}</Text>
    </View>
  );

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1561484930-998b6a7b22e8",
      }}
      style={styles.container}
      blurRadius={2}
    >
      {/* 🔴 LOGOUT */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Bhumi Monitoring System</Text>

      {/* 🔥 GRID */}
      <View style={styles.grid}>
        <Card label="AX" value={sensor?.ax} />
        <Card label="AY" value={sensor?.ay} />
        <Card label="AZ" value={sensor?.az} />
        <Card label="Vibration" value={sensor?.vibration} />
        <Card label="Water Level" value={sensor?.waterLevel} />
        <Card label="Flood Level" value={flood?.alert_level || "LOW"} />
        <Card label="Flood Alert" value={flood?.alert ? "TRUE" : "FALSE"} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },

  // 🔴 LOGOUT
  logoutBtn: {
    position: "absolute",
    top: 50,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 10,
    zIndex: 10,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  // 🔥 GRID
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  // 🔥 CARD
  card: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },

  cardTitle: {
    color: "#ddd",
    fontSize: 14,
  },

  cardValue: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 5,
  },
});
