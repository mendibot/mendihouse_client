import React from 'react';
import CustomSpinner from '../components/CustomSpinner';
import PlayerData from '../components/PlayerData';
import { View, Text, Button, SafeAreaView, Alert } from 'react-native';

function AcolitoScreen({ data,navigation, loading }) {
  const handleLaboratoryPress = () => {
    navigation.navigate('QRScreen');
  };

  console.log(data);
  

  return (
    <>
 
      {/* Reusing PlayerData component to display player data
      <PlayerData data={data} /> */}
    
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

