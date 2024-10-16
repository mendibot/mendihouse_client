import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, StatusBar } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';
import { getIngredients } from '../../../api';
import * as CONSTANTS from '../../constants/constants.tsx';
import Ingredients from '../../components/Ingredients.tsx';
import PotionIngredients from '../../classes/ingredients.mjs';
import Cauldron from '../../classes/cauldron.mjs';
import Effect from '../../classes/effects.mjs';
import Ingredient from '../../classes/ingredient.mjs';

interface IngredientType {
  key: string;
  name: string;
  description: string;
  value: number;
  effects: string[];
  image: string;
  type: string;
}

const LaboratoryScreen = () => {
  const [ingredients, setIngredients] = useState<IngredientType[]>([]);
  const [loaded, setLoaded] = useState(false);


  useEffect(() => {
    let isMounted = true; // flag to track if component is mounted

    const fetchData = async () => {
      try {
        const data = await getIngredients();

        if (data && data.data && Array.isArray(data.data)) {

          ////Create the ingredients
          const ingredientss = PotionIngredients.load(data.data);

          // for (let i = 0; i < ingredientss.ingredients.length; i++) {
          //   const element = ingredientss.ingredients[i].effects;
          //   console.log(element);
          // }


          const prueba = [
            { "effects": [{ "attribute": "hit_points", "effect": "increase", "fullName": "greater_increase_hit_points", "modifier": "greater" }], "image": 14, "name": "Voidleaf", "value": 5 }
            ,
            { "effects": [{ "attribute": "hit_points", "effect": "increase", "fullName": "least_increase_hit_points", "modifier": "least" }], "image": 14, "name": "Voidleaf", "value": 5 }

          ];


          const ingredientInstances = prueba.map(item => Ingredient.from(item));

          // Crear el caldero con las instancias de ingredientes
          const cauldron = new Cauldron(ingredientInstances);

          // Crear la poción con los ingredientes
          const potionResult = cauldron.createPotion([ingredientInstances[0], ingredientInstances[1]]);
          console.log(potionResult);


          if (isMounted && data.success) {
            //console.log("Datos procesados:", JSON.stringify(data.data[0], null, 2));
            setIngredients(data.data); // Usa los datos directamente
            setLoaded(true);
          }
        }
      } catch (error) {
        console.error("Error fetching ingredients:", error);
        // Handle error here if needed, e.g., show a message to the user
      }
    };

    fetchData();




    return () => {
      isMounted = false; // cleanup on unmount
    };
  }, []);

  // Show loading indicators while fonts or movies are loading
  if (!loaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  const handleAdd = (ingredient: IngredientType) => {
    console.log(`Added ingredient: ${ingredient.name}`);
    // Logic to handle adding the ingredient to a list or cart
  };

  const handleRemove = (id: string) => {
    console.log(`Removed ingredient with ID: ${id}`);
    // Logic to handle removing the ingredient from a list or cart
  };

  const handleMoreInfo = (id: string) => {
    console.log(`More info for ingredient with ID: ${id}`);
    // Logic to show more information about the ingredient
  };

  return (
    <KaotikaBackground
      source={require('../../assets/img/backgrounds/LaboratoryBackground.png')}
    >
      <Container>
        <StatusBar />
        <KaotikaText style={styles.titleText}>Inside Laboratory</KaotikaText>
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={ingredients}
          keyExtractor={(item) => item.key}
          horizontal
          contentContainerStyle={{
            alignItems: 'center'
          }}
          renderItem={({ item }) => {
            return (
              <IngredientContainer>
                <IngredientPoster>
                  <Ingredients
                    ingredient={item}
                    onAdd={handleAdd}
                    onRemove={handleRemove}
                  />
                </IngredientPoster>
              </IngredientContainer>
            )
          }}
        />
      </Container>
    </KaotikaBackground>
  );
};

// Styled components
const Container = styled.View`
  flex: 1;
  justify-content: flex-start;
  align-items: center;
  padding: ${scale(20)}px; 
  padding-top: ${scale(270)}px; /* Add padding to the top to push content down */
`;

const IngredientContainer = styled.View`
  width: ${CONSTANTS.ITEM_SIZE * 0.4}px; 
   margin-right: ${scale(10)}px;
`;
const IngredientPoster = styled.View`
  margin-horizontal: ${CONSTANTS.SPACING}px;
  padding: ${CONSTANTS.SPACING * 1.5}px;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  
`;

const IngredientImage = styled.Image`
  width: 100%;
  height: ${CONSTANTS.ITEM_SIZE * 1.2}; 
  resize-mode: cover;
  border-radius: 16px;
  margin: 0 10px 0;
`;

const TitleText = styled.Text`
  color: white;
  font-size: ${scale(40)}; 
  margin-bottom: ${scale(20)}; 
  text-shadow-color: black;
  text-shadow-offset: ${scale(5)} ${scale(5)}; 
  text-shadow-radius: ${scale(4)}; 
`;

const ScrollViewContent = styled.View`
  align-items: center;
  padding-bottom: ${scale(20)};
`;

const LoadingText = styled.Text`
  color: white;
  font-size: ${scale(20)}; 
`;


const styles = StyleSheet.create({
  titleText: {
    color: 'white',
    fontSize: scale(40),
    marginBottom: scale(20),
    textShadowColor: 'black',
    textShadowOffset: { width: scale(5), height: scale(5) },
    textShadowRadius: scale(4),
  },
  scrollViewContent: {
    alignItems: 'center',
    paddingBottom: scale(20),
  },
});

export default LaboratoryScreen;

