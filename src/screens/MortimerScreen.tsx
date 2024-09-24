import React from 'react';
import { View, Text, Button, SafeAreaView, Alert } from 'react-native';
import PlayerData from '../components/PlayerData';
import CustomSpinner from '../components/CustomSpinner';

function MortimerScreen({ data, loading }) {
  const handleLaboratoryPress = () => {
    Alert.alert("Navigating to the Laboratory...");
  };

  return (
    <>
      <SafeAreaView>
        <PlayerData data={data} />
      </SafeAreaView>

      {/* Mortimer Home Screen */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Mortimer Home!</Text>
        {loading && <CustomSpinner loading={loading} />}
        <Button title="Laboratory" onPress={handleLaboratoryPress} />
      </View>
    </>
  );
}

export default MortimerScreen;
