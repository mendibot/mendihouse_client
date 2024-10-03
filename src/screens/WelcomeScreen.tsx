

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ImageBackground, Alert } from 'react-native';
import { signInWithGoogle } from '../services/AuthService';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import CustomSpinner from '../components/CustomSpinner';
import { WEB_CLIENT_ID } from '@env'
import ImageButton from '../components/ImageButton';

import { useWindowDimensions } from 'react-native';

// -- CONTEXT -- //
import {useAuth} from '../context/AuthContext';

// -- IMAGES -- //
const backgroundImagePhone = require('../assets/img/LoginBackgroundPhone.png');
const backgroundImageTablet = require('../assets/img/LoginBackgroundTablet.jpg');

// -- CUSTOM HOOKS -- //
import useOrientation from '../hooks/useOrientation';

function autoLogin(setAuthUser)
{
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
    const [loading, setLoading] = useState(false);
    const {isPortrait} = useOrientation();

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
        // autoLogin(setAuthUser);
    }, []);


    return (
        <ImageBackground source={isPortrait ? backgroundImagePhone : backgroundImageTablet } style={styles.backgroundImage}>
            <View style={styles.view}>
                    <ImageButton title="ENTER" onPress={handleSignIn} />
                    <CustomSpinner loading={loading} />
            </View>
        </ImageBackground>
    );
}



const styles = StyleSheet.create({
    backgroundImage: {
        flex:1,
        justifyContent: 'center',
        resizeMode: 'cover',
    }, 
    view: {
        alignItems: 'center',
    }, 
})

export default WelcomeScreen;