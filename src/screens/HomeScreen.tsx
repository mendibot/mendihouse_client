import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import PlayerData from '../components/PlayerData';
import CustomSpinner from '../components/CustomSpinner';

import AsyncStorage from '@react-native-async-storage/async-storage';

import IstvanScreen from '../screens/IstvanScreen.tsx';
import AcolitoScreen from '../screens/AcolitoScreen.tsx';
import MortimerScreen from '../screens/MortimerScreen.tsx';
import VillanoScreen from '../screens/VillanoScreen.tsx'
import { io } from "socket.io-client";


function HomeScreen({authUser, setAuthUser, isLoggedIn, setIsLoggedIn, socketId, setSocketId}) {


  // -- States -- //
  const [data, setData] = useState(null);
  const [mongoData, setMongoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [role, setRole] = useState(null);

  // -- Socket.io -- //
  const socket = io();

  // -- useEffects -- //
  useEffect(() => {

    // Call getPlayerData on component mount

    getPlayerData();

    // Generate socketId and emit to sever with the email

    socket.on('connection', (socket) => {

      setSocketId(socket.id);
      console.log(" ======== socketId ======== ");
      console.log(socketId);

      let emailSocketId = {
        socketId: socket.id,
        email: authUser.email,
      };

      socket.emit('updateSocketId', emailSocketId);
    });

  }, []);

  /////////////////////////////////////data player///////////////////////////////////

  useEffect(() => {
    console.log('=========== API DATA ===========');
    console.log('Data: ', data);
  }, [data]);

  // Fetch player data from API
   async function getPlayerData() {
    console.log('Fetching player data from KAOTIKA players API...');
    console.log(authUser.email);

    try {
      const kaotikaResponse = await fetch(`https://kaotika-server.fly.dev/players/email/${authUser.email}`);
      console.log("respuesta " + kaotikaResponse);
      console.log(`Request URL: https://kaotika-server.fly.dev/players/email/${authUser.email}`);
      console.log('Response status: ', kaotikaResponse.status);

      // Check if the KAOTIKA API responded with NOT FOUND status
      if (!kaotikaResponse.ok) {
        const responseData = await kaotikaResponse.json();
        if (responseData.status === 'NOT FOUND') {
          console.log(`Email ${authUser.email} has not been found on KAOTIKA's players API.`);
          throw new Error(`Email ${authUser.email} has not been found on KAOTIKA's players API.`);
        } else {
          throw new Error('Network response was not ok');
        }
      }

      const kaotikaData = await kaotikaResponse.json();
      setData(kaotikaData.data); // Update state with KAOTIKA data
    } catch (error) {
      console.error('Request failed:', error);
      setError(error.message);
    } finally {
      //setLoading(false); // Remove spinner regardless of success or failure
    }
  }

  // Check MongoDB and create player if necessary
  useEffect(() => {
    console.log("sending to mongo");
    if (data) {
      console.log("data ok and fetching mongo");
      // Check in MongoDB
      const checkMongoDB = async () => {
        await createNewPlayer();
        // const mongoResponse = await fetch(`http://localhost:3000/api/players`, {
        //   method: 'GET',
        // });
        // console.log("mongoResponse");

        // if (mongoResponse.ok) {
        //   const mongoData = await mongoResponse.json();
        //   setMongoData(mongoData.data); // Set MongoDB data to state
        //   console.log(mongoData);
        // } else {
        //   console.log('MongoDB request failed, creating a new player...');
        //   await createNewPlayer();
        // }  FALTA EL GET POR EMAIL EN SERVIDORRRR
      };
      checkMongoDB();
    }
  }, [data]);

  // Create a new player in MongoDB
  const createNewPlayer = async () => {
    const newPlayerData = {
      _id: data._id,
      name: data.name,
      nickname: data.nickname,
      email: data.email,
      avatar: data.avatar,
      classroom_Id: data.classroom_Id,
      level: data.level,
      experience: data.experience,
      is_active: data.is_active,
      profile: data.profile,
      tasks: data.tasks || [],
      gold: data.gold,
      created_date: new Date(data.created_date), // Convert to Date object
      socketId: null, // Default value
      isInside: false, // Default value
      role: 'player', // Set default role
      attributes: data.attributes, // Directly from KAOTIKA
      equipment: data.equipment, // Directly from KAOTIKA
      inventory: data.inventory // Directly from KAOTIKA
    };

    console.log("objeto que se envia");
    console.log(newPlayerData);

    try {
      const createResponse = await fetch('http://127.0.0.1:3000/api/players', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPlayerData), // Convert new player data to JSON
      });

      if (createResponse.ok) {
        const createdPlayerData = await createResponse.json();
        console.log('New player created in MongoDB:', createdPlayerData);
      } else {
        console.log('Error creating player in MongoDB:', createResponse.status);  
      }
    } catch (error) {
      console.error('Error creating player in MongoDB:', error);
    }
  };

  ////////////////////////////////////////////////////////////////////////////////////////////
      const savePlayerRole = async (playerRole) => {
        try {
          //Cuando reciba el data del player actualizado con su roll Guardar el rol en asyncstorage
          await AsyncStorage.setItem('playerRole', playerRole);
          setRole(playerRole); 
        }
          //Segun el rol una pantalla de home diferente
          //Hay cuatro roles diferentes Istvan, Acolito, Mortimer, Villano
          catch(error) {
            setError(error.message);
          } finally
          {
            // Remove spinner
            setLoading(false);
          }
        };
  
  useEffect(() => {
    async function fetchRoleFromStorage() {
      const storedRole = await AsyncStorage.getItem('playerRole');
      if (storedRole) {
        setRole(storedRole); 
      }
    }
    fetchRoleFromStorage();
  }, []);

  // Example of setting the player role
  useEffect(() => {
    if (data) {
      const playerRole = 'Acolito'; // This should be dynamic based on your app's logic
      savePlayerRole(playerRole); // Call the function to save the role
    }
  }, [data]); // Trigger this when data changes

  // Error handling
  if (error) {
    return <Text>Error: {error}</Text>;
  }

  if (role === 'Istvan') {
    return <IstvanScreen />;
  } else if (role === 'Acolito') {
    return (
    <>
    <PlayerData data={data} />
      <AcolitoScreen />
      
    </>
  );
  } else if (role === 'Mortimer') {
    return <MortimerScreen />;
  } else if (role === 'Villano') {
    return <VillanoScreen />;
  }
}

export default HomeScreen;
