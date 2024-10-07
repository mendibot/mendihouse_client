import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import KaotikaText from './KaotikaText';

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
    padding: 20,
    borderRadius: 15,  
    alignItems: 'center',  
    justifyContent: 'center',  
    width: 300,
    alignSelf: 'center',  
    marginTop: 50,  
  },
  text: {
    color: '#fff',  
    fontSize: 40,
    
  },
});

export default SuccessMessage;
