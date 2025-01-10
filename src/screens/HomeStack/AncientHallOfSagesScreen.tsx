import React from 'react'; 
import { useEffect, useState, useRef } from "react";
import { FlatList, StyleSheet, View, Button, Image, ToastAndroid, Modal, Animated } from "react-native";
import { Text } from "react-native";
import { useLoading } from "../../context/LoadingContext";
import CustomSpinner from "../../components/CustomSpinner";
import KaotikaBackground from "../../components/KaotikaBackground";
import KaotikaText from "../../components/KaotikaText";
import { scale } from "../../utils/scaling";
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from "../../constants/constants";
import styled from "styled-components";
import { useSocket } from "../../context/SocketContext";
import { usePlayerData } from "../../context/PlayerDataContext";
import NavigateButton from "../../components/NavigateButton";
import ImageButton from "../../components/ImageButton";
import { useArtefats } from '../../context/Artefats';
import { useMortimerNotificationContext } from "../../context/MortimerNotification";
import { useDisableTabBar } from "../../context/DisableTabBarContext";
import FlyingAnimation from "../../components/ArtefactList";
import FlyingAngeloAnimation from '../../components/HandOverAngeloAnimation';

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function AncientHallOfSagesScreen({ navigation }) {

  const { socket } = useSocket();
  const { playerData, setPlayerData } = usePlayerData();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const { setTabBarDisabled } = useDisableTabBar();

  const [acolytes, setAcolytes] = useState([]);
  const [mortimer, setMortimer] = useState(null);
  const [villain, setVillain] = useState(null);
  

  const {artefacts, setArtefacts} = useArtefats();
  const [message, setMessage] = useState(""); 
  const [modalVisible, setModalVisible] = useState(false);
  const [validated, setValidated] = useState(null);
  const [allAcolytesInside, setAllAcolytesInside] = useState(false);
  const [allArtifactsCollected, setAllArtifactsCollected] = useState(false);  // Track if all artefacts are collected
  const [pressedShowArtefacts, setPressedShowArtefacts] = useState(false);
  const {setMortimerNotification, setEnterHallMortimer} = useMortimerNotificationContext();
  const [hideReturns, setHideReturns] = useState(false);
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const [animationModalVisible, setAnimationModalVisible] = useState(false);

  const [mortimerLayout, setMortimerLayout] = useState({});
  const [acolytesLayout, setAcolytesLayout] = useState([]);

  const [isAngeloCaptured, setIsAngeloCaptured] = useState(false);
  const [showAngeloModal, setShowAngeloModal] = useState(false);
  const [isAngeloAnimation, setIsAngeloAnimation] = useState(false);
  const [pressedHandOverAngelo, setPressedHandOverAngelo] = useState(false);
  const [showArtifactsAnimationModal, setShowArtifactsAnimationModal] = useState(false);
  const [showAngeloAnimationModal, setShowAngeloAnimationModal] = useState(false);
  const [pressedShowAngelo, setPressedShowAngelo] = useState(false);
  const [angeloValidated, setAngeloValidated] = useState(null);
  const [angeloModalVisible, setAngeloModalVisible] = useState(false)
  const [animationPlaying, setAnimationPlaying] = useState(false);


  
  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //


  useEffect(() => {
    setLoading(true);
    setLoadingMessage('Looking for players inside The Ancient Hall Of Sages');
    socket.emit('refreshAncientHallOfSagesListForPlayers', { email: playerData.email, isInsideHall: true });
    setMortimerNotification(false);
    setEnterHallMortimer(false);


    return () => {
      socket.emit('refreshAncientHallOfSagesListForPlayers', { email: playerData.email, isInsideHall: false });
      setTabBarDisabled(false);
    };

  }, []);
   
  useEffect(() => {
    // We update the displayed message inside the socket because the state update is not instanteus and can give consistency issues.
    updateDisplayedMessage();
  }, [mortimer, acolytes, villain, allAcolytesInside, allArtifactsCollected, isAngeloCaptured]);

  useEffect(() => {

    if (socket) {

      
      // -----  Refresh Ancient Hall Of Sages List ----- //

      socket.on("refreshAncientHallOfSagesList", ({playersObject, allAcolytesInsideHall, artifacts, allArtifactsCollected}) => { 

        console.log("UPDATING ACOLYTE LIST  --- Ancient Hall Of Sages");
        
        let {acolytesList, mortimer, villain} = playersObject;

        // Check if any acolyte has captured Angelo
        const angeloCaptured = acolytesList.some(acolyte => acolyte.hasAngeloCaptured);
        setIsAngeloCaptured(angeloCaptured);

        // Update players states
        setAcolytes(mapPlayerData(acolytesList));
        setMortimer(mapPlayerData(mortimer));
        setVillain(mapPlayerData(villain));
      
        // Check if all the acolytes are insidie
        setAllAcolytesInside(allAcolytesInsideHall); 

        // Check if all the artifacts have been collected
        setAllArtifactsCollected(allArtifactsCollected);
        
        setArtefacts(artifacts);

        setLoading(false);
      }); 


      // ----- Update Hall Artifacts Collected ----- //
       
      socket.on("updateHallArtifactsCollected", ({allArtifactsCollected}) => {
        if (allArtifactsCollected) {
          setAllArtifactsCollected(allArtifactsCollected);
          ToastAndroid.show("All the artifacts have been collected.", ToastAndroid.SHORT);
        }
      });

      // ----- Pressed Show Artefacts ----- //

      socket.on("pressedShowArtefacts", () => {
        setPressedShowArtefacts(true);
        setAnimationPlaying(true);

        if (playerData.role === "ACOLYTE") {
          setMessage("Waiting for Mortimer's validation...");
        } else if (playerData.role === "VILLAIN") {
          setMessage("Acolytes are waiting for Mortimer's validation...");
        } else if (playerData?.role === "MORTIMER") { 
          setMessage("");
        }
      });

      socket.on("pressedShowAngelo", () => {
        setPressedShowAngelo(true);
        setAnimationPlaying(true);

        if (playerData.role === "ACOLYTE") {
          setMessage("Waiting for Mortimer's validation...");
        } else if (playerData.role === "VILLAIN") {
          setMessage("Acolytes are waiting for Mortimer's validation...");
        } else if (playerData?.role === "MORTIMER") { 
          setMessage("");
        }
      });

      // ----- Mortimer Validation Response ----- //

      socket.on("mortimerValidation", ({validated}) => {

        setMessage("");
       
        // Empty the pouch.
        if (!validated) {
          setAllArtifactsCollected(false);
          if (playerData?.role !== "MORTIMER") {
            setMessage("Acolytes must collect all the artifacts in order to show them to Mortimer.")
          } else {
            setMessage("Acolytes have not collected all the artifacts yet.")
          }
        }
        
        setValidated(validated); 
        setHideReturns(false);
        setTabBarDisabled(false);
        setAnimationPlaying(false);

 
        if (playerData?.role === "ACOLYTE") {
          setModalVisible(true);
        }

        if (validated) {
          socket.emit("updatePlayer", {email: playerData?.email}); 
        }
      })

      socket.on("mortimerAngeloValidation", ({validated}) => {
        setMessage("");
        
        if (!validated) {
          setIsAngeloCaptured(false);
          if (playerData?.role !== "MORTIMER") {
            setMessage("Acolytes must capture Angelo again.");
          } else {
            setMessage("Angelo has not been captured yet.");
          }
        }
        
        setAngeloValidated(validated);
        setHideReturns(false);
        setTabBarDisabled(false);
        setAnimationPlaying(false);
        setPressedShowAngelo(false); 
        setAnimationTriggered(false);

        if (playerData?.role === "ACOLYTE") {
          setAngeloModalVisible(true);
        }

        if (validated) {
          socket.emit("updatePlayer", {email: playerData?.email}); 
        }

        if (!validated) {
          socket.emit("updatePlayer", {email: playerData?.email}); 
        }
        
      });
    
      
      // // ----- Hand over of Angelo ----- //

      // socket.on("angeloHandedOver", ({ success }) => {
      //   if (success) {
      //     ToastAndroid.show("Angelo has been handed over to Mortimer", ToastAndroid.SHORT);
      //     socket.emit("updateAllPlayersAngeloStatus", { angeloHanded: true });
      //     setPressedHandOverAngelo(false);
      //   }
      // });
       
      // ----- Update Player Data ----- //

      socket.on("updatePlayerData", ({ newPlayerData }) => {
        console.log("UPDATE PLAYER MORTI VALIDATION: " + newPlayerData);
        
        if (newPlayerData) {
          setPlayerData((prevPlayerData) => ({
            ...prevPlayerData, // Retain all previous properties
            ...newPlayerData,  // Override with new data where provided
          }));
        }
      });

    }
    return () => {
      if (socket) {
        socket.off('refreshAncientHallOfSagesList');
        socket.off("pressedShowArtefacts");
        socket.off('pressedShowAngelo');
        socket.off("mortimerValidation");
        socket.off('mortimerAngeloValidation');
        socket.off("updateHallArtifactsCollected");
        socket.off("updatePlayerData");
      }
    };
  }, [socket]);

  useEffect(() => {
    if (pressedShowArtefacts && playerData.role === "MORTIMER" && !animationTriggered) {
      setAnimationTriggered(true);
      setAnimationModalVisible(true);
      setShowArtifactsAnimationModal(true)
    }
  }, [pressedShowArtefacts, playerData.role, /*animationTriggered*/]);

  useEffect(() => {
    if (pressedShowAngelo && playerData.role === "MORTIMER" && !animationTriggered) {
      // setAnimationTriggered(true);
      setShowAngeloAnimationModal(true);
      setAnimationTriggered(true);
    }
  }, [pressedShowAngelo, playerData.role, animationTriggered]);


  // ------------------------- //
  // -----   FUNCTIONS   ----- //
  // ------------------------- //

  const updateDisplayedMessage = () => {

    setMessage("")

    // If the obituary is already discovered do not show any text.
    if (playerData?.obituaryDiscovered) {
      return
    }

    // -- If all the artifacts have not been collected yet -- //
    if (!allArtifactsCollected) {
      if (playerData?.role !== "MORTIMER") {
        setMessage("Acolytes must collect all the artifacts in order to show them to Mortimer.")
        return;
      } else {
        setMessage("Acolytes have not collected all the artifacts yet.")
        return;
      }
    }

    if (!isAngeloCaptured && !allArtifactsCollected) {
      setMessage("Acolytes need to capture Angelo and collect all artifacts.");
      return;
    }

    if (!isAngeloCaptured) {
      setMessage("Acolytes need to capture Angelo.");
      return;
    }

    // -- If all the acolytes are not inside -- //
    if (!allAcolytesInside) {
      setMessage("Waiting for all the acolytes to get into the hall.");
      return;
    }


    // -- If Mortimer is not inside -- //
    if (!mortimer) {
      if (playerData?.role === "ACOLYTE") {
        setMessage("Mortimer must be in the hall.");
        return;
      } else if (playerData?.role === "VILLAIN") { 
        setMessage("Acolytes must call Mortimer.");
        return;
      }
    }

    // -- If all the conditions above are false -- //
    if (playerData?.role === "MORTIMER") {
      setMessage("Waiting for the acolytes to take action");
      return; 
    } else if (playerData?.role === "VILLAIN") {
      setMessage("Waiting for the acolytes to take action");
      return; 
    }
  }

  const mapPlayerData = (player) => {

    if(player){
      if (Array.isArray(player)) {
      
        // Filter the acolytes array to save in the state 'acolytes' only the data we need.
        return player.map((playerJSON, index) => ({
          nickname: playerJSON.nickname,
          avatar: playerJSON.avatar,
          role: playerJSON.role,
        }));
  
      } else {
  
        return ({
          nickname: player.nickname,
          avatar: player.avatar,
          role: player.role,
        });
      }
    }
   else{
      return null;
    } 
  }

  // -----   BUTTONS HANDLE   ----- //

  

  const closeModal = () => {
    setAnimationModalVisible(false);
  };

  const handleShowArtifacts = () => {
    if (socket) {
      console.log("Artifacts are being shown to Mortimer.");
      socket.emit("showArtefactsToMortimer");
      setShowArtifactsAnimationModal(true);
    }
  };

  const handleShowAngelo = () => {
    if (socket) {
      console.log("Angelo is being shown to Mortimer.");
      socket.emit("showAngeloToMortimer");
      setShowAngeloAnimationModal(true);
      setPressedShowAngelo(true);
      setAnimationTriggered(true);
    }
  };

  const closeArtifactsModal = () => {
    setShowArtifactsAnimationModal(false);
    setAnimationTriggered(false);
    setPressedShowArtefacts(false);
  };

  const closeAngeloModal = () => {
    setShowAngeloAnimationModal(false);
    setPressedShowAngelo(false);
    setAnimationTriggered(false); 
  };

  const showCallMortimerButton = allArtifactsCollected && allAcolytesInside && !mortimer && playerData.role === "ACOLYTE";
  
  const showArtefactsFlyingAnimationModal = pressedShowArtefacts && playerData.role === "MORTIMER";
  const showAngeloFlyingAnimationModal = pressedShowAngelo && playerData.role === "MORTIMER";

  const showArtifactsButton = allArtifactsCollected && allAcolytesInside && mortimer && !pressedShowArtefacts &&!animationPlaying && playerData.role === "ACOLYTE";
  const showAngeloButton = allAcolytesInside && mortimer && !animationPlaying && isAngeloCaptured && !pressedShowAngelo && playerData.role === "ACOLYTE";

  // ---------------------- //
  // -----   RENDER   ----- //
  // ---------------------- //

  if (loading) {
    return <CustomSpinner loading={loading} />
  }

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/AncientHallOfSagesBackground.png')}>

      <MortimerValidationModal 
        validated={validated}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        setPressedShowArtefacts={setPressedShowArtefacts}
      />

      <MortimerAngeloValidationModal 
        validated={angeloValidated}
        modalVisible={angeloModalVisible}
        setModalVisible={setAngeloModalVisible}
        setPressedShowAngelo={setPressedShowAngelo}
      />

      {!hideReturns && (
        <NavigateButton label='Return to Old School' screenName='Old School' 
        onPress={() => setPlayerData(prev => ({ ...prev, isInsideHall: false }))}/>
      )}
       
      <GapView />

         <PlayersList 
           acolytes={acolytes}
           mortimer={mortimer}
           setMortimerLayout={setMortimerLayout}
           setAcolytesLayout={setAcolytesLayout}
         />

      {/* View that shows Villains avatar */}
      {villain && playerData?.role !== "ACOLYTE" && ( 
        pressedShowArtefacts && playerData.role === "MORTIMER" ?  
          null
        :
          <VillainView>
              <PlayerItem player={villain} />
          </VillainView>
        
      )}

      {message && (
        <MessageView>
            <KaotikaText fontSize={28} color="black" style={styles.messageText}>
              {message}
            </KaotikaText>
        </MessageView>
      )}

      {/*// --------------------- //*/}
      {/*// -----  BUTTONS  ----- //*/}
      {/*// --------------------- //*/}

      {(playerData?.role === "ACOLYTE" && (!playerData?.obituaryDiscovered || (playerData?.obituaryDiscovered || playerData?.angeloCaptured)) ) && (
      <React.Fragment>
        {showCallMortimerButton && (
          <ButtonsView>
            <ImageButton
              title="Call Mortimer"
              onPress={() => {
                socket.emit("notifyMortimer");
                ToastAndroid.show("Notification sent to Mortimer", ToastAndroid.SHORT);
              }}
            />
          </ButtonsView>
        )}

        <ButtonsView>
        {showAngeloButton && !playerData.angeloInDungeon &&(
          <ImageButton
            title="Hand Over Angelo"
            onPress={handleShowAngelo}
          />
        )}
        
        {showArtifactsButton && !playerData?.obituaryDiscovered && (
          <ImageButton
            title="Show the Artifacts"
            onPress={handleShowArtifacts}
          />
        )}
        </ButtonsView>

{/* Artifacts Animation Modal */}
{showArtefactsFlyingAnimationModal && (
        <Modal
          visible={showArtifactsAnimationModal}
          transparent={true}
          animationType="fade"
          onRequestClose={closeArtifactsModal}
        >
          <View style={styles.modalContainer}>
            <FlyingAnimation
              socket={socket}
              onCloseModal={closeArtifactsModal}
            />
          </View>
        </Modal>
      )}

      {/* Angelo Animation Modal */}
      {showAngeloFlyingAnimationModal && (
        <Modal
          visible={showAngeloAnimationModal}
          transparent={true}
          animationType="fade"
          onRequestClose={closeAngeloModal}
        >
          <View style={styles.modalContainer}>
            <FlyingAngeloAnimation
              socket={socket}
              onCloseModal={closeAngeloModal}
            />
          </View>
        </Modal>
      )}
      </React.Fragment>
    )}
    </KaotikaBackground>
  );
}

const PlayersList = ({acolytes, mortimer, setMortimerLayout, setAcolytesLayout}) => {

  return (
    <PlayersView>
      <Row>
        {acolytes[0] && <PlayerItem player={acolytes[0]} index={0} setAcolytesLayout={setAcolytesLayout} />}
      </Row>
      <Row>
        {acolytes[1] ? <PlayerItem player={acolytes[1]} index={1} setAcolytesLayout={setAcolytesLayout} /> : <PlayerItem placeholder player={undefined} />}
        {mortimer ? <PlayerItem player={mortimer} setMortimerLayout={setMortimerLayout} setAcolytesLayout={setAcolytesLayout} /> : <PlayerItem placeholder player={undefined} />}
        {acolytes[2] ? <PlayerItem player={acolytes[2]} index={2} setAcolytesLayout={setAcolytesLayout} /> : <PlayerItem placeholder player={undefined} />}
      </Row>
      <Row>
        {acolytes[3] && <PlayerItem player={acolytes[3]} index={3} setAcolytesLayout={setAcolytesLayout} />}
      </Row>
    </PlayersView>
    );
}

const PlayerItem = ({ player, placeholder = false, index, setMortimerLayout, setAcolytesLayout }) => {
  const imageRef = useRef(null);
  const [imageError, setImageError] = useState(false);

  const handleLayout = () => {
    if (imageRef.current) {

        imageRef.current.measureInWindow((x, y, width, height) => {

          if (player.role === "MORTIMER") {
            setMortimerLayout({ x: x + scale(8), y: y - scale(20), width, height });
          } else if (index !== undefined) {
            setAcolytesLayout(prevLayout => {
              const newLayout = [...prevLayout];
              newLayout[index] = { x, y: y - scale(30), width, height };
              return newLayout;
            });
          }

      });
    }
  };

  if (placeholder) {
    return <AvatarPlaceholder />;
  }

  return (
    <Avatar
      ref={imageRef}
      onLayout={handleLayout} // Añadir el manejador de layout
      source={imageError ? defaultAcolyteImage : { uri: player.avatar }}
      onError={() => setImageError(true)}
      role={player.role}
    />
  );
};


const MortimerValidationModal = ({modalVisible, setModalVisible, validated, setPressedShowArtefacts}) => {
  return (
    <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          setPressedShowArtefacts(false)
        }}
        style={{
          position: 'absolute'
        }}
      >
        <ModalOverlay>
          <ModalView>

            <KaotikaText style={{marginBottom: 15}}>
              Mortimer has {!validated ? 'not ' : '' }validated the artifacts.
            </KaotikaText>

            <KaotikaText style={{marginBottom: 15, opacity: 0.5}}>
              {validated ? 
                'A new location has been discovered in the map.'
                :
                'All the artifacts must be collected again.' 
              }
            </KaotikaText>

            <ModalButtonsView>
              <ModalButton
                  style={{backgroundColor: 'green'}}
                  onPress={() => setModalVisible(false)}
                >
                <KaotikaText fontSize={20}>Ok</KaotikaText>
              </ModalButton>
            </ModalButtonsView>

          </ModalView>
        </ModalOverlay>
      </Modal>
  );
}

const MortimerAngeloValidationModal = ({modalVisible, setModalVisible, validated, setPressedShowAngelo}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(false);
        setPressedShowAngelo(false)
      }}
      style={{
        position: 'absolute'
      }}
    >
      <ModalOverlay>
        <ModalView>
          <KaotikaText style={{marginBottom: 15}}>
            Mortimer has {!validated ? 'not ' : '' }validated Angelo's capture.
          </KaotikaText>

          <KaotikaText style={{marginBottom: 15, opacity: 0.5}}>
            {validated ? 
              'Angelo has been successfully handed over to Mortimer.'
              :
              'Angelo must be captured again.' 
            }
          </KaotikaText>

          <ModalButtonsView>
            <ModalButton
              style={{backgroundColor: 'green'}}
              onPress={() => setModalVisible(false)}
            >
              <KaotikaText fontSize={20}>Ok</KaotikaText>
            </ModalButton>
          </ModalButtonsView>
        </ModalView>
      </ModalOverlay>
    </Modal>
  );
}

/* ---- Artifact Pick Up Modal  ---- */
const ModalOverlay = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
`

const ModalView = styled.View`
  width: 80%;
  background-color: black;
  border-radius: 8px;
  padding: 20px;
  align-items: center;
  elevation: 5;
  background: ${BLUE_BACKGROUND};
  border: 2px solid ${MAIN_BORDER_COLOR};
`

const ModalButtonsView = styled.View`
  flex-direction: row;
`

const ModalButton = styled.TouchableOpacity`
  margin: 0px 10px;
  padding: 10px 20px;
  border-radius: 5px;
`


// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //


// -----  Gap View   ----- //

const GapView = styled.View`
  width: 100%;
  height: 10%;
`

// -----  Players View   ----- //

const PlayersView = styled.View`
  flex:1;
  width: 100%;
`

const Row = styled.View`
  flex:1;
  flex-direction: row;
  justify-content: space-around;
  align-items: center; 
`

// -----  Villain View   ----- //

const VillainView = styled.View`
  width: 100%;
  height: 15%;
  justify-content: center;
  align-items: center; 
`

// -----   Message View   ----- //

const MessageView = styled.View`
  width: 100%;
  height: 25%;
  justify-content: center;
  align-items: center; 
`

// -----  Buttons View   ----- //

const ButtonsView = styled.View`
  width: 100%;
  height: 25%;
  flex-direction: column;
  gap: ${scale(10)}px;
  justify-content: center;
  align-items: center;
`

const Avatar = styled.Image`  
  width: ${props => props.role === "MORTIMER" ? scale(70) : scale(55)}px;
  height: ${props => props.role === "MORTIMER" ? scale(70) : scale(55)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  borderRadius: 999px; 
  z-index: 50;
  ${props => props.role === "VILLAIN" ? "opacity: .6" : null};
`

const AvatarPlaceholder = styled.View`  
  width: ${scale(55)}px;
  height: ${scale(55)}px;
`

const styles = StyleSheet.create({
  messageText: {
    color: 'white',
    padding: scale(10),
    backgroundColor: 'rgba(0,0,0,.6)',
    borderColor: MAIN_BORDER_COLOR,
    borderWidth: 1,
    borderRadius: 3,
    marginHorizontal: scale(15),
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)', // Semi-transparent background
  }, 
});