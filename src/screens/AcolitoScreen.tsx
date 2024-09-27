import React from 'react';
import { View, Text, Button } from 'react-native';
import CustomSpinner from '../components/CustomSpinner';

function AcolitoScreen({ navigation, loading }) {
  const handleLaboratoryPress = () => {
    navigation.navigate('QRScreen');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Acolito Home!</Text>
      {loading && <CustomSpinner loading={loading} />}
      <Button title="Laboratory" onPress={handleLaboratoryPress} />
    </View>
  );
}

export default AcolitoScreen;

