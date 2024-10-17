import React, { useEffect, useState, useRef } from 'react';
import { Animated, Alert } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import Ingredients from '../../components/Ingredients';
import SelectedIngredients from '../../components/SelectedIngredients';
import IngredientFilterModal from '../../components/LaboratoryStack/IngredientFilterModal';
import CustomSpinner from '../../components/CustomSpinner';
import { scale } from '../../utils/scaling';
import { capitalizeFirstLetter } from '../../utils/utils';
import { getIngredients } from '../../../api';
import {
  CONTAINER_TYPES,
  MAIN_BORDER_COLOR,
  BLUE_BACKGROUND,
  ITEM_SIZE,
  SPACING,
  SPACER_ITEM_SIZE,
} from '../../constants/constants';
import { useLoading } from '../../context/LoadingContext';
import { usePlayerData } from '../../context/PlayerDataContext';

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
  const [allIngredients, setAllIngredients] = useState<IngredientType[]>([]);
  const [roleIngredients, setRoleIngredients] = useState<IngredientType[] | null>(null);
  const [displayedIngredients, setDisplayedIngredients] = useState<IngredientType[] | null>(null);
  const [showFilterModal, setShowFilterModal] = useState<boolean>(false);
  const [highestIngredientIndex, setHighestIngredientIndex] = useState<number | null>(1);
  const [selectedIngredients, setSelectedIngredients] = useState<IngredientType[]>([]);
  const scrollX = useRef(new Animated.Value(0)).current;

  // -- Filters -- //

  const [filteredPotionType, setFilteredPotionType] = useState<string | null>(null);
  const [filteredAttribute, setFilteredAttribute] = useState<string | null>(null);
  const [filteredModifier, setFilteredModifier] = useState<string | null>(null);

  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //

  useEffect(() => {
    setLoadingMessage('Getting ingredients for laboratory');
    let isMounted = true;

    const fetchData = async () => {
      try {
        const data = await getIngredients();
        if (isMounted && data.success) {
          setAllIngredients(data.data);
          setLoading(false);
        }
      } catch (error) {
        console.error('Error fetching ingredients:', error);
        // Optionally handle error, e.g., show a message to the user
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [setLoading, setLoadingMessage]);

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

  const handleAdd = (ingredient: IngredientType) => {
    if (selectedIngredients.length >= 4) {
      Alert.alert('Too Many Ingredients', 'You can only add a maximum of 4 ingredients.');
      return;
    }
    const newIngredient = { ...ingredient, key: `${ingredient.key}-${Date.now()}` };
    setSelectedIngredients((prev) => [...prev, newIngredient]);
  };

  const handleRemove = (ingredientKey: string) => {
    setSelectedIngredients((prevIngredients) =>
      prevIngredients.filter((ingredient) => ingredient.key !== ingredientKey)
    );
  };

  const handleClearFilter = () => {
    setFilteredPotionType(null);
    setFilteredAttribute(null);
    setFilteredModifier(null);
  };

  const applyRoleFilter = (): IngredientType[] => {
    const POSITIVE_EFFECT_TYPES = ['restore', 'boost', 'calm', 'increase'];
    const isAcolyte = playerData.role === 'ACOLYTE';

    return allIngredients.filter((ingredient) => {
      const hasPositiveEffect = ingredient.effects.some((effect) =>
        POSITIVE_EFFECT_TYPES.some((type) => effect.includes(type))
      );
      return isAcolyte ? hasPositiveEffect : !hasPositiveEffect;
    });
  };

  const handleFilterButton = () => {
    setShowFilterModal(true);
  };

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: true,
      listener: (event: any) => {
        const contentOffsetX = event.nativeEvent.contentOffset.x;
        const centerPosition = contentOffsetX + ITEM_SIZE / 2;
        const index = Math.floor(centerPosition / ITEM_SIZE) + 1;

        if (index >= 0 && displayedIngredients && index < displayedIngredients.length) {
          setHighestIngredientIndex(index);
        }
      },
    }
  );

  const getFilterLabel = (): string => {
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

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  const getItemLayout = (_data: any, index: number) => ({
    length: ITEM_SIZE,
    offset: ITEM_SIZE * index,
    index,
  });

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/LaboratoryBackground.png')}>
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

      <MainContainer>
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

        <IngredientsContainer>
          <Animated.FlatList
            showsHorizontalScrollIndicator={false}
            data={[
              { key: 'left-spacer' },
              ...(displayedIngredients || []),
              { key: 'right-spacer' },
            ]}
            keyExtractor={(item) => item.key}
            horizontal
            snapToInterval={ITEM_SIZE}
            getItemLayout={getItemLayout}
            decelerationRate={0}
            scrollEventThrottle={16}
            // contentContainerStyle={{
            //   alignItems: 'center',
            // }}
            onScroll={handleScroll}
            renderItem={({ item, index }) => {
              if (!item.name) {
                return <DummyContainer />;
              }

              const inputRange = [
                (index - 2) * ITEM_SIZE,
                (index - 1) * ITEM_SIZE,
                index * ITEM_SIZE,
              ];

              const translateY = scrollX.interpolate({
                inputRange,
                outputRange: [0, -50, 0],
              });

              const scaleValue = highestIngredientIndex === index ? 1.1 : 1;
              const backgroundColor =
                highestIngredientIndex === index ? 'rgba(0, 0, 0, 0.3)' : 'transparent';
              const zIndexValue = highestIngredientIndex === index ? 2 : 1;

              return (
                <IngredientContainer as={Animated.View} style={{ transform: [{ scale: scaleValue }], zIndex: zIndexValue }}>
                  <IngredientPoster
                    as={Animated.View}
                    style={{ transform: [{ translateY }], backgroundColor }}
                  >
                    <Ingredients
                      ingredient={item}
                      onAdd={highestIngredientIndex === index ? handleAdd : undefined}
                      onRemove={() => handleRemove(item.key)}
                    />
                  </IngredientPoster>
                </IngredientContainer>
              );
            }}
          />
        </IngredientsContainer>

        <SelectedIngredientsContainer>
          {Array.from({ length: 4 }, (_, index) => (
            <SelectedIngredientPoster key={index}>
              {selectedIngredients[index] ? (
                <SelectedIngredients
                  ingredient={selectedIngredients[index]}
                  onRemove={() => handleRemove(selectedIngredients[index].key)}
                  onInfo={() => {}}
                  showDetails={false}
                />
              ) : (
                <EmptySlot />
              )}
            </SelectedIngredientPoster>
          ))}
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

// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //

const MainContainer = styled.View`
  height: 95%;
  justify-content: space-between;
`;

// -- FILTERS -- //
const FilterContainer = styled.View`
  gap: 10%;
  height: 15%;
  align-items: center;
  justify-content: center;
`;

const Row = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 20px;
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

// -- INGREDIENTS -- //
const IngredientsContainer = styled.View`
  width: 100%;
  height: 65%;
  margin-top: 0px;
`;

const IngredientContainer = styled.View`
  width: ${ITEM_SIZE * 0.4}px;
  margin-right: ${scale(10)}px;
`;

const IngredientPoster = styled.View`
  margin-horizontal: ${SPACING}px;
  padding: ${SPACING * 1.5}px;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
`;

const DummyContainer = styled.View`
  width: ${SPACER_ITEM_SIZE}px;
`;

// -- SELECTED INGREDIENTS -- //
const SelectedIngredientsContainer = styled.View`
  width: 70%;
  flex: 0.15;
  height: ${ITEM_SIZE}px;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 10px;
`;

const SelectedIngredientPoster = styled.View`
  width: ${ITEM_SIZE / 1.5}px;
  height: ${ITEM_SIZE}px;
  margin-horizontal: ${SPACING / 2}px;
  padding: ${SPACING / 2}px;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  justify-content: center;
`;

const EmptySlot = styled.View`
  width: ${ITEM_SIZE / 1.5}px;
  height: ${ITEM_SIZE}px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  align-items: center;
  justify-content: center;
`;

// -- GENERATE BUTTON -- //
const ButtonContainer = styled.View`
  width: 100%;
  height: 15%;
  display: flex;
  align-items: center;
  justify-content: space-around;
`;

const MainButton = styled.TouchableOpacity`
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: 4%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
  top: 40px;
`;

export default LaboratoryScreen;
