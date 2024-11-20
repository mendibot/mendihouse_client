import React from 'react';
import { StyleSheet,View,ImageBackground,TouchableOpacity,Text} from 'react-native';
import KaotikaBackground from '../../components/KaotikaBackground';
import NavigateButton from '../../components/NavigateButton';

// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/ObituaryEntrance.png');

function ObituaryEntranceScreen (){
  const handlePress = () => {
  console.log("Obituary");
  
  };

  return (
    <KaotikaBackground source={backgroundImage}> 
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>Obituary Entrance</Text>
        </TouchableOpacity>
      </View>
      <NavigateButton label='Return to Map' screenName='Map' />
      </KaotikaBackground>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // Puedes agregar un color de fondo semi-transparente si lo deseas
    // backgroundColor: 'rgba(0,0,0,0.5)',
  },
  button: {
    backgroundColor: '#ffffffcc', // Color blanco con transparencia
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 5, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ObituaryEntranceScreen;
