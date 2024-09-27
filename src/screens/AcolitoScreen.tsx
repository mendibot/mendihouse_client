import React from 'react';
import CustomSpinner from '../components/CustomSpinner';
import PlayerData from '../components/PlayerData';
import { View, Text, Button, SafeAreaView, Alert,Icon } from 'react-native';
import homeStyles from '../Styles/homeStyles.js';

function AcolitoScreen({navigation, loading }) {
  const handleLaboratoryPress = () => {
    navigation.navigate('QRScreen');
  };

  return (
    <SafeAreaView style={homeStyles.container}>

      {/* Acolito Home Screen */}
      <View style={homeStyles.content}>
        <Text style={homeStyles.title}>Acolito Home!</Text>

         {/* Display custom spinner while loading */}
      {loading && <CustomSpinner loading={loading} />}

        {/* Laboratory Button */}
        <Button
          title="Go to Laboratory"
          onPress={handleLaboratoryPress}
        />
      </View>
    </SafeAreaView>
  );
}

export default AcolitoScreen;

