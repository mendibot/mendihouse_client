import { useEffect, useState, useRef } from "react";
import { FlatList, StyleSheet, View, Button, Image, ToastAndroid, TouchableOpacity, Modal, Animated  } from "react-native";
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
import { useHideTabBar } from "../../context/HideTabBar";

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function AncientHallOfSagesScreen({ navigation }) {

  const { socket } = useSocket();
  const { playerData, setPlayerData } = usePlayerData();
  const { loading, setLoading, setLoadingMessage } = useLoading();
  const { tabBarHidden, setTabBarHidden } = useHideTabBar();

  const [acolytes, setAcolytes] = useState([]);
  const [mortimer, setMortimer] = useState(null);
  const [villain, setVillain] = useState(null);
  
  const [message, setMessage] = useState(""); 
  const [modalVisible, setModalVisible] = useState(false);
  const [validated, setValidated] = useState(null);
  const [allAcolytesInside, setAllAcolytesInside] = useState(false);
  const [allArtifactsCollected, setAllArtifactsCollected] = useState(false);  // Track if all artefacts are collected
  const [pressedShowArtefacts, setPressedShowArtefacts] = useState(false);
  const {setMortimerNotification} = useMortimerNotificationContext();
  
  
  const [mortimerLayout, setMortimerLayout] = useState({});
  const [acolytesLayout, setAcolytesLayout] = useState([]);

  // useEffect(() => {
  //   if (mortimerLayout) {
  //     console.log("  === MORTIMER LAYOUT === ");
  //     console.log(mortimerLayout);
  //   }
  // }, [mortimerLayout]);

  // useEffect(() => {
  //   if (acolytesLayout) {
  //     console.log("  === ACOLYTES LAYOUT === ");
  //     console.log(acolytesLayout);
  //   }
  // }, [acolytesLayout]);

  
  const artefactImages = {
    "Aetheris' Skull": require('../../assets/icons/AetherisSkull.png'),
    "Obsidian Heart": require('../../assets/icons/ObsidianHeart.png'),
    "The Heart of Aetherion": require('../../assets/icons/TheHearOfAetherion.png'),
    "The Spider's Fang": require('../../assets/icons/TheSpidersFang.png'),
  };
  

  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //


  useEffect(() => {
    setLoading(true);
    setTabBarHidden(true);
    setLoadingMessage('Looking for players inside The Ancient Hall Of Sages');
    socket.emit('refreshAncientHallOfSagesListForPlayers', { email: playerData.email, isInsideHall: true });
    setMortimerNotification(false);


    return () => {
      socket.emit('refreshAncientHallOfSagesListForPlayers', { email: playerData.email, isInsideHall: false });
    };

  }, []);
   
  useEffect(() => {
    console.log(" ==== mortimer ==== ");
    console.log(mortimer);
  }, [mortimer]);

  useEffect(() => {
    // We update the displayed message inside the socket because the state update is not instanteus and can give consistency issues.
    updateDisplayedMessage();
  }, [mortimer, acolytes, villain, allAcolytesInside, allArtifactsCollected]);

  useEffect(() => {

    if (socket) {
      socket.on("refreshAncientHallOfSagesList", ({playersObject, allAcolytesInsideHall, artifacts, allArtifactsCollected}) => { 

        console.log("UPDATING ACOLYTE LIST  --- Ancient Hall Of Sages");
        
        let {acolytesList, mortimer, villain} = playersObject;
 
        acolytesList = [];

        // ---------- FAKE !!! ------ // 
        acolytesList.push({
          nickname: 'Julen',
          avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJDpGZXYH-cugKGTQv9M9s_Rdxs_z3ZqIm-_P95xr5vB-w58Q=s64-c',
          role: 'ACOLYTE'
       })


       acolytesList.push({
        nickname: 'Julen',
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJDpGZXYH-cugKGTQv9M9s_Rdxs_z3ZqIm-_P95xr5vB-w58Q=s64-c',
        role: 'ACOLYTE'
     })

        acolytesList.push({
          nickname: 'Julen',
          avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJDpGZXYH-cugKGTQv9M9s_Rdxs_z3ZqIm-_P95xr5vB-w58Q=s64-c',
          role: 'ACOLYTE'
        })

        acolytesList.push({
          nickname: 'Julen',
          avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJDpGZXYH-cugKGTQv9M9s_Rdxs_z3ZqIm-_P95xr5vB-w58Q=s64-c',
          role: 'ACOLYTE'
        })

        // mortimer = undefined;

        mortimer = {
          nickname: 'Mortimer',
          avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjVaijny7R_VzvvKkvHYqRnZsUs8zOWy1p6VmQKLcxPbPpARV39P=s64-c',
          role: 'MORTIMER'
        };

        villain = {
          nickname: 'Villain',
          avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjW27KK1o-TMpjzZuBR1ASQrZdcUFRU29dT_fzmZgNeu-j-38XGK=s64-c',
          role: 'VILLAIN'
        };

        allAcolytesInsideHall = acolytesList.length>=4;

        // ---------- FAKE !!! ------ // 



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
       
      socket.on("updateHallArtifactsCollected", ({allArtifactsCollected}) => {
        if (allArtifactsCollected) {
          setAllArtifactsCollected(allArtifactsCollected);
          ToastAndroid.show("All the artifacts have been collected.", ToastAndroid.SHORT);
        }
      });

      socket.on("pressedShowArtefacts", () => {
        setPressedShowArtefacts(true);
        if (playerData.role === "ACOLYTE") {
          setMessage("Waiting for Mortimer's validation...");
        } else if (playerData?.role === "MORTIMER") { 
          setMessage("");
        }

      });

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
 
        if (playerData?.role === "ACOLYTE") {
          setModalVisible(true); 
        }

        if (validated) {
          socket.emit("updatePlayer", {email: playerData?.email}); 
        }
      }) 
       
      socket.on("updatePlayerData", ({newPlayerData}) => { 
         
        if (newPlayerData) { 
          setPlayerData(newPlayerData);
        }
      })

    }
    return () => {
      if (socket) {
        socket.off('refreshAncientHallOfSagesList');
        socket.off("pressedShowArtefacts");
        socket.off("mortimerValidation");
        socket.off("updateHallArtifactsCollected");
        socket.off("updatePlayerData");
        
      }
    };
  }, [socket]);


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

    // -- If all the acolytes are not inside -- //
    if (!allAcolytesInside) {
      setMessage("Waiting for all the acolytes to get into the hall.");
      return;
    }


    // -- If Mortimer is not inside -- //
    if (!mortimer) {
      if (playerData?.role === "ACOLYTE") {
        setMessage("Mortimer must be in the hall to show him the artifacts.");
        return;
      } else if (playerData?.role === "VILLAIN") { 
        setMessage("Acolytes must call Mortimer to show him the artifacts.");
        return;
      }
    }

    // -- If all the conditions above are false -- //
    if (playerData?.role === "MORTIMER") {
      setMessage("Waiting for the acolytes to grant the artifacts");
      return; 
    } else if (playerData?.role === "VILLAIN") {
      setMessage("Waiting for the acolytes to grant the artifacts to Mortimer");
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

  const handleShowArtifacts = () => {
    if (socket) {
      // Emit event to show artifacts
      console.log("Artifacts are being shown to Mortimer.");
      socket.emit("showArtefactsToMortimer");
    }
  };

  const handleValidateArtifacts = () => {
    setPressedShowArtefacts(false);
    if (socket) {
      socket.emit("statusValidateArtifacts", { validated: true });
      ToastAndroid.show("You have validated the artifacts search.", ToastAndroid.SHORT);
    }
  };

  const handleRejectArtifacts = () => {
    setPressedShowArtefacts(false);
    if (socket) {
      socket.emit("statusValidateArtifacts", { validated: false });
      ToastAndroid.show("You have rejected the artifacts search.", ToastAndroid.SHORT);
    }
  };



  // ---------------------- //
  // -----   RENDER   ----- //
  // ---------------------- //

  if (loading) {
    return <CustomSpinner loading={loading} />
  }

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/AncientHallOfSagesBackground.png')}>
      
      {artefacts && artefacts.map((artefact, index) => {
          const imageSource = artefactImages[artefact.name];

          if (imageSource && acolytesLayout[index] && mortimerLayout) {
            const startX = acolytesLayout[index].x;
            const startY = acolytesLayout[index].y;
            const endX = mortimerLayout.x;
            const endY = mortimerLayout.y;

            return (
              <AnimatedArtifact
                key={index}
                source={imageSource}
                startPosition={{ x: startX, y: startY }}
                endPosition={{ x: endX, y: endY }}
              />
            );
          }

          return null;
        })}


      {/* Resto de componentes */}

      <AnimationView>
        {/* <Artifact source={artefactImages[]} /> */}
      </AnimationView>

      <MortimerValidationModal 
        validated={validated}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />

      <NavigateButton label='Return to Old School' screenName='Old School' />
       
      <GapView />

      {/* View that shows Acolytes' and Mortimer's avatar */}
      <PlayersList 
        acolytes={acolytes}
        mortimer={mortimer}
        setMortimerLayout={setMortimerLayout}
        acolytesLayout={acolytesLayout}
        setAcolytesLayout={setAcolytesLayout}
      />

      {/* View that shows Villains avatar */}
      {villain && playerData?.role !== "ACOLYTE" && (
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

      {!playerData?.obituaryDiscovered && (
        <>
          {allArtifactsCollected && allAcolytesInside && !mortimer && playerData.role === "ACOLYTE" && (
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

          {/* If the user is an Acolyte, and all artefacts are collected, show the button */}
          {allAcolytesInside && mortimer && allArtifactsCollected && !pressedShowArtefacts && playerData.role === "ACOLYTE" && (
            <ButtonsView>
              <ImageButton
                title="Show the Artifacts"
                onPress={handleShowArtifacts}
                />
            </ButtonsView>
          )}

          { pressedShowArtefacts && playerData.role === "MORTIMER" && (
            <ButtonsView>
              <>
                <ImageButton title="Validate Search" onPress={handleValidateArtifacts} />
                <ImageButton title="Reset Search" onPress={handleRejectArtifacts} />
              </>
            </ButtonsView>
          )}
        </>
      )} 
      
    </KaotikaBackground>
  );
}

const PlayersList = ({acolytes, mortimer, setMortimerLayout, acolytesLayout,setAcolytesLayout}) => {

  return (
    <PlayersView>
      <Row>
        {acolytes[0] && <PlayerItem player={acolytes[0]} index={0} acolytesLayout={acolytesLayout} setAcolytesLayout={setAcolytesLayout} />}
      </Row>
      <Row>
        {acolytes[1] ? <PlayerItem player={acolytes[1]} index={1} acolytesLayout={acolytesLayout} setAcolytesLayout={setAcolytesLayout} /> : <PlayerItem placeholder player={undefined} />}
        {mortimer ? <PlayerItem player={mortimer} setMortimerLayout={setMortimerLayout} setAcolytesLayout={setAcolytesLayout} /> : <PlayerItem placeholder player={undefined} />}
        {acolytes[2] ? <PlayerItem player={acolytes[2]} index={2} acolytesLayout={acolytesLayout} setAcolytesLayout={setAcolytesLayout} /> : <PlayerItem placeholder player={undefined} />}
      </Row>
      <Row>
        {acolytes[3] && <PlayerItem player={acolytes[3]} index={3} acolytesLayout={acolytesLayout} setAcolytesLayout={setAcolytesLayout} />}
      </Row>
    </PlayersView>
    );
}

const Artifact = ({source}) => {

  return (<>
      <ArtifactImage source={source} />
  </>);

}

const PlayerItem = ({ player, placeholder = false, index, setMortimerLayout, acolytesLayout, setAcolytesLayout }) => {
  const imageRef = useRef(null);
  const [imageError, setImageError] = useState(false);

  const handleLayout = () => {
    if (imageRef.current) {

        imageRef.current.measureInWindow((x, y, width, height) => {

          if (player.role === "MORTIMER") {
            setMortimerLayout({ x, y: y - scale(40), width, height });
          } else if (index !== undefined) {
            setAcolytesLayout(prevLayout => {
              const newLayout = [...prevLayout];
              newLayout[index] = { x, y: y - scale(40), width, height };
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
    <Image
      ref={imageRef}
      onLayout={handleLayout} // Añadir el manejador de layout
      source={imageError ? defaultAcolyteImage : { uri: player.avatar }}
      onError={() => setImageError(true)}
      role={player.role}
      style={{
        width: 55,
        height: 55,
        borderWidth: 1,
        borderColor: 'black',
        zIndex: 5
      }}
    />
  );
};

const AnimatedArtifact = ({ source, startPosition, endPosition }) => {
  const animation = useRef(new Animated.ValueXY(startPosition)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: endPosition,
      duration: 1500, // Duración de la animación en milisegundos
      useNativeDriver: false, // Necesario para animar estilos como 'left' y 'top'
    }).start();
  }, [animation, endPosition]);

  return (
    <Animated.Image
      source={source}
      style={{
        position: 'absolute',
        width: 50, // Ajusta el tamaño según tus necesidades
        height: 50,
        left: animation.x,
        top: animation.y,
        zIndex: 2, // Asegura que las imágenes de artefactos estén por encima de otros elementos
      }}
      resizeMode="contain"
    />
  );
};

const MortimerValidationModal = ({modalVisible, setModalVisible, validated}) => {
  return (
    <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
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


// -----  Animation View   ----- //

const ArtifactImage = styled.Image`
  width: ${scale(50)}px;
  height: ${scale(50)}px;
`

const AnimationView = styled.View`
  position:absolute;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,.5);
  z-index: 99;
`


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
  width: ${props => props.role === "MORTIMER" ? scale(65) : scale(55)}px;
  height: ${props => props.role === "MORTIMER" ? scale(65) : scale(55)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  borderRadius: 999px; 
  ${props => props.role === "VILLAIN" ? "opacity: .6" : null}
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
  }
});