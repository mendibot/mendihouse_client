import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Animated, ActivityIndicator, StatusBar } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';
import { getIngredients } from '../../../api';
import * as CONSTANTS from '../../constants/constants.tsx';
import SelectedIngredients from '../../components/SelectedIngredients.tsx';
import CreatePotionButton from '../../components/ButtonCreatePotion.tsx';
import Ingredients from '../../components/Ingredients.tsx';
import PotionIngredients from '../../classes/ingredients.mjs';
import Cauldron from '../../classes/cauldron.mjs';
import KaotikaItemSlot from '../../components/PlayerProfileStack/KaotikaItemSlot.tsx';
import { CONTAINER_TYPES, MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import IngredientFilterModal from '../../components/LaboratoryStack/IngredientFilterModal.tsx';
import { useLoading } from '../../context/LoadingContext.tsx';
import CustomSpinner from '../../components/CustomSpinner.tsx';
import { Alert } from 'react-native';
import { getDiseases } from '../../../api';
import { ToastAndroid  } from 'react-native';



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

  const { loading, setLoading, loadingMessage, setLoadingMessage } = useLoading();
  const [ingredients, setIngredients] = useState<IngredientType[]>([]);
  const [displayedIngredients, setDisplayedIngredients] = useState(ingredients);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [highestIngredientIndex, setHighestIngredientIndex] = useState<number | null>(1); // Track elevated ingredient index
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [potionDetails, setPotionDetails] = useState(null);
  const [diseases, setDiseases] = useState([]);
  const scrollX = useRef(new Animated.Value(0)).current

    ////FAKE
    useEffect(() => {
      cauldron = {}

    })
    // Inside the useEffect where cauldron is created
    // const cauldron = new Cauldron(selectedIngredients); // Ensure cauldron is in scope

  useEffect(() => {


    setLoadingMessage('Getting ingredients for laboratory');

    let isMounted = true; // flag to track if component is mounted


    const fetchData = async () => {
      try {
 
        const ingredientsData = await getIngredients();
        const diseasesData = await getDiseases();

        // console.log("-------INGREDIENTS--------");     
        // console.log(ingredientsData);

        // console.log("-------DISEASES--------");     
        // console.log(diseasesData.data);

        setDiseases(diseasesData.data);

        if (isMounted && ingredientsData.success && diseasesData.success) {

          // ////Create the ingredients
          // const ingredientss = PotionIngredients.load(ingredientsData.data);

          // // Create the cauldron with the ingredient instances
          // const cauldron = new Cauldron(ingredientss,diseasesData.data);
          // const ingredients = cauldron.ingredients.ingredients;
           
         //Pruebas
          // const potionResult1 = cauldron.createPotion([ingredients[0], ingredients[1]]);
          // console.log("-----Potion result 1 (2 ingredientes)-----");
          // console.log(potionResult1); 
       
          // const potionResult2 = cauldron.createPotion([ingredients[1], ingredients[2], ingredients[3]]);
          // console.log("-----Potion result 2 (3 ingredientes)-----");
          // console.log(potionResult2); 

          // const potionResult3 = cauldron.createPotion([ingredients[0], ingredients[6], ingredients[10], ingredients[4]]);
          // console.log("-----Potion result 3 (4 ingredientes)-----");
          // console.log(potionResult3); 

    
        if (isMounted && ingredientsData.success) {
          //console.log("los datos finales:", JSON.stringify(data.data[0], null, 2));
          setIngredients(
            
            ingredientsData.data,
            
          );
          setDisplayedIngredients([ 
            { key: 'left-spacer' }, 
            ...ingredientsData.data, 
            { key: 'right-spacer' } 

        ]);
          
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

    // This is the function to handle adding ingredients
      const handleAdd = (ingredient) => {
        // Check if the maximum number of ingredients (4) has been reached
        if (selectedIngredients.length >= 4) {
        ToastAndroid.show('Too Many Ingredients. You can only add a maximum of 4 ingredients.', ToastAndroid.SHORT);
        return; // Stop the function execution if the limit is reached
        }
        const newIngredient = { ...ingredient, key: `${ingredient.key}-${Date.now()}` }; // Generate a unique key
        
        
        
        setSelectedIngredients(prev => [...prev, newIngredient]); // Add the ingredient to the selected list
        //console.log(`Adding ingredient: ${ingredient.name}`);
        
      
    };

      const handleRemove = (ingredientKey) => {
      // Remove the ingredient by filtering out the one with the specified key
      setSelectedIngredients((prevIngredients) =>
        prevIngredients.filter((ingredient) => ingredient.key !== ingredientKey)
      );
      //console.log(`Removed ingredient with key: ${ingredientKey}`);
    };


  const handleFilterButton = () => {
    setShowFilterModal(true);
  }

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: true,
      listener: (event) => {
        const contentOffsetX = event.nativeEvent.contentOffset.x;
  
        // Calculate the center position
        const centerPosition = contentOffsetX + (CONSTANTS.ITEM_SIZE / 2); // Half the item width added to offset
        // Calculate the index of the ingredient closest to the center
        const index = Math.floor(centerPosition / CONSTANTS.ITEM_SIZE) + 1;
  
        // Check if the index is within bounds
        if (index >= 0 && index < displayedIngredients.length) {
          setHighestIngredientIndex(index); // Update the highest ingredient index
        }
      }
    }
  );

  const handleCreatePotion = () => {
    if (selectedIngredients.length < 2) {
      ToastAndroid.show('Please select at least two ingredients to create a potion.', ToastAndroid.SHORT);
      return;
    }

    console.log("---NEW INGREDIENT-----");
    console.log(selectedIngredients);

    // Create the cauldron with the selected ingredients
   ////Create the ingredients
   const ingredientss = PotionIngredients.load(selectedIngredients);

   // Create the cauldron with the ingredient instances
   const cauldron = new Cauldron(ingredientss,diseases);
   const ingredients = cauldron.ingredients.ingredients;

   const potionResult = cauldron.createPotion(ingredients);
          console.log("-----Potion result 1 (2 ingredientes)-----");
          console.log(potionResult); 


    // const potionResult = {
    //   name: "Mordor Potion",
    //   modifiers: {
    //     insanity: 0,
    //     hp: 20
    //   }
    // }

    setPotionDetails(potionResult);

    console.log('Cauldron created with ingredients:', selectedIngredients);
    console.log('Potion Created:', potionResult);

    // Here you can trigger any further actions required with the created potion
    // Alert.alert('Potion Created', `Your potion has been successfully created with ingredients: ${selectedIngredients.map(ing => ing.name).join(', ')}`);
  };
  

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  ////faster loading animation
  const getItemLayout = (data, index) => ({
    length: CONSTANTS.ITEM_SIZE,
    offset: CONSTANTS.ITEM_SIZE * index,
    index,
  });

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/LaboratoryBackground.png')}>

      {showFilterModal && <IngredientFilterModal setShowModal={setShowFilterModal} ingredients={ingredients} displayedIngredients={displayedIngredients} setDisplayedIngredients={setDisplayedIngredients} />}
      
      <MainContainer>

        <FilterContainer>
          <FilterButton onPress={handleFilterButton}><KaotikaText>Filter</KaotikaText></FilterButton>
          <FilterButton><KaotikaText>Clear Filter</KaotikaText></FilterButton>
        </FilterContainer>

        <IngredientsContainer>
            <Animated.FlatList
              showsHorizontalScrollIndicator={false}
              data={displayedIngredients}
              keyExtractor={(item) => item.key}
              horizontal
              snapToInterval={CONSTANTS.ITEM_SIZE}
              getItemLayout={getItemLayout}
              decelerationRate={0}
              scrollEventThrottle={1}
              contentContainerStyle={{
                alignItems: 'center'
              }}
              onScroll= {handleScroll}
              renderItem={({ item, index }) => {
                const inputRange = [
                  (index - 2) * CONSTANTS.ITEM_SIZE,
                  (index - 1)  * CONSTANTS.ITEM_SIZE,
                   index   * CONSTANTS.ITEM_SIZE,
              ];

              const translateY = scrollX.interpolate({
                inputRange,
                outputRange: [0, -50, 0],
                //extrapolate: 'clamp',
                
            });

            // Scale effect to make the highlighted ingredient larger
            const scale = highestIngredientIndex === index ? 1.1 : 1;

            // Highlight background style
            const backgroundColor = highestIngredientIndex === index ? 'rgba(0, 0, 0, 0.3)' : 'transparent';

            // Setting zIndex to make the middle poster appear above the others
            const zIndex = highestIngredientIndex === index ? 2 : 1;


            if (!item || !item.name) {
              return <DummyContainer />; // Render DummyContainer if there's no title
            }

            // if (item.key === 'left-spacer' || item.key === 'right-spacer') {
            // return <DummyContainer />; // Render the DummyContainer for spacers
            // }
                return(
                  <IngredientContainer as={Animated.View} style={{ transform: [{ scale }] }}>
                    <IngredientPoster as={Animated.View} style={{transform: [{translateY}], backgroundColor: backgroundColor,}}>
                      <Ingredients
                        ingredient={item}
                        // Conditionally pass the onAdd function only for the middle ingredient
                        onAdd={highestIngredientIndex === index ? handleAdd : null} // Show button only for the highest elevated item
                        onRemove={() => handleRemove(selectedIngredients[index].key)} // Pass removal function here
                        />
                    </IngredientPoster>
                  </IngredientContainer>
                )  
              }}
              />
        </IngredientsContainer>

        {/* Adjusted Selected Ingredients Container for Four Squares */}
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


        {/* <SelectedIngredientsContainer>
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
        </SelectedIngredientsContainer> */}

        <ButtonContainer>
        <CreatePotionButton potionDetails = {potionDetails} handleCreatePotion={handleCreatePotion} />
        </ButtonContainer>

        </MainContainer>
    </KaotikaBackground>
  );

};

// -- Styled Components -- //

const MainContainer = styled.View`
  height: 95%;
  justify-content: space-between;
`

// -- FILTERS -- //
const FilterContainer = styled.View`
  width:100%;
  height:12%;
  flex-direction: row;
  align-items: stretch;
  padding: 12px;
  gap: 5px;
`

const FilterButton = styled.TouchableOpacity`
  width: 50%;
  height: 50px;
  background: ${BLUE_BACKGROUND};
  justify-content:center;
  padding: 2%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 3px;
`

// -- INGREDIENTS -- //
const IngredientsContainer = styled.View`
  width:100%;
  height:65%;
  margin-top: 0px;
`

// Assuming your square container has a defined size in your constants
const SQUARE_ITEM_SIZE = CONSTANTS.ITEM_SIZE; // Use the same size for consistency

// -- SELECTED INGREDIENTS -- //
const SelectedIngredientsContainer = styled.View`
  width: 70%;
  flex: 0.15;
  height: ${SQUARE_ITEM_SIZE}px; 
  flex-direction: row; 
  justify-content: space-around; 
  align-items: center; 
  padding: 10px;
`;

const SelectedIngredientPoster = styled.View`
  width: ${SQUARE_ITEM_SIZE / 1.5}px; 
  height: ${SQUARE_ITEM_SIZE}px; 
  margin-horizontal: ${CONSTANTS.SPACING / 2}px; 
  padding: ${CONSTANTS.SPACING / 2}px;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  justify-content: center; 
`;

const EmptySlot = styled.View`
  width: ${SQUARE_ITEM_SIZE / 1.5}px; 
  height: ${SQUARE_ITEM_SIZE}px; 
  background-color: rgba(255, 255, 255, 0.1); 
  border-radius: 10px;
  align-items: center;
  justify-content: center;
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
  top: 40px;
`

// -- FlatList (Ingredients List) -- //
const IngredientContainer = styled.View`
  width: ${CONSTANTS.ITEM_SIZE}px; 
`;

const IngredientPoster = styled.View`
  margin-horizontal: ${CONSTANTS.SPACING}px;
  padding: ${CONSTANTS.SPACING * 1.5}px;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  
`;

const DummyContainer = styled.View`
  width: ${CONSTANTS.SPACER_ITEM_SIZE}px;
`

export default LaboratoryScreen;

