import React, {useEffect, useState} from 'react';
import { View, Text, NativeModules, Button, Image, StyleSheet, TouchableOpacity} from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useSocket } from '../../context/SocketContext';
import { usePlayerData } from '../../context/PlayerDataContext';
import { scale } from '../../utils/scaling';
import ParchmentDisplay from '../../components/Parchment';

// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/TowerBackground.png');
const iconParchment = require('../../assets/img/blurred_parchment.png')

function TowerDoorScreen() {

  const { socket, socketId } = useSocket();
  const { setPlayerData } = usePlayerData();
  const [isParchmentVisible, setParchmentVisible] = useState(false);

  useEffect(() => {

    if (socket) {

        socket.on('toggleInsideTower', (response) => {
        
        console.log("Response received on Tower Door Screen:", response);
        const newPlayerData = response?.playerData;

        if (!newPlayerData) {
            console.log("Data received from the event 'toggleInsideTower' has no playerData value");
            return
        }
        
        setPlayerData(newPlayerData);
    });
    }

    // Stop listening to event when the component gets unmounted.
    return () => {
      if (socket) {
        socket.off('toggleInsideTower');
      }
    };

  }, [socket]);

  const handleDecode = () => {
    // Add decode logic here
    console.log("Decode button pressed!");
  };


  // ////listen to the event 'updateIsInsideTower' event from the server to update isInsideTower
  // useEffect(() => {
  //   if (socket) {
  //     socket.on('updateIsInsideTower', (response) => {
  //       console.log("Response received on Tower Door Screen:", response);
  //       const updatedPlayerData = response?.isInsideTower; //sure that response contains isInsideTower

  //       if (updatedPlayerData === undefined) {
  //         console.log("Data received from the event 'updateIsInsideTower' has no isInsideTower value");
  //         return;
  //       }

  //       // Update the player data based on the received response
  //       setPlayerData((prevData) => ({
  //         ...prevData,
  //         isInsideTower: updatedPlayerData, // Update with the new value
  //       }));
  //     });
  //   }

  //   // Stop listening to event when the component gets unmounted.
  //   return () => {
  //     if (socket) {
  //       socket.off('updateIsInsideTower');
  //     }
  //   };

  // }, [socket, setPlayerData]); // Added setPlayerData as a dependency

  return (
    <KaotikaBackground source={backgroundImage}>
      <KaotikaText fontSize={scale(40)} style={{ padding: scale(10) }}>
        Inside Tower.
      </KaotikaText>

      {/* Small parchment button */}
      <TouchableOpacity onPress={() => setParchmentVisible(true)} style={styles.smallParchmentButton}>
        <Image source={iconParchment} style={styles.smallParchmentImage} />
      </TouchableOpacity>

      {/* ParchmentDisplay component */}
      <ParchmentDisplay
        visible={isParchmentVisible}
        onClose={() => setParchmentVisible(false)}
        onDecode={handleDecode}
      />
    </KaotikaBackground>
  );
}

const styles = StyleSheet.create({
  smallParchmentButton: {
    position: 'absolute',
    bottom: scale(50),
    left: '50%', // Center horizontally
    transform: [{ translateX: -25 }], // Adjust based on image size
    zIndex: 0, // Ensure button is behind the text
  },
  smallParchmentImage: {
    width: scale(150), // Increase size to 3 times larger
    height: scale(150), // Increase size to 3 times larger
    resizeMode: 'contain',
  },
});

export default TowerDoorScreen;
