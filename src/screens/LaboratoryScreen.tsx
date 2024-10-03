import React from 'react';
import { View, Text, Button, SafeAreaView, Alert } from 'react-native';
import KaotikaText from '../components/KaotikaText';
import { usePlayerData } from '../context/PlayerDataContext';
import { useAuth } from '../context/AuthContext';

function LaboratoryScreen({navigation}) {
  

  const {setIsInside} = usePlayerData(); //CONTEXT
  const { authUser } = useAuth();; //CONTEXT

  const handleNavigateHome = async () => {
    console.log("procede a update inInside");
    try {
      const playerData = {
        email: authUser.email,
        isInside: false // Set isInside to false
    };
        // Call the API to update isInside in MongoDB
        const response = await fetch(`http://127.0.0.1:3000/api/players`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(playerData), // Set isInside to false
        });

        if (!response.ok) {
            throw new Error('Failed to update the player status in MongoDB.');
        }

        const data = await response.json();
        console.log('Player updated:', data); // Log the updated player data

        setIsInside(false); // Update local state
        navigation.navigate('HomeStack'); // Navigate to HomeStack
    } catch (error) {
        console.error('Error updating player:', error);
        Alert.alert('Error', error.message); // Show error message to user
    }
};


    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <KaotikaText>Acolyte screen inside Laboratory</KaotikaText>

          <Button 
                title="Return to Home"
                onPress={handleNavigateHome} //use the function
            />
        </View>
    );
}

export default LaboratoryScreen;