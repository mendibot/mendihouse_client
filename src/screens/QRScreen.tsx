import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useSocket } from '../context/SocketContext';

import KaotikaText from '../components/KaotikaText';
import KaotikaBackground from '../components/KaotikaBackground';

// -- IMAGES -- //
const backgroundImage = require('../assets/img/backgrounds/QRBackground.png');

const QRContent = ({ QRValue }) => {
  return (
    <>
      <QRCode value={QRValue} />
    </>
  );
};

const ErrorContent = () => (
  <Text style={{ color: "black" }}>
    There has been an error reading the 'socketId' value. Please try restarting the application.
  </Text>
);

function QRScreen() {
  const { socket, socketId, setSocketId } = useSocket();  
  const [responseMessage, setResponseMessage] = useState(null);

  useEffect(() => {
    if (socket) {
      console.log("Entra");
      
        socket.on('acoliteScannedResponse', (response) => {
            console.log("Respuesta recibida en la pantalla QR:", response);
        });
    }
    return () => {
        if (socket) {
            socket.off('acoliteScannedResponse');
        }
    };
}, [socket]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'black' }}>Scan the QR Code!</Text>

      {/* Muestra el código QR si socketId está disponible, de lo contrario, muestra el mensaje de error */}
      {socketId ? <QRContent QRValue={socketId} /> : <ErrorContent />}

      {/* Mostrar el mensaje de confirmación del servidor */}
      {responseMessage && (
        <Text style={{ color: 'green', marginTop: 20 }}>
          {responseMessage}
        </Text>
      )}
    </View>
  );
  let socketId = 'REPLCAE BY SOCKET CONTEXT';
    return (
      <KaotikaBackground source={backgroundImage}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <KaotikaText>Scan the QR Code!</KaotikaText>
            {socketId ? <QRContent QRValue={socketId} /> : <ErrorContent />}
        </View>
      </KaotikaBackground>
    );
}

export default QRScreen;
