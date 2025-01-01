import AsyncStorage from "@react-native-async-storage/async-storage";
import { Disease } from "../interfaces/potions/Disease";
import { otherDiseases } from "../constants/diseases";
import { Player } from "../interfaces/Player";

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
    if (playerDiseases === undefined) {throw new Error("Player has no property 'diseases'")}
    if (playerDiseases.length === 0)  {throw new Error("Player doest not suffer any disease")}

    // Receive the diseases from the Kaotika's API.
    const diseasesResponse = await fetch('https://kaotika-server.fly.dev/diseases');
    const diseasesJson = await diseasesResponse.json();

    if (!diseasesResponse.ok) {throw new Error("Diseases response was not correct.")}

    const API_Diseases = diseasesJson.data;
    const diseases = [...otherDiseases, ...API_Diseases]; 

    if (diseases.length === 0) {throw new Error("The array of diseases received from the API has no elements.")}
    
    // Populate player's diseases.
    const populatedDiseases = playerDiseases.map((diseaseName: string) => {
      const diseaseData = diseases.find((disease: Disease) => disease?.name === diseaseName)
      return diseaseData;
    })
    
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
