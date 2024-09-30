
import React, { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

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

function HomeStack({authUser, setAuthUser, isLoggedIn, setIsLoggedIn, socketId, setSocketId}) {
  let role = "ACOLYTE";
  return (
    <>
    
      <Tab.Navigator initialRouteName="Home">

        {/* HOME SCREEN */}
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

        {/* SETTINGS SCREEN */}
        <Tab.Screen name="Settings" component={SettingsScreen} />

        {/* ISTVAN (QR Scanner) */}
        {role === 'ISTVAN' && (
          <Tab.Screen name="Camera" component={CameraScreen} />
        )}

        {/* ACOLYTE (QR Image) */}
        {role === 'ACOLYTE' && (
          <Tab.Screen name="QR">
              {props => (
                <QRScreen
                  {...props}
                  socketId={'PUT HERE THE SOCKETID'}
                />
              )}
          </Tab.Screen>
        )}

        {/* MORTIMER (Lab. Player List) */}
        {role === 'MORTIMER' && (
          <Tab.Screen name="Lab. Player List" component={PlayerListScreen} />
        )}
      </Tab.Navigator>
    </>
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
           <>
              <Stack.Navigator>
                <Stack.Screen
                  name="HomeStack"
                  options={{ headerShown: false }}
                >
                  {props => (
                    <HomeStack
                      {...props}
                      authUser={authUser}
                      setAuthUser={setAuthUser}
                      isLoggedIn={isLoggedIn}
                      setIsLoggedIn={setIsLoggedIn}
                      socketId={socketId}
                      setSocketId={setSocketId}
                    />
                  )}
                </Stack.Screen>
                <Stack.Screen name="LaboratoryScreen" component={LaboratoryScreen} />
              </Stack.Navigator>
         </>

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

