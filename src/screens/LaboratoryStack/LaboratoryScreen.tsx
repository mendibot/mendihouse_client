import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, StatusBar } from 'react-native';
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

  useEffect(() => {

    setLoadingMessage('Getting ingredients for laboratory');

    let isMounted = true; // flag to track if component is mounted

    const fetchData = async () => {
      try {
        const data = await getIngredients();
        if (isMounted && data.success) {
          console.log("los datos finales:", JSON.stringify(data.data[0], null, 2));
          setIngredients(data.data);
          setDisplayedIngredients(data.data);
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


  const handleFilterButton = () => {
    setShowFilterModal(true);
  }

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/LaboratoryBackground.png')}>

      {showFilterModal && <IngredientFilterModal setShowModal={setShowFilterModal} ingredients={ingredients} displayedIngredients={displayedIngredients} setDisplayedIngredients={setDisplayedIngredients} />}
      
      <MainContainer>

        <FilterContainer>
          <FilterButton onPress={handleFilterButton}><KaotikaText>Filter</KaotikaText></FilterButton>
          <FilterButton><KaotikaText>Clear Filter</KaotikaText></FilterButton>
        </FilterContainer>

        <IngredientsContainer>
            <FlatList
              showsHorizontalScrollIndicator={false}
              data={displayedIngredients}
              keyExtractor={(item) => item.key}
              horizontal
              contentContainerStyle={{
                alignItems: 'center'
              }}
              renderItem={({ item }) => {
                return(
                  <IngredientContainer>
                    <IngredientPoster>
                      <Ingredients
                        ingredient={item}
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
  height:50%;
`

// -- SELECTED INGREDIENTS -- //
const SelectedIngredientsContainer = styled.View`
  width:100%;
  height:23%;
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

export default LaboratoryScreen;

