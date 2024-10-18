import React, { useState } from 'react';
import { Modal, StyleSheet, Text } from 'react-native';
import styled from 'styled-components/native';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants';
import { scale, verticalScale, moderateScale } from '../../utils/scaling';
import { capitalizeFirstLetter } from '../../utils/utils';
import { ModifierAttribute } from './Ingredient';

const Ingredient = ({ ingredient, onAdd, onRemove }) => {

	const { _id, name, description, value, effects, image } = ingredient;
	const [showModal, setShowModal] = useState(false);

	const handleRemove = () => {
			onRemove(ingredient.key); // Use the key to identify the ingredient to be removed
		};

	const handleMoreInfo = () => {
			setShowModal(true);
	};

	const handleCloseModal = () => {
			setShowModal(false);
	};

	return (
		<>
			{/* Modal for displaying detailed ingredient info */}
			<Modal visible={showModal} animationType="slide" transparent={true}>
				<ModalContainer>
					<ModalContent>
						<ModalTitle>{name}</ModalTitle>
						<ModalValue>Value: {value}</ModalValue>
						<ModifierAttribute effect={effects[0]} />
						<CloseButton onPress={handleCloseModal}>
								<ButtonText>Close</ButtonText>
						</CloseButton>
				</ModalContent>
				</ModalContainer>
			</Modal>

			<IngredientContainer>
				{/* Ingredient Image as Info Button */}
				<InfoButton onPress={handleMoreInfo}>
						<IngredientImage source={image} />
				</InfoButton>

				{/* Remove Button Below the Image */}
				<RemoveButton onPress={handleRemove}>
						<RemoveButtonText>-</RemoveButtonText>
				</RemoveButton>
			</IngredientContainer>
		</>
	);
};

export default Ingredient;


// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //

const IngredientContainer = styled.View`
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
`;

const IngredientImage = styled.Image`
  width: ${props => scale(60)}px;
  height: ${props => scale(50)}px;
  resize-mode: contain;
`;

const RemoveButton = styled.TouchableOpacity`
  font-family: kaotika-font-bold;
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${scale(15)}px;
  height: ${scale(15)}px; 
  background-color: ${BLUE_BACKGROUND}; 
  position: absolute;
  top: ${verticalScale(5)}px;
  right: ${verticalScale(5)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 999px;
`;

const CloseButton = styled.TouchableOpacity`
	margin-top:15px;
	background-color: ${MAIN_BORDER_COLOR};
	padding: ${verticalScale(8)}px 16px;
	border-radius: 5px;
	color: white;
`;

const RemoveButtonText = styled.Text`
`

const InfoButton = styled.TouchableOpacity`
`;


// ----------------------------- //
// -----   MODAL STYLES   ----- //
// ----------------------------- //

const ModalContainer = styled.View`
	flex: 1;
	justify-content: center;
	align-items: center;
	background-color: rgba(0, 0, 0, 0.5); /* Semi-transparent background */
`;

const ModalContent = styled.View`
	background-color: ${BLUE_BACKGROUND}; 
	border: 1px solid ${MAIN_BORDER_COLOR};
	padding: 20px;
	border-radius: 10px;
	width: 80%;
	align-items: center;
`;

const ModalTitle = styled.Text`
	font-size: 40px;
	margin-bottom: 10px;
	color: ${MAIN_BORDER_COLOR};
	font-family: kaotika-font-bold;
`;

const ModalValue = styled.Text`
	opacity: .8;
	font-size: 25px;
	color: ${MAIN_BORDER_COLOR};
	font-family: kaotika-font-bold;
	margin-bottom: 15px;
`;

const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	color: ${BLUE_BACKGROUND};
	font-size: 24px;
	text-align: center;
	color: white;
`;

