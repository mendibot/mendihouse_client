import { SERVER_URL } from '@env';
const API_URL_INGREDIENTS = `https://kaotika-server.fly.dev/ingredients`
const API_URL_DISEASES = `https://kaotika-server.fly.dev/diseases`
const API_URL_PARCHMENT_INGREDIENTS = `https://kaotika-server.fly.dev/ingredients/zachariah-herbal`

export const getIngredients = async () => {
    try {
        let response = await fetch(API_URL_INGREDIENTS);
        let json = await response.json();
        let ingredientsApi = json.data;
        const ingredients = ingredientsApi.map(({_id, name, description, value, effects, image, type}) => ({
            key: String(_id),
            name,
            description,
            value,
            effects,
            image: require('./src/assets/img/ingredient.png'),
            type
        }));
        return { success: true, data: ingredients }; // Return success response with ingredients
    } catch (error) {
        console.error("Failed to fetch ingredients:", error);
        return { success: false, error: error.message }; // Return error response
    }
}

export const getDiseases = async () => {
    try {
        let response = await fetch(API_URL_DISEASES);
        let json = await response.json();
        let diseasesApi = json.data;
        return { success: true, data: diseasesApi }; 
    } catch (error) {
        console.error("Failed to fetch diseases:", error);
        return { success: false, error: error.message }; 
    }
}

export const getParchmentIngredients = async () => {
  try {
      let response = await fetch(API_URL_PARCHMENT_INGREDIENTS);
      let json = await response.json();
      
      let ingredientsApi = json.data["Zachariah's herbal"].ingredients;
      const ingredients = ingredientsApi
        .filter(ingredient => ingredient.effects.includes("cleanse_parchment")) // Filter for "cleanse_parchment"
        .map(({ _id, name, description, value, effects, image, type }) => ({
            key: String(_id),
            name,
            description,
            value,
            effects,
            image: require('./src/assets/img/ingredient.png'),
            type
        }));

      return { success: true, data: ingredients }; // Return success response with filtered ingredients
  } catch (error) {
      console.error("Failed to fetch parchment ingredients:", error);
      return { success: false, error: error.message }; // Return error response
  }
};


export const toggleLaboratoryEntrance = async (email:string, setPlayerData) => {

  console.log("[toggleLaboratoryEntrance()] SENDING POST");
  
  try {
    const newPlayerResponse = await fetch(`${SERVER_URL}/api/players/toggleLaboratoryEntrance`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({email}), // Convert new player data to JSON
    });

    // Parse response
    const newPlayerData = await newPlayerResponse.json();

    if (newPlayerResponse.ok) {
      console.log('[toggleLaboratoryEntrance()] Villain isInsideLab toggled correctly.');
      setPlayerData(newPlayerData.data);
    } else {
      const errorMessage = newPlayerData.data.error || 'Failed to update player in MongoDB.';
      throw new Error(errorMessage);
    }

  } catch (error) {
    console.log('[toggleLaboratoryEntrance()] Error toggling isInsideLab villain: ', error);
  }
}

export const getAcolyteList = async () => {

  console.log('========== GET ACOLYTES LIST ==========');
  console.log('Fetching acolytes list from server...');

  try {

    const response = await fetch(`${SERVER_URL}/api/players/acolytes`);

    // console.log('====== RESPONSE =======');
    // console.log( response);
    // console.log('Response status: ', response.status);
    // console.log('=======================');

    const responseData = await response.json();

    // Validate if the API response was correct.
    if (!response.ok) {
      // console.log('THERE WAS AN ERROR FETCHING ACOLYTES FROM SERVER.');
      // console.log(responseData);
      throw new Error('Network response not correct in getAcolytesList.');
    }

    // If the response is correct update data.
    if (!responseData?.data)
    {
      throw new Error('There was an error getting the data from response in getAcolyteList().');
    }
    
    console.log('Acolytes list fetched correctly');
    let acolytesArray = responseData?.data;
    return acolytesArray;

  } catch (error) {
    throw error;
  }
}