import React from 'react';
import { View, Text } from 'react-native';
import KaotikaText from '../components/KaotikaText';
import KaotikaBackground from '../components/KaotikaBackground';

// -- IMAGES -- //;
const backgroundImage = require('../assets/img/backgrounds/SettingsBackground.png');

function SettingsScreen() {

  return (
    <KaotikaBackground source={backgroundImage}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <KaotikaText>Settings!</KaotikaText>
      </View>
    </KaotikaBackground>
  );
}

export default SettingsScreen;
