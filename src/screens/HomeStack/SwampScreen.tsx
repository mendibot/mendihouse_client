import React, { useEffect, useState, useRef } from 'react';
import { View, SafeAreaView, StyleSheet, Image, Modal, TouchableOpacity, Text, Platform, Alert, PermissionsAndroid } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import styled from 'styled-components/native';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import KaotikaText from '../../components/KaotikaText';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';
import { getArtefacts} from '../../../api'; 
import { useArtefats } from '../../context/Artefats';
import { useLoading } from '../../context/LoadingContext';
import CustomSpinner from '../../components/CustomSpinner';
import { usePlayerData } from '../../context/PlayerDataContext';
import { getDistance } from 'geolib';
import { useSocket } from '../../context/SocketContext';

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
  const [userLocation, setUserLocation] = useState(null); 
  const [players, setPlayers] = useState([  // Ejemplo de ubicaciones de jugadores
    { id: 1, latitude: 43.3215, longitude: -1.9855 },  // Jugador 1
    { id: 2, latitude: 43.3220, longitude: -1.9860 },  // Jugador 2
  ]);
  const { artefacts, setArtefacts } = useArtefats();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedArtefact, setSelectedArtefact] = useState(null);
  const {socket} = useSocket();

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
        setLoading(false);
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

  useEffect(() => {
    const initializeMap = async () => {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) return;

      // Obtener la ubicación actual del usuario
      Geolocation.getCurrentPosition(
        (position) => {
          console.log("posicion actual del usuario:");
          console.log(position.coords);
          setUserLocation(position.coords);
          setIsMapReady(true);
        },
        (error) => {
          console.error('Error getting location: ', error);
          console.log('Location Error', 'Unable to fetch your location.');
        },
        { enableHighAccuracy: true, timeout: 30000, maximumAge: 10000 }
      );
    };

    initializeMap();
  }, []);

  const centerMapOnUserLocation = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.01, 
        longitudeDelta: 0.01,
      }, 1000); 
    }
  };

  const handleReturnButtonPress = () => {
    navigation.navigate("MapScreen");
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
    socket.on('updatedArtefact', ({ artefactId, collected }) => {
      console.log(`Artefact ID: ${artefactId}, Collect: ${collected}`);

      console.log("updatedArtefact recived");
      
      setArtefacts(prevArtefacts => prevArtefacts.map(artefact =>
        artefact._id === artefactId ? { ...artefact, collected: collected } : artefact
      ));
     });
     
  }, [socket,setArtefacts]);
 
  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  const getArtefactImage = (artefactName) => {
    const image = artefactImages[artefactName];
    return image;
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <MapContainer>
        <ReturnButton onPress={handleReturnButtonPress}>
          <KaotikaText>Return to Map</KaotikaText>
        </ReturnButton>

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
            showsUserLocation={true}
            showsMyLocationButton={false}
          >
            {/* Marcador del usuario */}
            <Marker
              coordinate={{ latitude: userLocation.latitude, longitude: userLocation.longitude }}
              title="You"
            >
              {playerData.avatar ? (
                <Image source={{ uri: playerData.avatar }} style={styles.avatarStyle} />
              ) : (
                <View style={styles.defaultMarkerStyle} />
              )}
            </Marker>

            {/* Marcadores de otros jugadores */}
            {players.map(player => (
              <Marker
                key={player.id}
                coordinate={{ latitude: player.latitude, longitude: player.longitude }}
                title={`Jugador ${player.id}`}
                pinColor="red"
              />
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
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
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

/* ---- Botón de volver ---- */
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

/* ---- Bolsa de ingredientes ---- */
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
});

export default SwampScreen;
