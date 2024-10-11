
import React, { useState, useEffect } from 'react';
import { Platform, Image, StyleSheet, ImageBackground, Text, View, TouchableOpacity } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// -- REACT NAVIGATION -- //
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-gesture-handler';

import { scale } from './src/utils/scaling.js';

import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { useLayoutEffect } from 'react';

// -- CONTEXTS -- // 
import {AuthProvider, useAuth} from './src/context/AuthContext';
import {SocketProvider} from './src/context/SocketContext';
import { PlayerDataProvider, usePlayerData } from './src/context/PlayerDataContext';

// -- SCREENS -- // 
// Other screens
import SplashScreen from 'react-native-splash-screen';
import WelcomeScreen from './src/screens/WelcomeScreen';

// HomeStack
import CameraScreen from './src/screens/HomeStack/CameraScreen';
import HomeScreen from './src/screens/HomeStack/HomeScreen';
import QRScreen from './src/screens/HomeStack/QRScreen';
import SettingsScreen from './src/screens/HomeStack/SettingsScreen';
import MortimerScreen from './src/screens/HomeStack/MortimerScreen';

// Player Profile Stack
import PlayerAttributes from './src/screens/HomeStack/PlayerProfileStack/PlayerAttributes';
import PlayerEquipment from './src/screens/HomeStack/PlayerProfileStack/PlayerEquipment';
import PlayerInventory from './src/screens/HomeStack/PlayerProfileStack/PlayerInventory';

// Laboratory Stack
import LabQRScreen from './src/screens/LaboratoryStack/LabQRScreen';
import LaboratoryScreen from './src/screens/LaboratoryStack/LaboratoryScreen';

// Player Profile Stack

// -- CUSTOM COMPONENTS -- //
import KaotikaText from './src/components/KaotikaText';
     
// -- IMAGES -- //
const headerImage = require('./src/assets/img/RockHeader.png');


const Stack = createNativeStackNavigator();
const Tab = createMaterialTopTabNavigator();

export default function App() {
  // Split into App and AppContent to ensure AuthProvider wraps the app 
  // and useAuth() can access the context properly.

  // We use GestureHandlerRootView because, without it, the PlayerProfile stack cannot swipe to any other page in the HomeStack.

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <NavigationContainer theme={NavigationTheme}>
          <PlayerDataProvider>
            <SocketProvider>
              <AppContent />
            </SocketProvider>
          </PlayerDataProvider>
        </NavigationContainer>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

function HomeStack({navigation, route}) {

  const { playerData } = usePlayerData() || {}; 
  const role = playerData?.role;

  useLayoutEffect(() => {
    // Update header title when user changes tab.
    const routeName = getFocusedRouteNameFromRoute(route) ?? 'HOME';
    navigation.setOptions({ headerTitle: routeName.toUpperCase() });
  }, [navigation, route]);

  return (
    <Tab.Navigator 
        tabBar={(props) => <TabBar {...props}/>} // Custom component as header
        initialRouteName="Home"
        tabBarPosition="bottom"
        screenOptions={{
          ...headerStyles,
        }}
      >
      {/* HOME SCREEN */}
      <Tab.Screen name="Home" component={HomeScreen} />

      {/* ISTVAN (QR Scanner) */}
      {role === 'ISTVAN' && (
        <Tab.Screen name="Laboratory Entrance" component={CameraScreen} />
      )}

      {/* ACOLYTE (QR Image) */}
      { role === 'ACOLYTE' && (
        <>
          <Tab.Screen name="Laboratory Entrance" component={QRScreen} />
          <Tab.Screen
            name="Player Profile"
            component={PlayerProfileStack}
          />
        </>
      )}

      {/* MORTIMER (Lab. Player List) */}
      {role === 'MORTIMER' && (
        <Tab.Screen name="Laboratory Acolytes List" component={MortimerScreen} />
      )}

      {/* SETTINGS SCREEN */}
      <Tab.Screen name="Settings" component={SettingsScreen} />
      
    </Tab.Navigator>
  );
}

function PlayerProfileStack() {
  return (
    <Tab.Navigator
      screenOptions={{
        swipeEnabled: false, // Disable swipe between tabs if desired
      }}
      initialRouteName="Attributes"
      tabBar={(props) => <PlayerStackTabBar {...props}/>} // Custom component as header
    >
      <Tab.Screen name="Attributes" component={PlayerAttributes} />
      <Tab.Screen name="Equipment" component={PlayerEquipment} />
      <Tab.Screen name="Inventory" component={PlayerInventory} />
    </Tab.Navigator>
  );
}


function PlayerStackTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.playerStackTabBarContainer}>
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
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: isFocused ? 'red' : 'blue'}}
              key={index}
            >
             <KaotikaText>{label}</KaotikaText>
            </TouchableOpacity>
          );
        })}
      </View>
  );
}

function LabStack({navigation, route}) {

  useLayoutEffect(() => {
    // Update header title when user changes tab.
    const routeName = getFocusedRouteNameFromRoute(route) ?? 'LABORATORY';
    navigation.setOptions({ headerTitle: routeName.toUpperCase() });
  }, [navigation, route]);

  return (
    <Tab.Navigator 
        tabBar={(props) => <TabBar {...props}/>} // Custom component as header
        initialRouteName="Home"
        tabBarPosition="bottom"
        screenOptions={{
          ...headerStyles,
        }}
      >
      {/* LABORATORY */}
      <Tab.Screen name="Laboratory" component={LaboratoryScreen} />

      {/* LABORATORY EXIT */}
      <Tab.Screen name="Laboratory Exit" component={LabQRScreen} />
      
    </Tab.Navigator>
  );
}

const headerStyles = {
  headerTitleStyle: {
    fontFamily: 'kaotika-font-bold',
    fontSize: scale(20),
    color: 'black',
  },
  headerTintColor: 'black',
  headerStyle: {
    backgroundColor: '#150C01',
  },
};

function AppContent() {
  const { isLoggedIn } = useAuth();
  const { playerData } = usePlayerData();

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
        playerData?.isInside ? (
          <Stack.Screen
            name="LabStack"
            component={LabStack}
          />
        ) : (
          <Stack.Screen
            name="HomeStack"
            component={HomeStack}
          />
        )
      ) : (
        <Stack.Screen 
          name="WelcomeScreen"
          component={WelcomeScreen}
          options={{
            headerShown: true,
            headerTitle: 'MENDI HOUSE',
          }}
        />
      )}
    </Stack.Navigator>
  );
}


function TabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.containerTest}>
      <View style={styles.tabBarContainer}>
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
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}
              key={index}
            >
              <Image
                style={[styles.tabBarIcon, isFocused && styles.focusedIcon]}
                source={getTabImage(label)}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const getTabImage = (tabName) => {
  const icons = {
    'Home': require('./src/assets/icons/HouseIcon.png'),
    'Settings': require('./src/assets/icons/SettingsIcon.png'),
    'Laboratory Key': require('./src/assets/icons/LaboratoryIcon.png'),
    'Laboratory Entrance': require('./src/assets/icons/LaboratoryIcon.png'),
    'Laboratory Acolytes List': require('./src/assets/icons/MortimerListIcon.png'),
    'Laboratory': require('./src/assets/icons/LaboratoryIcon.png'),
    'Laboratory Exit': require('./src/assets/icons/HouseIcon.png'),
    
  };
  return icons[tabName];
}

function Header(props) {
  
  // console.log('======= PROPS =======');
  // console.log(props.route);

  const {options} = props;

  const pageTitle = options?.headerTitle ??  '';

  return (
    <View style={styles.headerContainer}>
      <ImageBackground
        style={styles.headerImage}
        source={headerImage}
        resizeMode="repeat"
      >
        <View style={styles.headerView}>
          <KaotikaText style={styles.headerText} bold>{pageTitle}</KaotikaText>
        </View>
      </ImageBackground>
    </View>
  );
}

const NavigationTheme = {
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    // primary: 'dark-orange',
    background: 'gray',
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


const styles = StyleSheet.create({
  playerStackTabBarContainer: {
    width:'100%',
    height: 50,
    flexDirection: 'row'
  },
  headerContainer: {
    width: '100%',
    height: scale(50), // Header fixed height.
    overflow: 'hidden', // Cut height excess
    borderBottomWidth: scale(3), 
    borderBottomColor: '#171717',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 2 }], // Transform the whole container to see the rocks bigger.
  }, 
  headerText: {
    fontSize: scale(10),
    color: 'white',
  },
  headerView: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  tabBarIcon: {
    padding: scale(15),
    width: scale(50),
    height: scale(50),
    opacity: 0.3,
    
  }, 
  focusedIcon: {
    opacity: 1,
  },
  containerTest: {
    // position:'absolute',
    // bottom: 0,
    width:'100%',
    
  },
  tabBarContainer: {
    borderWidth: scale(2),
    borderColor: 'black',
    margin:'auto',
    padding: scale(10),
    backgroundColor: 'rgba(0,0,0,.2)',
    flexDirection: 'row',
    width: '100%',

    shadowColor: 'white',
    shadowOpacity: 0.5,
    shadowOffset: {width: 0, height: 0},
    shadowRadius: scale(5),
    
  },
});
