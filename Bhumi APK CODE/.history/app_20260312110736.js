import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={login} />

        <Stack.Screen name="Dashboard" component={dashboard} />

        <Stack.Screen name="Admin" component={admin} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
