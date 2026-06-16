import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../firebase/firebaseConfig";

export default function AdminScreen() {
  const [level, setLevel] = useState("");

  const updateAlert = async () => {
    const ref = doc(db, "sensorData", "latest");

    await updateDoc(ref, {
      alertLevel: Number(level),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel</Text>

      <TextInput
        placeholder="Set Alert Level"
        style={styles.input}
        onChangeText={setLevel}
      />

      <TouchableOpacity style={styles.button} onPress={updateAlert}>
        <Text style={styles.buttonText}>Update Alert Level</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#F4F6FA",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#FF6B6B",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
