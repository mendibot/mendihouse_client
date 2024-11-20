import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import { scale } from '../../utils/scaling';
import { capitalizeFirstLetter } from '../../utils/utils';

const CreatedPotionModal = ({ isModalVisible, potionDetails, closeModal }) => {

  const potionHasModifiers = () => {
    return potionDetails.modifier && Object.values(potionDetails.modifier).some(value => value!=0);
  }

  const isFailedPotion = () => {
    return potionDetails?.constructor.name === 'FailedPotion';
  }

  const renderPotionModifiers = () => {
    return Object.entries(potionDetails.modifier)
      .map(([key, value]) => {
        const attribute = key
          ?.split('_')
          .map((word) => capitalizeFirstLetter(word))
          .join(' ');

        if (value !== 0) {
          return <KaotikaText color="gray" key={key}>{`${attribute} : ${value}`}</KaotikaText>;
        }
        return null;
      });
  };

  return (
    <>
      {potionDetails && (
        <Modal
          transparent
          visible={isModalVisible}
          animationType="slide"
          onRequestClose={closeModal}
          
        >
          <ModalContainer>
            <ModalContent style={styles.modalContainer}>

              <>
                <KaotikaText style={styles.potionName} fontSize={35} color={MAIN_BORDER_COLOR}>{potionDetails.name}</KaotikaText>

                {potionHasModifiers() && !isFailedPotion() ? (
                  <>
                    <KaotikaText style={styles.potionModifiers} color="white">Modifiers</KaotikaText>
                    {renderPotionModifiers()}
                  </>
                ) : (
                  <KaotikaText style={[styles.potionModifiers, { opacity: 0.5 }]}>
                    {
                      isFailedPotion() ? "This potion's effects are unknown..." :
                      !potionHasModifiers() ? 'Drinking this potion has no effect.' :
                      ''
                    }
                  </KaotikaText>
                )}
              </>

              <CloseButton>
                <TouchableOpacity onPress={closeModal}>
                  <KaotikaText>Close</KaotikaText>
                </TouchableOpacity>
              </CloseButton>
              
            </ModalContent>
          </ModalContainer>
        </Modal>
      )}
    </>
  )
};

// Styled Components for the Modal
const ModalContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.7);
`;

const ModalContent = styled.View`
  width: 80%;
  padding: 20px;
  background-color: ${BLUE_BACKGROUND};
  border-radius: 10px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  align-items: center;
`;

const CloseButton = styled.TouchableOpacity`
  background: ${MAIN_BORDER_COLOR};
  justify-content: center;
  padding: 2%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
  margin-top: 20px;
  padding: 8px;
  opacity: .7;
`;

// Styles for the modal text
const styles = StyleSheet.create({
  potionName: {
    marginBottom: 5,
  },
  potionModifiers: {
    fontSize: scale(30),
    marginBottom: 5,
    opacity: .6,
  },
  potionImage: {
    width: scale(150), // Adjust size as needed
    height: scale(150), // Adjust size as needed
    marginTop: scale(10),
  },
  parchmentImage: {
    height: scale(400), // Adjust size as needed
    resizeMode: 'contain',
    marginTop: scale(10), 
  },
});

export default CreatedPotionModal;

