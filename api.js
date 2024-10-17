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