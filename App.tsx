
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

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AcolitoStack() {
  return (
    <Stack.Navigator initialRouteName="AcolitoScreen">
    <Stack.Screen name="AcolitoScreen" component={AcolitoScreen}/>
    <Stack.Screen name="QRScreen" component={QRScreen} />
  </Stack.Navigator>
  );
}

function IstVanStack() {
  return (
    <Stack.Navigator initialRouteName="AcolitoScreen">
    <Stack.Screen name="IstvanScreen" component={IstvanScreen} />
    <Stack.Screen name="CameraScreen" component={CameraScreen} />
  </Stack.Navigator>
  );
}

 

  export default function App() {

    const [authUser, setAuthUser] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [socketId, setSocketId] = useState(null);

    // When the value of authUser is changed the value of isLoggedIn adjusts to the corresponding value.
    useEffect(() => {
      // '!!' is to make sure that the evaluation returns a boolean value.
      setIsLoggedIn(!!(authUser && Object.keys(authUser).length > 0));
    }, [authUser]);

    useEffect(() => {
      if (Platform.OS === 'android') SplashScreen.hide();
    }, []);

    return (
        <NavigationContainer>
          {isLoggedIn ? (
            <Tab.Navigator>

              <Tab.Screen name="Home">
                {props => (
                  <HomeScreen
                    {...props}
                    authUser={authUser}
                    setAuthUser={setAuthUser}
                    isLoggedIn={isLoggedIn}
                    setIsLoggedIn={setIsLoggedIn}
                    socketId={socketId}
                    setSocketId={setSocketId}
                  />
                )}
              </Tab.Screen>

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

              {/* Roll acolito */}
              <Tab.Screen name="Acolito" component={AcolitoStack} />

              {/* Rol Istvan */}
              <Tab.Screen name="Istvan" component={IstVanStack} />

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

