
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SplashScreen from 'react-native-splash-screen';
import { Platform } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import AuthProvider from './src/context/AuthContext';
import { useAuth } from './src/context/AuthContext';

const Tab = createBottomTabNavigator();

export default function App() {
  // Split into App and AppContent to ensure AuthProvider wraps the app 
  // and useAuth() can access the context properly.
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {

  const { isLoggedIn } = useAuth();

  useEffect(() => {
    if (Platform.OS === 'android') SplashScreen.hide();
    console.log(isLoggedIn);
  }, [isLoggedIn]);

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <Tab.Navigator>
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
      ) : (
        <WelcomeScreen />
      )}
    </NavigationContainer>
  );
}