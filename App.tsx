
import React, { useState, useEffect, useLayoutEffect } from 'react';
import { Platform, Image, StyleSheet, ImageBackground, Text, View, TouchableOpacity, PermissionsAndroid, ToastAndroid } from 'react-native';
import { getPlayerData } from './src/api/api';
import { io } from 'socket.io-client';
import { SERVER_URL } from '@env';

// -- REACT NATIVE PUSH NOTIFICATIONS -- //
import messaging, { setAPNSToken } from '@react-native-firebase/messaging';
import { navigationRef } from './src/utils/navigationRef';

// -- REACT NAVIGATION -- //
import { NavigationContainer, DefaultTheme, useNavigation } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-gesture-handler';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { scale } from './src/utils/scaling';

// -- CONTEXTS -- // 
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { SocketProvider, useSocket } from './src/context/SocketContext';
import { PlayerDataProvider, usePlayerData } from './src/context/PlayerDataContext';
import LoadingProvider, { useLoading } from './src/context/LoadingContext';
import { useMortimerNotificationContext } from './src/context/MortimerNotification.tsx';
import { HideTabBarProvider, useDisableTabBar } from './src/context/DisableTabBarContext.tsx';
// -- SCREENS -- // 

// HomeStack
import CameraScreen from './src/screens/HomeStack/CameraScreen';
import OldSchoolScreen from './src/screens/HomeStack/OldSchoolScreen';
import AncientHallOfSagesScreen from './src/screens/HomeStack/AncientHallOfSagesScreen.tsx';
import OldSchoolDungeonScreen from './src/screens/HomeStack/OldSchoolDungeonScreen';
import QRScreen from './src/screens/HomeStack/QRScreen';
import SettingsScreen from './src/screens/HomeStack/SettingsScreen';
import LaboratoryAcolytesList from './src/screens/HomeStack/LaboratoryListScreen'
import TowerListScreen from './src/screens/HomeStack/TowerListScreen';
import MapScreen from './src/screens/HomeStack/MapScreen';
import SwampScreen from './src/screens/HomeStack/SwampScreen';
import ObituaryEntranceScreen from './src/screens/HomeStack/ObituaryScreen.tsx';
import InnOfForgotten from './src/screens/HomeStack/InnOfForgottenScreen.tsx'
import CurseScreen from './src/screens/HomeStack/CurseScreen.tsx'
import CureScreen from './src/screens/HomeStack/CureScreen.tsx'
import EthaziumCurseScreen from './src/screens/HomeStack/EthaziumCurseScreen.tsx'
const AlertIcon = require('./src/assets/icons/AlertIcon.png');
const HollowOfLostIcon = require('./src/assets/icons/Hollow_of_Lost.png')


// Player Profile Stack
import PlayerProfileStack from './src/screens/HomeStack/PlayerProfileStack';

// Laboratory Stack
import LabQRScreen from './src/screens/LaboratoryStack/LabQRScreen';
import LaboratoryScreen from './src/screens/LaboratoryStack/LaboratoryScreen';

// Tower Stack
import TowerScreen from './src/screens/TowerStack/TowerScreen';

// Other screens
import SplashScreen from 'react-native-splash-screen';
import WelcomeScreen from './src/screens/WelcomeScreen';

// -- CUSTOM COMPONENTS -- //
import KaotikaText from './src/components/KaotikaText';
import TowerDoorScreen from './src/screens/HomeStack/TowerDoorScreen';
import { ParchmentProvider } from './src/context/ParchmentContext';
import { AngeloCatchProvider } from './src/context/AngeloCatch.tsx';
import { ArtefactsProvider } from './src/context/Artefats';
import { MortimerNotificationProvider } from './src/context/MortimerNotification.tsx';

import DiseasesCurse from './src/components/BlockDiseasdesModal.tsx';
import Tired from './src/components/TiredModal.tsx';

// -- UTILS -- //
import { foregroundPushHandle, backgroundPushHandle, handleNotificationWhenAppIsClosed } from './src/utils/cloudMessaging';
import { savePlayerRole } from './src/utils/player.tsx';
import HollowOfLost from './src/screens/HollowLostScreen.tsx';

import EthaziumCurse from './src/components/EthaziumCourse.tsx';

// -- IMAGES -- //
const rocksImage = require('./src/assets/img/Rocks.png');

const Stack = createNativeStackNavigator();
const Tab = createMaterialTopTabNavigator();
const MapStackNavigator = createNativeStackNavigator();

export default function App() {
  // Split into App and AppContent to ensure AuthProvider wraps the app 
  // and useAuth() can access the context properly.

  return (
    <AuthProvider>
      <HideTabBarProvider>
        <NavigationContainer theme={NavigationTheme} ref={navigationRef}>
          <ArtefactsProvider>
            <ParchmentProvider>
              <AngeloCatchProvider>
                <MortimerNotificationProvider>
                  <PlayerDataProvider>
                    <SocketProvider>
                      <LoadingProvider>
                        <DiseasesCurse />
                        <Tired />
                        <EthaziumCurse />
                        <AppContent />
                      </LoadingProvider>
                    </SocketProvider>
                  </PlayerDataProvider>
                </MortimerNotificationProvider>
              </AngeloCatchProvider>
            </ParchmentProvider>
          </ArtefactsProvider>
        </NavigationContainer>
      </HideTabBarProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const { playerData, setPlayerData } = usePlayerData();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const { isLoggedIn, authUser } = useAuth();
  const { socket, setSocket, socketId, setSocketId } = useSocket();
  const navigation = useNavigation();
  const { setMortimerNotification, enterHallMortimer, setEnterHallMortimer } = useMortimerNotificationContext();

  // ---------------------------- //
  // -  Player Data useEffects  - //
  // ---------------------------- //

  // When isLoggedIn changes, fetch the player data according to the logged email.
  useEffect(() => {
    (async () => {
      try {
        if (authUser && !playerData) {
          await getPlayerData(authUser.email, setPlayerData, setLoading, setLoadingMessage);
        }
      } catch (error) {
        console.log("Error getting playerData :", error);
      }
    })();
  }, [authUser, playerData]);

  // Update the role each time 'playerData' state is changed
  useEffect(() => {
    if (playerData) {

      if (!playerData?.isInsideHall || enterHallMortimer) {
        setLoading(false);
      }

      if (playerData?.role) {
        savePlayerRole(playerData.role);
      }
      if (playerData?.isInsideHall || enterHallMortimer) {
        navigation.navigate('Ancient Hall Of Sages');
      }
    }
  }, [playerData]);


  // -------------------------- //
  // -  Socket.io useEffects  - //
  // -------------------------- //

  useEffect(() => {

    (async () => {
      if (!socket && authUser?.email) {
        const newSocket = io(`${SERVER_URL}`);
        setSocket(newSocket);

        newSocket.on('connection', () => {
          setSocketId(newSocket.id);
          console.log("Connected with socket ID: ", newSocket.id);

          let emailSocketId = {
            socketId: newSocket.id,
            email: authUser.email,
          };

          newSocket.emit('updateSocketId', emailSocketId);
        });

        return () => {
          newSocket.disconnect();
        };
      }
    })();

  }, [authUser, setSocket, setSocketId]);

  useEffect(() => {
    if (socketId) {
      console.log("\n  ======== socketId update on the state ======== ");
      console.log("The new socket id ---> " + socketId + "\n");
    }
  }, [socketId]);

  useEffect(() => {
    console.log("\n  ======== socketId update on the state ======== ");
    console.log("The new socket id ---> " + socketId + "\n");
  }, [socketId]);


  // ------------------------------------ //
  // -  useEffect without dependencies  - //
  // ------------------------------------ //

  useEffect(() => {

    if (Platform.OS === 'android') SplashScreen.hide();

    const handleInitialNotification = async () => {
      // Handle notification when the app is completely closed (cold start)
      const remoteMessage = await messaging().getInitialNotification();

      if (remoteMessage) {
        // When the app is opened via a notification, navigate to the appropriate screen
        await handleNotificationWhenAppIsClosed(remoteMessage, setEnterHallMortimer);
      }
    };

    // Call the function to know the permissions
    requestMessagingPermission();

    messaging().onMessage(async remoteMessage => {
      await foregroundPushHandle(remoteMessage, setMortimerNotification);
    });

    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      await backgroundPushHandle(remoteMessage);
    });

    // Handle notification when the app is completely closed (cold start)
    handleInitialNotification();


  }, []);


  // ------------------------------- //
  // -----  RENDER COMPONENT   ----- //
  // ------------------------------- //

  return (
    <Stack.Navigator
      screenOptions={{
        ...headerStyles,
        header: (props) => <Header {...props} />, // Custom component as header
      }}
    >

      {isLoggedIn ? (
        // Player is inside Laboratory
        playerData?.isInsideLab ? (
          <Stack.Screen
            name="LabStack"
            component={LabStack}
          />
        )
          :
          // Player is inside Tower
          playerData?.isInsideTower ? (
            <Stack.Screen
              name="TowerStack"
              component={TowerStack}
            />
          )
            :
            (
              <Stack.Screen
                name="HomeStack"
                component={HomeStack}
              />
            )
      )
        :
        (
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

// ---------------------- //
// -----   STACKS   ----- //
// ---------------------- //

function HomeStack({ navigation, route }) {

  const { tabBarDisabled } = useDisableTabBar();
  const [isInSwamp, setIsInSwamp] = useState(false);

  const { playerData } = usePlayerData() || {};
  const role = playerData?.role;
  const isBetrayer = playerData?.isBetrayer;

  useLayoutEffect(() => {
    // Update header title when user changes tab.
    const routeName = getFocusedRouteNameFromRoute(route) ?? 'HOME';
    navigation.setOptions({ headerTitle: routeName.toUpperCase() });
  }, [navigation, route]);

  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      initialRouteName={isBetrayer ? "Hollow of Lost" : "Map Stack"}
      tabBarPosition="bottom"
      screenOptions={{
        ...headerStyles,
        headerShown: false,
        swipeEnabled: !isInSwamp && !tabBarDisabled,
      }}
    >

      {/* First Tab - Home */}
      <Tab.Screen
        name="HomeTab"
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('./src/assets/icons/MapIcon.png')}
              style={[styles.tabBarIcon, focused && styles.focusedIcon]}
            />
          ),
        }}
      >
        {props =>
          isBetrayer ? (
            <HollowOfLostStack />
          ) : (
            <MapStack {...props} setIsInSwamp={setIsInSwamp} />
          )
        }
      </Tab.Screen>

      {/* Player Profile */}
      {playerData && (
        <Tab.Screen
          name="Player Profile"
          component={PlayerProfileStack}
        />
      )}

      {/* Settings Screen */}
      <Tab.Screen name="Settings" component={SettingsScreen} />

    </Tab.Navigator>
  );
}

// ------------------------------------- //
// -----  ACOLYTE BETRAYER STACK   ----- //
// ------------------------------------- //

function HollowOfLostStack() {
  return (
    <MapStackNavigator.Navigator initialRouteName="BetrayerHollow">


      <MapStackNavigator.Screen name="Map" component={MapScreen} options={{ headerShown: false }} />

      <MapStackNavigator.Screen
        name="Hollow Lost"
        component={HollowOfLost}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Hollow of Lost</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Swamp"
        component={SwampScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Swamp</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Obituary Entrance"
        component={ObituaryEntranceScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Obituary Entrance</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Old School Dungeon"
        component={OldSchoolDungeonScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Old School Dungeon</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Inn Forgotten"
        component={InnOfForgotten}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Inn of Forgotten</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Laboratory Entrance"
        component={QRScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Laboratory Entrance</KaotikaText>
        }}
      />

      <MapStackNavigator.Screen
        name="Tower Entrance"
        component={TowerDoorScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Tower Entrance</KaotikaText>,
        }}
      />

    </MapStackNavigator.Navigator>
  );
}

// -------------------------------- //
// -----  NO BETRAYER STACK   ----- //
// -------------------------------- //

function MapStack({ route, setIsInSwamp }) {

  const { playerData } = usePlayerData() || {};
  const role = playerData?.role;

  const routeName = getFocusedRouteNameFromRoute(route);

  // Only update `isInSwamp` when `routeName` changes
  useEffect(() => {
    setIsInSwamp(routeName === 'Swamp');
  }, [routeName, setIsInSwamp]);

  return (
    <MapStackNavigator.Navigator initialRouteName={"Old School"}>

      <MapStackNavigator.Screen name="Map" component={MapScreen} options={{ headerShown: false }} />

      <MapStackNavigator.Screen
        name="Old School"
        component={OldSchoolScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Old School</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Swamp"
        component={SwampScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Swamp</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Obituary Entrance"
        component={ObituaryEntranceScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Obituary Entrance</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Old School Dungeon"
        component={OldSchoolDungeonScreen}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Old School Dungeon</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Inn Forgotten"
        component={InnOfForgotten}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Inn of Forgotten</KaotikaText>,
        }}
      />

      <MapStackNavigator.Screen
        name="Hollow Lost"
        component={HollowOfLost}
        options={{
          headerShown: false,
          headerTitle: () => <KaotikaText>Hollow of Lost</KaotikaText>,
        }}
      />

      {role === 'VILLAIN' && (
        <>
          <MapStackNavigator.Screen
            name="Laboratory Entrance"
            component={QRScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Laboratory Entrance</KaotikaText>
            }}
          />

          <MapStackNavigator.Screen
            name="Curse Room"
            component={CurseScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Curse Room</KaotikaText>
            }}
          />
        </>
      )}

      {role === 'ACOLYTE' && (
        <>
          <MapStackNavigator.Screen
            name="Tower Entrance"
            component={TowerDoorScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Tower Entrance</KaotikaText>,
            }}
          />

          <MapStackNavigator.Screen
            name="Laboratory Entrance"
            component={QRScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Laboratory Entrance</KaotikaText>
            }}
          />

        </>
      )}

      {role === 'MORTIMER' && (
        <>
          <MapStackNavigator.Screen
            name="Laboratory Acolytes List"
            component={LaboratoryAcolytesList}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Laboratory Acolytes List</KaotikaText>,
            }}
          />

          <MapStackNavigator.Screen
            name="Tower Acolytes List"
            component={TowerListScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Tower Acolytes List</KaotikaText>
            }}
          />

          <MapStackNavigator.Screen
            name="Cure Room"
            component={CureScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Cure Room</KaotikaText>
            }}
          />

        </>
      )}

      {/* ISTVAN (QR Scanner) */}
      {role === 'ISTVAN' && (
        <>
          <MapStackNavigator.Screen
            name="Laboratory Scanner"
            component={CameraScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Laboratory Scanner</KaotikaText>
            }}
          />

          <MapStackNavigator.Screen
            name="Ethazium Curse Room"
            component={EthaziumCurseScreen}
            options={{
              headerShown: false,
              headerTitle: () => <KaotikaText>Ethazium Curse Room</KaotikaText>
            }}
          />


        </>
      )}


      {/* NOT ISTVAN (Ancient Hall Of Sages) */}
      {role !== 'ISTVAN' && (
        <MapStackNavigator.Screen
          name="Ancient Hall Of Sages"
          component={AncientHallOfSagesScreen}
          options={{
            headerShown: false,
            headerStyle: {
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              color: '#FFFFFF',
            },
            headerTitle: () => <KaotikaText>Ancient Hall Of Sages Screen</KaotikaText>
          }}
        />
      )}


    </MapStackNavigator.Navigator>

  );
}

function LabStack({ navigation, route }) {

  useLayoutEffect(() => {
    // Update header title when user changes tab.
    const routeName = getFocusedRouteNameFromRoute(route) ?? 'LABORATORY';
    navigation.setOptions({ headerTitle: routeName.toUpperCase() });
  }, [navigation, route]);

  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />} // Custom component as header
      initialRouteName="Laboratory"
      tabBarPosition="bottom"
      screenOptions={{
        ...headerStyles,
        swipeEnabled: false,
      }}
    >
      {/* LABORATORY */}
      <Tab.Screen name="Laboratory" component={LaboratoryScreen} />

      {/* LABORATORY EXIT */}
      <Tab.Screen name="Laboratory Exit" component={LabQRScreen} />

    </Tab.Navigator>
  );
}


function TowerStack({ navigation, route }) {

  useLayoutEffect(() => {
    // Update header title when user changes tab.
    const routeName = getFocusedRouteNameFromRoute(route) ?? 'TOWER';
    navigation.setOptions({ headerTitle: routeName.toUpperCase() });
  }, [navigation, route]);

  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />} // Custom component as header
      initialRouteName="Tower Screen"
      tabBarPosition="bottom"
      screenOptions={{
        ...headerStyles,
        swipeEnabled: false,
      }}

    >
      {/* TOWER */}
      <Tab.Screen name="Tower Screen" component={TowerScreen} />

    </Tab.Navigator>
  );
}

// ----------------------- //
// -----   TAB BAR   ----- //
// ----------------------- //

const getRouteName = (route) => {
  if (route.state) {
    // If thte  route has an state, calls recursively.
    return getRouteName(route.state.routes[route.state.index]);
  }
  return route.name;
};


function TabBar({ state, descriptors, navigation }) {

  const { tabBarDisabled } = useDisableTabBar();

  const { playerData } = usePlayerData();
  const { mortimerNotification } = useMortimerNotificationContext();

  const route = state.routes[state.index];

  // Hide Tab bar in certain screens.
  const routeName = getRouteName(route);
  const hideTabBarRoutes = ['Swamp'];

  if (hideTabBarRoutes.includes(routeName)) {
    return null;
  }

  return (
    <View style={[styles.tabBarHeaderContainer, { height: scale(60), borderTopWidth: scale(2), borderTopColor: '#171717' }]}>
      <View
        style={styles.tabBarHeaderImage}
      // source={rocksImage}
      // resizeMode="repeat"
      >
        <View style={styles.tabBarHeaderView}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label = options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name;

            const isFocused = state.index === index;

            const onPress = () => {

              if (!tabBarDisabled) {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              } else {
                ToastAndroid.show("Navigation is disabled until Mortimer validates the artifacts.", ToastAndroid.SHORT);
              }
            }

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
                style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
                key={index}
              >
                <View style={styles.iconContainer}>

                  {mortimerNotification && playerData?.role === "MORTIMER" && (label === 'Map Stack') && (
                    <Image source={AlertIcon} style={styles.alertIcon} />
                  )}
                  <Image
                    style={[styles.tabBarIcon, isFocused && styles.focusedIcon]}
                    source={getTabImage(label)}
                  />

                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}


// ---------------------- //
// -----   HEADER   ----- //
// ---------------------- //

const getActiveRouteName = (state) => {
  let route = state.routes[state.index];
  while (route.state) {
    route = route.state.routes[route.state.index];
  }
  return route.name === 'HomeStack' ? 'Old School' : route.name;
};


function Header({ navigation }) {

  const state = navigation.getState();
  const routeName = getActiveRouteName(state);

  // Hide Header in certain screens.
  const hideTabBarRoutes = ['WelcomeScreen'];

  if (hideTabBarRoutes.includes(routeName)) {
    return null;
  }

  return (
    <View style={[styles.tabBarHeaderContainer, { height: scale(40), borderBottomWidth: scale(2), borderBottomColor: '#171717' }]}>
      <ImageBackground
        style={styles.tabBarHeaderImage}
        source={rocksImage}
        resizeMode="repeat"
      >
        <View style={styles.tabBarHeaderView}>
          <KaotikaText style={styles.headerText} bold>{routeName}</KaotikaText>
        </View>
      </ImageBackground>
    </View>
  );
}



// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //


const getTabImage = (tabName) => {
  const icons = {
    'Home': require('./src/assets/icons/HouseIcon.png'),
    'Settings': require('./src/assets/icons/SettingsIcon.png'),
    'Laboratory Acolytes List': require('./src/assets/icons/PlayerIcon.png'),
    'Laboratory': require('./src/assets/icons/LaboratoryIcon.png'),
    'Laboratory Entrance': require('./src/assets/icons/LaboratoryIcon.png'),
    'Laboratory Exit': require('./src/assets/icons/LaboratoryIcon.png'),
    'Player Profile': require('./src/assets/icons/PlayerIcon.png'),
    'HomeTab': require('./src/assets/icons/MapIcon.png'),
    'Tower Screen': require('./src/assets/icons/TowerIcon.png'),
    'Ancient Hall of Sages Screen': require('./src/assets/icons/TowerIcon.png'),
  };
  return icons[tabName];
}


// Function to know if there are the permissions for the notification
async function requestMessagingPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Cloud Messaging Authorization status:', authStatus);
  }
}


// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //


const NavigationTheme = {
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    background: 'gray',
    text: 'black',
  },
};


const headerStyles = {
  headerTitleStyle: {
    fontFamily: 'kaotika-font-bold',
    fontSize: scale(0),
    color: 'black',
  },
  headerTintColor: 'black',
  headerStyle: {
    backgroundColor: '#150C01',
  },
};


const styles = StyleSheet.create({
  tabBarHeaderContainer: {
    flexDirection: 'row',
    width: '100%',
    overflow: 'hidden', // Cut height excess
  },
  tabBarHeaderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,.4)',
    flexDirection: 'row',
    shadowColor: 'white',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: scale(5),
  },
  headerText: {
    fontSize: scale(20),
  },
  tabBarHeaderView: {
    flexDirection: 'row',

    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  focusedIcon: {
    opacity: 1,
  },
  tabBarIcon: {
    padding: scale(15),
    width: scale(45),
    height: scale(45),
    opacity: 0.5,
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  alertDot: {
    position: 'absolute',
    top: 3,
    right: 0,
    width: 15,
    height: 15,
    borderRadius: 10,
    backgroundColor: 'red',
  },
  alertIcon: {
    width: scale(21),
    height: scale(23),
    marginBottom: scale(-16),
    marginLeft: scale(33),
    resizeMode: 'contain',
    zIndex: 10,
  },

});