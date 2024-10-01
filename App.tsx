
import React, { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// -- CONTEXT -- //
import {AuthProvider, useAuth} from './src/context/AuthContext';
import { PlayerDataProvider, usePlayerData } from './src/context/PlayerDataContext';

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
        <AppContent />
      </PlayerDataProvider>
    </AuthProvider>
  );
}

function HomeStack() {
  //use Context for role
  const { role } = usePlayerData();
  
  return (
    <Tab.Navigator 
        initialRouteName="Home"
        screenOptions={
          headerStyles
        }
      >
      {/* HOME SCREEN */}
      <Tab.Screen name="Home" component={HomeScreen} options={{headerTitle: 'HOME'}} />

      {/* ISTVAN (QR Scanner) */}
      {role === 'ISTVAN' && (
        <Tab.Screen name="Camera" component={CameraScreen} options={{headerTitle: 'CAMERA'}} />
      )}

      {/* ACOLYTE (QR Image) */}
      {role === 'ACOLYTE' && (
        <Tab.Screen name="QR" component={QRScreen}  options={{headerTitle: 'LABORATORY ENTRANCE'}}/>
      )}

      {/* MORTIMER (Lab. Player List) */}
      {role === 'MORTIMER' && (
        <Tab.Screen name="Lab. Player List" component={PlayerListScreen} options={{headerTitle: 'LABORATORY PLAYERS LIST'}} />
      )}

      {/* SETTINGS SCREEN */}
      <Tab.Screen name="Settings" component={SettingsScreen} options={{headerTitle: 'SETTINGS'}} />
      
    </Tab.Navigator>
  );
}


const NavigationTheme = {
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    // primary: 'dark-orange',
    // background: 'rgb(242, 242, 242)',
    // card: 'rgb(255, 255, 255)',
    // text: 'rgb(28, 28, 30)',
    // border: 'rgb(199, 199, 204)',
    // notification: 'rgb(255, 69, 58)',
  },
};

// primary (string): The primary color of the app used to tint various elements. Usually you'll want to use your brand color for this.
// background (string): The color of various backgrounds, such as background color for the screens.
// card (string): The background color of card-like elements, such as headers, tab bars etc.
// text (string): The text color of various elements.
// border (string): The color of borders, e.g. header border, tab bar border etc.
// notification (string): The color of Tab Navigator badge.

const headerStyles = {
  headerTitleStyle: {
    fontFamily: 'kaotika-font-bold',
    fontSize: 20,
    color: 'black',
  },
  headerTintColor: 'black',
  headerStyle: {
    backgroundColor: '#f8f8f8',
  },
};

function AppContent() {

  const { isLoggedIn } = useAuth();
  const [socketId, setSocketId] = useState(null);

  useEffect(() => {
    if (Platform.OS === 'android') SplashScreen.hide();
  }, []);

  return (
      <NavigationContainer theme={NavigationTheme}>
        <Stack.Navigator
           screenOptions={
            headerStyles
          }
        >
          {isLoggedIn ? (
            <>
                <Stack.Screen
                  name="HomeStack"
                  component={HomeStack}
                  options={{headerShown:false}} // Hide header becuase each tab will have each own title
                />
                <Stack.Screen 
                  name="Laboratory"
                  options={{headerTitle: 'LABORATORY'}}
                  component={LaboratoryScreen} />
          </>
          ) : (
            <Stack.Screen 
              name="Login"
              component={WelcomeScreen}
              options={{
                headerTitle: 'MENDI HOUSE',
              }}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    );
}

