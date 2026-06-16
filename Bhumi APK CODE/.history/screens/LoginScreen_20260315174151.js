import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = () => {

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {

        if (email === "admin@gmail.com") {
          navigation.navigate("Admin");
        } else {
          navigation.navigate("Dashboard");
        }

      })
      .catch(() => {
        Alert.alert("Login Failed");
      });
  };

  return (
    <View style={{padding:20}}>

      <TextInput
        placeholder="Email"
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
      />

      <Button title="Login" onPress={loginUser} />

    </View>
  );
}