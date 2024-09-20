

import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Spinner from 'react-native-loading-spinner-overlay';
import { signInWithGoogle } from '../services/authService';

function HomeScreen() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
        webClientId: '616100535918-1tf34dnt0t810d901rh2pen9kerjolu1.apps.googleusercontent.com',
    });
  }, []);

  useEffect(() => {
    console.log(" ======== RECEIVED USER LOGIN DATA ======== ");
    Object.entries(user).forEach(([key, value]) => {
      console.log(`${key}: ${value}`);
    });
  });

  const handleSignIn = async () => {
    setLoading(true);

    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Error en el inicio de sesión:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home!</Text>
      <Button title="Sign In With Google" onPress={handleSignIn} />
      {loading && <Spinner visible={loading} textContent={'Loading...'} textStyle={{ color: '#FFF' }} />}
    </View>
  );
}

export default HomeScreen;
