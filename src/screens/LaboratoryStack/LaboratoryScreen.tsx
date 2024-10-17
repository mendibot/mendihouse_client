import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Animated, ActivityIndicator, StatusBar, ToastAndroid } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';
import { getIngredients } from '../../../api';
import * as CONSTANTS from '../../constants/constants.tsx';
import Ingredient from '../../components/Ingredient.tsx';
import SelectedIngredients from '../../components/SelectedIngredients.tsx';
import CreatePotionButton from '../../components/ButtonCreatePotion.tsx';
import PotionIngredients from '../../classes/ingredients.mjs';
import Cauldron from '../../classes/cauldron.mjs';
import KaotikaItemSlot from '../../components/PlayerProfileStack/KaotikaItemSlot.tsx';
import { CONTAINER_TYPES, MAIN_BORDER_COLOR, BLUE_BACKGROUND, SQUARE_ITEM_SIZE } from '../../constants/constants.tsx';
import IngredientFilterModal from '../../components/LaboratoryStack/IngredientFilterModal.tsx';
import { useLoading } from '../../context/LoadingContext.tsx';
import CustomSpinner from '../../components/CustomSpinner.tsx';
import { Alert } from 'react-native';
import { usePlayerData } from '../../context/PlayerDataContext.tsx';
import { capitalizeFirstLetter } from '../../utils/utils.js';
import { getDiseases } from '../../../api';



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

  // ---------------------- //
  // -----   STATES   ----- //
  // ---------------------- //

  const { playerData } = usePlayerData();
  const { loading, setLoading, loadingMessage, setLoadingMessage } = useLoading();
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [highestIngredientIndex, setHighestIngredientIndex] = useState<number | null>(1); // Track elevated ingredient index
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [potionDetails, setPotionDetails] = useState(null);
  const scrollX = useRef(new Animated.Value(0)).current
  
  // -- Ingredients States -- //
  const [allIngredients, setAllIngredients] = useState<IngredientType[]>([]);
  const [roleIngredients, setRoleIngredients] = useState<IngredientType[] | null>(null);
  const [displayedIngredients, setDisplayedIngredients] = useState(null);
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  // -- Filter States -- //
  const [filteredPotionType, setFilteredPotionType] = useState<string | null>(null);
  const [filteredAttribute, setFilteredAttribute] = useState<string | null>(null);
  const [filteredModifier, setFilteredModifier] = useState<string | null>(null);


  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //
  
  useEffect(() => {


    setLoadingMessage('Getting ingredients for laboratory');

    let isMounted = true; // flag to track if component is mounted


    const fetchData = async () => {
      try {
        const ingredientsData = await getIngredients();
        const diseasesData = await getDiseases();

        console.log("-------INGREDIENTS--------");     
        console.log(ingredientsData);

        console.log("-------DISEASES--------");     
        console.log(diseasesData.data);

        if (isMounted && ingredientsData.success && diseasesData.success) {

          ////Create the ingredients
          const ingredientss = PotionIngredients.load(ingredientsData.data);

          // Create the cauldron with the ingredient instances
          const cauldron = new Cauldron(ingredientss,diseasesData.data);
          const ingredients = cauldron.ingredients.ingredients;
           
         //Pruebas
          const potionResult1 = cauldron.createPotion([ingredients[0], ingredients[1]]);
          console.log("-----Potion result 1 (2 ingredientes)-----");
          console.log(potionResult1); 
       
          const potionResult2 = cauldron.createPotion([ingredients[1], ingredients[2], ingredients[3]]);
          console.log("-----Potion result 2 (3 ingredientes)-----");
          console.log(potionResult2); 

          const potionResult3 = cauldron.createPotion([ingredients[0], ingredients[6], ingredients[10], ingredients[4]]);
          console.log("-----Potion result 3 (4 ingredientes)-----");
          console.log(potionResult3); 

    
          if (isMounted && ingredientsData.success) {
            console.log("los datos finales:", JSON.stringify(data.data[0], null, 2));
            setAllIngredients(ingredientsData.data);
            setLoading(false);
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


  // Apply role-based filter when allIngredients change
  useEffect(() => {
    const roleFilteredIngredients = applyRoleFilter();
    setRoleIngredients(roleFilteredIngredients);
  }, [allIngredients]);


  // Update displayedIngredients when roleIngredients change
  useEffect(() => {
    setDisplayedIngredients(roleIngredients);
  }, [roleIngredients]);

  

  // ------------------------------- //
  // -----   LOGIC FUNCTIONS   ----- //
  // ------------------------------- //

  // This is the function to handle adding ingredients
  const handleAdd = (ingredient) => {

    // Check if the maximum number of ingredients (4) has been reached
    if (selectedIngredients.length >= 4) {
      ToastAndroid.show('You can only add a maximum of 4 ingredients.', ToastAndroid.SHORT);
      return; // Stop the function execution if the limit is reached
    }

    const newIngredient = { ...ingredient, key: `${ingredient.key}-${Date.now()}` }; // Generate a unique key
    setSelectedIngredients(prev => [...prev, newIngredient]); // Add the ingredient to the selected list
    console.log(`Adding ingredient: ${ingredient.name}`);
  };

  
  // Remove the ingredient by filtering out the one with the specified key
  const handleRemove = (ingredientKey) => {
    setSelectedIngredients((prevIngredients) =>
      prevIngredients.filter((ingredient) => ingredient.key !== ingredientKey)
    );
  };

  // Executed after clicking "Filter" button
  const handleFilterButton = () => {
    setShowFilterModal(true);
  }

  // Executed after clicking "Clear Filter" button
  const handleClearFilter = () => {
    setFilteredPotionType(null);
    setFilteredAttribute(null);
    setFilteredModifier(null);
    setDisplayedIngredients(roleIngredients);
  };


  // If the player is ACOLYTE show only the possitive effect ingredients, otherwise just show ingredients with negative effects.
  const applyRoleFilter = () => {
    const POSITIVE_EFFECT_TYPES = ['restore', 'boost', 'calm', 'increase'];
    const isAcolyte = playerData.role === 'ACOLYTE';

    return allIngredients.filter((ingredient) => {
      const hasPositiveEffect = ingredient.effects.some((effect) =>
        POSITIVE_EFFECT_TYPES.some((type) => effect.includes(type))
      );
      return isAcolyte ? hasPositiveEffect : !hasPositiveEffect;
    });
  };

  // Returns text of what has been filtered
  const getFilterLabel = () => {
    const filter: string[] = [];

    if (filteredPotionType) {
      filter.push(capitalizeFirstLetter(filteredPotionType));
    }

    if (filteredAttribute && filteredPotionType !== 'no-modifier') {
      const attribute = filteredAttribute
        .split('_')
        .map((word) => capitalizeFirstLetter(word))
        .join(' ');
      filter.push(attribute);
    }

    if (filteredModifier && filteredModifier !== 'no-modifier') {
      filter.push(capitalizeFirstLetter(filteredModifier));
    }

    return `Filter: ${filter.join(', ')}`;
  };
  

  // ------------------------------- //
  // -----   LOGIC FUNCTIONS   ----- //
  // ------------------------------- //

  const handleCreatePotion = () => {
    if (selectedIngredients.length < 2) {
      ToastAndroid.show('Please select at least two ingredients to create a potion.', ToastAndroid.SHORT);
      return;
    }

    // Create the cauldron with the selected ingredients
    // const cauldron = new Cauldron(selectedIngredients);
    // const potionResult = cauldron.createPotion(selectedIngredients);

    const potionResult = {
      name: "Mordor Potion",
      modifiers: {
        insanity: 0,
        hp: 20
      }
    }

    setPotionDetails(potionResult);

    console.log('Cauldron created with ingredients:', selectedIngredients);
    console.log('Potion Created:', potionResult);

    // Here you can trigger any further actions required with the created potion
    // Alert.alert('Potion Created', `Your potion has been successfully created with ingredients: ${selectedIngredients.map(ing => ing.name).join(', ')}`);
  };


  const handleScroll = Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {useNativeDriver: true});
  
  // Faster loading animation
  const getItemLayout = (data, index) => ({
    length: CONSTANTS.ITEM_SIZE,
    offset: CONSTANTS.ITEM_SIZE * index,
    index,
  });


  // ------------------------------- //
  // -----  RENDER COMPONENT   ----- //
  // ------------------------------- //

  const renderItem = (item, index) => {

    const inputRange = [
      (index - 2) * CONSTANTS.ITEM_SIZE,
      (index - 1)  * CONSTANTS.ITEM_SIZE,
       index   * CONSTANTS.ITEM_SIZE,
    ];

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [25, -25, 25],
      //extrapolate: 'clamp',
    });

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [1, 1.2, 1],
    });

    const zIndex = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    });
    
    if (!item || !item.name) {
      return <DummyContainer />; // Render DummyContainer if there's no title
    }

    return(
      <IngredientCard>
        <Animated.View
          style={{
            transform: [{ scale }, { translateY }],
            zIndex, // Asigna el zIndex interpolado
            elevation: zIndex, // Para Android
          }}
        >
          <Ingredient
            ingredient={item}
            onAdd={handleAdd} // Muestra el botón para agregar
            onRemove={handleRemove} // Asegúrate de pasar esto al componente Ingredient también
          />
        </Animated.View>
    </IngredientCard>
    )  
  }

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/LaboratoryBackground.png')}>

      {/* FILTER MODAL */}
      {showFilterModal && (
        <IngredientFilterModal
          handleClearFilter={handleClearFilter}
          filteredPotionType={filteredPotionType}
          filteredAttribute={filteredAttribute}
          setFilteredAttribute={setFilteredAttribute}
          filteredModifier={filteredModifier}
          setFilteredModifier={setFilteredModifier}
          setFilteredPotionType={setFilteredPotionType}
          setShowModal={setShowFilterModal}
          roleIngredients={roleIngredients}
          displayedIngredients={displayedIngredients}
          setDisplayedIngredients={setDisplayedIngredients}
        />
      )}

      {/* POTION CREATION SCREEN CONTENT */}
      <MainContainer>

        {/* FILTER BUTTONS ROW */}
        <FilterContainer>
            <Row>
            <FilterButton onPress={handleFilterButton}>
              <KaotikaText>Filter</KaotikaText>
            </FilterButton>
            <FilterButton onPress={handleClearFilter}>
              <KaotikaText>Clear Filter</KaotikaText>
            </FilterButton>
          </Row>
          {filteredPotionType || filteredAttribute || filteredModifier ? (
            <Row>
              <KaotikaText style={{ padding: '2%' }}>{getFilterLabel()}</KaotikaText>
            </Row>
          ) : null}
        </FilterContainer>

        {/* INGREDIENTS WHEEL */}
        <IngredientsContainer>
            <Animated.FlatList
              showsHorizontalScrollIndicator={false}
              data={[ 
                { key: 'left-spacer' }, 
                ...displayedIngredients,
                { key: 'right-spacer' }
              ]}
              keyExtractor={(item) => item.key}
              horizontal
              snapToInterval={CONSTANTS.ITEM_SIZE}
              getItemLayout={getItemLayout}
              decelerationRate={0}
              scrollEventThrottle={1}
              contentContainerStyle={{
                alignItems: 'center'
              }}
              onScroll={handleScroll}
              renderItem={({ item, index }) => renderItem(item,index)}
          />
        </IngredientsContainer>

        
        {/* SELECTED INGREDIENTS ROW */}
        <SelectedIngredientsContainer>
          {Array.from({ length: 4 }, (_, index) => (
            <SelectedIngredientPoster key={index}>
              {selectedIngredients[index] ? (
                <SelectedIngredients
                  ingredient={selectedIngredients[index]}
                  onRemove={() => handleRemove(selectedIngredients[index].key)} // Pass removal function
                  onInfo={() => {/* Handle info action */}} // Info action if needed
                  showDetails={false} // Hide extra details
                />
                ) : (
              <EmptySlot /> // Render an empty slot if no ingredient is available
            )}
            </SelectedIngredientPoster>
         ))}
        </SelectedIngredientsContainer>

        {/* CREATE POTION BUTTON ROW */}
        <ButtonContainer>
        <CreatePotionButton potionDetails = {potionDetails} handleCreatePotion={handleCreatePotion} />
        </ButtonContainer>

      </MainContainer>

    </KaotikaBackground>
  );

};

// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //

const MainContainer = styled.View`
  height: 95%;
`;

const Row = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 20px;
`;

// -- FILTERS -- //
const FilterContainer = styled.View`
  gap: 10%;
  height: 15%;
  align-items: center;
  justify-content: center;
`;

const FilterButton = styled.TouchableOpacity`
  margin: 0px 5px;
  width: 40%;
  height: 50px;
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: 2%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 3px;
`;
 
// -- INGREDIENTS WHEEL -- //
const IngredientsContainer = styled.View`
  height: 50%;  
`

const IngredientCard = styled.View`
  width: ${CONSTANTS.ITEM_SIZE}px; 
`;


const IngredientPoster = styled.View``

// const IngredientPoster = styled.View`
//   margin-horizontal: ${CONSTANTS.SPACING}px;
//   padding: ${CONSTANTS.SPACING * 1.5}px;
//   align-items: center;
//   border-radius: 10px;
// `;

const DummyContainer = styled.View`
  width: ${CONSTANTS.SPACER_ITEM_SIZE}px;
`

// -- SELECTED INGREDIENTS -- //
const SelectedIngredientsContainer = styled.View`
  height: 20%; 
  flex-direction: row; 
  justify-content: space-around; 
  align-items: center; 
  padding: 10px;
`;

// Ingredinets container
const SelectedIngredientPoster = styled.View`
  width: ${SQUARE_ITEM_SIZE / 1.5}px; 
  height: 100%; 
  align-items: center;
  justify-content: center; 
  border-radius: 10px;

  background-color: rgba(0, 0, 0, 0.4); 
  border: 1px solid ${MAIN_BORDER_COLOR};

`;

const EmptySlot = styled.View`
  width: 100%;
  height: 100%;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5); 
`;

// -- GENERATE BUTTON -- //
const ButtonContainer = styled.View`
  width:100%;
  height:15%;
  display: flex;
  align-items: center;
  justify-content: space-around;
`

const MainButton = styled.TouchableOpacity`
  background: ${BLUE_BACKGROUND};
  justify-content:center;
  padding: 4%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
`

export default LaboratoryScreen;
