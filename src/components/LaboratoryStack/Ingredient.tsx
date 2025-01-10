import React, { useState } from 'react';
import { Modal, Animated } from 'react-native';
import styled from 'styled-components/native';
import * as CONSTANTS from '../../constants/constants.tsx';
import { capitalizeFirstLetter } from '../../utils/utils';
import LinearGradient from 'react-native-linear-gradient';
import { scale, verticalScale } from '../../utils/scaling';

const Ingredient = ({ ingredient, onAdd, onRemove,addButtonOpacity, isButtonEnabled }) => {
    const { _id, name, description, value, effects, image, inventoryQuantity, availableQuantity} = ingredient;
    let effect = effects[0];

    return (

        <Card>
            {/* Ingredient Image */}
            <Image src={image} />

            {/*ATTRIBUTES */}
            <Content>
                <Name numberOfLines={1}>{name}</Name>
                <Value>{value}</Value>
                {(inventoryQuantity < 10000) &&
                    <Value>Available {availableQuantity}</Value>
                }
                <ModifierAttribute effect={effect} />
            </Content>

            {/* Button Container for Add and Remove buttons */}
            <ActionButtonContainer>
                {onAdd && (
                     <Animated.View style={{ opacity: addButtonOpacity }}>
                     <AddButton 
                     onPress={() => { onAdd(ingredient); }}
                     disabled={!isButtonEnabled || (availableQuantity === 0)}  // Disable the button if not centered
                     >
                         <ButtonText>ADD</ButtonText>
                     </AddButton>
                 </Animated.View>
                )}
            </ActionButtonContainer>
            
        </Card>
    );
};

export default Ingredient;

export const ModifierAttribute = ({effect}) => {

    const MODIFIERS = ['least', 'lesser', 'greater'];
    const ATTRIBUTES = ['cleanse_parchment', 'unknown', 'intelligence', 'dexterity', 'charisma', 'constitution', 'strength', 'insanity', 'hit_points'];
         
    let modifier = MODIFIERS.find(modifier => effect.includes(modifier));
    modifier = capitalizeFirstLetter(modifier);
    
    let attribute = ATTRIBUTES.find(attribute => effect.includes(attribute));
    attribute = attribute?.split('_')
                         .map((word) => capitalizeFirstLetter(word))
                         .join(' ');

    return (
        <LabelContainer>
            {modifier && <Label>{modifier}</Label>}
            {attribute && <Label>{attribute}</Label>}
        </LabelContainer>
    )

}

const Card = styled(LinearGradient).attrs({
    colors: [CONSTANTS.BLUE_BACKGROUND, '#16161a'], // Colors of the background gradient
    start: { x: 0.5, y: 0 }, 
    end: { x: 0.5, y: 1 }, 
})`
    padding: ${scale(5)}px;
    border-radius: ${scale(5)}px;
    flex-direction: column; /* Apila la imagen sobre los botones */
    align-items: center; /* Centra el contenido horizontalmente */
    justify-content: center;
    shadow-color: #000;
    shadow-opacity: 0.25;
    shadow-radius: 3.84px;
    elevation: 5;
    width: ${CONSTANTS.ITEM_SIZE}px; /* Igual que en el contenedor del póster de laboratorio */
    margin-right: ${CONSTANTS.SPACING}px;
    border: 1px solid ${CONSTANTS.MAIN_BORDER_COLOR};
`;

const Image = styled.Image`
    width: ${scale(50)}px;
    height: ${scale(50)}px;
    border-radius: ${scale(10)}px;
    margin-bottom: ${verticalScale(12)}px; /* Espacio entre la imagen y los botones */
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
    padding: 8px;
    border-radius: 5px;
    width: 100%;
    border: 1px solid ${CONSTANTS.MAIN_BORDER_COLOR};
    background: ${CONSTANTS.MAIN_BORDER_COLOR};
    opacity: .8;
`;

const ButtonText = styled.Text`
    color: ${CONSTANTS.BLUE_BACKGROUND};
    font-family: kaotika-font-bold;
    font-size: 18px;
    text-align: center;
`;

const Content = styled.View`
    align-items: center;
    margin-bottom: 8px;
`;

const Name = styled.Text`
	font-family: kaotika-font-bold;
    color: ${CONSTANTS.MAIN_BORDER_COLOR}; 
    font-size: 23px;
    text-align: center;
    margin-bottom: 4px;
`;

const Value = styled.Text`
    font-family: kaotika-font-bold;
    color: ${CONSTANTS.MAIN_BORDER_COLOR}; 
    font-size: 20px;
    opacity: .8;
    margin-bottom: 4px;
`;

const LabelContainer = styled.View`
    flex-direction:row;
    justify-content: space-between;
    gap: 10px;
`

const Label = styled.Text`
    font-family: kaotika-font-bold;
    opacity: .7;
    color: ${CONSTANTS.MAIN_BORDER_COLOR};
    border: 1px solid ${CONSTANTS.MAIN_BORDER_COLOR};
    background: rgba(0,0,0,.3);
    font-size: 15px;
    text-align: center;
    padding: 3px;
    border-radius: 3px;
`;


