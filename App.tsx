/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth, { firebase } from '@react-native-firebase/auth';

import React, {useEffect, useState} from 'react';
import type {PropsWithChildren} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  Button,
  Alert,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';

type SectionProps = PropsWithChildren<{
  title: string;
}>;

function Section({children, title}: SectionProps): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <View style={styles.sectionContainer}>
      <Text
        style={[
          styles.sectionTitle,
          {
            color: isDarkMode ? Colors.white : Colors.black,
          },
        ]}>
        {title}
      </Text>
      <Text
        style={[
          styles.sectionDescription,
          {
            color: isDarkMode ? Colors.light : Colors.dark,
          },
        ]}>
        {children}
      </Text>
    </View>
  );
}

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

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
        Alert.alert('There was an error logging in', error.message);
      }
    }
  }

  return (


    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        <Header />
        <View
          style={{
            backgroundColor: isDarkMode ? Colors.black : Colors.white,
          }}>

        <Button
              title="Google Sign-In"
              onPress={() => onGoogleButtonPress().then(() => {})}
            />


          <Section title="Step One">
            Edit <Text style={styles.highlight}>App.tsx</Text> to change this
            screen and then come back to see your edits.
          </Section>
          <Section title="See Your Changes">
            <ReloadInstructions />
          </Section>
          <Section title="Debug">
            <DebugInstructions />
          </Section>
          <Section title="Learn More">
            Read the docs to discover what to do next:
          </Section>
          <LearnMoreLinks />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
