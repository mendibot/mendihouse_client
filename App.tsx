
import React, { useState, useEffect } from 'react';
import { Platform, Image, StyleSheet, ImageBackground, Text, View, TouchableOpacity } from 'react-native';

// REACT NAVIGATION
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// CONTEXTS
import {AuthProvider, useAuth} from './src/context/AuthContext';
import {SocketProvider} from './src/context/SocketContext';
import { PlayerDataProvider, usePlayerData } from './src/context/PlayerDataContext';


// SCREENS 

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

// -- CUSTOM HOOKS -- //
import useOrientation from './src/hooks/useOrientation';

// -- CUSTOM COMPONENTS -- //
import KaotikaText from './src/components/KaotikaText';
import { color } from 'react-native-elements/dist/helpers';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


export default function App() {
  // Split into App and AppContent to ensure AuthProvider wraps the app 
  // and useAuth() can access the context properly.

  return (
    <AuthProvider>

      <NavigationContainer theme={NavigationTheme}>
        <PlayerDataProvider>
        <SocketProvider>
          <AppContent />
          </SocketProvider>
        </PlayerDataProvider>
      </NavigationContainer>

    </AuthProvider>
  );
}

function HomeStack() {

  //use Context for role
  // const { role } = usePlayerData();
  const role = 'ISTVAN';
  
  return (
    <Tab.Navigator 
        // tabBar={(props) => <TabBar {...props}/>} // Custom component as header
        initialRouteName="Home"
        screenOptions={{
          ...headerStyles,
          header: (props) => <Header {...props} />, // Custom component as header
        }}
      >
      {/* HOME SCREEN */}
      <Tab.Screen name="Home" component={HomeScreen} options={{headerTitle: 'HOME'}}/>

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
    background: '#f2e5bf',
    // card: 'rgb(255, 255, 255)',
    text: 'black',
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
    backgroundColor: '#150C01',
  },
};

function AppContent() {

  const { isLoggedIn } = useAuth();
  const [socketId, setSocketId] = useState(null);
  const {isPortrait} = useOrientation();

  useEffect(() => {
    if (Platform.OS === 'android') SplashScreen.hide();
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{
        ...headerStyles,
        header: (props) => <Header {...props} />, // Custom component as header
      }}
    >
      {isLoggedIn ? (
        <>
          <Stack.Screen
            name="HomeStack"
            component={HomeStack}
            options={{headerShown:false}} // Hide header becuase each tab will have each own title
          />
          <Stack.Screen 
            name="LaboratoryScreen"
            options={{headerTitle: 'LABORATORY'}}
            component={LaboratoryScreen} />
        </>
      ) : (
        <Stack.Screen 
          name="WelcomeScreen"
          component={WelcomeScreen}
          options={{
            headerShown: isPortrait,
            headerTitle: 'MENDI HOUSE',
          }}
        />
      )}
    </Stack.Navigator>
);
}

function TabBar({ state, descriptors, navigation }) {
  return (
    <View style={[{ flexDirection: 'row' }, styles.tabBarContainer]}>
      <ImageBackground

      style={styles.tabBarImage}
                source={require('./src/assets/img/WoodTabBar.png')}
                resizeMode="repeat"
              >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            key={route.key} // Adding key prop
          >
                <Text style={{color: 'black' }}>{label}</Text>
                {/* <KaotikaText style={{color: isFocused ? '#673ab7' : '#222' }} bold>{label}</KaotikaText> */}
              {/* <View>
              </View> */}
          </TouchableOpacity>
        );
      })}
      </ImageBackground>
    </View>
  );
}

function Header(props) {
  
  const {options} = props;

  const pageTitle = options?.headerTitle ??  '';

  return (
    <View style={styles.headerContainer}>
      <ImageBackground
        style={styles.headerImage}
        source={require('./src/assets/img/RockHeader.png')}
        resizeMode="repeat"
      >
        <View style={styles.headerView}>
          <KaotikaText style={styles.headerText} bold>{pageTitle}</KaotikaText>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    height: 50, // Header fixed height.
    overflow: 'hidden', // Cut height excess
    borderBottomWidth: 3, 
    borderBottomColor: '#171717',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 2 }], // Transform the whole container to see the rocks bigger.
  }, 
  headerText: {
    fontSize: 10,
    color: 'white',
  },
  headerView: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  tabBarImage: {
    width: '100%',
    height: '100%',
  }, 
  tabBarContainer: {
    // width: '100%',
    // height: 50, // Header fixed height.
    // overflow: 'hidden', // Cut height excess
    // borderBottomWidth: 3, 
    // borderBottomColor: '#171717',
  },
});
