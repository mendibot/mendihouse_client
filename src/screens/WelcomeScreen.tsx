

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ImageBackground, Alert } from 'react-native';
import { signInWithGoogle } from '../services/AuthService';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import CustomSpinner from '../components/CustomSpinner';
import { WEB_CLIENT_ID } from '@env'
import ImageButton from '../components/ImageButton';

import KaotikaBackground from '../components/KaotikaBackground';

// -- CONTEXT -- //
import { useAuth } from '../context/AuthContext';
import { useLoading } from '../context/LoadingContext';

// -- IMAGES -- //
const backgroundImage = require('../assets/img/backgrounds/LoginBackground.png');

function WelcomeScreen() {

    const { setAuthUser } = useAuth();
    const { loading, setLoading , setLoadingMessage} = useLoading();
    
    const handleSignIn = async () => {
        setLoadingMessage('Verifying login data...');
        setLoading(true);
        try {
            await signInWithGoogle(setAuthUser);
        } catch (error) {
            console.error('Error on logging in:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {

        GoogleSignin.configure({
            webClientId: WEB_CLIENT_ID,
        });

    }, []);

    if (loading) {
        return <CustomSpinner loading={loading} />;
      }

    return (
        <KaotikaBackground source={backgroundImage}>
            <View style={styles.view}>
                <ImageButton title="ENTER" onPress={handleSignIn} />
            </View>
        </KaotikaBackground>
    );
}

const styles = StyleSheet.create({
    view: {
        alignItems: 'center',
        justifyContent: 'center',

    },
});

export default WelcomeScreen;