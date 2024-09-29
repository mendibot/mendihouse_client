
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

  const Tab = createBottomTabNavigator();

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

              <Tab.Screen name="Laboratory (Camera)">
                {props => (
                  <LaboratoryScreen
                    {...props}
                    authUser={authUser}
                    setAuthUser={setAuthUser}
                    isLoggedIn={isLoggedIn}
                    setIsLoggedIn={setIsLoggedIn}
                  />
                )}
              </Tab.Screen>

              <Tab.Screen name="Laboratory (QR)">
                {props => (
                  <QRScreen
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

