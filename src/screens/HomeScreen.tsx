

import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import PlayerData from '../components/PlayerData';
import CustomSpinner from '../components/CustomSpinner';
import { io } from "socket.io-client";

function HomeScreen({authUser, setAuthUser, isLoggedIn, setIsLoggedIn, socketId, setSocketId}) {

  // -- States -- //
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // -- Socket.io -- //
  const socket = io();

  // -- useEffects -- //
  useEffect(() => {

    // Call getPlayerData on component mount

    getPlayerData();

    // Generate socketId and emit to sever with the email
    // -- Socket.io -- //
  const socket = io('http://127.0.0.1:3000');

    socket.on('connection', (socketID) => {
      setSocketId(socketID);
      

      let emailSocketId = {
        socketId: socketID,
        email: authUser.email,
      };

      // Send to update the client socket Id
      socket.emit('updateSocketId', emailSocketId);
    });

  }, []);

  useEffect(() => {
    console.log('\n  =========== API DATA ===========');
    console.log('Data: ', data);
  }, [data]);

  useEffect(() => {

    
      console.log("\n  ======== socketId update on the state ======== ");
      console.log("The new socket id ---> "+ socketId +"\n");
    
    
  }, [socketId]);

  // Fetch player data from API
  async function getPlayerData() {

    console.log('\nFetching player data from KAOTIKA players API...');

    try {

      const response = await fetch(`https://kaotika-server.fly.dev/players/email/${authUser.email}`);

      console.log("\n  ======== Kaotika api call ======== ");
      console.log(`https://kaotika-server.fly.dev/players/email/${authUser.email}`);
      console.log('Response status: ', response.status);
      console.log("\n");
      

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

    } catch (error) {
      setError(error.message);
    } finally
    {
      // Remove spinner
      setLoading(false);
    }
  }

  // Error handling
  if (error) {
    return <Text>Error: {error}</Text>;
  }

  return (
    <>
      <SafeAreaView>
        <PlayerData data={data} />
      </SafeAreaView>

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Home!</Text>
        <CustomSpinner loading={loading} />
      </View>
    </>
  );
}

export default HomeScreen;
