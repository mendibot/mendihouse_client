const API_URL = `https://kaotika-server.fly.dev/ingredients`

export const getIngredients = async () => {
    try {
        let response = await fetch(API_URL);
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