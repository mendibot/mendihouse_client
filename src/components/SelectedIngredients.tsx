import React, { useState } from 'react';
import { Modal } from 'react-native';
import styled from 'styled-components/native';
import * as CONSTANTS from '../constants/constants.tsx';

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
        <IngredientContainer>

            {/* ATTRIBUTES
            <IngredientContent>
                <IngredientName>{name}</IngredientName>
                <IngredientValue>value: {value}</IngredientValue>
                <IngredientModifierAttributes>{effects.join(', ')}</IngredientModifierAttributes>
            </IngredientContent> */}

            {/* Ingredient Image as Info Button */}
            <InfoButton onPress={handleMoreInfo}>
                <IngredientImage source={image} />
                <InfoText>info</InfoText>
            </InfoButton>

            {/* Remove Button Below the Image */}
            <RemoveButton onPress={handleRemove}>
                <ButtonText>-</ButtonText>
            </RemoveButton>

            {/* Modal for displaying detailed ingredient info */}
            <Modal visible={showModal} animationType="slide" transparent={true}>
                <ModalContainer>
                    <ModalContent>
                        <ModalTitle>{name}</ModalTitle>
                        <ModalValue>Value: {value}</ModalValue>
                        <ModalEffects>Effects: {effects.join(', ')}</ModalEffects>
                        <CloseButton onPress={handleCloseModal}>
                            <ButtonText>Close</ButtonText>
                        </CloseButton>
                    </ModalContent>
                </ModalContainer>
            </Modal>
        </IngredientContainer>
    );
};

export default Ingredient;

// Styled components for styling
const IngredientContainer = styled.View`
    background-color: transparent;
    padding: 0px;
    margin: 0px 0;
    border-radius: 8px;
    flex-direction: column; /* Stack image above buttons */
    align-items: center; /* Center the content horizontally */
    justify-content: center;
    shadow-color: #000;
    shadow-opacity: 0.25;
    shadow-radius: 3.84px;
    elevation: 5;
    width: ${CONSTANTS.ITEM_SIZE}px; /* same as in laboratory poster container*/
    margin-right: ${CONSTANTS.SPACING}px;
`;

const IngredientToAttribute = styled.Text`
    font-size: 14px; /* Adjust size according to your preference */
    font-weight: bold; /* Bold text */
    color: #333; /* Text color */
    margin-bottom: 2px; /* Space between name and image */
    text-align: center; /* Center the text */
    width: 100%; /* Extend the width to fill the container */
    overflow: hidden; /* Prevent text overflow */
`;

const IngredientImage = styled.Image`
    width: 60px;
    height: 60px;
    border-radius: 10px;
    margin-bottom: 12px; /* Space between the image and the buttons */
`;

const ActionButtonContainer = styled.View`
    flex-direction: row; /* Keep buttons in a row */
    justify-content: center; /* Center action buttons */
    width: 100%;
    align-items: center;
    padding-horizontal: 0px;
    margin-bottom: 8px; /* Space between action buttons and info button */
`;

const AddButton = styled.TouchableOpacity`
    background-color: #4CAF50; /* Green color for Add button */
    padding: 8px;
    margin-horizontal: 4px; /* Space between action buttons */
    border-radius: 5px;
    width: 40px;
    justify-content: center;
    align-items: center;
`;

const RemoveButton = styled.TouchableOpacity`
    background-color: #FF5722; /* Red color for Remove button */
    padding: 10px; /* Increased padding for a larger button */
    margin-horizontal: 4px; /* Space around remove button */
    border-radius: 50px; /* Make the button round */
    width: 50px; /* Fixed width for the button */
    height: 50px; /* Fixed height for the button */
    justify-content: center;
    align-items: center;
`;


const InfoButton = styled.TouchableOpacity`
    flex-direction: row; /* Align text and image in a row */
    align-items: center; /* Center them vertically */
    background-color: transparent; 
    padding: 2px;
    border-radius: 5px;
    justify-content: center;
    width: 70px; /* Width of the info button area */
    height: 60px;
    position: relative; /* Needed for absolute positioning of text */
    align-items: center; /* Center the image and text */
    margin-bottom: 1px; /* Space between the image and the buttons */
`;

const InfoText = styled.Text`
   position: absolute; /* Overlay the text */
    color: white; /* Text color */
    font-size: 14px; /* Text size */
    font-weight: bold; /* Text weight */
    text-align: center; /* Center the text */
    background-color: rgba(0, 0, 0, 0.6); /* Semi-transparent background for better readability */
    border-radius: 5px; /* Round the text background */
    padding: 2px; /* Padding around the text */
    bottom: 20%; /* Position the text towards the bottom */
`;

const ButtonText = styled.Text`
    color: white;
    font-size: 24px;
    text-align: center;
`;

// Modal Styles
const ModalContainer = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5); /* Semi-transparent background */
`;

const ModalContent = styled.View`
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    width: 80%;
    align-items: center;
`;

const ModalTitle = styled.Text`
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 10px;
    color: black;
`;

const ModalDescription = styled.Text`
    font-size: 16px;
    color: #666;
    margin-bottom: 5px;
`;

const ModalValue = styled.Text`
    font-size: 16px;
    color: #333;
    margin-bottom: 5px;
`;

const ModalEffects = styled.Text`
    font-size: 16px;
    color: #888;
    margin-bottom: 15px;
`;

const CloseButton = styled.TouchableOpacity`
    background-color: #FF5722;
    padding: 8px 16px;
    border-radius: 5px;
`;

const IngredientContent = styled.View`
    align-items: center;
    margin-bottom: 8px;
`;

const IngredientName = styled.Text`
    font-size: 13px;
    font-weight: bold;
    color: #333;
    text-align: center;
    margin-bottom: 4px;
`;

const IngredientValue = styled.Text`
    font-size: 14px;
    color: #666;
    margin-bottom: 4px;
`;

const IngredientModifierAttributes = styled.Text`
    font-size: 12px;
    color: #888;
    text-align: center;
`;
