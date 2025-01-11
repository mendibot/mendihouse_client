import { SERVER_URL } from '@env';
import { decypherParchmentApi } from '../../decrypt'
import { getFcmToken } from '../utils/cloudMessaging';
import { populateDiseases } from '../utils/player';
import { lethalDiseases } from '../constants/diseases'; // Diseases that are not in the kaotika API.
import { Player } from '../interfaces/Player';

const API_URL_INGREDIENTS = `https://kaotika-server.fly.dev/ingredients`
const API_URL_DISEASES = `https://kaotika-server.fly.dev/diseases`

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
            image: (`https://kaotika.vercel.app`+ image),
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
        const response = await fetch(API_URL_DISEASES);
        const diseasesJson = await response.json();
        const API_Diseases = diseasesJson.data;
        const diseases = [...lethalDiseases, ...API_Diseases]; 
        return diseases;
    } catch (error) {
        console.error("Failed to fetch diseases:", error);
        return undefined;
    }
}

export const getParchmentIngredients = async () => {
  try {
      let parchmentApi = await decypherParchmentApi();
      let response = await fetch(parchmentApi);
      let json = await response.json();
      
      let ingredientsApi = json.data["Zachariah's herbal"].ingredients;
      const ingredients = ingredientsApi
        .map(({ _id, name, description, value, effects, image, type }) => ({
            key: String(_id),
            name,
            description,
            value,
            effects,
            image: (`https://kaotika.vercel.app`+ image),
            type
        }));

      return { success: true, data: ingredients }; // Return success response with filtered ingredients
  } catch (error) {
      console.error("Failed to fetch parchment ingredients:", error);
      return { success: false, error: error.message }; // Return error response
  }
};


export const toggleLaboratoryEntrance = async (email:string, setPlayerData: Function) => {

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
      setPlayerData((prevPlayerData: Player) => ({
        ...prevPlayerData,
        isInsideLab: newPlayerData.data.isInsideLab,
      }));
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

export const getArtefacts = async (setArtefacts: Function) => {
  console.log('========== GET ARTEFACTS ==========');
  console.log('Fetching artefacts from server...');
  try {
    const artefacts = await fetch(`${SERVER_URL}/api/artefacts`);
    const responseData = await artefacts.json();

    // Validar si la respuesta de la API fue correcta.
    if (artefacts.ok) {   
      setArtefacts(responseData.data);
    } else {
      throw new Error('Network response not correct in getArtefacts.');
    }

    // Si la respuesta es correcta, actualizar los datos.
    if (!responseData?.data) {
      throw new Error('There was an error getting the data from response in getArtefacts().');
    }

    console.log('Artefacts fetched correctly');
    let artefactsList = responseData?.data;
    return artefactsList;

  } catch (error) {
    throw error;
  }
}

// ------------------------------------------------------------------ //
// -  Save the current logged-in user's data in playerData context  - //
// ------------------------------------------------------------------ //

export const getPlayerData = async (email: string, setPlayerData: Function, setLoading: Function, setLoadingMessage: Function) => {

  console.log(`Fetching player data from KAOTIKA players API... Email: ${email}`);
  setLoadingMessage('Getting player data...');
  setLoading(true);

  try {

    const kaotikaResponse = await fetch(`https://kaotika-server.fly.dev/players/email/${email}`);

    // Check if the KAOTIKA API responded with NOT FOUND status
    if (!kaotikaResponse.ok) {
      const kaotikaResponseData = await kaotikaResponse.json();
      if (kaotikaResponseData.status === 'NOT FOUND') {
        console.log(`Email ${email} has not been found on KAOTIKA's players API.`);
        throw new Error(`Email ${email} has not been found on KAOTIKA's players API.`);
      } else {
        throw new Error('Network response was not ok');
      }
    }

    // If the response is correct set player data.
    const kaotikaData = await kaotikaResponse.json();
    let playerData = kaotikaData.data; 
    if (playerData)
    {
      let fcm_token = await getFcmToken();
      playerData.fcm_token = fcm_token;
      playerData.inventory.ingredients.push({
        "_id": "6702b44f76863c206a48cce1",
        "name": "Tranquility Flower",
        "description": "A tranquil flower that helps to alleviate insanity and calm the mind.",
        "value": 5,
        "effects": [
          "least_restore_insanity"
        ],
        "image": "/images/ingredients/restore/restore_12.webp",
        "type": "ingredient"
      });
      playerData.inventory.ingredients.push({
        "_id": "6702b4f876863c206a48cd22",
        "name": "Celestial Orchid",
        "description": "An orchid that grants enhanced charisma during rituals.",
        "value": 160,
        "effects": [
          "greater_boost_charisma"
        ],
        "image": "/images/ingredients/boost/boost_15.webp",
        "type": "ingredient"
      });
      playerData.inventory.ingredients.push({
        "_id": "6702b4f876863c206a48cd22",
        "name": "Celestial Orchid",
        "description": "An orchid that grants enhanced charisma during rituals.",
        "value": 160,
        "effects": [
          "greater_boost_charisma"
        ],
        "image": "/images/ingredients/boost/boost_15.webp",
        "type": "ingredient"
      });
      playerData.inventory.ingredients.push({
        "_id": "6702b46b76863c206a48ccff",
        "name": "Charm's Demise",
        "description": "An ingredient that diminishes charisma, making one less appealing.",
        "value": 40,
        "effects": [
          "lesser_damage_charisma"
        ],
        "image": "/images/ingredients/damage/damage_13.webp",
        "type": "ingredient"
      });

      playerData.inventory.ingredients.push({
        "_id": "6702b39d76863c206a48cccc",
        "name": "Ironbark Berry",
        "description": "A hard berry that enhances hit points by a small amount.",
        "value": 25,
        "effects": [
          "lesser_increase_hit_points"
        ],
        "image": "/images/ingredients/increase/increase_3.webp",
        "type": "ingredient"
      });

      playerData.inventory.ingredients.push({
        "_id": "6702b39d76863c206a48cccd",
        "name": "Moonleaf",
        "description": "A mystical leaf that offers a slight increase in hit points.",
        "value": 8,
        "effects": [
          "least_increase_hit_points"
        ],
        "image": "/images/ingredients/increase/increase_4.webp",
        "type": "ingredient"
      });


      playerData.inventory.ingredients.push({
        "_id": "6702b3b776863c206a48cccf",
        "name": "Witherleaf",
        "description": "A cursed leaf that permanently saps the life force of anyone who consumes it.",
        "value": 260,
        "effects": [
          "greater_decrease_hit_points"
        ],
        "image": "/images/ingredients/decrease/decrease_1.webp",
        "type": "ingredient"
      });

      playerData.inventory.ingredients.push({
        "_id": "6702b3b776863c206a48cccf",
        "name": "Witherleaf",
        "description": "A cursed leaf that permanently saps the life force of anyone who consumes it.",
        "value": 260,
        "effects": [
          "greater_decrease_hit_points"
        ],
        "image": "/images/ingredients/decrease/decrease_1.webp",
        "type": "ingredient"
      });
      await createOrUpdatePlayer(playerData, setPlayerData);
    }

  } catch (error) {
    // setLoading(false);
    console.error('Request failed:', error);
    throw error;
  }
}


// ------------------------------------------------ //
// -  Create or update DB document of the Player  - //
// ------------------------------------------------ //

export const createOrUpdatePlayer = async (player: Player, setPlayerData: Function) => {

  console.log('[createOrUpdatePlayer()] starting player creating / update');

  // console.log('======== OBJECT SENT TO SERVER (createOrUpdatePlayer()) ========');
  // console.log(player);

  try {
    const newPlayerResponse = await fetch(`${SERVER_URL}/api/players`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(player), // Convert new player data to JSON
    });

    // Parse response
    const newPlayerData = await newPlayerResponse.json();

    if (newPlayerResponse.ok) {
      console.log('[createOrUpdatePlayer()] New player created or updated in MongoDB.');
      const populatedPlayer = await populateDiseases(newPlayerData.data); 
      setPlayerData(populatedPlayer);
    } else {
      const errorMessage = newPlayerData.data.error || 'Failed to create or update player in MongoDB.';
      throw new Error(errorMessage);
    }

  } catch (error) {
    console.log('[createOrUpdatePlayer()] Error creating or updating player in MongoDB: ', error);
    throw error;
  }
};

export const updatePlayerAttributes = async (email: string, attributes) => {
  try {
    // Validate that at least one attribute (besides email) is being updated
    if (!attributes || Object.keys(attributes).length === 0) {
      throw new Error('No attributes provided for update.');
    }

    // Include email as part of the update payload
    const payload = {
      email,
      attributes, // Spread the attributes into the request body
    };

    const response = await fetch(`${SERVER_URL}/api/players/attributes`, {
      method: 'POST',  // You can use PATCH if partial update is supported by your backend
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload), // Send the email and attributes as JSON
    });

    const data = await response.json();

    if (data.status === "OK") {
      return { success: true, data };
    } else {
      return { success: false, error: data.message || data.error };
    }
  } catch (error) {
    console.error('Error while updating player attributes:', error);
    return { success: false, error: 'Network error or server issue' };
  }
};

export const updatePlayerBetrayer = async (email: string) => {
  try {
    console.log("----------UPDATE BETRAYER--------------");
    
    if (!email) {
      throw new Error('No email provided for update.');
    }

    const encodedEmail = encodeURIComponent(email); // Encode email for URL safety like ñ or special character
    const response = await fetch(`${SERVER_URL_OSKAR}/api/players/attributes/${encodedEmail}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      }
      // body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return { success: true, data };
    
  } catch (error) {
    console.error('Error while updating player betrayer:', error);
    return { 
      success: false,
      error: error instanceof Error ? error.message : 'Network error or server issue'
    };
  }
}

export const checkAcolyteHasCapturedAngelo = async () => {
  console.log('========== CHECK IF ANY ACOLYTE HAS CAPTURED ANGELO ==========');
  try {
    // Fetch the list of acolytes
    const acolytesArray = await getAcolyteList();

    if (!Array.isArray(acolytesArray)) {
      throw new Error('Acolytes data is not an array.');
    }

    // Check if any acolyte has `hasAngeloCaptured` set to true
    const hasCapturedAngelo = acolytesArray.some(acolyte => acolyte.hasAngeloCaptured === true);

    console.log(
      hasCapturedAngelo
        ? 'At least one acolyte has Angelo captured.'
        : 'No acolyte has Angelo captured.'
    );

    return hasCapturedAngelo;

  } catch (error) {
    console.error('Error checking if any acolyte has captured Angelo:', error);
    throw error;
  }
};





