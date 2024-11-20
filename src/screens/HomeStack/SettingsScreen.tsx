import React from 'react';
import { View, Text, NativeModules } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import ImageButton from '../../components/ImageButton';
import { signOut } from '../../services/AuthService';
import SplashScreen from 'react-native-splash-screen';
import { useAuth } from '../../context/AuthContext';
import { usePlayerData } from '../../context/PlayerDataContext';


// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/SettingsBackground.png');

function SettingsScreen() {

  const { setIsLoggedIn, setAuthUser } = useAuth();
  const { setPlayerData } = usePlayerData();

  const signOutFromYourAccount = () => {
    signOut();
    setIsLoggedIn(false);
    setAuthUser(null);
    setPlayerData(null);
  };

  return (
    <KaotikaBackground source={backgroundImage}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        
        <ImageButton title={"Log Out"} onPress={signOutFromYourAccount}></ImageButton>
      
      </View>
    </KaotikaBackground>
  );
}

export default SettingsScreen;
