import React from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View, ImageBackground } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';

const PurificationModal = ({ isModalVisible, potionDetails, closeModal }) => {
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
            <ModalContent>
              {/* Potion Name at the Top */}
              <KaotikaText style={styles.potionName} fontSize={35} color={MAIN_BORDER_COLOR}>
                {potionDetails.name}
              </KaotikaText>

              {/* Scrollable Content with Background Image */}
              <ImageBackground
                source={require('../../assets/img/LaboratoryStack/clear_parchment.png')}
                style={styles.backgroundImage}
              >
                <ScrollView
                  contentContainerStyle={styles.scrollContent}
                  showsVerticalScrollIndicator={false}
                  bounces={false}
                >
                  <View style={styles.textContainer}>
                  <KaotikaText color='black' fontSize={30} style={styles.textContent}>
                      The EPIC ARMOR 
                    </KaotikaText>
                    <KaotikaText color='black' fontSize={35} style={styles.textContent}>
                      This parchment recounts the history of the legend of the epic armor: a golden-shining artifact necessary to
                      access the Spectral Tomb, the place where the four riders reside.
                    </KaotikaText>
                    <KaotikaText color='black' fontSize={35} style={styles.textContent}>
                      The armor was lost in the 2nd Era, but manuals detailing how it was forged are
                      still preserved. Each of the pieces required for its construction rests in an
                      Obituary tomb. The problem is that the entrance remains sealed by the rosette
                      of the four arcane artifacts needed to unlock it.
                    </KaotikaText>
                    <KaotikaText color='black' fontSize={35} style={styles.textContent}>
                      The artifacts were lost throughout the swamp, but little else is known. The only available material is
                      an old manuscript with a map of the area. However, aside from some strange
                      symbols, it does not include relevant details. No one has managed to understand
                      their meaning, but they could indicate the whereabouts of the artifacts.
                    </KaotikaText>
                  </View>
                </ScrollView>
              </ImageBackground>

              {/* Close Button at the Bottom */}
              <CloseButton onPress={closeModal}>
                <KaotikaText style={styles.textClose}>Close</KaotikaText>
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
  width: 90%;
  height: 90%;
  padding: 20px;
  background-color: ${BLUE_BACKGROUND};
  border-radius: 10px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  align-items: center;
  justify-content: flex-start;
  position: relative;
`;

const CloseButton = styled.TouchableOpacity`
  background: ${MAIN_BORDER_COLOR};
  justify-content: center;
  align-items: center;
  padding: 10px 20px;
  border-radius: 5px;
  opacity: 0.8;
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  align-self: center;
`;

const styles = StyleSheet.create({
  potionName: {
    marginTop: 2,
    textAlign: 'center',
    fontSize: 35,
    color: MAIN_BORDER_COLOR,
    zIndex: 2, // Ensure potion name is always on top
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 20,
    paddingBottom: 80, // Padding to avoid overlap with the close button
  },
  textContainer: {
    paddingHorizontal: 20,
    width: '100%',
    marginTop: 10,
    marginBottom: 60, // Prevent text from going down to the close button
  },
  textClose: {
    fontSize: 30
  }, 
  textContent: {
    lineHeight: 38,
    textAlign: 'center',
    marginBottom: 10,
    width: '100%',
    maxWidth: '100%',
    flexWrap: 'wrap',
  },
  backgroundImage: {
    flex: 1,
    width: '110%',
    height: '110%',
    resizeMode: 'contain',  // Ensures the image is contained within the area and doesn't stretch
    justifyContent: 'flex-start',
    paddingTop: 20, // Adds space below the potion name
    paddingLeft: 20,
    paddingRight: 8,
    borderRadius: 10, // Optional: make the image corners rounded
    marginBottom: 80,  // Ensures space at the bottom for the close button
  },
});

export default PurificationModal;












