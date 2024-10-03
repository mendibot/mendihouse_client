import React from 'react';
import { View, Text, Button } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import KaotikaText from '../components/KaotikaText';
import KaotikaBackground from '../components/KaotikaBackground';

// -- IMAGES -- //
const backgroundImage = require('../assets/img/backgrounds/QRBackground.png');

const QRContent = ({QRValue}) => {
  return (
      <>
        <QRCode value={QRValue} />
      </>
    );
  };

const ErrorContent = () => (
    <KaotikaText style={{ color: "black" }}>
        There has been an error reading the 'socketId' value. Please try restarting the application.
    </KaotikaText>
);

function QRScreen() {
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
