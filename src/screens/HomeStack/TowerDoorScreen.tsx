import React from 'react';
import { View, Text, NativeModules } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import ImageButton from '../../components/ImageButton';
import { signOut } from '../../services/AuthService';
import SplashScreen from 'react-native-splash-screen';



// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/TowerEntranceScreen.png');

function TowerDoorScreen() {

  return (
    <KaotikaBackground source={backgroundImage}>
      <KaotikaText>Put the card in the tower scanner.</KaotikaText>
    </KaotikaBackground>
  );
}

export default TowerDoorScreen;
