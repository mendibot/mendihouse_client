import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SplashScreen from 'react-native-splash-screen';
import { Button, Platform, View, Text } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth, { firebase } from '@react-native-firebase/auth';

function HomeScreen() {



  useEffect(() => {

    GoogleSignin.configure({
      webClientId: '616100535918-1tf34dnt0t810d901rh2pen9kerjolu1.apps.googleusercontent.com',
    });

  }, []);

  const [user, setUser] = useState({});

  useEffect(() => {
    console.log(" ======== RECEIVED USER LOGIN DATA ======== ");
    Object.entries(user).forEach(([key, value]) => {
      console.log(`${key}: ${value}`);
    });
  });

  async function onGoogleButtonPress() {

    try {

      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

      // Get the user's ID token
      const { data } = await GoogleSignin.signIn();

      if (data?.idToken)
        {
          const { idToken } = data;

          // Create a Google credential with the token
          const googleCredential = auth.GoogleAuthProvider.credential(idToken);

          // Log in to Firebase with the credential
          const userCredential = await auth().signInWithCredential(googleCredential);

          // Obtain Firebase ID Token
          const firebaseIdToken = await userCredential.user.getIdToken();

          // console.log('Firebase ID Token:', firebaseIdToken);

          try {

            console.log("Before response")

            console.log(firebaseIdToken)

            const response = await fetch('http://10.0.2.2:3000/api/auth/login', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ tokenId: firebaseIdToken }),
            });

            console.log("After response");
            const result = await response.json();

            if (!response.ok) {
              throw new Error(result.message || 'Error in authentication');
            }

            // If the API returns a user object, update user state.
            if (result?.user)
            {
              setUser(result.user);
            }

            console.log('Successful login:', result);

            return auth().signInWithCredential(googleCredential);


          } catch (error) {
            console.error('Error in POST request for login:', error.message);
          }

        } else {
          throw new Error('Could not obtain idToken or user');
        }
    } catch (error)
    {
      if (error instanceof Error) {
        console.log('There was an error logging in', error.message);
      }
    }
  }

  const [loading, setLoading] = useState(false);

  const handleSignIn = () => {
    // Muestra el spinner
    setLoading(true);

    // Simula una solicitud con un retraso de 2 segundos (2000 ms)
    setTimeout(() => {
      // Oculta el spinner después de que se complete la solicitud
      setLoading(false);
      console.log('Sign In button pressed');
    }, 5000);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home!</Text>
      <Button title="Sign In" onPress={handleSignIn} />
      <Button
              title="Google Sign-In"
              onPress={() => onGoogleButtonPress().then(() => {})}
            />
      <Spinner
        visible={loading}
        textContent={'Loading...'}
        textStyle={{ color: '#FFF' }}
      />
    </View>
  );
}

function SettingsScreen() {

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Settings!</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  useEffect(() => {
    if (Platform.OS === "android") SplashScreen.hide();
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
