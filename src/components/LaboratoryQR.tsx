import { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import QRCodeStyled from 'react-native-qrcode-styled';
import KaotikaText from '../components/KaotikaText';
import { useSocket } from "../context/SocketContext";
import { usePlayerData } from "../context/PlayerDataContext";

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

// Define your styles here
const styles = StyleSheet.create({
    qrContainer: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',  // Black background for contrast
      padding: 0,               // Padding around QR code
      borderRadius: 50,          // Optional: Rounded corners
    },
  });
  