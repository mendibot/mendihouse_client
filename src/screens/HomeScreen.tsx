

import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import PlayerData from '../components/PlayerData';
import CustomSpinner from '../components/CustomSpinner';
import AsyncStorage from '@react-native-async-storage/async-storage';

import IstvanScreen from '../screens/IstvanScreen.tsx';
import AcolitoScreen from '../screens/AcolitoScreen.tsx';
import MortimerScreen from '../screens/MortimerScreen.tsx';
import VillanoScreen from '../screens/VillanoScreen.tsx';

function HomeScreen({authUser, setAuthUser, isLoggedIn, setIsLoggedIn}) {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [role, setRole] = useState(null);

  // Call getPlayerData on component mount
  useEffect(() => {
    getPlayerData();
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
    return <AcolitoScreen />;
  } else if (role === 'Mortimer') {
    return <MortimerScreen />;
  } else if (role === 'Villano') {
    return <VillanoScreen />;
  }

  // return (
  //   <>
  //     <SafeAreaView>
  //       <PlayerData data={data} />
  //     </SafeAreaView>

  //    {/* HOME */}
  //     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
  //       <Text>Home!</Text>
  //       <CustomSpinner loading={loading} />
  //     </View>
  //   </>
  // );
}

export default HomeScreen;
