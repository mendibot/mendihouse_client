import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const MapScreen = () => {

  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('QRScreen');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.roundButton} onPress={handlePress} activeOpacity={0.7}>
        <Text style={styles.buttonText}>Laboratory</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f0f0f0', 
  },
  roundButton: {
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#3498db', 
    justifyContent: 'center', 
    alignItems: 'center', 
    opacity: 0.8, 
  },
  buttonText: {
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold', 
  },
});

export default MapScreen;
