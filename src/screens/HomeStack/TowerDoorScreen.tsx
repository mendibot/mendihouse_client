import React, {useEffect} from 'react';
import { View, Text, NativeModules } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useSocket } from '../../context/SocketContext';
import { usePlayerData } from '../../context/PlayerDataContext';
import { scale } from '../../utils/scaling';
import NavigateButton from '../../components/NavigateButton';

// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/TowerEntranceScreen.png');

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
          
          setPlayerData((prevPlayerData) => {
            // Remove 'diseases' property from newPlayerData because in the database is not populated.
            const { diseases, ...restOfNewData } = newPlayerData;
          
            // Return a new object that keeps all previous properties and updates everything except 'diseases'
            return {
              ...prevPlayerData,
              ...restOfNewData,
            };
          });
          
          
      });
    }

    // Stop listening to event when the component gets unmounted.
    return () => {
      if (socket) {
        socket.off('toggleInsideTower');
      }
    };

}, [socket]);

  return (
    <KaotikaBackground source={backgroundImage}>
      <NavigateButton label='Return to Map' screenName='Map' />
      <KaotikaText fontSize={scale(40)} style={{padding: scale(10)}}>Put the key in the tower scanner.</KaotikaText>
    </KaotikaBackground>
  );
}

export default TowerDoorScreen;
