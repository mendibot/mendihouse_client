import AsyncStorage from "@react-native-async-storage/async-storage";

// -------------------------------------- //
// -  Save player role in AsyncStorage  - //
// -------------------------------------- //

// After receiving the data from the player with the role updated, we save it on asyncstorage
// Depending the role the user will be redirected to different screen.
// There are 4 different roles for now: Istvan, Acolito, Mortimer, Villano

export const savePlayerRole = async (playerRole) => {

  console.log(`Saving the player role (${playerRole}) in asyncstorage.`);

  try {
    await AsyncStorage.setItem('playerRole', playerRole);
  }
  catch(error) {
    setError(error.message);
  } 
};