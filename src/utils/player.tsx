import AsyncStorage from "@react-native-async-storage/async-storage";
import { Disease } from "../interfaces/potions/Disease";
import { Player } from "../interfaces/Player";
import { getDiseases } from "../api/api";

// -------------------------------------- //
// -  Save player role in AsyncStorage  - //
// -------------------------------------- //

// After receiving the data from the player with the role updated, we save it on asyncstorage
// Depending the role the user will be redirected to different screen.
// There are 4 different roles for now: Istvan, Acolito, Mortimer, Villano

export const savePlayerRole = async (playerRole: string) => {

  console.log(`Saving the player role (${playerRole}) in asyncstorage.`);

  try {
    await AsyncStorage.setItem('playerRole', playerRole);
  }
  catch (error) {
    console.log("Thereh ave been an error saving the player role in the asyncstorage.")
  }
};

export const populateDiseases = async (playerData: Player) => {

  try {

    // Firstly check if player has any disease. If doesnt, we have nothing to populate.
    const playerDiseases = playerData?.diseases;
    if (playerDiseases === undefined) {throw new Error(`${playerData.nickname} has no property 'diseases'`)}
    if (playerDiseases.length === 0)  {throw new Error(`${playerData.nickname} doest suffer any disease`)}

    // Receive the diseases: Kaotika API + Extra diseases.
    const diseases = await getDiseases();

    if (diseases === undefined) {throw new Error("There has been an error getting the diseases from the Kaotika API")}
    if (diseases.length === 0) {throw new Error("The array of diseases received from the API has no elements.")}
    
    // Populate player's diseases.
    let populatedDiseases = playerDiseases.map((diseaseName: string) => {
      const diseaseData = diseases.find((disease: Disease) => disease?.name === diseaseName)
      return diseaseData;
    })

    // Remove undefined values.
    populatedDiseases = populatedDiseases.filter(diseases => diseases);
    
    const populatedPlayerData = {
      ...playerData,
      diseases: populatedDiseases
    }

    return populatedPlayerData;

  } catch (error) {
    // If there is an error populating the diseases data, set the player data as received from the server.
    console.log("There has been an error populating the diseases into the playerData. The playerData will be set with the value received from the server.");
    console.log("Error: ", error);
    return playerData;
  }

}
