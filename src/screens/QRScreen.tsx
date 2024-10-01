import React from 'react';
import { View, Text, Button } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import socket from './socket';
import { useEffect,useState } from 'react';

// import { useNavigation } from '@react-navigation/native';
// 🡇 Navigate to another page and do not let the user to go back to the previous.

// const navigation = useNavigation();
// <Button
// title='(test) Go to page'
// onPress={() => {
//   navigation.reset({
//       index: 0,
//       routes: [{ name: 'MortimerScreen', /* params */ }],
//     });
// }}
// />

const QRContent = ({QRValue}) => {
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
  const [socketId, setSocketId] = useState(''); 
  const [responseMessage, setResponseMessage] = useState(null); 

  useEffect(() => {
    // Escuchar la conexión del socket
    socket.on('connect', () => {
      console.log('Socket connected with ID:', socket.id);
      setSocketId(socket.id); // Actualiza el socketId cuando se conecta
    });

    socket.on("acoliteScannedResponse", (data) => {
      console.log("Mensaje del servidor:", data.message);
      setResponseMessage(data.message); 
    });


    // Limpieza del evento cuando el componente se desmonte
    return () => {
      socket.off("connect");
      socket.off("acoliteScannedResponse");
    };
  }, []);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: 'black' }}>Scan the QR Code!</Text>
            {socketId ? <QRContent QRValue={socketId} /> : <ErrorContent />}

            {/* Mostrar el mensaje de confirmación del servidor */}
        {responseMessage && (
        <Text style={{ color: 'green', marginTop: 20 }}>
          {responseMessage}
        </Text>
      )}
        </View>
    );
}

export default QRScreen;
