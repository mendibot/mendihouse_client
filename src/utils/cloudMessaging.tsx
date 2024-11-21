import messaging from '@react-native-firebase/messaging';
import { ToastAndroid } from 'react-native';
import { getCurrentRoute, navigate } from './navigationRef';

// ---------------------------------------------------------------- //
// -  Function to get the token for the Firebase Cloud Messaging  - //
// ---------------------------------------------------------------- //

export const getFcmToken = async () => {
  console.log("Getting FCM token...");
  const token = await messaging().getToken();
  console.log(`FCM Token Value --> `, token);
  return token;
}

// ----------------------------------------------------------------------------- //
// -  Function to handle a received push notification when the app is opened.  - //
// ----------------------------------------------------------------------------- //

export const foregroundPushHandle = async (remoteMessage, setmortimerNotification) => {
  console.log("%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%");
  console.log("Notification Received: ", remoteMessage);
  console.log("%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%");
  ToastAndroid.show(remoteMessage.notification?.body!, 8000);

  if(remoteMessage.data?.topic === "NotifyMortimerEnterHall") {
    if (getCurrentRoute() !== "Ancient Hall Of Sages") {
        setmortimerNotification(true);
    }
  }
  
  if (remoteMessage.data?.topic === "SuccessOpeningDoor") {
    if (getCurrentRoute() !== "Tower Acolytes List") {
    ToastAndroid.show(remoteMessage.notification?.body!, 8000);
    }
  } else{
    ToastAndroid.show(remoteMessage.notification?.body!, 8000);
  }
}

// ----------------------------------------------------------------------------- //
// -  Function to handle a received push notification when the app is closed.  - //
// ----------------------------------------------------------------------------- //

export const backgroundPushHandle = async (remoteMessage) => {
  
   // Process the received message here
   if (remoteMessage.data?.topic === "SuccessOpeningDoor") {
    // Add action when you tap the notification and open de app
    messaging().onNotificationOpenedApp(async remoteMessage => {
      navigate("Tower Acolytes List", {});
    })
  }

  if(remoteMessage.data?.topic === "NotifyMortimerEnterHall") {
     // Add action when you tap the notification and open de app
     messaging().onNotificationOpenedApp(async remoteMessage => {
      navigate("Ancient Hall Of Sages", {});
    })
  }
}