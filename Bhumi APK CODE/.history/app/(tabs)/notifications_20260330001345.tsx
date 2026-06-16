// import * as Device from "expo-device";
// // import * as Notifications from "expo-notifications";

// export async function registerForPushNotifications() {
//   if (!Device.isDevice) return;

//   const { status } = await Notifications.requestPermissionsAsync();

//   if (status !== "granted") {
//     alert("Permission not granted for notifications");
//     return;
//   }

//   const token = (await Notifications.getExpoPushTokenAsync()).data;

//   console.log("Push Token:", token);

//   return token;
// }
