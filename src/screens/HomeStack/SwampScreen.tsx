import React, { useEffect, useState, useRef } from 'react';
import { View, SafeAreaView, StyleSheet, Image, Modal, TouchableOpacity, Text, Platform, Alert, PermissionsAndroid, LogBox } from 'react-native';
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
import { getDistance } from 'geolib';
import NavigateButton from '../../components/NavigateButton';
import PlayerMarker from '../../components/PlayerMarker';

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
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedArtefact, setSelectedArtefact] = useState(null);
  const userLocationRef = useRef(null);
  const userDataRef = useRef({ ...playerData, coordinates: null });
  const playersRef = useRef([]);
  const [userLocation, setUserLocation] = useState(null); 
  const [players, setPlayers] = useState([]);
  const { artefacts, setArtefacts } = useArtefats();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const { socket } = useSocket();
  const [artefactPouch, setArtefactPouch] = useState([]);

  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //

  /////////////////////////////////////////////////////////

  useEffect(() => {
      
    // Fetch artefacts first
    fetchArtefacts().then(() => {
      // After artefacts are fetched, initialize map and watch position
      initializeMapAndLocation();
    });
  
  }, []); 

  //////////////////////////////////////////////////////

  useEffect(() => {

    // Listen for responses coming from the requestOtherLocations'
    socket.on("receiveOtherLocation", handleReceiveOtherLocation);
  
    // Listen for player position updates from the server
    socket.on('playerLocationUpdate', handlePlayerLocationUpdate);

    // Listen for server request to send the user's position
    socket.on("orderSendThePosition", handleOrderSendThePosition);

    // Listen for the remove player event from the server
    socket.on("removePlayer", handleRemovePlayer);

    // Updates the state of artefacts and artefactPouch
    socket.on('updatedArtefact', handleUpdatedArtefact);
  
    // Cleanup listener on component unmount
    return () => {
      socket.off('receiveOtherLocation');
      socket.off('playerLocationUpdate');
      socket.off("orderSendThePosition");
      socket.off("removePlayer");
      socket.off('updatedArtefact');
    };
  }, [socket]); 


  ///////////////////////////////////////////////////////

  // Update the pouch when artefacts change
  useEffect(() => {
    if (artefacts && artefacts.length > 0) {
      setArtefactPouch(prevPouch => updateArtefactPouch(artefacts, prevPouch));
    }
  }, [artefacts]); 

  ///////////////////////////////////////////////////////

  // ------------------------------------------- //
  // --------------   FUNCTIONS   -------------- //
  // ------------------------------------------- //

  // ---------------------------- //
  // -----  MAP FUNCTIONS   ----- //
  // ---------------------------- //

  const initializeMapAndLocation = async () => {
    // Initialize the map after fetching artefacts
    await initializeMap();
    
    // Once map is initialized, start watching position
    const watchId = startWatchingPosition();

    // Cleanup on unmount
    return () => {
      socket.emit("playerLeft", { email: playerData.email });
      Geolocation.clearWatch(watchId);
    };
  };

  const initializeMap = async () => {
    // playersRef.current = [];
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) return;

    setLoadingMessage("Loading high-accuracy map...");
  
    // Attempt high-accuracy location with a timeout, then fall back if it takes too long
    Geolocation.getCurrentPosition(
      (position) => {
        setUserLocation(position.coords);
        userLocationRef.current = position.coords;
        userDataRef.current = {
          ...userDataRef.current, 
          coordinates: {latitude: position.coords.latitude, longitude: position.coords.longitude},
        };
        setIsMapReady(true);
        emitInitials();
        setLoading(false);
      },
      (error) => {
        console.warn("High-accuracy GPS timed out, using low accuracy:", error);
        setLoadingMessage("Loading low-accuracy map...");
        // Fallback to lower accuracy to get a faster response
        Geolocation.getCurrentPosition(
          (position) => {
            setUserLocation(position.coords);
            userLocationRef.current = position.coords;
            userDataRef.current = {
              ...userDataRef.current, 
              coordinates: {latitude: position.coords.latitude, longitude: position.coords.longitude},
            };
            setIsMapReady(true);
            emitInitials();
            setLoading(false);
          },
          (fallbackError) => console.error("Low accuracy failed:", fallbackError),
          { enableHighAccuracy: false, timeout: 30000, maximumAge: 20000 }
        );
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 10000 } // Reduced timeout for high accuracy
    );
  };


  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location permission',
            message: 'The app needs your location permission for greater certainty.',
            buttonPositive: 'Accept',
            buttonNegative: 'Cancel',
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Location permission granted');
          return true;
        } else {
          console.log('Location permission denied');
          console.log(
            'Permission Denied',
            'Location permission is required to use this feature.'
          );
          return false;
        }
      } else {
 
        return true;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const startWatchingPosition = () => {
    return Geolocation.watchPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            setUserLocation(position.coords);
            userLocationRef.current = { latitude, longitude };
            userDataRef.current = {
              ...userDataRef.current, 
              coordinates: {latitude: position.coords.latitude, longitude: position.coords.longitude},
            };

            // Emit updated position to the server
            socket.emit("updatePosition", {
                coordinates: { latitude, longitude },
                email: playerData.email,
                avatar: playerData.avatar,
                nickname: playerData.nickname,
            });
        },
        (error) => {
            console.error('Error getting location:', error);
        },
        { enableHighAccuracy: true, distanceFilter: 5, interval: 5000, timeout: 60000 }
    );
  };

  const centerMapOnUserLocation = () => {
    if (userLocation && userLocationRef.current && mapRef.current) {
      mapRef.current.animateToRegion({

        latitude: userLocationRef.current.latitude,
        longitude: userLocationRef.current.longitude,
        latitudeDelta: 0.01,  // Zoom level for a closer view
        longitudeDelta: 0.01,
      }, 1000); 
    }
  };

  const handlePlayerLocationUpdate = (updatedPlayerData) => {
    console.log('Updated player location:', updatedPlayerData);
    setPlayers(prevPlayers => {
      // Find player by email in the current players array
      const playerIndex = prevPlayers.findIndex(player => player.email === updatedPlayerData.email);
  
      if (playerIndex !== -1) {
        // Update existing player coordinates
        const updatedPlayers = [...prevPlayers];
        updatedPlayers[playerIndex].coordinates = updatedPlayerData.coordinates;
        return updatedPlayers;
      } else {
        // Add new player to the players array
        return [...prevPlayers, updatedPlayerData];
      }
    });
  };

  // Function to handle removing a player
  const handleRemovePlayer = ({ email }) => {
    setPlayers(prevPlayers => prevPlayers.filter(player => player.email !== email));
  };


  // --------------------------------- //
  // -----  ARTEFACT FUNCTIONS   ----- //
  // --------------------------------- //


  const fetchArtefacts = async () => {
    try {
      setLoadingMessage('Loading artefacts...');
      setLoading(true);
      await getArtefacts(setArtefacts); // Fetch artefacts and update the state
    } catch (error) {
      console.error('Error in obtaining artefacts:', error);
      setLoadingMessage('Error when loading artefacts');
    }
  };

  const handleArtefactPress = (artefact) => {
    if (!userLocation) {
      console.log('Location not available', 'Your current location is not available.');
      return;
    }

    const distance = getDistance(
      { latitude: userLocation.latitude, longitude: userLocation.longitude },
      { latitude: artefact.coordinates.latitude, longitude: artefact.coordinates.longitude }
    );

    if (distance <= 10000) {
      setSelectedArtefact(artefact);
      setModalVisible(true);
    } else {
      console.log('Too Far Away', 'You need to be within 1 meter to pick up this artefact.');
    }
  };

  const handleUpdatedArtefact = ({ artefactId, collected }) => {
    console.log(`Artefact ID: ${artefactId}, Collect: ${collected}`);
    console.log("updatedArtefact received");
  
    setArtefacts(prevArtefacts => {
      const updatedArtefacts = prevArtefacts.map(artefact =>
        artefact._id === artefactId ? { ...artefact, collected: collected } : artefact
      );
  
      if (collected) {
        const collectedArtefact = updatedArtefacts.find(a => a._id === artefactId);
        console.log(collectedArtefact);
  
        if (collectedArtefact) {
          setArtefactPouch(prevPouch => {
            if (prevPouch.find(a => a._id === artefactId)) {
              return prevPouch;
            }
            if (prevPouch.length >= 4) {
              console.log('Pouch Full', 'Your artefact pouch is full.');
              return prevPouch;
            }
  
            console.log("Artefact added to pouch!");
            return [...prevPouch, collectedArtefact];
          });
        }
      }
  
      return updatedArtefacts;
    });
  };

  const updateArtefactPouch = (artefacts, prevPouch) => {
    const collectedArtefacts = artefacts.filter(artefact => artefact.collected);
    
    const newArtefacts = collectedArtefacts.filter(
      artefact => !prevPouch.some(pouchArtefact => pouchArtefact._id === artefact._id)
    );
  
    const availableSlots = 4 - prevPouch.length;
    const artefactsToAdd = newArtefacts.slice(0, availableSlots);
  
    if (artefactsToAdd.length > 0) {
      console.log("Artefactos añadidos al pouch desde la carga inicial:", artefactsToAdd);
    }
  
    return [...prevPouch, ...artefactsToAdd];
  };
  

  const getArtefactImage = (artefactName) => {
    const image = artefactImages[artefactName];
    return image;
  };


  // ---------------------------------- //
  // -----  SOCKET.IO FUNCTIONS   ----- //
  // ---------------------------------- //


  const emitInitials = () => {

    // Emit initial position to the server for other users
    socket.emit("updatePosition", {
      coordinates: { latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude },
      email: playerData.email,
      avatar: playerData.avatar,
      nickname: playerData.nickname,
      });

    socket.emit("requestOtherPositions");
  }


  // Function to handle sending the user's position
  const handleOrderSendThePosition = ({ requesterId }) => {
    // Emit current position to the server for the requester
    socket.emit("sendPositions", {
        coordinates: {
            latitude: userLocationRef.current.latitude,
            longitude: userLocationRef.current.longitude
        },
        email: playerData.email,
        avatar: playerData.avatar,
        nickname: playerData.nickname,
        role: playerData.role,
        requesterId // Include the requester's ID in the data
    });
  };

  // Function to handle receiving other players' locations
  const handleReceiveOtherLocation = (dataReceived) => {
    console.log("Other Location received:");
    console.log(dataReceived);

    setPlayers(prevPlayers => {
      const exists = prevPlayers.some(player => player.email === dataReceived.email);
      if (!exists) {
        return [...prevPlayers, dataReceived]; // Add new player to the array
      }
      return prevPlayers; // Return the array unchanged if player already exists
    });
  };

  const handlePickUpArtefact = async () => {
    if (!selectedArtefact) return;
    try {
  
      console.log("Selected artefact id: ", selectedArtefact._id);
      if (socket) {
        socket.emit('collectArtefact', {
          artefactId: selectedArtefact._id,
          collected: true,
        });

        console.log('Emitted collectArtefact event');
      }
  
      setModalVisible(false);
      setSelectedArtefact(null);
     
    } catch (error) {
      console.error('Error collecting artefact:', error);
      console.log('Error', 'There was a problem picking up the artefact.');
    } 
  };

  // -------------------- //
  // -----   BODY   ----- //
  // -------------------- //

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavigateButton label='Return to Map' screenName='Map'  />
      <MapContainer>
        {isMapReady && userLocation && (
         <MapView
         ref={mapRef}
         style={StyleSheet.absoluteFillObject}
         initialRegion={{
           latitude: userLocation.latitude,
           longitude: userLocation.longitude,
           latitudeDelta: 0.0922,
           longitudeDelta: 0.0421,
         }}
         showsUserLocation={false}
         showsMyLocationButton={false}
       >

        {/* Current Player Marker */}
        {playerData?.role === "ACOLYTE" && (
          <PlayerMarker player={userDataRef.current} />
        )}

        {/* Player Markers */}
        {players && players.length > 0 &&
          players.map(player => (
            player?.role === "ACOLYTE" && (
              <PlayerMarker key={`player-${player.email}`} player={player} />
            )
          ))
        }

        {/* Artefacts marker (Only visible for Acolytes and Mortimer ) */}
         {["ACOLYTE", "MORTIMER"].includes(playerData?.role) && (
          artefacts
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
               onPress={() => handleArtefactPress(artefact)}
             />
            )))}
       </MapView>
      )}

      {playerData?.role === "ACOLYTE" && (
        <CenterButton onPress={centerMapOnUserLocation}>
          <FontAwesome name="location-arrow" size={40} color={"white"} />
        </CenterButton>
      )}

    </MapContainer>

    {/* Modal to confirm artefact pickup */}
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(false);
      }}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalView}>
        {selectedArtefact && (
            <KaotikaText style={styles.modalText}>
              Do you want to pick up {selectedArtefact.name}?
            </KaotikaText>
          )}
          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.button, styles.buttonYes]}
              onPress={handlePickUpArtefact}
            >
              <KaotikaText style={styles.buttonText}>Yes</KaotikaText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonNo]}
              onPress={() => setModalVisible(false)}
            >
              <KaotikaText style={styles.buttonText}>No</KaotikaText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>

    {playerData?.role === "ACOLYTE" && (
      <ArtifactsPouch>
        {artefactPouch.map((artefact, index) => (
          <ArtifactsContainer key={artefact._id}>
            <ArtifactImage source={getArtefactImage(artefact.name)} />
          </ArtifactsContainer>
        ))}

        {/* Render the empty slots */}
        {artefactPouch.length < 4 && Array.from({ length: 4 - artefactPouch.length }).map((_, index) => (
          <ArtifactsContainer key={`empty-${index}`}>
            <ArtifactImage source={require('../../assets/img/InterrogationSign.png')} />
          </ArtifactsContainer>
        ))}

      </ArtifactsPouch>
    )}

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

/* ---- Button to center map ---- */
const CenterButton = styled.TouchableOpacity`
  position: absolute;
  bottom: 69px;
  right: 10px;
  z-index: 1;
  background: ${BLUE_BACKGROUND};
  padding: 10px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 30px;
`;

/* ---- Ingredients pouch ---- */
const ArtifactsPouch = styled.View`
  width: 100%;
  height: 15%;
  background: black;
  flex-direction: row;
  padding: 10px;
  justify-content: space-around;
  align-items: center;
`;
const ArtifactsContainer = styled.View`
  width: 25%;
  height: 100%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  background: ${BLUE_BACKGROUND};
`;

const ArtifactImage = styled.Image`
  width: 80%;
  resizeMode: contain;
`

/* ---- Additional styles ----*/
const styles = StyleSheet.create({
  mapViewStyle: {
    width: "100%",
    height: "85%",
  },
  avatarStyle: {
    width: 40,
    height: 40,
    borderRadius: 20,  
  },
  defaultMarkerStyle: {
    width: 40,
    height: 40,
    backgroundColor: 'blue',
    borderRadius: 20,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: 'black',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalText: {
    fontSize: 18,
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 25,
    color: 'white',
  },
  modalButtons: {
    flexDirection: 'row',
  },
  button: {
    marginHorizontal: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonYes: {
    backgroundColor: 'green',
  },
  buttonNo: {
    backgroundColor: 'red',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  ingredientImage: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
});

export default SwampScreen;