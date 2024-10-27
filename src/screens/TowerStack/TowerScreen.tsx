import React, {useEffect} from 'react';
import { View, Text, NativeModules } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useSocket } from '../../context/SocketContext';
import { usePlayerData } from '../../context/PlayerDataContext';
import { scale } from '../../utils/scaling';

// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/TowerBackground.png');

function TowerDoorScreen() {

  const { socket, socketId } = useSocket();
  const { setPlayerData } = usePlayerData();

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


  ////listen to the event 'updateIsInsideTower' event from the server to update isInsideTower
  useEffect(() => {
    if (socket) {
      socket.on('updateIsInsideTower', (response) => {
        console.log("Response received on Tower Door Screen:", response);
        const updatedPlayerData = response?.isInsideTower; //sure that response contains isInsideTower

        if (updatedPlayerData === undefined) {
          console.log("Data received from the event 'updateIsInsideTower' has no isInsideTower value");
          return;
        }

        // Update the player data based on the received response
        setPlayerData((prevData) => ({
          ...prevData,
          isInsideTower: updatedPlayerData, // Update with the new value
        }));
      });
    }

    // Stop listening to event when the component gets unmounted.
    return () => {
      if (socket) {
        socket.off('updateIsInsideTower');
      }
    };

  }, [socket, setPlayerData]); // Added setPlayerData as a dependency

  return (
    <KaotikaBackground source={backgroundImage}>
        <KaotikaText fontSize={scale(40)} style={{padding: scale(10)}}>Inside Tower.</KaotikaText>
    </KaotikaBackground>
  );
}

export default TowerDoorScreen;
