import messaging from '@react-native-firebase/messaging';

// Function to get the token for the Firebase Cloud Messaging
export const getFcmToken = async () => {
  console.log("Getting FCM token...");
  const token = await messaging().getToken();
  console.log(`FCM Token Value --> `, token);
  return token;
}


