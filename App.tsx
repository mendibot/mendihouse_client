
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SplashScreen from 'react-native-splash-screen';
import { Platform } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LaboratoryScreen from './src/screens/CameraScreen';
import QRScreen from './src/screens/QRScreen';
import AcolitoScreen from './src/screens/AcolitoScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import IstvanScreen from './src/screens/IstvanScreen';
import CameraScreen from './src/screens/CameraScreen';
import MortimerScreen from './src/screens/MortimerScreen';
import ListLaboratory from './src/screens/ListLaboratory';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PlayerData from './src/components/PlayerData';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AcoliteStack() {
  return (
    <Stack.Navigator initialRouteName="AcolitoScreen">
      <Stack.Screen name="Acolito" component={AcolitoScreen} />
      <Stack.Screen name="QRScreen" component={QRScreen} />
    </Stack.Navigator>
  );
}

function IstVanStack() {
  return (
    <Stack.Navigator initialRouteName="AcolitoScreen">
      <Stack.Screen name="Istvan" component={IstvanScreen} />
      <Stack.Screen name="CameraScreen" component={CameraScreen} />
    </Stack.Navigator>
  );
}

function MortimerStack() {
  return (
    <Stack.Navigator initialRouteName="MortimerScreen">
      <Stack.Screen name="Mortimer" component={MortimerScreen} />
      <Stack.Screen name="CameraScreen" component={ListLaboratory} />
    </Stack.Navigator>
  );
}



export default function App() {

  const [playerData, setPlayerData] = useState(null);
  const [authUser, setAuthUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [socketId, setSocketId] = useState(null);
  const [role, setRole] = useState(null);
  

  // When the value of authUser is changed the value of isLoggedIn adjusts to the corresponding value.
  useEffect(() => {
    // '!!' is to make sure that the evaluation returns a boolean value.
    setIsLoggedIn(!!(authUser && Object.keys(authUser).length > 0));
  }, [authUser]);

  useEffect(() => {
    if (Platform.OS === 'android') SplashScreen.hide();
  }, []);

    // -------------------------------------- //
  // -  Save player role in AsyncStorage  - //
  // -------------------------------------- //

  // After receiving the data from the player with the role updated, we save it on asyncstorage
  // Depending the role the user will be redirected to different screen.
  // There are 4 different roles for now: Istvan, Acolito, Mortimer, Villano


  async function savePlayerRole(playerRole) {
    try {
      await AsyncStorage.setItem('playerRole', playerRole);
      setRole(playerRole);
    } catch (error) {
      console.error('Failed to save role:', error);
    }
  }


  useEffect(() => {
    async function fetchRoleFromStorage() {
      try {
        const storedRole = await AsyncStorage.getItem('playerRole');
        if (storedRole) {
          setRole(storedRole);
        }
      } catch (error) {
        console.error('Failed to fetch role from storage:', error);
      }
    }

    //Roll fake
    const playerRole = 'Acolito';

    savePlayerRole(playerRole);
    fetchRoleFromStorage();
  }, []);

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <Tab.Navigator>

          {role === 'Acolito' && (
            <Tab.Screen name="Acolite's Home" component={AcoliteStack} />
          )}

          {role === 'Istvan' && (
            <Tab.Screen name="Istvan's Home" component={IstVanStack} />
          )}

          {role === 'Mortimer' && (
            <Tab.Screen name="Mortimer's Home" component={MortimerStack} />
          )}

          <Tab.Screen name="Settings">
            {props => (
              <SettingsScreen
                {...props}
                authUser={authUser}
                setAuthUser={setAuthUser}
                isLoggedIn={isLoggedIn}
                setIsLoggedIn={setIsLoggedIn}
              />
            )}
          </Tab.Screen>



        </Tab.Navigator>
      ) : (
        <WelcomeScreen
          authUser={authUser}
          setAuthUser={setAuthUser}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}
    </NavigationContainer>
  );
}

