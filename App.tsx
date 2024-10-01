
import React, { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// -- CONTEXT -- //
import {AuthProvider, useAuth} from './src/context/AuthContext';
import { PlayerDataProvider } from './src/context/PlayerDataContext';
import {SocketProvider} from './src/context/SocketContext';

// -- SCREENS -- //

// Roles
import CameraScreen from './src/screens/CameraScreen';
import QRScreen from './src/screens/QRScreen';
import PlayerListScreen from './src/screens/PlayerListScreen';

// Inside Lab.
import LaboratoryScreen from './src/screens/LaboratoryScreen';

// Other screens
import SplashScreen from 'react-native-splash-screen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import SettingsScreen from './src/screens/SettingsScreen';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


export default function App() {
  // Split into App and AppContent to ensure AuthProvider wraps the app 
  // and useAuth() can access the context properly.

  return (
    <AuthProvider>
      <PlayerDataProvider>
        <SocketProvider>
        <AppContent />
        </SocketProvider>       
      </PlayerDataProvider>
    </AuthProvider>
  );
}

function HomeStack() {
  let role = "ISTVAN";
  return (
    <Tab.Navigator initialRouteName="Home">

      {/* HOME SCREEN */}
      <Tab.Screen name="Home" component={HomeScreen} />


      {/* ISTVAN (QR Scanner) */}
      {role === 'ISTVAN' && (
        <Tab.Screen name="Camera" component={CameraScreen} />
      )}

      {/* ACOLYTE (QR Image) */}
      {role === 'ACOLYTE' && (
        <Tab.Screen name="QR" component={QRScreen} />
      )}

      {/* MORTIMER (Lab. Player List) */}
      {role === 'MORTIMER' && (
        <Tab.Screen name="Lab. Player List" component={PlayerListScreen} />
      )}

      {/* SETTINGS SCREEN */}
      <Tab.Screen name="Settings" component={SettingsScreen} />
      
    </Tab.Navigator>
  );
}


function AppContent() {

  const { isLoggedIn } = useAuth();


  useEffect(() => {
    if (Platform.OS === 'android') SplashScreen.hide();
  }, []);

  return (
      <NavigationContainer>
        <Stack.Navigator>
          {isLoggedIn ? (
            <>
                <Stack.Screen
                  name="HomeStack"
                  options={{ headerShown: false }}
                  component={HomeStack}
                />
                <Stack.Screen name="Laboratory" component={LaboratoryScreen} />
          </>
          ) : (
            <Stack.Screen name="Login" component={WelcomeScreen}/>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    );
}

