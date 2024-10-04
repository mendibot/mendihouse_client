import React from 'react';
import { View, Text, Button, SafeAreaView, Alert, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import KaotikaText from '../components/KaotikaText';
import { usePlayerData } from '../context/PlayerDataContext';
import { useAuth } from '../context/AuthContext';
import KaotikaBackground from '../components/KaotikaBackground';
// import { useNavigation } from '@react-navigation/native';

function LaboratoryScreen({navigation, route}) {


  const handleNavigateQR = () => {
    navigation.navigate('LabQRSCreen'); // Navigate to QRScreen
  };
  

//   const {setIsInside} = usePlayerData(); //CONTEXT
//   const { authUser } = useAuth();; //CONTEXT

//   const handleNavigateHome = async () => {
//     console.log("procede a update inInside");
//     try {
//       const playerData = {
//         email: authUser.email,
//         isInside: false // Set isInside to false
//     };
//         // Call the API to update isInside in MongoDB
//         const response = await fetch(`http://10.70.0.71:3000/api/players`, {
//             method: 'PATCH',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(playerData), // Set isInside to false
//         });

//         if (!response.ok) {
//             throw new Error('Failed to update the player status in MongoDB.');
//         }

//         const data = await response.json();
//         console.log('Player updated:', data); // Log the updated player data

//         setIsInside(false); // Update local state
//         navigation.navigate('HomeStack'); // Navigate to HomeStack
//     } catch (error) {
//         console.error('Error updating player:', error);
//         Alert.alert('Error', error.message); // Show error message to user
//     }
// };


  return (
      <KaotikaBackground
        source={require('../assets/img/backgrounds/LaboratoryBackground.png')} // Path to your wallpaper image
      >
        <View style={styles.container}>
        <KaotikaText style={styles.titleText}>Inside Laboratory</KaotikaText>
        <TouchableOpacity style={styles.button} onPress={handleNavigateQR}>
          <Text style={styles.buttonText}>Return to Home</Text>
        </TouchableOpacity>
      </View>
    </KaotikaBackground>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20, // Optional padding
    },
    titleText: {
      color: 'white', // Change text color to ensure it's visible on the wallpaper
      fontSize: 40,
      marginBottom: 20, // Space between title and button
      textShadowColor: 'black', // Shadow color
      textShadowOffset: { width: 5, height: 5 }, // Shadow position
      textShadowRadius: 4, // Shadow blur
    },
    button: {
        backgroundColor: 'rgba(255, 255, 255, 0.5)', // Semi-transparent white
        borderRadius: 10, // Round corners
        paddingVertical: 15, // Vertical padding
        paddingHorizontal: 30, // Horizontal padding
        alignItems: 'center', // Center text horizontally
        justifyContent: 'center', // Center text vertically
        // Remove shadows or animations
      },
      buttonText: {
        color: 'black', // Match with the rest of the app
        fontSize: 18, // Match with your app's font size
        fontWeight: 'bold', // Make text bold
        textAlign: 'center', // Center text
        fontFamily: 'kaotikaText',
      },
  });

export default LaboratoryScreen;