import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

export default function LoginScreen() {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleLogin = () => {

signInWithEmailAndPassword(auth,email,password)
.then(() => {
Alert.alert("Login Successful");
})
.catch((error)=>{
Alert.alert("Login Failed",error.message);
});

};

return(

<View style={{padding:20}}>

<Text>Email</Text>

<TextInput
placeholder="Enter Email"
value={email}
onChangeText={setEmail}
/>

<Text>Password</Text>

<TextInput
placeholder="Enter Password"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<Button title="Login" onPress={handleLogin}/>

</View>

);

}