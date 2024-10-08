import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import KaotikaText from './KaotikaText';
import { scale } from '../utils/scaling';

const SuccessMessage = ({ message })=> {
  return (
    <View style={styles.container}>
    <KaotikaText style={styles.text}>{message}</KaotikaText>
  </View>
  );
};

const styles = StyleSheet.create({
  container: {

    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: scale(20),
    borderRadius: scale(15),  
    alignItems: 'center',  
    justifyContent: 'center',  
    width: scale(300),
    alignSelf: 'center',  
    marginTop: scale(50),  
  },
  text: {
    color: '#fff',  
    fontSize: scale(40),
    
  },
});

export default SuccessMessage;
