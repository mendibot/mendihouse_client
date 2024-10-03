import React, { useEffect, useState } from 'react';
import { View, Text, Alert } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useSocket } from '../context/SocketContext';
import { usePlayerData } from '../context/PlayerDataContext';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';

import KaotikaBackground from '../components/KaotikaBackground';

// -- IMAGES -- //
const backgroundImage = require('../assets/img/backgrounds/QRBackground.png');

const QRContent = ({ QRValue }) => (
  <>
    <QRCode value={QRValue} />
  </>
);

const ErrorContent = () => (
  <Text style={{ color: "black" }}>
    There has been an error reading the 'socketId' value. Please try restarting the application.
  </Text>
);

///////////////////////////////////////////////////////////////////////

const handleNavigateLaboratory = async (navigation, authUser, isInside) => {
  console.log("Proceeding to update inInside");

  try {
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
    console.log('Player updated:', data); // Log the updated player data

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

  useEffect(() => {
    // Ejecuta solo una vez cuando el componente se monta


    if (socket) {
      console.log("Socket connection established");

      socket.on('acoliteScannedResponse', (response) => {
        console.log("Response received on QR screen:", response);

        if (isInside === false) {setIsInside(true)}
        if (isInside === true) {setIsInside(false)}
        
        // Llama a la función para manejar la actualización en la base de datos
        handleNavigateLaboratory(navigation, authUser, isInside); // PATCH isInside TRUE
      });
    }

    // Limpiar el listener cuando el componente se desmonte
    return () => {
      if (socket) {
        socket.off('acoliteScannedResponse');
      }
    };
  }, [socket]);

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

export default QRScreen;

