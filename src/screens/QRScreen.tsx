import React from 'react';
import { View, Text, Button } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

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
  let socketId = 'REPLCAE BY SOCKET CONTEXT';
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: 'black' }}>Scan the QR Code!</Text>
            {socketId ? <QRContent QRValue={socketId} /> : <ErrorContent />}
        </View>
    );
}

export default QRScreen;
