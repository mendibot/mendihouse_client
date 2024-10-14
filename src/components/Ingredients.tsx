import React from 'react';
import styled from 'styled-components/native';

const Ingredient = ({ ingredient, onAdd, onRemove, onMoreInfo }) => {
    const { _id, name, description, value, effects, image } = ingredient;

    const handleAdd = () => {
        onAdd(ingredient);
        console.log(`Added ingredient: ${name}`);
    };

    const handleRemove = () => {
        onRemove(_id);
        console.log(`Removed ingredient: ${name}`);
    };

    const handleMoreInfo = () => {
        onMoreInfo(_id);
        console.log(`More info for ingredient: ${name}`);
    };

    return (
        <IngredientContainer>
            <IngredientImage source={image } />
            <IngredientInfo>
                <IngredientName>{name}</IngredientName>
                <IngredientDescription>{description}</IngredientDescription>
                <IngredientValue>Value: {value}</IngredientValue>
                <IngredientEffects>Effects: {effects.join(', ')}</IngredientEffects>
            </IngredientInfo>
            <ButtonContainer>
                <ActionButton onPress={handleAdd}>
                    <ButtonText>+</ButtonText>
                </ActionButton>
                <ActionButton onPress={handleRemove}>
                    <ButtonText>-</ButtonText>
                </ActionButton>
                <InfoButton onPress={handleMoreInfo}>
                    <ButtonText>Info</ButtonText>
                </InfoButton>
            </ButtonContainer>
        </IngredientContainer>
    );
};

export default Ingredient;

// Styled components for styling
const IngredientContainer = styled.View`
    background-color: #f8f8f8;
    padding: 16px;
    margin: 8px 0;
    border-radius: 8px;
    flex-direction: row;
    align-items: center;
    shadow-color: #000;
    shadow-opacity: 0.25;
    shadow-radius: 3.84px;
    elevation: 5;
`;

const IngredientImage = styled.Image`
    width: 80px;
    height: 80px;
    border-radius: 10px;
    margin-right: 16px;
`;

const IngredientInfo = styled.View`
    flex: 1;
`;

const IngredientName = styled.Text`
    font-size: 18px;
    font-weight: bold;
    color: #333;
`;

const IngredientDescription = styled.Text`
    font-size: 14px;
    color: #666;
    margin-top: 4px;
`;

const IngredientValue = styled.Text`
    font-size: 14px;
    color: #333;
    margin-top: 6px;
`;

const IngredientEffects = styled.Text`
    font-size: 14px;
    color: #888;
    margin-top: 4px;
`;

const ButtonContainer = styled.View`
    flex-direction: column;
    align-items: flex-end;
`;

const ActionButton = styled.TouchableOpacity`
    background-color: #4CAF50; 
    padding: 8px;
    margin-top: 4px;
    border-radius: 5px;
`;

const InfoButton = styled.TouchableOpacity`
    background-color: #2196F3;
    padding: 8px;
    margin-top: 4px;
    border-radius: 5px;
`;

const ButtonText = styled.Text`
    color: white;
    font-size: 14px;
    text-align: center;
`;
