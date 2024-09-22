

import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import PlayerData from '../components/PlayerData';
import CustomSpinner from '../components/CustomSpinner';

function HomeScreen() {

  const { authUser } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

      if (!response.ok) {
        console.log('Network response was not ok');
        throw new Error('Network response was not ok');
      }

      const responseData = await response.json();

      // Indicate if the logged in email is not found on the KAOTIKA's API.
      if (responseData.status === 'NOT FOUND') {
        console.log('Email ${authUser.email} has not been found on KAOTIKA\'s players API.');
        throw new Error(`Email ${authUser.email} has not been found on KAOTIKA's players API.`);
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
