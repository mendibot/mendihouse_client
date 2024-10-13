import { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import QRCodeStyled from 'react-native-qrcode-styled';
import KaotikaText from '../components/KaotikaText';
import { useSocket } from "../context/SocketContext";
import { usePlayerData } from "../context/PlayerDataContext";
import { scale } from '../utils/scaling';

export default function LaboratoryQR()
{
    const { socket, socketId } = useSocket();
    const { playerData, setPlayerData } = usePlayerData();
    const QRContent = playerData.email; 

    useEffect(() => {

        if (socket) {

            socket.on('acolyteScannedResponse', (response) => {
            
            console.log("Response received on QR screen:", response);
            const newPlayerData = response?.playerData;

            if (!newPlayerData) {
                console.log("Data received from the event 'acolyteScannedResponse' has no playerData value");
                return
            }
            
            setPlayerData(newPlayerData);
        });
        }

        // Stop listening to event when the component gets unmounted.
        return () => {
            if (socket) {
                socket.off('acolyteScannedResponse');
            }
        };

    }, [socket]);
    

    return (
        
        QRContent != undefined ? (
            <KaotikaQR QRValue={QRContent} /> 
        ) 
        :
        (
            <KaotikaText>Could not get the email value from player data.</KaotikaText>
        )
    )
}

const KaotikaQR = ({ QRValue }) => (
  <View style={styles.qrContainer}>
      <QRCodeStyled
          data={QRValue}
          padding={scale(20)} // Scaled padding for QR code
          pieceSize={scale(6)} // Scaled piece size for QR code pieces
          pieceBorderRadius={scale(4)} // Scaled border radius for pieces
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
                  borderRadius: [scale(20), scale(20), 0, scale(20)],
              },
              topRight: {
                  borderRadius: [scale(20), scale(20), scale(20)],
              },
              bottomLeft: {
                  borderRadius: [scale(20), 0, scale(20), scale(20)],
              },
          }}
          innerEyesOptions={{
              borderRadius: scale(12),
              scale: 0.85,
          }}
      />
  </View>
);

const styles = StyleSheet.create({
  qrContainer: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',  // Black background for contrast
      padding: scale(10),               // Scaled padding around QR code
      borderRadius: scale(50),          // Scaled border radius for rounded corners
      alignItems: 'center',             // Center the QR code within the container
      justifyContent: 'center',
      margin: scale(20),                // Scaled margin to provide spacing
  },
});
  