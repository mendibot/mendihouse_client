import React from 'react';
import { View, Text, Button, SafeAreaView, Alert } from 'react-native';
import PlayerData from '../components/PlayerData';
import CustomSpinner from '../components/CustomSpinner';

function AcolitoScreen({ data, loading }) {
  // Function to handle button press
  const handleLaboratoryPress = () => {
    Alert.alert("Navigating to the Laboratory..."); // You can replace this with actual navigation logic
  };

  return (
    <>
      <SafeAreaView>
        {/* Reusing PlayerData component to display player data */}
        <PlayerData data={data} />
      </SafeAreaView>

      {/* Acolito Home Screen */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Acolito Home!</Text>

        {/* Display custom spinner while loading */}
        {loading && <CustomSpinner loading={loading} />}

        {/* Laboratory Button */}
        <Button title="Laboratory" onPress={handleLaboratoryPress} />
      </View>
    </>
  );
}

export default AcolitoScreen;
