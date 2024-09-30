
import React from 'react';
import { View, Text } from 'react-native';

function SettingsScreen({authUser, setAuthUser, isLoggedIn, setIsLoggedIn}) {

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{color:'black'}}>Settings!</Text>
    </View>
  );
}

export default SettingsScreen;
