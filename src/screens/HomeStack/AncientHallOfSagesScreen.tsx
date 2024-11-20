import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View, Button, Image, ToastAndroid, TouchableOpacity } from "react-native";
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

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function AncientHallOfSagesScreen({ navigation }) {

  const { socket } = useSocket();
  const { playerData } = usePlayerData();
  const { loading, setLoading, setLoadingMessage } = useLoading();

  const [acolytes, setAcolytes] = useState([]);
  const [mortimer, setMortimer] = useState(null);
  const [villain, setVillain] = useState(null);
  
  const [message, setMessage] = useState("");  // Store the message to show to the client
  const [isMortimerInside, setIsMortimerInside] = useState(false);
  const [allAcolytesInside, setAllAcolytesInside] = useState(false);
  const [allArtifactsCollected, setAllArtifactsCollected] = useState(false);  // Track if all artefacts are collected
  const { artefacts, setArtefacts, allArtefactsCollected } = useArtefats();
  const [pressedShowArtefacts, setPressedShowArtefacts] = useState(true);
  

  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //

  useEffect(() => {
    setLoading(true);
    setLoadingMessage('Looking for players inside The Ancient Hall Of Sages');
    socket.emit('refreshAncientHallOfSagesListForPlayers', { email: playerData.email, isInsideHall: true });

    return () => {
      socket.emit('refreshAncientHallOfSagesListForPlayers', { email: playerData.email, isInsideHall: false });
    };

  }, []);

  useEffect(() => {

    if (socket) {
      socket.on("refreshAncientHallOfSagesList", ({playersObject, allAcolytesInsideHall, allArtifactsCollected}) => { 

        console.log("UPDATING ACOLYTE LIST  --- Ancient Hall Of Sages");
        
        let {acolytesList, mortimer, villain} = playersObject;
 


        // ---------- FAKE !!! ------ // 
        acolytesList = [
          {
            nickname: 'Julen',
            avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJDpGZXYH-cugKGTQv9M9s_Rdxs_z3ZqIm-_P95xr5vB-w58Q=s64-c',
            role: 'ACOLYTE'
          }, 
          {
            nickname: 'Ander',
            avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjWiVJ7PVPSGT55q0m_3kCvOjOvsy5x-0ac9j8rn5j1HZlJMzJQ=s64-c',
            role: 'ACOLYTE'
          }, 
          {
            nickname: 'Mikel',
            avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjVNnEiTbBfmkKx9YFvlb-APKSkdB-gjwuRpZqEVeAC6u2nd3HQG=s64-c',
            role: 'ACOLYTE'
          }, {
            nickname: 'Aitor',
            avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjXXOu7jwaX_WTfy5aN08sW1wH9YPBP3uX91lvvFEAdWL2WlEEQ=s64-c',
            role: 'ACOLYTE'
          }, 
        ];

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

        allAcolytesInsideHall = true;
        allArtifactsCollected = true;

        // ---------- FAKE !!! ------ // 


        // Update players states
        if (acolytesList.length > 0) {
          setAcolytes(mapPlayerData(acolytesList));
        }

        if (mortimer) {
          setMortimer(mapPlayerData(mortimer));
        }

        if (villain) {
          setVillain(mapPlayerData(villain));
        }

        // Check if Mortimer is inside
        setIsMortimerInside(!!mortimer);
        
        // Check if all the acolytes are insidie
        setAllAcolytesInside(allAcolytesInsideHall); 

        // Check if all the artifacts have been collected
        setAllArtifactsCollected(allArtifactsCollected);
        
        updateDisplayedMessage();

        setLoading(false);

      });

      socket.on("pressedShowArtefacts", () => {
        if (playerData.role === "MORTIMER") {
          setPressedShowArtefacts(true);
        } else if (playerData.role === "ACOLYTE") {
          setMessage("Waiting for Mortimer's validation...");
        }
      });

    }
    return () => {
      if (socket) {
        socket.off('refreshAncientHallOfSagesList');
        socket.off("pressedShowArtefacts");
      }
    };
  }, [socket]);


  // ------------------------- //
  // -----   FUNCTIONS   ----- //
  // ------------------------- //

  const updateDisplayedMessage = () => {

    setMessage("")

    if (!allArtifactsCollected) {
      if (playerData?.role !== "MORTIMER") {
        setMessage("Acolytes must collect all the artifacts in order to show them to Mortimer.")
      }
    }

    if (!allAcolytesInside) {
      setMessage("Waiting for all the acolytes to get into the hall.")
    }

    console.log("isMortimerInside");
    console.log(isMortimerInside);

    if (!isMortimerInside) {
      if (playerData?.role === "ACOLYTE") {
        setMessage("You must call Mortimer to show him the artifacts.")
      } else if (playerData?.role === "VILLAIN") { 
        setMessage("Acolytes must call Mortimer to show him the artifacts.")
      }
    }
  }

  const mapPlayerData = (player) => {

    if (Array.isArray(player)) {
      
      // Filter the acolytes array to save in the state 'acolytes' only the data we need.
      return player.map((playerJSON, index) => ({
        nickname: playerJSON.nickname,
        avatar: playerJSON.avatar,
        role: playerJSON.role
      }));

    } else {

      return ({
        nickname: player.nickname,
        avatar: player.avatar,
        role: player.role
      });

    }

  }

  const handleShowArtifacts = () => {
    if (socket) {
      socket.emit("showArtifactsToMortimer", { mortimerNickname: "Mortimer" });
      console.log("Artifacts are being shown to Mortimer.");
      // Emit event to show artifacts
      socket.emit("showArtefactsToMortimer");
    }
  };

  const handleValidateArtifacts = () => {
    if (socket) {
      socket.emit("statusValidateArtifacts", { validated: true });
    }
    ///////New icon in map for acolytes 
  };

  const handleRejectArtifacts = () => {
    if (socket) {
      socket.emit("statusValidateArtifacts", { validated: false });
    }

    ////FOR ACOLYTES: WAITING FOR MORTIMER VALIDATION
    ////////emit from server will receive acolytes and will reset the artefacts to collected false. Also in DB will be all og them collected false
    ////////To mortymer ???
  };
  // ---------------------- //
  // -----   RENDER   ----- //
  // ---------------------- //

  if (loading) {
    return <CustomSpinner loading={loading} />
  }

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/AncientHallOfSagesBackground.png')}>

      <NavigateButton label='Return to Old School' screenName='Old School' />
       
      <GapView />

      {/* View that shows Acolytes' and Mortimer's avatar */}
      <PlayersList acolytes={acolytes} mortimer={mortimer} />

      {/* View that shows Villains avatar */}
      {villain && playerData?.role !== "ACOLYTE" && (
      <VillainView>
          <PlayerItem player={villain} />
      </VillainView>
      )}

      {message && (
        <MessageView>
            <KaotikaText fontSize={28} color="black" style={{ color: 'white', padding: scale(10) }}>
              {message}
            </KaotikaText>
        </MessageView>
      )}

      {/*allAcolytesInside &&*/ !isMortimerInside && playerData.role === "ACOLYTE" && (
      <Button
          title="Call Mortimer"
          onPress={() => {
            socket.emit("notifyMortimer");
            ToastAndroid.show("Notification sent to Mortimer", ToastAndroid.SHORT);
          }}
        />
      )}

      {
        (allArtifactsCollected && isMortimerInside && playerData.role === "ACOLYTE") ||
        (pressedShowArtefacts && playerData.role === "MORTIMER" ) ?
        (
          <ButtonsView>
            {/* If the user is an Acolyte, and all artefacts are collected, show the button */}
            {allArtifactsCollected && isMortimerInside && playerData.role === "ACOLYTE" && (
              <ImageButton
                title="Show the Artifacts"
                onPress={handleShowArtifacts}
              />
            )}
    
            {pressedShowArtefacts && playerData.role === "MORTIMER" && (
              <>
                {/* <FlatList
                  data={artefacts}
                  renderItem={({ item }) => (
                    <View>
                      <Text>{item.name}</Text>
                    </View>
                  )}
                  keyExtractor={(item) => item.id.toString()}
                /> */}
                <ImageButton customStyle={styles.validationButtons} title="Validate" onPress={handleValidateArtifacts} />
                <ImageButton customStyle={styles.validationButtons} title="Don't Validate" onPress={handleRejectArtifacts} />
              </>
          )}
  
        </ButtonsView>
        )
        : null
      }

    </KaotikaBackground>
  );
}


// Component for each item of the list
const PlayerItem = ({ player }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Avatar
      source={imageError ? defaultAcolyteImage : { uri: player.avatar }}
      onError={() => setImageError(true)}
      role={player.role}
    />
  );
};

const PlayersList = ({acolytes, mortimer}) => {

  return (
    <PlayersView>
      <Row>
        {acolytes[0] && <PlayerItem player={acolytes[0]} />}
      </Row>
      <Row>
        {acolytes[1] && <PlayerItem player={acolytes[1]} />}
        {mortimer && <PlayerItem player={mortimer} />}
        {acolytes[2] && <PlayerItem player={acolytes[2]} />}
      </Row>
      <Row>
        {acolytes[3] && <PlayerItem player={acolytes[3]} />}
      </Row>
    </PlayersView>
    );
}

// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

const GapView = styled.View`
  width: 100%;
  height: 10%;
  background: black;
`

// -----  Players View   ----- //

const PlayersView = styled.View`
  flex:1;
  width: 100%;
  background: blue;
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
  backgruond: orange;
`

// -----   Message View   ----- //

const MessageView = styled.View`
  width: 100%;
  height: 20%;
  justify-content: center;
  align-items: center; 
  background: purple;
`

// -----  Buttons View   ----- //

const ButtonsView = styled.View`
  width: 100%;
  height: 20%;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background: green;
`

const Avatar = styled.Image`  
  width: ${props => props.role === "MORTIMER" ? scale(65) : scale(55)}px;
  height: ${props => props.role === "MORTIMER" ? scale(65) : scale(55)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  borderRadius: 999px; 
`

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  flatList: {
    flex: 1,
    width: '90%',
    maxHeight: '80%',
    padding: scale(20),
  },
  flatListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(25),
    borderWidth: scale(2),
  },
});