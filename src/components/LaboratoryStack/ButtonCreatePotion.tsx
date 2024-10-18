import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';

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
                <ModalContent>
                  <KaotikaText style={styles.modalTitle}>Potion Created!</KaotikaText>
                  <>
                  <Text style={styles.potionName}>Name: {potionDetails.name}</Text>
                  <Text style={styles.potionModifiers}>
                    Modifiers: {potionDetails.modifiers &&
                    Object.entries(potionDetails.modifiers)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(', ')
                    }
                  </Text>
                  </>
    
                  <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                    <Text style={styles.closeButtonText}>Close</Text>
                  </TouchableOpacity>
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
  background-color: white;
  border-radius: 10px;
  align-items: center;
`;

const MainButton = styled.TouchableOpacity`
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: 4%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
`;

// Styles for the modal text
const styles = StyleSheet.create({
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  potionName: {
    fontSize: 16,
    marginBottom: 5,
  },
  potionModifiers: {
    fontSize: 14,
    marginBottom: 15,
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#333',
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
  },
});

export default CreatePotionButton;

