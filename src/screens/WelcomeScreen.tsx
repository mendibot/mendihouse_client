

import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import { signInWithGoogle } from '../services/AuthService';
import { useAuth } from '../context/AuthContext';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import CustomSpinner from '../components/CustomSpinner';
import { WEB_CLIENT_ID } from '@env'


function WelcomeScreen() {

    const { setAuthUser } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleSignIn = async () => {
        setLoading(true);
        try {
            await signInWithGoogle(setAuthUser);
        } catch (error) {
            console.error('Error on logging in:', error);
        } finally {
            // The spinner will be removed after receiving data from the API.
        }
    };

    useEffect(() => {
        GoogleSignin.configure({
            webClientId:  WEB_CLIENT_ID,
        });
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>{'Welcome to Mendihouse'}</Text>
            <Button title="Sign In With Google" onPress={handleSignIn} />
            <CustomSpinner loading={loading} />
        </View>
    );
}

export default WelcomeScreen;