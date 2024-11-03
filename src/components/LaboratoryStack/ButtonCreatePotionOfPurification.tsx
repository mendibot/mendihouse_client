import React, { useState } from 'react';
import { Modal, Image, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import { scale } from '../../utils/scaling.js';

const PotionOfPurity = ({ resetIngredients }) => {
  const [modalVisible, setModalVisible] = useState(false);

  // Function to open the modal
  const handleCreate = () => {
    setModalVisible(true);
  };

  // Function to close the modal
  const handleClose = () => {
    setModalVisible(false);
    resetIngredients();
  };

  return (
    <Container>
      <MainButton onPress={handleCreate}>
        <KaotikaText style={styles.buttonText}>Create Potion of Purification</KaotikaText>
      </MainButton>

      {/* Modal to display potion details */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleClose}
      >
        <ModalContainer>
          <ModalContent>
            <KaotikaText style={styles.potionName}>Potion of Purification</KaotikaText>
            <Image
              source={require('../../assets/img/blurred_parchment.png')} // Replace with actual path
              style={styles.potionImage}
            />
            <CloseButton onPress={handleClose}>
              <KaotikaText style={styles.buttonText}>Close</KaotikaText>
            </CloseButton>
          </ModalContent>
        </ModalContainer>
      </Modal>
    </Container>
  );
};

const Container = styled.View`
  align-items: center;
  justify-content: center;
  margin-vertical: 20px;
`;

const MainButton = styled.TouchableOpacity`
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: 8px; 
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
  min-width: 200px; 
`;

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
  background: ${BLUE_BACKGROUND};
  justify-content: center;
  padding: 8px; 
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
  margin-top: 20px;
  min-width: 100px; 
`;

const styles = {
  buttonText: {
    fontSize: scale(25), // Reduced font size for button text
    color: 'white',
    textAlign: 'center',
  },
  potionName: {
    fontSize: scale(30),
    marginBottom: 5,
    color: 'white',
    textAlign: 'center',
  },
  potionImage: {
    width: scale(100), // Adjust size as needed
    height: scale(100), // Adjust size as needed
    marginTop: scale(10),
    marginBottom: scale(20),
  },
};

export default PotionOfPurity;

