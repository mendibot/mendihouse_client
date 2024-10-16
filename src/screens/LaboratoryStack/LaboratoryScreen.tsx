import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Animated, ActivityIndicator, StatusBar } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';
import { getIngredients } from '../../../api';
import * as CONSTANTS from '../../constants/constants.tsx';
import Ingredients from '../../components/Ingredients';
import KaotikaItemSlot from '../../components/PlayerProfileStack/KaotikaItemSlot.tsx';
import { CONTAINER_TYPES, MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import IngredientFilterModal from '../../components/LaboratoryStack/IngredientFilterModal.tsx';
import { useLoading } from '../../context/LoadingContext.tsx';
import CustomSpinner from '../../components/CustomSpinner.tsx';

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
  const scrollX = useRef(new Animated.Value(0)).current

  useEffect(() => {

    setLoadingMessage('Getting ingredients for laboratory');

    let isMounted = true; // flag to track if component is mounted

    const fetchData = async () => {
      try {
        const data = await getIngredients();
        if (isMounted && data.success) {
          console.log("los datos finales:", JSON.stringify(data.data[0], null, 2));
          setIngredients(
            
            data.data, // Original movie data
            
          );
          setDisplayedIngredients([ // Update this line
            { key: 'left-spacer' }, // Left spacer
            ...data.data, // Original ingredient data
            { key: 'right-spacer' } // Right spacer
        ]);
          
          setLoading(false);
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
    // Logic for adding the ingredient
    console.log(`Adding ingredient: ${ingredient.name}`);
    // Update state or perform any actions as necessary
    };

    const handleRemove = (ingredientId) => {
    // Logic for removing the ingredient
    console.log(`Removed ingredient with ID: ${ingredientId}`);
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
  

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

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
                        onRemove={handleRemove} // Make sure to pass this to the Ingredients component too
                        />
                    </IngredientPoster>
                  </IngredientContainer>
                )  
              }}
              />
        </IngredientsContainer>

        <SelectedIngredientsContainer>
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
          <KaotikaItemSlot container={CONTAINER_TYPES.square} />
        </SelectedIngredientsContainer>

        <ButtonContainer>
          <MainButton>
            <KaotikaText>CREATE POTION</KaotikaText>
          </MainButton>
        </ButtonContainer>

        </MainContainer>
    </KaotikaBackground>
  );

};

// -- Styled Components -- //

const MainContainer = styled.View`
  height: 95%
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
// -- SELECTED INGREDIENTS -- //
const SelectedIngredientsContainer = styled.View`
  width:100%;
  height:12%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  padding: 10px;
`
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

