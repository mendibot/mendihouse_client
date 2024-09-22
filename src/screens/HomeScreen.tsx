

import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Spinner from 'react-native-loading-spinner-overlay';
import { signInWithGoogle } from '../services/AuthService';
import { useAuth } from '../context/AuthContext';

function HomeScreen() {

  const { authUser, setAuthUser, isLoggedIn, setIsLoggedIn } = useAuth();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
        webClientId: '616100535918-1tf34dnt0t810d901rh2pen9kerjolu1.apps.googleusercontent.com',
    });
  }, []);

  const handleSignIn = async () => {
    // setLoading(true);

    try {
      await signInWithGoogle(setAuthUser);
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
      <Spinner visible={loading} textContent={'Loading...'} textStyle={{ color: '#FFF' }} />
    </View>
  );
}

export default HomeScreen;
