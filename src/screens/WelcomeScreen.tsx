

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ImageBackground, Alert } from 'react-native';
import { signInWithGoogle } from '../services/AuthService';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import CustomSpinner from '../components/CustomSpinner';
import { WEB_CLIENT_ID } from '@env'
import ImageButton from '../components/ImageButton';

import KaotikaBackground from '../components/KaotikaBackground';
import { usePlayerData } from '../context/PlayerDataContext';
import { useWindowDimensions } from 'react-native';

// -- CONTEXT -- //
import { useAuth } from '../context/AuthContext';
import { useLoading } from '../context/LoadingContext';

// -- IMAGES -- //
const backgroundImage = require('../assets/img/backgrounds/LoginBackground.png');

// -- CUSTOM HOOKS -- //
import useOrientation from '../hooks/useOrientation';

function autoLogin(setAuthUser) {
    setAuthUser({
        name: 'JULEN IZETA BALENTZIAGA',
        picture: 'https://lh3.googleusercontent.com/a/ACg8ocJDpGZXYH-cugKGTQv9M9s_Rdxs_z3ZqIm-_P95xr5vB-w58Q=s96-c',
        iss: 'https://securetoken.google.com/mendihouse-6a3c5',
        aud: 'mendihouse-6a3c5',
        auth_time: 1727252629,
        user_id: 'Ib21nPuEuyTVd8TyxPyI4JSAJXC3',
        sub: 'Ib21nPuEuyTVd8TyxPyI4JSAJXC3',
        iat: 1727252629,
        exp: 1727256229,
        email: 'julen.izeta@ikasle.aeg.eus',
        email_verified: true,
        firebase: {
            identities: { 'google.com': [Array], email: [Array] },
            sign_in_provider: 'google.com'
        },
        uid: 'Ib21nPuEuyTVd8TyxPyI4JSAJXC3'
    });
}

function WelcomeScreen() {

    const { authUser, setAuthUser, isLoggedIn, setIsLoggedIn } = useAuth();
    const { loading, setLoading } = useLoading();
    const { isPortrait } = useOrientation();
    const { playerData } = usePlayerData();
    const handleSignIn = async () => {
        setLoading(true);
        try {
            await signInWithGoogle(setAuthUser);
        } catch (error) {
            console.error('Error on logging in:', error);
        } finally {
            //setLoading(false);
        }
    };

    useEffect(() => {

        GoogleSignin.configure({
            webClientId: WEB_CLIENT_ID,
        });
        // autoLogin(setAuthUser);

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