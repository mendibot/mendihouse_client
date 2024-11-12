import React, { useState, useEffect } from 'react';
import { Button, Text, View, StyleSheet } from 'react-native';
import PlayerData from '../../components/PlayerData';
import CustomSpinner from '../../components/CustomSpinner';
import KaotikaText from '../../components/KaotikaText';
import { SERVER_URL } from '@env';
import { getFcmToken } from '../../utils/cloudMessaging';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { io } from 'socket.io-client';

// -- CONTEXT -- //
import {useAuth} from '../../context/AuthContext';
import {usePlayerData} from '../../context/PlayerDataContext';
import { useSocket } from '../../context/SocketContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useLoading } from '../../context/LoadingContext';


// -- IMAGES -- //
const backgroundImage = require('../../assets/img/backgrounds/HomeBackground.png');


function HomeScreen() {

  // ------------ //
  // -  STATES  - //
  // ------------ //
  const { authUser } = useAuth();
  const {playerData, setPlayerData} = usePlayerData();
  const { socket, setSocket, socketId, setSocketId } = useSocket();
  const {loading,setLoading ,setLoadingMessage} = useLoading();
  const [error, setError] = useState(null);

  // ---------------- //
  // -  useEffects  - //
  // ---------------- //

  useEffect(() => {
    
    const fetchData = async () => {

      if (!playerData) {
        await getPlayerData();
      }

      if (!socket) {
        const newSocket = io(`${SERVER_URL}`);
        setSocket(newSocket);

        newSocket.on('connection', () => {
          setSocketId(newSocket.id);
          console.log("Connected with socket ID: ", newSocket.id);

          let emailSocketId = {
            socketId: newSocket.id,
            email: authUser.email,
          };

          newSocket.emit('updateSocketId', emailSocketId);
        });

        return () => {
          newSocket.disconnect();
        };
      }
    };

    fetchData();
  }, [setSocket, setSocketId]);
  

    useEffect(() => {
      if (socketId) {
        console.log("\n  ======== socketId update on the state ======== ");
        console.log("The new socket id ---> " + socketId + "\n");
      }
    
  }, [socketId]);

    useEffect(() => {
      console.log("\n  ======== socketId update on the state ======== ");
      console.log("The new socket id ---> "+ socketId +"\n");
    
  }, [socketId]);

  useEffect(() => {
    // console.log('=========== PLAYER DATA ===========');
    // console.log('Data: ', playerData);

    // Update the role each time 'playerData' state is changed
    if (playerData?.role) {
      savePlayerRole(playerData?.role); // Call the function to save the role
    }

  }, [playerData]);


  // Spinner remove logic
  useEffect(() => {
    setLoading(!(playerData && playerData?.role) || error);
    // setLoadingMessage('');
  }, [playerData, playerData?.role, error]);

  // -------------------------------- //
  // -  Fetch player data from API  - //
  // -------------------------------- //

  async function getPlayerData() {

    setLoadingMessage('Geting player data...');

    setLoading(true);

    console.log(`Fetching player data from KAOTIKA players API... Email: ${authUser.email}`);

    try {

      const kaotikaResponse = await fetch(`https://kaotika-server.fly.dev/players/email/${authUser.email}`);

      // console.log('====== KAOTIKA RESPONSE =======');
      // console.log( kaotikaResponse);
      // console.log('Response status: ', kaotikaResponse.status);
      // console.log('===============================');

      // Check if the KAOTIKA API responded with NOT FOUND status
      if (!kaotikaResponse.ok) {
        const kaotikaResponseData = await kaotikaResponse.json();
        if (kaotikaResponseData.status === 'NOT FOUND') {
          console.log(`Email ${authUser.email} has not been found on KAOTIKA's players API.`);
          throw new Error(`Email ${authUser.email} has not been found on KAOTIKA's players API.`);
        } else {
          throw new Error('Network response was not ok');
        }
      }

      // If the response is correct set player data.
      const kaotikaData = await kaotikaResponse.json();
      let playerData = kaotikaData.data; 
      if (playerData)
      {
        let fcm_token = await getFcmToken();
        playerData.fcm_token = fcm_token;

        setPlayerData(playerData);
        console.log(playerData);

        // We pass playerData as an argument instead of using the 'playerData' state because
        // the state change is not instantaneous and there would be data consistency issues.
        await createOrUpdatePlayer(playerData);
      }
    } catch (error) {
      console.error('Request failed:', error);
      setError(error.message);
    }
  }

  // ------------------------------------------------ //
  // -  Create or update DB document of the Player  - //
  // ------------------------------------------------ //

  const createOrUpdatePlayer = async (player) => {

    console.log('[createOrUpdatePlayer()] starting player creating / update');

    // console.log('======== OBJECT SENT TO SERVER (createOrUpdatePlayer()) ========');
    // console.log(player);

    try {
      const newPlayerResponse = await fetch(`${SERVER_URL}/api/players`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(player), // Convert new player data to JSON
      });

      // Parse response
      const newPlayerData = await newPlayerResponse.json();

      if (newPlayerResponse.ok) {
        console.log('[createOrUpdatePlayer()] New player created or updated in MongoDB.');
        setPlayerData(newPlayerData.data);
      } else {
        const errorMessage = newPlayerData.data.error || 'Failed to create or update player in MongoDB.';
        throw new Error(errorMessage);
      }

    } catch (error) {
      console.log('[createOrUpdatePlayer()] Error creating or updating player in MongoDB: ', error);
      setError(error.message);
    }
  };

  // -------------------------------------- //
  // -  Save player role in AsyncStorage  - //
  // -------------------------------------- //

  // After receiving the data from the player with the role updated, we save it on asyncstorage
  // Depending the role the user will be redirected to different screen.
  // There are 4 different roles for now: Istvan, Acolito, Mortimer, Villano

  const savePlayerRole = async (playerRole) => {

    console.log(`Saving the player role (${playerData.role}) in asyncstorage.`);

    try {
      await AsyncStorage.setItem('playerRole', playerRole);
    }
    catch(error) {
      setError(error.message);
    } 
  };

  // ----------------------- //
  // -  Render components  - //
  // ----------------------- //
  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  if (error) {
    return (
    <KaotikaBackground source={backgroundImage}>
      <View style={styles.view}>
        <KaotikaText>Error: {error}</KaotikaText>
      </View>
    </KaotikaBackground>
    );
  }

  return (
    <KaotikaBackground source={backgroundImage}>
      <View style={styles.view}>
        <PlayerData playerData={playerData}/>
      </View>
    </KaotikaBackground>
  );

}

const styles = StyleSheet.create({
  view: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
  }
})

export default HomeScreen;
