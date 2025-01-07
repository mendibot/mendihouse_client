import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import styled from 'styled-components/native';

// Kaotika
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import KaotikaDropdown from './KaotikaDropdown.tsx';
import KaotikaText from '../../components/KaotikaText';
import FadeInView from '../../animations/FadeInView.tsx';
import { usePlayerData } from '../../context/PlayerDataContext.tsx';

export default function IngredientFilterModal({ scrollToStart, handleClearFilter, filteredPotionType, setFilteredPotionType, filteredAttribute, setFilteredAttribute, filteredModifier, setFilteredModifier, setShowModal, roleIngredients, displayedIngredients, setDisplayedIngredients }) {

  // ---------------------- //
  // -----   STATES   ----- //
  // ---------------------- //

  const { playerData } = usePlayerData();

  // Get positive / negative potion types depending player role.
  const potionTypes = (playerData.role === 'ACOLYTE' && !playerData.isBetrayer) ? ACOLYTE_POTION_TYPES
    : (playerData.role === 'ACOLYTE' && playerData.isBetrayer) ? ACOLYTE_BETRAYER_POTION_TYPES
      : VILLAIN_POTION_TYPES;

  // List of attributes options for Dropdown
  const [attributes, setAttributes] = useState(POTION_TYPES_ATTRIBUTES[0]);

  // List of modifiers options for Dropdown
  const [modifiers, setModifiers] = useState([
    { label: 'Least', value: 'least' },
    { label: 'Lesser', value: 'lesser' },
    { label: 'Greater', value: 'greater' },
    { label: 'No modifier', value: 'no-modifier' },
    { label: 'Select an Modifier (no filter)', value: null },
  ]);

  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //

  // If the potion type filter is changed, change attributes dropdown options.
  useEffect(() => {
    if (filteredPotionType === null) { setAttributes(POTION_TYPES_ATTRIBUTES[0]) }
    if (isAntiodeOrPoison(filteredPotionType)) { setAttributes(POTION_TYPES_ATTRIBUTES[0]) }
    if (isElixirOrVenom(filteredPotionType)) { setAttributes(POTION_TYPES_ATTRIBUTES[1]) }
    if (isEssenceOrStench(filteredPotionType)) { setAttributes(POTION_TYPES_ATTRIBUTES[2]) }
    if (isRare(filteredPotionType)) { setAttributes(POTION_TYPES_ATTRIBUTES[3]) }
    setFilteredAttribute(null)
  }, [filteredPotionType]);

  // (Debugging purpose) Each time displayed ingredients object is changed show data 
  useEffect(() => {
    // console.log(" === displayedIngredients === ");
    // 🡇 Show each ingredient in console 🡇
    // console.log(displayedIngredients);
    // displayedIngredients.forEach(ingredient => {
    // 	console.log(ingredient.effects[0]);
    // });
  }, [displayedIngredients]);

  // ------------------------------- //
  // -----   LOGIC FUNCTIONS   ----- //
  // ------------------------------- //

  // Logistic of tapping over potion type button.
  const handlePotionTypePress = (pressedPotionType) => {

    // If the pressed option was already selected, deselect it.
    if (pressedPotionType === filteredPotionType) {
      setFilteredPotionType(null);
      return
    }
    setFilteredPotionType(pressedPotionType);
  }

  // -- Filter / Clear filter logistic. -- //

  // Executed after changing any filter.
  useEffect(() => {
    calculateFilter();
  }, [filteredPotionType, filteredAttribute, filteredModifier]);

  const calculateFilter = () => {
    console.log(" ==== calculateFilter ===");
    console.log(`Potion type: ${filteredPotionType}`);
    console.log(`Attribute: ${filteredAttribute}`);
    console.log(`Modifier: ${filteredModifier}`);

    // Start with all available ingredients.
    let filtered = [...roleIngredients];

    // -- POTION TYPE FILTERS -- //

    // If is Antidote or Poison, include only restore and damage ingredients.
    if (isAntiodeOrPoison(filteredPotionType)) {
      filtered = filtered.filter(ingredient => ingredient.effects[0].includes("restore") || ingredient.effects[0].includes("damage"));
    }

    // If is Elixir or Venom, exclude ingredients that affect to hit_points and are boost, setback, frenzy and calm
    if (isElixirOrVenom(filteredPotionType)) {
      filtered = filtered.filter(ingredient => !ingredient.effects[0].includes("hit_points") && (ingredient.effects[0].includes("boost") || ingredient.effects[0].includes("setback") || ingredient.effects[0].includes("frenzy") || ingredient.effects[0].includes("calm")));
    }

    // If is Essence o Stench, includes ingredients that only affect hit_points and are increase or decrase
    if (isEssenceOrStench(filteredPotionType)) {
      filtered = filtered.filter(ingredient => ingredient.effects[0].includes("hit_points") && (ingredient.effects[0].includes("increase") || ingredient.effects[0].includes("decrease")));
    }

    if (isRare(filteredPotionType)) {
      filtered = filtered.filter(ingredient => ingredient.effects[0].includes("cleanse_parchment") || ingredient.effects[0].includes("unknown"));
    }

    // -- ATTRIBUTE FILTERS -- //

    if (filteredAttribute) {
      filtered = filtered.filter(ingredient => ingredient.effects[0].includes(filteredAttribute));
    }

    // -- MODIFIER FILTERS -- //

    if (filteredModifier) {

      if (filteredModifier !== 'no-modifier') {
        filtered = filtered.filter(ingredient => ingredient.effects[0].includes(filteredModifier));
      } else // User selected 'no-modifier' option.
      {
        let modifierList = modifiers.map(modifier => modifier.value).filter(modifier => modifier !== 'no-modifier' && modifier !== null);
        filtered = filtered.filter(ingredient => {
          let hasModifier = modifierList.some(modifier => ingredient.effects[0].includes(modifier));
          // We return only the ingredients that dont containt any modifier. 
          return !hasModifier;
        });
      }
    }

    scrollToStart();
    setDisplayedIngredients(filtered);
  }

  const closeModal = () => {
    setShowModal(false);
  }

  return (
    <ModalBackground>
      <FadeInView style={{ flex: 1, justifyContent: 'center' }}>
        <ModalContainer>

          <KaotikaText style={{ paddingTop: 10 }}>Ingredients Filter</KaotikaText>

          <View style={styles.container}>
            <KaotikaText style={styles.label}>Potion Type</KaotikaText>

            {/* Potion Type */}
            {(playerData.role === 'ACOLYTE' && !playerData.isBetrayer) ?
              <>
                <Row>
                  <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.antidote)} style={{ backgroundColor: filteredPotionType === potionTypes.antidote ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Antidote</KaotikaText></PotionTypeFilter>
                  <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.elixir)} style={{ backgroundColor: filteredPotionType === potionTypes.elixir ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Elixir</KaotikaText></PotionTypeFilter>
                </Row>
                <Row>
                  <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.essence)} style={{ backgroundColor: filteredPotionType === potionTypes.essence ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Essence</KaotikaText></PotionTypeFilter>
                  <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.rare)} style={{ backgroundColor: filteredPotionType === potionTypes.rare ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Rare</KaotikaText></PotionTypeFilter>
                </Row>
              </>
              : (playerData.role === 'ACOLYTE' && playerData.isBetrayer) ?
                <>
                  <Row>
                    <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.poison)} style={{ backgroundColor: filteredPotionType === potionTypes.poison ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Poison</KaotikaText></PotionTypeFilter>
                    <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.venom)} style={{ backgroundColor: filteredPotionType === potionTypes.venom ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Venom</KaotikaText></PotionTypeFilter>
                  </Row>
                  <Row>
                    <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.stench)} style={{ backgroundColor: filteredPotionType === potionTypes.stench ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Stench</KaotikaText></PotionTypeFilter>
                    <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.rare)} style={{ backgroundColor: filteredPotionType === potionTypes.rare ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Rare</KaotikaText></PotionTypeFilter>
                  </Row>
                </>
                :

                <Row>
                  <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.poison)} style={{ backgroundColor: filteredPotionType === potionTypes.poison ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Poison</KaotikaText></PotionTypeFilter>
                  <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.venom)} style={{ backgroundColor: filteredPotionType === potionTypes.venom ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Venom</KaotikaText></PotionTypeFilter>
                  <PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.stench)} style={{ backgroundColor: filteredPotionType === potionTypes.stench ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Stench</KaotikaText></PotionTypeFilter>
                </Row>
            }
          </View>

          {/* Attribute Filter */}
          <Row>
            <KaotikaDropdown
              property={"Attribute"}
              value={filteredAttribute}
              setValue={setFilteredAttribute}
              items={attributes}
              setItems={setAttributes}
              dropDownDirection='TOP'
            />
          </Row>

          {/* Modifier Filter */}
          <Row>
            <KaotikaDropdown
              property={"Modifier"}
              value={filteredModifier}
              setValue={setFilteredModifier}
              items={modifiers}
              setItems={setModifiers}
              dropDownDirection='TOP'
            />
          </Row>

          <ButtonContainer>
            <Button text={"Close"} onPress={closeModal} />
            <Button text={"Clear"} onPress={handleClearFilter} />
          </ButtonContainer>
        </ModalContainer>
      </FadeInView>
    </ModalBackground>

  );

}

const isAntiodeOrPoison = (potionType) => {
  return potionType === ACOLYTE_POTION_TYPES.antidote || potionType === VILLAIN_POTION_TYPES.poison;
}

const isElixirOrVenom = (potionType) => {
  return potionType === ACOLYTE_POTION_TYPES.elixir || potionType === VILLAIN_POTION_TYPES.venom;
}

const isEssenceOrStench = (potionType) => {
  return potionType === ACOLYTE_POTION_TYPES.essence || potionType === VILLAIN_POTION_TYPES.stench;
}

const isRare = (potionType) => {
  return potionType === ACOLYTE_POTION_TYPES.rare; //only for acolyte
};

const ACOLYTE_POTION_TYPES = {
  "antidote": "antidote",
  "elixir": "elixir",
  "essence": "essence",
  "rare": "rare",

}

const ACOLYTE_BETRAYER_POTION_TYPES = {
  "poison": "poison",
  "venom": "venom",
  "stench": "stench",
  "rare": "rare",
}

const VILLAIN_POTION_TYPES = {
  "poison": "poison",
  "venom": "venom",
  "stench": "stench",
}

// Index 1: Antidote / Poison (All types)
// Index 2: Elixir / Venom (All types but Hit Points)
// Index 3: Essence / Stench (Only Hit Points)
// Index 4: Rare (Parchment)
// Used as DropDown options in Potion Creation screen filter modal.
const POTION_TYPES_ATTRIBUTES = [
  [
    { label: 'Intelligence', value: 'intelligence' },
    { label: 'Dexterity', value: 'dexterity' },
    { label: 'Charisma', value: 'charisma' },
    { label: 'Constitution', value: 'constitution' },
    { label: 'Strength', value: 'strength' },
    { label: 'Insanity', value: 'insanity' },
    { label: 'Hit Points', value: 'hit_points' },
    { label: 'Select an Attribute (no filter)', value: null },
  ],
  [
    { label: 'Intelligence', value: 'intelligence' },
    { label: 'Dexterity', value: 'dexterity' },
    { label: 'Charisma', value: 'charisma' },
    { label: 'Constitution', value: 'constitution' },
    { label: 'Strength', value: 'strength' },
    { label: 'Insanity', value: 'insanity' },
    { label: 'Select an Attribute (no filter)', value: null },
  ],
  [
    { label: 'Hit Points', value: 'hit_points' },
    { label: 'Select an Attribute (no filter)', value: null },
  ],
  [
    { label: 'Cleanse Parchment', value: 'cleanse_parchment' },
    { label: 'Unknown', value: 'unknown' },
    { label: 'Select an Attribute (no filter)', value: null },
  ],
]


const Button = ({ text, onPress }) => {
  return (
    <CustomButton onPress={onPress}>
      <ButtonText>{text}</ButtonText>
    </CustomButton>
  );
}

// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //

const CloseButton = styled.TouchableOpacity`
	border-radius: 999px;
	border: 1px solid ${MAIN_BORDER_COLOR};
	position:absolute;
	right: 5%;
	top: 3%;
	padding: 2% 3%;
	text-align:center;
	color: white;
	z-index: 10;
`

const PotionTypeFilter = styled.TouchableOpacity`
	border: 2px solid ${MAIN_BORDER_COLOR};
	border-radius: 3px;
	padding: 5px 10px;
	margin: 4px 0px;
`
const Row = styled.View`
	flex-direction: row;
	align-items:center;
	justify-content:center;
	gap: 20px;
`

const ModalBackground = styled.View`
	background: rgba(0,0,0,0.7);
	position:absolute;
	top: 0px;
	left: 0px;
	width: 100%;
	height: 100%;
	z-index: 1;
	justify-content:center;
	align-items:center;
`

const ModalContainer = styled.View`
	height: 90%;
	width: 85%;
	background: ${BLUE_BACKGROUND};
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
	justify-content:space-evenly;
`

const ButtonContainer = styled.View`
	width:100%;
	height:15%;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: row;
	gap: 10px;
	padding: 10px;
`

const CustomButton = styled.TouchableOpacity`
	background: ${MAIN_BORDER_COLOR};
	justify-content:center;
	padding: 2%;
	border-radius: 5px;
`
const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: 25px;
`

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    marginBottom: 10,
    textAlign: 'left',
    zIndex: -2,
  },
});