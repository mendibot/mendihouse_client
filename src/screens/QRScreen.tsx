import React, { useEffect, useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useSocket } from '../context/SocketContext';
import { usePlayerData } from '../context/PlayerDataContext';
import { useAuth } from '../context/AuthContext';
import QRCodeStyled from 'react-native-qrcode-styled';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import KaotikaBackground from '../components/KaotikaBackground';

// -- IMAGES -- //
const backgroundImage = require('../assets/img/backgrounds/QRBackground.png');

const QRContent = ({ QRValue }) => (
  <View style={styles.qrContainer}>
  <QRCodeStyled
    data={QRValue} // QRValue to be passed here
    padding={20}
    pieceSize={6}
    pieceBorderRadius={4}
    gradient={{
      type: 'radial',
      options: {
        center: [0.5, 0.5],
        radius: [1, 1],
        colors: ['#ff7bc6', '#0f0080'],
        locations: [0, 1],
      },
    }}
    outerEyesOptions={{
      topLeft: {
        borderRadius: [20, 20, 0, 20],
      },
      topRight: {
        borderRadius: [20, 20, 20],
      },
      bottomLeft: {
        borderRadius: [20, 0, 20, 20],
      },
    }}
    innerEyesOptions={{
      borderRadius: 12,
      scale: 0.85,
    }}
  />
</View>
);

const ErrorContent = () => (
  <Text style={{ color: "black" }}>
    There has been an error reading the 'socketId' value. Please try restarting the application.
  </Text>
);

///////////////////////////////////////////////////////////////////////

const handleNavigateLaboratory = async (navigation, authUser, setIsInside, isInside) => {
  
  console.log("Proceeding to update inInside");

  // if (isInside === false) {isInside = true; setIsInside(true);}
  // setIsInside(!isInside);

  try {
    console.log(isInside);
    const playerData = {
      email: authUser.email,
      isInside: isInside // Set isInside value
    };

    // Call the API to update isInside in MongoDB
    const response = await fetch(`https://mendihouse-server.onrender.com/api/players`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(playerData), // Set isInside
    });

    if (!response.ok) {
      throw new Error('Failed to update the player status in MongoDB.');
    }

    const data = await response.json();
    // console.log('Player updated:', data); // Log the updated player data

    if (isInside === true) { navigation.navigate('LaboratoryScreen')}; // Navigate to Laboratory
    if (isInside === false) { navigation.navigate('HomeStack')}; // Navigate to Home

  } catch (error) {
    console.error('Error updating player:', error);
    Alert.alert('Error', error.message); // Show error message to user
  }
};

////////////////////////////////////////////////////////////////////////////

function QRScreen() {
  
  const navigation = useNavigation();  // Instancia de navegación
  const { socket, socketId } = useSocket();
  const { authUser } = useAuth(); // Obtén authUser de contexto
  const { isInside, setIsInside } = usePlayerData();  // Obtén setIsInside del contexto  
  const [responseMessage, setResponseMessage] = useState(null);

  useFocusEffect(
    React.useCallback(() => {
      console.log("ENTRA A QR INITIAL");
      
      return () => {
      };
    }, [])
  );

  
  useEffect(() => {
    // Ejecuta solo una vez cuando el componente se monta


    if (socket) {
      console.log("Socket connection established");
      console.log(socket);

      socket.on('acoliteScannedResponse', (response) => {
        console.log("Response received on QR screen:", response);

        // if (isInside === false) {setIsInside(true)}
        // if (isInside === true) {setIsInside(false)}
        setIsInside(!isInside);
        
        // Llama a la función para manejar la actualización en la base de datos
        // handleNavigateLaboratory(navigation, authUser, setIsInside, isInside); // PATCH isInside TRUE
      });
    }

    // Limpiar el listener cuando el componente se desmonte
    return () => {
      if (socket) {
        // socket.off('acoliteScannedResponse');
      }
    };
  }, [socket]);

  useEffect(()=> {
    async function aaa() {
      await handleNavigateLaboratory(navigation, authUser, setIsInside, isInside);
    }
    aaa();
  }, [isInside]);

  return (
    <KaotikaBackground source={backgroundImage}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>

        {/* Muestra el código QR si socketId está disponible, de lo contrario, muestra el mensaje de error */}
        {socketId ? <QRContent QRValue={socketId} /> : <ErrorContent />}

        {/* Mostrar el mensaje de confirmación del servidor */}
        {responseMessage && (
          <Text style={{ color: 'green', marginTop: 20 }}>
            {responseMessage}
          </Text>
        )}
      </View>
    </KaotikaBackground>
  );
}

// Define your styles here
const styles = StyleSheet.create({
  qrContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',  // Black background for contrast
    padding: 0,               // Padding around QR code
    borderRadius: 50,          // Optional: Rounded corners
  },
});

export default QRScreen;

