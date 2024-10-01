import React from 'react';
import { View, Text } from 'react-native';
import KaotikaText from '../components/KaotikaText';

function SettingsScreen() {

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <KaotikaText style={{color:'black'}}>Settings!</KaotikaText>
    </View>
  );
}

export default SettingsScreen;
