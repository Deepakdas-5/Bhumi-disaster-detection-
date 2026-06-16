import * as Location from "expo-location";
import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function LocationScreen() {
  const [location, setLocation] = useState(null);

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied");
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});

    setLocation(loc.coords);
  };

  return (
    <View>
      <Button title="Get My Location" onPress={getLocation} />

      {location && (
        <Text>
          Lat: {location.latitude}
          Lon: {location.longitude}
        </Text>
      )}
    </View>
  );
}
