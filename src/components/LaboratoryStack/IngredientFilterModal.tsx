import React, { useEffect, useState, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import KaotikaDropdown from './KaotikaDropdown.tsx';
import { usePlayerData } from '../../context/PlayerDataContext.tsx';
import BackgroundImage from 'react-native-elements/dist/config/BackgroundImage';
import FadeInView from '../animations/FadeInView.tsx';


export default function IngredientFilterModal({setShowModal, ingredients, displayedIngredients, setDisplayedIngredients}) {

	// Attribute filter
	const [filteredAttribute, setFilteredAttribute] = useState(null);
	const [attributes, setAttributes] = useState([
		{label: 'Intelligence', value: 'intelligence'},
		{label: 'Dexerity', value: 'dexerity'},
		{label: 'Charisma', value: 'charisma'},
		{label: 'Constitution', value: 'constitution'},
		{label: 'Strength', value: 'strength'},
		{label: 'Insanity', value: 'insanity'},
		{label: 'Select an Attribute', value: ''},
	]);

	// Modifier filter
	const [filteredModifier, setFilteredModifier] = useState(null);
	const [modifiers, setModifiers] = useState([
		{label: 'Least', value: 'least'},
		{label: 'Lesser', value: 'lesser'},
		{label: 'Greater', value: 'greater'},
		{label: 'No modifier', value: 'no-modifier'},
		{label: 'Select an Modifier', value: ''},
	]);

	// Potion types filter
	const [filteredPotionType, setFilteredPotionType] = useState(null);

	const {playerData} = usePlayerData();

	let potionTypes;
	
	// Change potion types depending player role.
	if (playerData.role !== 'VILLANO')
	{
		potionTypes = {
			"antidote": "antidote",
			"elixir": "elixir",
			"essence": "essence",
		}
	} else 
	{
		potionTypes = {
			"poison": "poison",
			"venom": "venom",
			"stench": "stench",
		}
	}

	// Logistic of tapping over potion type button.
	const handlePotionTypePress = (pressedPotionType) => {

		// If the pressed option was already selected, deselect it.
		if (pressedPotionType === filteredPotionType) {
			setFilteredPotionType(null);
			return
		}
		
		setFilteredPotionType(pressedPotionType);
	}

	// Executed after tapping "Filter Ingredients" button.
	const calculateFilter = () => {
		console.log("a")
	}
	
	// Executed after tapping "Clear Ingredients" button.
	const clearFilter = () => {
		console.log("a")
	}

	const closeModal = () => {
		console.log('close modal');
		setShowModal(false);
	}

	return (
		<ModalBackground>
			<FadeInView style={{flex:1, justifyContent: 'center' }}>
				<ModalContainer>
					
					<CloseButton onPress={closeModal}><KaotikaText style={{fontSize: 20}}>X</KaotikaText></CloseButton>

					<KaotikaText style={{paddingTop: 10}}>Ingredients Filter</KaotikaText>

					<View style={styles.container}>
						<KaotikaText style={styles.label}>Potion Type</KaotikaText>

						{/* Potion Type */}
						<Row> 
							{playerData.role !== 'VILLANO' ?
								<>
									<PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.antidote)} style={{backgroundColor: filteredPotionType === potionTypes.antidote ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Antidote</KaotikaText></PotionTypeFilter>
									<PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.elixir)} style={{backgroundColor: filteredPotionType === potionTypes.elixir ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Elixir</KaotikaText></PotionTypeFilter>
									<PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.essence)} style={{backgroundColor: filteredPotionType === potionTypes.essence ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Essence</KaotikaText></PotionTypeFilter>
								</>
								:
								<>
									<PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.poison)} style={{backgroundColor: filteredPotionType === potionTypes.poison ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Poison</KaotikaText></PotionTypeFilter>
									<PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.venom)} style={{backgroundColor: filteredPotionType === potionTypes.venom ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Venom</KaotikaText></PotionTypeFilter>
									<PotionTypeFilter onPress={() => handlePotionTypePress(potionTypes.stench)} style={{backgroundColor: filteredPotionType === potionTypes.stench ? MAIN_BORDER_COLOR : BLUE_BACKGROUND }}><KaotikaText>Stench</KaotikaText></PotionTypeFilter>
								</>
							}
						</Row>
					</View>

					{/* Attribute Filter */}
					<Row>
						<KaotikaDropdown
							property={"Attribute"}
							value={filteredAttribute}
							setValue={setFilteredAttribute}
							items={attributes}
							setItems={setAttributes}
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
						<Button text={"Filter Ingredients"} onPress={calculateFilter} />
						<Button text={"Clear Filter"} onPress={clearFilter} />
					</ButtonContainer>
				</ModalContainer>
			</FadeInView>
	</ModalBackground>

	);

}

const Button = ({text, onPress}) => {
	return (
		<CustomButton onPress={onPress}>
			<KaotikaText>{text}</KaotikaText>
		</CustomButton>
	);
}

// -- Styled Components -- //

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
	background: ${BLUE_BACKGROUND};
	justify-content:center;
	padding: 2%;
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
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