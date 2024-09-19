import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SplashScreen from 'react-native-splash-screen';
import { Button, Platform, View, Text } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

function HomeScreen() {
  const [loading, setLoading] = useState(false);

  const handleSignIn = () => {
    // Muestra el spinner
    setLoading(true);

    // Simula una solicitud con un retraso de 2 segundos (2000 ms)
    setTimeout(() => {
      // Oculta el spinner después de que se complete la solicitud
      setLoading(false);
      console.log('Sign In button pressed');
    }, 5000);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home!</Text>
      <Button title="Sign In" onPress={handleSignIn} />
      <Spinner
        visible={loading}
        textContent={'Loading...'}
        textStyle={{ color: '#FFF' }}
      />
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Settings!</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  useEffect(() => {
    if (Platform.OS === "android") SplashScreen.hide();
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
