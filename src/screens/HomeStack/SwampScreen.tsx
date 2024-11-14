import React, { useEffect, useState, useRef } from 'react';
import { View, SafeAreaView, StyleSheet, Image } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import styled from 'styled-components/native';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import KaotikaText from '../../components/KaotikaText';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';
import { getArtefacts } from '../../api/api';
import { useArtefats } from '../../context/Artefats';
import { useLoading } from '../../context/LoadingContext';
import { useSocket } from '../../context/SocketContext';
import CustomSpinner from '../../components/CustomSpinner';
import { usePlayerData } from '../../context/PlayerDataContext';
import { PermissionsAndroid } from 'react-native';

const artefactImages = {
  "Aetheris' Skull": require('../../assets/icons/AetherisSkull.png'),
  "Obsidian Heart": require('../../assets/icons/ObsidianHeart.png'),
  "The Heart of Aetherion": require('../../assets/icons/TheHearOfAetherion.png'),
  "The Spider's Fang": require('../../assets/icons/TheSpidersFang.png'),
};

const SwampScreen = ({ navigation }) => {
  const [isMapReady, setIsMapReady] = useState(false);
  const { playerData } = usePlayerData();
  const mapRef = useRef(null);
  const userLocationRef = useRef(null);
  const playersRef = useRef([]);
  const [userLocation, setUserLocation] = useState(null); // User's current location
  const { artefacts, setArtefacts } = useArtefats();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const { socket } = useSocket();

  useEffect(() => {
    const fetchArtefacts = async () => {
      try {
        setLoadingMessage("Loading artefacts...");
        setLoading(true);
        await getArtefacts(setArtefacts);
      } catch (error) {
        console.error("Error in obtaining artefacts:", error);
        setLoadingMessage("Error when loading artefacts");
      } finally {
        // setLoading(false);
      }
    };

    fetchArtefacts();
  }, [setArtefacts, setLoading, setLoadingMessage]);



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

      setLoadingMessage("Loading high-accuracy map...");
    
      // Attempt high-accuracy location with a timeout, then fall back if it takes too long
      Geolocation.getCurrentPosition(
        (position) => {
          setUserLocation(position.coords);
          userLocationRef.current = position.coords;
          setIsMapReady(true);

          // Emit initial position to the server for other users
          socket.emit("updatePosition", {
            coordinates: { latitude: position.coords.latitude, longitude: position.coords.longitude },
            email: playerData.email,
            avatar: playerData.avatar,
            nickname: playerData.nickname
            });
        },
        (error) => {
          console.warn("High-accuracy GPS timed out, using low accuracy:", error);
          setLoadingMessage("Loading low-accuracy map...");
          // Fallback to lower accuracy to get a faster response
          Geolocation.getCurrentPosition(
            (position) => {
              setUserLocation(position.coords);
              userLocationRef.current = position.coords;
              setIsMapReady(true);

              // Emit initial position to the server for other users
              socket.emit("updatePosition", {
                coordinates: { latitude: position.coords.latitude, longitude: position.coords.longitude },
                email: playerData.email,
                avatar: playerData.avatar,
                nickname: playerData.nickname
                });
            },
            (fallbackError) => console.error("Low accuracy failed:", fallbackError),
            { enableHighAccuracy: false, timeout: 30000, maximumAge: 20000 }
          );
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 10000 } // Reduced timeout for high accuracy
      );
    };

    initializeMap();
  }, []);

  // Center map on user's location
  const centerMapOnUserLocation = () => {
    if (userLocation && userLocationRef.current && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: userLocationRef.current.latitude,
        longitude: userLocationRef.current.longitude,
        latitudeDelta: 0.01,  // Zoom level for a closer view
        longitudeDelta: 0.01,
      }, 1000); // 1000 ms for smooth animation
    }
  };

  // Set up geolocation watcher to track position
  useEffect(() => {
    const watchId = Geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        userLocationRef.current = {latitude, longitude};

        // Emit updated position to the server
        socket.emit("updatePosition", {
          coordinates: { latitude, longitude },
          email: playerData.email,
          avatar: playerData.avatar,
          nickname: playerData.nickname
        });
      },
      (error) => {
        console.error('Error getting location:', error);
      },
      { enableHighAccuracy: true, distanceFilter: 5, interval: 5000, timeout: 60000 } //how big need to be the change to trigger
    );

    // Clean up the watcher on unmount
    return () => Geolocation.clearWatch(watchId);
  }, []);


  // Listen for player position updates from the server
  useEffect(() => {
    const handlePlayerLocationUpdate = (updatedPlayerData) => {
      console.log('Updated player location:', updatedPlayerData);

        // Find player by email in the current players array
        const playerIndex = playersRef.current.findIndex(player => player.email === updatedPlayerData.email);
        if (playerIndex !== -1) {
          // Update existing player coordinates
          playersRef.current[playerIndex].coordinates = updatedPlayerData.coordinates;
        } else {
          // Add new player to playersRef
          playersRef.current.push(updatedPlayerData);
        }
      };
  
    // Listen for player position updates from the server
    socket.on('playerLocationUpdate', handlePlayerLocationUpdate);
  
    // Cleanup listener on component unmount
    return () => {
      socket.off('playerLocationUpdate', handlePlayerLocationUpdate);
    };
  }, [socket]);


  const handleReturnButtonPress = () => {
    navigation.navigate("MapScreen");
  };

  useEffect(() => {
    if (isMapReady && userLocation && artefacts) {
      setLoading(false);
    }
  }, [isMapReady, userLocation, artefacts]);


  if (loading) {
    return <CustomSpinner loading={loading} />;
  }
  const getArtefactImage = (artefactName) => {
    return artefactImages[artefactName];
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <MapContainer>
        <ReturnButton onPress={handleReturnButtonPress}>
          <KaotikaText>Return to Map</KaotikaText>
        </ReturnButton>

        {isMapReady && userLocation && (
          <MapView ref={mapRef} style={StyleSheet.absoluteFillObject}
            initialRegion={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          >
            <Marker coordinate={{ latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude }} title="You">
              {playerData.avatar ? (
                <Image source={{ uri: playerData.avatar }} style={styles.avatarStyle} />
              ) : (
                <View style={styles.defaultMarkerStyle} />
              )}
            </Marker>

            {playersRef.current.map(player => (
              <Marker
                key={player.email}
                coordinate={player.coordinates}
                pinColor="red"
              />
            ))}

            {/* Marcadores de Artefactos No Coleccionados */}
            {artefacts
              .filter(artefact => !artefact.collected)
              .map(artefact => (
                <Marker
                  key={artefact._id}
                  coordinate={{
                    latitude: artefact.coordinates.latitude,
                    longitude: artefact.coordinates.longitude,
                  }}
                  title={artefact.name}
                  image={getArtefactImage(artefact.name)}
                />
              ))}
          </MapView>
        )}

        <CenterButton onPress={centerMapOnUserLocation}>
          <FontAwesome name="location-arrow" size={40} color={"white"} />
        </CenterButton>
      </MapContainer>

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

const MapContainer = styled.View`
  flex: 1;
  position: relative;
`;

/* ---- Center button ---- */
const CenterButton = styled.TouchableOpacity`
  position: absolute;
  bottom: 30px; /* Place at bottom */
  right: 10px; /* Align to the right */
  z-index: 1;
  background: ${BLUE_BACKGROUND};
  padding: 10px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 30px; /* Rounded for circular button */
`;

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