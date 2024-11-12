import React, { useEffect, useState } from 'react';
import { View, SafeAreaView, StyleSheet, Image } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';
import { usePlayerData } from '../../context/PlayerDataContext';
import { PermissionsAndroid } from 'react-native';


const SwampScreen = ({ navigation }) => {
  const [isMapReady, setIsMapReady] = useState(false);
  const {playerData} = usePlayerData();
  const [userLocation, setUserLocation] = useState(null); // User's current location
  const [players, setPlayers] = useState([  // Example player locations (replace with actual data)
    { id: 1, latitude: 43.3215, longitude: -1.9855 },  // Player 1
    { id: 2, latitude: 43.3220, longitude: -1.9860 },  // Player 2
  ]);

  // Geolocation.setRNConfiguration(
  //   config: {
  //     skipPermissionRequests: boolean;
  //     authorizationLevel?: 'always' | 'whenInUse' | 'auto';
  //     enableBackgroundLocationUpdates?: boolean;
  //     locationProvider?: 'playServices' | 'android' | 'auto';
  //   }
  // ) => void

  // Request Location Permission
  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'App needs access to your location for better accuracy.',
          buttonPositive: 'OK',       // Add this line to meet the Rationale type requirements
          buttonNegative: 'Cancel',   // Optional: Customize negative button text
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Location permission granted');
        return true;
      } else {
        console.log('Location permission denied');
        return false;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  // Ensure MapView renders only after component mounts
  useEffect(() => {
    const initializeMap = async () => {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) return;

      // Get the user's current location
      Geolocation.getCurrentPosition(
        (position) => {
          setUserLocation(position.coords);
          setIsMapReady(true);
        },
        (error) => console.error("Error getting location: ", error),
        { enableHighAccuracy: true, timeout: 30000, maximumAge: 10000 }
      );
    };

    initializeMap();
  }, []);

  const handleReturnButtonPress = () => {
    navigation.navigate("MapScreen");
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {/* Return button */}
      <ReturnButton onPress={handleReturnButtonPress}>
        <KaotikaText>Return to Map</KaotikaText>
      </ReturnButton>

      {/* Map */}
      {isMapReady && userLocation && (
        <MapView style={styles.mapViewStyle}
          initialRegion={{
            latitude: userLocation.latitude,
            longitude: userLocation.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        >
          {/* User's Location Marker */}
          <Marker coordinate={{ latitude: userLocation.latitude, longitude: userLocation.longitude }} title="You">
            {playerData.avatar ? (
              <Image
                source={{ uri: playerData.avatar }}  // Assuming avatar is a URL or local path
                style={styles.avatarStyle}
              />
            ) : (
              <View style={styles.defaultMarkerStyle} />  // Fallback for missing avatar
            )}
          </Marker>

          {/* Player Location Markers */}
          {players.map(player => (
            <Marker
              key={player.id}
              coordinate={{ latitude: player.latitude, longitude: player.longitude }}
              title={`Player ${player.id}`}
              pinColor="red" // Customize marker color
            />
          ))}
        </MapView>
      )}

      {/* Ingredients Pouch */}
      <IngredientsPouch>
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
      </IngredientsPouch>
    </SafeAreaView>
  );
};

// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

/* ---- Return button ---- */
const ReturnButton = styled.TouchableOpacity`
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  background: ${BLUE_BACKGROUND};
  padding: 8px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 4px;
`;

/* ---- Ingredients Pouch ---- */
const IngredientsPouch = styled.View`
  width: 100%;
  height: 15%;
  background: red;
  flex-direction: row;
`;

const IngredientContainer = styled.View`
  width: 25%;
  height: 100%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  background: ${BLUE_BACKGROUND};
`;

/* ---- Map View ----*/
const styles = StyleSheet.create({
  mapViewStyle: {
    width: "100%",
    height: "85%",
  },
  avatarStyle: {
    width: 40,
    height: 40,
    borderRadius: 20,  // Makes the avatar circular
  },
  defaultMarkerStyle: {
    width: 40,
    height: 40,
    backgroundColor: 'blue',
    borderRadius: 20,  // Circular fallback marker
  },
});

export default SwampScreen;