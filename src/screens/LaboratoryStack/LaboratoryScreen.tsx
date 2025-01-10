import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Animated, ActivityIndicator, StatusBar, ToastAndroid, ImageBackgroundComponent } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale, verticalScale, moderateScale } from '../../utils/scaling';
import { getIngredients, getParchmentIngredients, getDiseases, createOrUpdatePlayer } from '../../api/api';
import * as CONSTANTS from '../../constants/constants.tsx';
import Ingredient from '../../components/LaboratoryStack/Ingredient.tsx';
import SelectedIngredients from '../../components/LaboratoryStack/SelectedIngredients.tsx';
import CreatedPotionModal from '../../components/LaboratoryStack/CreatedPotionModal.tsx';
import PurificationModal from '../../components/LaboratoryStack/PurificationModal.tsx';
import PotionIngredients from '../../classes/ingredients.mjs';
import Cauldron from '../../classes/cauldron.mjs';
import { CONTAINER_TYPES, MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import IngredientFilterModal from '../../components/LaboratoryStack/IngredientFilterModal.tsx';
import { useLoading } from '../../context/LoadingContext.tsx';
import CustomSpinner from '../../components/CustomSpinner.tsx';
import { usePlayerData } from '../../context/PlayerDataContext.tsx';
import { capitalizeFirstLetter, getAllIngredientsFromPlayerInventory, updateIngredientsForVillainDataBase, updateIngredientsReceivedFromDataBase } from '../../utils/utils';
import { useParchmentContext } from '../../context/ParchmentContext.tsx';
import { Disease } from '../../interfaces/potions/Disease.ts';
import { Antidote } from '../../interfaces/potions/Antidote.ts';
import { Poison } from '../../interfaces/potions/Poison.ts';
import { FailedPotion } from '../../interfaces/potions/FailedPotion.ts';
import { Stench } from '../../interfaces/potions/Stench.ts';
import { Essence } from '../../interfaces/potions/Essence.ts';
import { Elixir } from '../../interfaces/potions/Elixir.ts';
import { Venom } from '../../interfaces/potions/Venom.ts';
import { Potion } from '../../interfaces/potions/Potion.ts';

interface IngredientType {
  key: string;
  name: string;
  description: string;
  value: number;
  effects: string[];
  image: string;
  type: string;
  inventoryQuantity: number;
  availableQuantity: number;
}

const LaboratoryScreen = () => {

  // ---------------------- //
  // -----   STATES   ----- //
  // ---------------------- //

  const { playerData, setPlayerData } = usePlayerData();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [potionDetails, setPotionDetails] = useState<Antidote | Poison | FailedPotion | Stench | Essence | Venom | Elixir | Potion | undefined>();
  const [diseases, setDiseases] = useState<Disease[]>([]);
  const scrollX = useRef(new Animated.Value(0)).current
  const flatListRef = useRef<FlatList>(null);
  const [potionModalVisible, setPotionModalVisible] = useState(false);

  // -- Ingredients States -- //
  const [allIngredients, setAllIngredients] = useState<IngredientType[]>([]);
  const [roleIngredients, setRoleIngredients] = useState<IngredientType[] | null>([]);
  const [displayedIngredients, setDisplayedIngredients] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [parchmentIngredients, setParchmentIngredients] = useState([]);

  // -- Filter States -- //
  const [isFilterApplied, setIsFilterApplied] = useState(false);
  const [filteredPotionType, setFilteredPotionType] = useState<string | null>(null);
  const [filteredAttribute, setFilteredAttribute] = useState<string | null>(null);
  const [filteredModifier, setFilteredModifier] = useState<string | null>(null);

  // -- Track centered index -- //
  const [centeredIndex, setCenteredIndex] = useState<number | null>(null);

  // -- Tower ingredients states -- //
  const { parchmentStatus, setParchmentStatus, towerIngredientsStatus, setTowerIngredientsStatus } = useParchmentContext();


  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //

  useEffect(() => {

    setLoading(true);
    setLoadingMessage('Getting ingredients for laboratory');
    let isMounted = true;

    const fetchData = async () => {
      try {
        const ingredientsData = await getIngredients();
        const diseasesData = await getDiseases();
        const ingredientsParchment = await getParchmentIngredients();

        if (diseasesData !== undefined) {
          setDiseases(diseasesData);
        }

        setParchmentIngredients(ingredientsParchment.data);

        if (isMounted && ingredientsData.success && diseasesData) {

          // Create the ingredients
          // const ingredientss = PotionIngredients.load(ingredientsData.data);
          if (isMounted && ingredientsData.success && ingredientsParchment.success) {

            if (playerData.role === "ACOLYTE") {
              const playersIngredients = getAllIngredientsFromPlayerInventory(playerData.inventory.ingredients);
              const parchmentIngredients = updateIngredientsReceivedFromDataBase(ingredientsParchment.data);

              setAllIngredients([...playersIngredients, ...parchmentIngredients]);
            } else if (playerData.role === "VILLAIN") {
              const allIngredients = updateIngredientsForVillainDataBase(ingredientsData.data);
              setAllIngredients([...allIngredients]);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching ingredients:", error);
      } finally {
        if (isMounted) {
          // setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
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

  useEffect(() => {
    if (displayedIngredients && displayedIngredients.length > 0) {
      setLoading(false);
    }
  }, [displayedIngredients])

  // When any filter state is changed update isFilterApplied state.
  useEffect(() => {
    // '!!' is used to make sure the evaluation returned is a boolean.
    setIsFilterApplied(!!(filteredPotionType || filteredAttribute || filteredModifier));
  }, [filteredPotionType, filteredAttribute, filteredModifier]);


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
    ingredient.availableQuantity--;
    const newIngredient = { ...ingredient, key: `${ingredient.key}-${Date.now()}` }; // Generate a unique key
    setSelectedIngredients(prev => [...prev, newIngredient]); // Add the ingredient to the selected list
    console.log(`Adding ingredient: ${ingredient.name}`);
  };


  // Remove the ingredient by filtering out the one with the specified key
  const handleRemove = (ingredientKey: string) => {

    // Get the real key of the deselected ingredient
    const ingredientRealKey = ingredientKey.split("-")[0];
    // Get the position on the all ingredients of the ingredient with the key we want to deselect 
    const indexOfIngredientDeselected = allIngredients.findIndex((item: any) => item.key === ingredientRealKey);
    // Add one unit to the available quantity to the ingredient 'availableQuantity' value
    if (indexOfIngredientDeselected !== -1) {
      allIngredients[indexOfIngredientDeselected].availableQuantity++;
    }

    setSelectedIngredients((prevIngredients) =>
      prevIngredients.filter((ingredient) => ingredient.key !== ingredientKey)
    );
  };

  // Executed after clicking "Filter" button
  const handleFilterButton = () => {
    setShowFilterModal(true);
  }

  const scrollToStart = () => {
    if (flatListRef.current) {
      flatListRef.current.scrollToOffset({ offset: 0, animated: true });
    }
  };


  // Executed after clicking "Clear Filter" button
  const handleClearFilter = () => {
    // If has a filter reset the scroll, otherwise keep the scroll as it is.
    if (isFilterApplied) {
      scrollToStart();
    }
    setFilteredPotionType(null);
    setFilteredAttribute(null);
    setFilteredModifier(null);
    setDisplayedIngredients(roleIngredients);
  };


  // If the player is ACOLYTE show only the possitive effect ingredients, otherwise just show ingredients with negative effects.
  const applyRoleFilter = () => {
    const POSITIVE_EFFECT_TYPES = ['restore', 'boost', 'calm', 'increase'];
    const isAcolyte = playerData.role === 'ACOLYTE';

    // Filter the ingredients based on the player's role and effects
    let filteredIngredients = allIngredients.filter((ingredient) => {
      const hasPositiveEffect = ingredient.effects.some((effect) =>
        POSITIVE_EFFECT_TYPES.some((type) => effect.includes(type))
      );
      return (isAcolyte && !playerData.isBetrayer) ? hasPositiveEffect : !hasPositiveEffect;
    });

    // Check if the player has both 'parchment' and 'ingredientsBag'
    if (parchmentStatus && towerIngredientsStatus) {
      filteredIngredients = [...filteredIngredients, ...parchmentIngredients];
    }

    return filteredIngredients;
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

  const handleCreatePotion = () => {
    if (selectedIngredients.length < 2) {
      setPotionDetails(undefined); //reset the before potion to null
      ToastAndroid.show('Please select at least two ingredients to create a potion.', ToastAndroid.SHORT);
      return; //FINISH the function 
    }

    // Show the modal
    setPotionModalVisible(true);

    // Create the cauldron with the selected ingredients
    // Create the ingredients
    const ingredientss = PotionIngredients.load(selectedIngredients);

    // Create the cauldron with the ingredient instances
    const cauldron = new Cauldron(ingredientss, diseases, playerData);
    const ingredients = cauldron.ingredients.ingredients;

    const potionResult: any = cauldron.createPotion(ingredients);

    setPotionDetails(potionResult);
    updatePlayerAfterCreatingPotion(potionResult);

    console.log('Cauldron created with ingredients:', selectedIngredients);
    console.log('Potion Created:', potionResult);
  };

  // Function to update the player data on the database after creating a potion
  const updatePlayerAfterCreatingPotion = async (potion: any) => {

    // Add the created potion to the correct inventory section
    switch (potion.type) {
      case "antidote":
      case "Poison":
        playerData.inventory.antidote_potions.push(potion);
        break;
      case "elixir":
      case "venom":
      case "failed":
        playerData.inventory.enhancer_potions.push(potion);
        break;
      case "essence":
      case "stench":
        playerData.inventory.healing_potions.push(potion);
        break;

      default:
        break;
    }

    if (playerData.role === "ACOLYTE") {
      selectedIngredients.forEach((ingredient: IngredientType) => {
        // Get the real key of the deselected ingredient
        const ingredientRealKey = ingredient.key.split("-")[0];

        // %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
        // Update the ingredient from the player data ingredients inventory
        // %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

        // Get the position on the all ingredients of the ingredient with the key we want to deselect 
        const indexOfIngredientDeselected = playerData.inventory.ingredients.findIndex((item: any) => item._id === ingredientRealKey);
        // Add one unit to the available quantity to the ingredient 'availableQuantity' value
        if (indexOfIngredientDeselected !== -1) {
          playerData.inventory.ingredients.splice(indexOfIngredientDeselected, 1);
        }

        // %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
        // Update the inventoryQuantity value of the ingredients on the allIngredients state array
        // %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

        // Get the position on the all ingredients of the ingredient with the key we want to deselect 
        const indexOfIngredientToDelete = allIngredients.findIndex((item: any) => item.key === ingredientRealKey);
        // Add one unit to the available quantity to the ingredient 'availableQuantity' value
        if (indexOfIngredientToDelete !== -1) {
          allIngredients[indexOfIngredientToDelete].inventoryQuantity--;
          // Is there is no units of ingredient delete the ingredient 
          // console.log(" QTY INVENTORY "+ allIngredients[indexOfIngredientToDelete].inventoryQuantity);
        }

        // %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
        // Update the inventoryQuantity value of the ingredients on the parchmentIngredients state array
        // %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

        // Get the position on the all ingredients of the ingredient with the key we want to deselect 
        const indexOfParchmentIngredientToDelete = parchmentIngredients.findIndex((item: any) => item.key === ingredientRealKey);
        // Add one unit to the available quantity to the ingredient 'availableQuantity' value
        if (indexOfParchmentIngredientToDelete !== -1) {
          parchmentIngredients[indexOfParchmentIngredientToDelete].inventoryQuantity--;
          // // Is there is no units of ingredient delete the ingredient 
          // console.log(" QTY INVENTORY "+ parchmentIngredients[indexOfParchmentIngredientToDelete].inventoryQuantity);
        }


      });
      // Filter the ingredients with at least one value on unventoryQuantity
      const newAllIngredients = allIngredients.filter((item: any) => item.inventoryQuantity > 0)
      const newParchmentIngredients = parchmentIngredients.filter((item: any) => item.inventoryQuantity > 0)

      // Add the updated ingredients list
      setAllIngredients(newAllIngredients)
      setParchmentIngredients(newParchmentIngredients)
    }

    await createOrUpdatePlayer(playerData, setPlayerData);
  }

  const closePotionModal = () => {
    setSelectedIngredients([]);
    setPotionModalVisible(false);
  }

  // Check if the selected ingredients will create a potion of purification.
  const isPotionOfPurification = () => {
    const requiredIngredientsName = ["Dragon's Blood Resin", 'Gloomshade Moss']; // Required ingredients to create a Potion of Purification.
    const areCorrectIngredients = requiredIngredientsName.every(requiredIngredientName => selectedIngredients.some(ingredient => ingredient.name === requiredIngredientName));
    return (selectedIngredients.length === 2 && areCorrectIngredients);
  }

  // Handle scroll to calculate the index of the centered item
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: true,
      listener: (event) => {
        const contentOffsetX = event.nativeEvent.contentOffset.x;
        const index = Math.round(contentOffsetX / CONSTANTS.ITEM_SIZE) + 1; // Calculate centered item index
        setCenteredIndex(index); // Set the centered index
      },
    }
  );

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
      (index - 1) * CONSTANTS.ITEM_SIZE,
      index * CONSTANTS.ITEM_SIZE,
    ];

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [35, -15, 35],
    });

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.95, 1.15, 0.95],
    });

    const zIndex = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    });

    // Opacity specifically for the "Add" button (make it disappear near edges)
    const addButtonOpacity = scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0], // Fully visible in the center, invisible on the sides
      extrapolate: 'clamp',
    });

    // Check if the item is centered (index should be equal to the centered index)
    const isButtonEnabled = centeredIndex === null || centeredIndex === index;

    if (!item || !item.name) {
      return <DummyContainer />;
    }

    return (
      <IngredientCard>
        <Animated.View
          style={{
            transform: [{ scale }, { translateY }],
            zIndex,
            elevation: zIndex,
            opacity: 1,
          }}
        >
          <Ingredient
            ingredient={item}
            onAdd={handleAdd}
            onRemove={handleRemove}
            addButtonOpacity={addButtonOpacity}
            isButtonEnabled={isButtonEnabled}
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
          handleClearFilter={() => { handleClearFilter() && setShowFilterModal(false) }}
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
          scrollToStart={scrollToStart}
        />
      )}

      {/* Conditional rendering based on isPotionOfPurification */}
      {potionDetails?.constructor.name === "Purification" ? (
        <PurificationModal
          isModalVisible={potionModalVisible}
          closeModal={closePotionModal}
          potionDetails={potionDetails}
        />
      ) : (
        <CreatedPotionModal
          isModalVisible={potionModalVisible}
          closeModal={closePotionModal}
          potionDetails={potionDetails}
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
            {isFilterApplied &&
              <FilterButton onPress={handleClearFilter}>
                <KaotikaText>Clear Filter</KaotikaText>
              </FilterButton>
            }
          </Row>
          {isFilterApplied ? (
            <Row>
              <KaotikaText style={{ padding: '2%' }}>{getFilterLabel()}</KaotikaText>
            </Row>
          ) : null}
        </FilterContainer>

        {/* INGREDIENTS WHEEL */}
        <IngredientsContainer>
          {
            displayedIngredients.length > 0
              ?
              <Animated.FlatList
                ref={flatListRef}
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
                initialNumToRender={3}  // Set the number of items to render initially
                windowSize={3}  // Number of items FlatList keeps in memory outside of the visible window
                decelerationRate={0}
                scrollEventThrottle={16}
                contentContainerStyle={{
                  alignItems: 'center'
                }}
                onScroll={handleScroll}
                renderItem={({ item, index }) => renderItem(item, index)}
              />
              :
              <KaotikaText fontSize={35} style={{ backgroundColor: BLUE_BACKGROUND, margin: scale(20), padding: scale(20), borderColor: MAIN_BORDER_COLOR, borderWidth: 1, borderRadius: 3 }}>You have no ingredient that match the filter.</KaotikaText>
          }
        </IngredientsContainer>

        {/* SELECTED INGREDIENTS ROW */}
        <SelectedIngredientsContainer>
          {Array.from({ length: 4 }, (_, index) => (
            <SelectedIngredientPoster key={index}>
              {selectedIngredients[index] ? (
                <SelectedIngredients
                  ingredient={selectedIngredients[index]}
                  onRemove={() => handleRemove(selectedIngredients[index].key)} // Pass removal function
                  onInfo={() => {/* Handle info action */ }} // Info action if needed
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
          <MainButton onPress={handleCreatePotion}>
            {isPotionOfPurification() ?
              <KaotikaText fontSize={20}>CREATE POTION OF PURIFICATION</KaotikaText>
              :
              <KaotikaText fontSize={22}>CREATE POTION</KaotikaText>}
          </MainButton>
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
  align-items:center;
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
  width: 40%;
  height: ${scale(50)}px;
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: ${scale(10)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: ${scale(3)}px;
`;


// -- INGREDIENTS WHEEL -- //
const IngredientsContainer = styled.View`
  height: 50%;  
  flex:1;
  align-items: center;
  justify-content: center;
`

const IngredientCard = styled.View`
  width: ${CONSTANTS.ITEM_SIZE}px; 
`;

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
  gap:5px;
`;

// Ingredinets container
const SelectedIngredientPoster = styled.View`
  width: ${CONSTANTS.SELECTED_INGREDIENT_WIDTH}px; 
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
  justify-content: center;
  padding: 4%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
`;

export default LaboratoryScreen;
