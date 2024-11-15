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
  const playersRef = useRef([]);
  const [userLocation, setUserLocation] = useState(null); 
  const { artefacts, setArtefacts } = useArtefats();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const { socket } = useSocket();
  const [artefactPouch, setArtefactPouch] = useState([]);



  useEffect(() => {
    const fetchArtefacts = async () => {
      try {
        setLoadingMessage('Loading artefacts...');
        setLoading(true);
        await getArtefacts(setArtefacts);
      } catch (error) {
        console.error('Error in obtaining artefacts:', error);
        setLoadingMessage('Error when loading artefacts');
      } finally {
        // setLoading(false);
      }
    };

    fetchArtefacts();
  }, [setArtefacts, setLoading, setLoadingMessage]);

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Permiso de Ubicación',
            message: 'La aplicación necesita acceso a tu ubicación para mayor precisión.',
            buttonPositive: 'Aceptar',
            buttonNegative: 'Cancelar',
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

  // Ensure MapView renders only after component mounts
  useEffect(() => {
    const initializeMap = async () => {
      playersRef.current = [];
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) return;

      setLoadingMessage("Loading high-accuracy map...");
    
      // Attempt high-accuracy location with a timeout, then fall back if it takes too long
      Geolocation.getCurrentPosition(
        (position) => {
          setUserLocation(position.coords);
          userLocationRef.current = position.coords;
          setIsMapReady(true);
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
            },
            (fallbackError) => console.error("Low accuracy failed:", fallbackError),
            { enableHighAccuracy: false, timeout: 30000, maximumAge: 20000 }
          );
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 10000 } // Reduced timeout for high accuracy
      );
    };

    initializeMap();

    return () => {
      socket.emit("playerLeft", { email: playerData.email });
    };

  }, []);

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
          setUserLocation({ latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude });
          console.log(playersRef.current);
          
        }
      };
  
    // Listen for player position updates from the server
    socket.on('playerLocationUpdate', handlePlayerLocationUpdate);

    // Listen for server request to send the user's position
    socket.on("orderSendThePosition", ({ requesterId }) => {   
        // Emit current position to the server for the requester
        socket.emit("sendPositions", {
          coordinates: { latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude },
          email: playerData.email,
          avatar: playerData.avatar,
          nickname: playerData.nickname,
          requesterId, // Include the requester's ID in the data
        });
    });

    // Listen for the remove player event from the server
    socket.on("removePlayer", ({ email }) => {
      console.log("Recived removePlayer: ");
      console.log(email);
      console.log(playersRef.current);
      
      
      // Filter out the player from the local playersRef array and automatically deletes it 
      playersRef.current = playersRef.current.filter((player) => player.email !== email);
      setUserLocation({ latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude });
      console.log(playersRef.current);
      
    });
  
    // Cleanup listener on component unmount
    return () => {
      socket.off('playerLocationUpdate', handlePlayerLocationUpdate);
      socket.off("orderSendThePosition");
      socket.off("removePlayer");
    };
  }, [socket]); 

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
  useEffect(() => {
    if (artefacts && artefacts.length > 0) {
      const collectedArtefacts = artefacts.filter(artefact => artefact.collected);
      setArtefactPouch(prevPouch => {
        const newArtefacts = collectedArtefacts.filter(
          artefact => !prevPouch.some(pouchArtefact => pouchArtefact._id === artefact._id)
        );
        const availableSlots = 4 - prevPouch.length;
        const artefactsToAdd = newArtefacts.slice(0, availableSlots);
  
        if (artefactsToAdd.length > 0) {
          console.log("Artefactos añadidos al pouch desde la carga inicial:", artefactsToAdd);
        }
  
        return [...prevPouch, ...artefactsToAdd];
      });
    }
  }, [artefacts]);


  useEffect(() => {
    socket.on('updatedArtefact', ({ artefactId, collected }) => {
      console.log(`Artefact ID: ${artefactId}, Collect: ${collected}`);

      console.log("updatedArtefact recived");
      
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

              console.log("Artefact added at pouch!");         
              return [...prevPouch, collectedArtefact];
            });
          }
        }
        return updatedArtefacts;
      });
     });
     
  }, [socket,setArtefacts]);
  
 
  useEffect(() => {
    if (isMapReady && userLocation && artefacts) {
      setLoading(false);
      // playerData.isInsideSwamp = true
      // also patch that ?

        // Emit initial position to the server for other users
        socket.emit("updatePosition", {
          coordinates: { latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude },
          email: playerData.email,
          avatar: playerData.avatar,
          nickname: playerData.nickname,
          });

        ////////////////////
        //////////////////////WHEN ENTERING ASK OTHER PLAYERS WHO ARE ALREADY INSIDE THE LOCATION. NEED ISINSIDESWAMP????????????

        socket.emit("requestOtherPositions" /*{ socketId: playerData.socketId }*/);

        //wait until the reply???

        // Listen for responses with 'receiveOtherLocation'
        socket.on("receiveOtherLocation", (dataReceived) => {
          console.log("Other Location recieve:");
          console.log(dataReceived);
          
          
          // Check if the player is already in playersRef to avoid duplicates
          const exists = playersRef.current.some(player => player.email === dataReceived.email);
          if (!exists) {
            playersRef.current.push(dataReceived);
          }else{
            setUserLocation({ latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude });
          }
        });

        // Clean up event listener on component unmount
        return () => {
          socket.off("receiveOtherLocation");
        };
    }
  }, [isMapReady, setUserLocation/*, artefacts*/]);


  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  const getArtefactImage = (artefactName) => {
    const image = artefactImages[artefactName];
    return image;
  };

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
            {/* Marcador del usuario */}
       
            <Marker coordinate={{ latitude: userLocationRef.current.latitude, longitude: userLocationRef.current.longitude }} title="You">
              {playerData.avatar ? (
                <Image source={{ uri: playerData.avatar }} style={styles.avatarStyle} />
              ) : (
                <View style={styles.defaultMarkerStyle} />
              )}
            </Marker>


            {/* Marcadores de otros jugadores */}
 
            {playersRef.current.map(player => (
              <Marker
                key={player.email}
                coordinate={player.coordinates}
                title={player.nickname} // Corrected title interpolation
              >
                {player.avatar ? (
                  <Image source={{ uri: player.avatar }} style={styles.avatarStyle} />
                ) : (
                  <View style={styles.defaultMarkerStyle} />
                )}
              </Marker>
            ))}

            {/*Artefacts marker */}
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
                  onPress={() => handleArtefactPress(artefact)}
                />
              ))}
          </MapView>
        )}

        <CenterButton onPress={centerMapOnUserLocation}>
          <FontAwesome name="location-arrow" size={40} color={"white"} />
        </CenterButton>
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

      <IngredientsPouch>
  {artefactPouch.map((artefact, index) => (
    <IngredientContainer key={artefact._id}>
      <Image source={getArtefactImage(artefact.name)} style={styles.ingredientImage} />
    </IngredientContainer>
  ))}
  {/* Renderizar vacíos si hay menos de 4 artefactos */}
  {artefactPouch.length < 4 && Array.from({ length: 4 - artefactPouch.length }).map((_, index) => (
    <IngredientContainer key={`empty-${index}`} />
  ))}
</IngredientsPouch>
    </SafeAreaView>
  );
};

// ---------------------- //
// -----   ESTILOS   ----- //
// ---------------------- //

const MapContainer = styled.View`
  flex: 1;
  position: relative;
`;

/* ---- Botón de centrar ---- */
const CenterButton = styled.TouchableOpacity`
  position: absolute;
  bottom: 30px;
  right: 10px;
  z-index: 1;
  background: ${BLUE_BACKGROUND};
  padding: 10px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 30px;
`;

/* ---- Bolsa de ingredientes ---- */
const IngredientsPouch = styled.View`
  width: 100%;
  height: 15%;
  background: black;
  flex-direction: row;
  padding: 10px;
  justify-content: space-around;
  align-items: center;
`;
const IngredientContainer = styled.View`
  width: 25%;
  height: 100%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  background: ${BLUE_BACKGROUND};
`;

/* ---- Estilos adicionales ----*/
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