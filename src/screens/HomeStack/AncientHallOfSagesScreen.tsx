import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View, Button, Image, ToastAndroid,TouchableOpacity } from "react-native";
import { Text } from "react-native";
import { getAcolyteList } from "../../../api";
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

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function AncientHallOfSagesScreen({ navigation }) {

  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [acolytes, setAcolytes] = useState([]);
  const [mortimerInside, setMortimerInside] = useState(false);
  const [allAcolytesInside, setAllAcolytesInside] = useState(false);
  const [isAllCollected, setIsAllCollected] = useState(false);  // Track if all artefacts are collected
  const [message, setMessage] = useState("");  // Store the message to show to the client
  const [artefacts, setArtefacts] = useState(null);  // Store the artefacts if available
  const { playerData } = usePlayerData();
  const { socket } = useSocket();




  useEffect(() => {

    if (socket) {
      socket.on("refreshAncientHallOfSagesList", (playersList) => {

        console.log("UPDATING ACOLYTE LIST  --- Ancient Hall Of Sages");

        // Check if Mortimer is inside
        const mortimer = playersList.find(player => player.role === "MORTIMER" && player.isInsideHall);
        setMortimerInside(!!mortimer);

        // Check if all the acolytes are insidie
        const acolytes = playersList.filter(player => player.role === "ACOLYTE");
        const allAcolytesInside = acolytes.every(player => player.isInsideHall);
        console.log("Are all Acolytes inside?", allAcolytesInside);
        setAllAcolytesInside(allAcolytesInside); //

        // Emit event if Mortimer and all Acolytes are inside
        if (mortimer && allAcolytesInside) {
          console.log("Mortimer and all Acolytes are inside. Emitting 'checkFourArtefactsCollected'.");
          socket.emit("checkFourArtefactsCollected");
        }

        // Filter the array of players depending on the role of the user player
        playersList = (playerData.role === 'ACOLYTE') ? parseInsidePlayersForAcolytes(playersList) : parseInsidePlayers(playersList);

        // Get only the necessary data from the players that are inside of the Hall
        const playersMappedList = mapPlayersData(playersList);
        setAcolytes(playersMappedList);
        setLoading(false);
      });
    }
    return () => {
      if (socket) {
        socket.off('refreshAncientHallOfSagesList');
      }
    };
  }, [socket]);

  useEffect(() => {
    setLoading(true);
    setLoadingMessage('Looking for players inside The Ancient Hall Of Sages');
    socket.emit('refreshAncientHallOfSagesListForPlayers', {email: playerData.email, isInsideHall: true});

    return () => {
      socket.emit('refreshAncientHallOfSagesListForPlayers', {email: playerData.email, isInsideHall: false});
    };

  }, []);

  useEffect(() => {
    if (socket) {
      // Listen for the 'fourArtefactsStatus' event from the server
      socket.on("fourArtefactsStatus", (data) => {
        if (data.status) {
          // If all artefacts are collected
          setIsAllCollected(true);
          setMessage("");  // Show the success message
          setArtefacts(data.artefacts);  // Store the collected artefacts
        } else {
          // If not all artefacts are collected
          setIsAllCollected(false);
          setMessage(data.message);  // Show the failure message
          setArtefacts(null);  // No artefacts to show
        }
      });
    }

    return () => {
      // Cleanup the socket listener on unmount
      if (socket) {
        socket.off("fourArtefactsStatus");
      }
    };
  }, [socket]);

  if (loading) {
    return <CustomSpinner loading={loading} />
  }


  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/AncientHallOfSagesBackground.png')}>
      {/* Display the message (if any) */}
      {message && (
        <KaotikaText fontSize={30} style={{ padding: scale(10) }}>
          {message}
        </KaotikaText>
      )}
      <NavigateButton label='Return to Old School' screenName='Old School' />
      {
        acolytes?.length > 0
          ?
          <View style={styles.view}>

            <FlatList
              style={styles.flatList}
              contentContainerStyle={styles.flatListContainer}
              data={acolytes}
              renderItem={({ item }) => <PlayerItem player={item} />}
              keyExtractor={item => item.key}
              numColumns={2}
            />
          </View>
          :
          <KaotikaText fontSize={40} style={{ padding: scale(10) }}>You don't see anyone on the Hall</KaotikaText>
      }
      {/* If the user is an Acolyte, and all artefacts are collected, show the button */}
      {isAllCollected && mortimerInside && playerData.role === "ACOLYTE" && (
        <Button
          title="Show the Artifacts"
          onPress={handleShowArtifacts}
        />
      )}

      {/* Button Reset Artifacts */}
      <TouchableOpacity
        style={styles.resetButtonContainer}
        //onPress={}
        activeOpacity={0.7} 
      >
        <KaotikaText fontSize={25} color="white">Reset Artifacts</KaotikaText>
      </TouchableOpacity>

          </KaotikaBackground>
        );

}

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

// Function that filters the players array for the Acolyte, is going to return the players with the role 'Acolyte' that are inside the Hall
const parseInsidePlayersForAcolytes = (playersList) => {
  return playersList.filter(player => (player.isInsideHall && (player.role === 'ACOLYTE' || player.role === 'MORTIMER')));
}

// Function that filters the players array for others than the Acolyte, is going to return the players with the role 'Acolyte' that are inside the Hall
const parseInsidePlayers = (playersList) => {
  return playersList.filter(player => player.isInsideHall);
}

// Component for each item of the list
const PlayerItem = ({ player }) => {
  const [imageError, setImageError] = useState(false);
  const { playerData } = usePlayerData();
  
    return (
      <ItemContainer>
        <Avatar
          source={imageError ? defaultAcolyteImage : { uri: player.avatar }}
          style={styles.image}
          onError={() => setImageError(true)}
        />
        {(playerData.nickname === player.nickname) ?
          <KaotikaText fontSize={25}>You</KaotikaText>
          :
          <KaotikaText fontSize={25}>{player.nickname}</KaotikaText>
        }
      </ItemContainer>
    );
  };

const mapPlayersData = (playersArray) => {

  // Filter the acolytes array to save in the state 'acolytes' only the data we need.
  return playersArray.map((playerJSON, index) => ({
    key: index, // Will be used in the key attribute of FlastList
    nickname: playerJSON.nickname,
    avatar: playerJSON.avatar,
  }));

}

const handleShowArtifacts = () => {
  if (socket) {
    socket.emit("showArtifactsToMortimer", { mortimerNickname: "Mortimer" });
    console.log("Artifacts are being shown to Mortimer.");
  }

  ////FOR ACOLYTES: WAITING FOR MORTIMER VALIDATION
};


// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

const ItemContainer = styled.View`
  flex-direction: column;
  align-items:center;
  justify-content:center;
  margin: ${scale(5)}px;
  padding: ${scale(10)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px; 
  background: #232428;
`

const Avatar = styled.Image`  
  width: ${scale(50)}px; 
  height: ${scale(50)}px; 
  borderRadius: ${scale(25)}px; 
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
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(25),
    borderWidth: scale(2),
  },
  resetButtonContainer: {
    position: 'absolute',
    bottom: scale(20),
    right: scale(20),
    backgroundColor: '#232428',
    paddingVertical: scale(12), 
    paddingHorizontal: scale(20), 
    borderColor:  'rgb(205 168 130)',
    borderWidth: 1,
    borderRadius: scale(2),
  },
});