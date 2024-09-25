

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

  useEffect(() => {
    console.log('=========== API DATA ===========');
    console.log('Data: ', data);
  }, [data]);

  // Fetch player data from API
  async function getPlayerData() {

    console.log('Fetching player data from KAOTIKA players API...');

    try {

      const response = await fetch(`https://kaotika-server.fly.dev/players/email/${authUser.email}`);

      console.log(`https://kaotika-server.fly.dev/players/email/${authUser.email}`);
      console.log('Response status: ', response.status);

      const responseData = await response.json();

      // Indicate if the logged in email is not found on the KAOTIKA's API.
      if (responseData.status === 'NOT FOUND') {
        console.log('Email ${authUser.email} has not been found on KAOTIKA\'s players API.');
        throw new Error(`Email ${authUser.email} has not been found on KAOTIKA's players API.`);
      }

      if (!response.ok) {
        console.log('Network response was not ok');
        throw new Error('Network response was not ok');
      }

      // Update 'data' status
      setData(responseData);

      //Cuando reciba el data del player actualizado con su roll Guardar el rol en asyncstorage
      const playerRole = 'Acolito'; 
      await AsyncStorage.setItem('playerRole', playerRole);
      setRole(playerRole); 


      //Segun el rol una pantalla de home diferente
      //Hay cuatro roles diferentes Istvan, Acolito, Mortimer, Villano


    } catch (error) {
      setError(error.message);
    } finally
    {
      // Remove spinner
      setLoading(false);
    }
  }

  useEffect(() => {
    async function fetchRoleFromStorage() {
      const storedRole = await AsyncStorage.getItem('playerRole');
      if (storedRole) {
        setRole(storedRole); 
      }
    }
    fetchRoleFromStorage();
  }, []);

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
