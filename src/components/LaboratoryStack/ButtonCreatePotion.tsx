import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import { scale } from '../../utils/scaling.js';
import { capitalizeFirstLetter } from '../../utils/utils.js';

const CreatePotionButton = ({ potionDetails, handleCreatePotion }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handlePotionButtonPress = () => {
    handleCreatePotion(); // Use the handleCreatePotion function passed down as a prop
    setIsModalVisible(true); // Show the modal after creating the potion
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  
  return (
        <>
          <MainButton onPress={handlePotionButtonPress}>
            <KaotikaText>CREATE POTION</KaotikaText>
          </MainButton>
    
          {potionDetails && (
            <Modal
              transparent
              visible={isModalVisible}
              animationType="slide"
              onRequestClose={closeModal}
              
            >
              <ModalContainer>
                <ModalContent style={styles.modalContainer}>
                  <KaotikaText style={styles.modalTitle}>Potion Created!</KaotikaText>
                  <>
                  <KaotikaText style={styles.potionName}>{potionDetails.name}</KaotikaText>

                  {
                    potionDetails.modifier && Object.values(potionDetails.modifier).some(value => value!=0) 
                    ?
                    <KaotikaText style={styles.potionModifiers}>Modifiers</KaotikaText>
                    :
                    <KaotikaText style={[styles.potionModifiers, {opacity: 0.5}]}>Drinking this potion has no effect.</KaotikaText>
                  }
                 
                  {potionDetails.modifier &&
                    Object.entries(potionDetails.modifier)
                    .map(([key, value]) => {
                      let attribute = key?.split('_')
                         .map((word) => capitalizeFirstLetter(word))
                         .join(' ');
                      
                      if (value !== 0) {
                        return <KaotikaText key={key}>{`${attribute} : ${value}`}</KaotikaText>}
                      })
                    }    
                  </>
    
    <CloseButton>
      <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                    <KaotikaText style={styles.closeButtonText}>Close</KaotikaText>
                  </TouchableOpacity>
    </CloseButton>
                  
                </ModalContent>
              </ModalContainer>
            </Modal>
          )}
        </>
      );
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

const MainButton = styled.TouchableOpacity`
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: 4%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
`;

const CloseButton = styled.TouchableOpacity`
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: 2%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
  margin-top: 20px;
`;

// Styles for the modal text
const styles = StyleSheet.create({
  modalTitle: {
    fontSize: scale(35),
    marginBottom: 10,
    color: 'white',
  },
  potionName: {
    fontSize: scale(35),
    marginBottom: 5,
    color: 'white',
  },
  potionModifiers: {
    fontSize: scale(30),
    marginBottom: 5,
    color: 'white',
  },
  closeButton: {
    padding: 5,
    color: 'white',
  },
  closeButtonText: {
    color: 'white',

  },
});

export default CreatePotionButton;

