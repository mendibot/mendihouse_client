import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View, Image, ToastAndroid } from "react-native";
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

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function AncientHallOfSagesScreen() {

  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [players, setPlayers] = useState(null);
  const { socket } = useSocket();

  useEffect(() => {

    if (socket) {
      socket.on("refreshAncientHallOfSagesList", (players) => {

        console.log("UPDATING ACOLYTE LIST");
        const playersMappedList = mapPlayersData(players);
        setPlayers(playersMappedList);

      });
    }
    return () => {
      if (socket) {
        socket.off('refreshAncientHallOfSagesList');
      }
    };
  }, [socket]);

  useEffect(() => {
    (async () => {
      setLoadingMessage('Fetching the list of players');
      setLoading(true);
      await fetchInsidePlayersList(setPlayers);
      setLoading(false);
    })();
  }, []);


  if (loading) {
    return <CustomSpinner loading={loading} />
  }

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/AncientHallOfSagesBackground.png')}>
      {
        players?.length > 0
          ?
          <View style={styles.view}>
            <KaotikaText>List of players inside the Ancient Hall Of the Sages.</KaotikaText>
            <FlatList
              style={styles.flatList}
              contentContainerStyle={styles.flatListContainer}
              data={players}
              renderItem={({ item }) => <PlayerItem player={item} />}
              keyExtractor={item => item.key}
              numColumns={2}
            />
          </View>
          :
          <KaotikaText fontSize={scale(40)} style={{ padding: scale(10) }}>There is no one in the Ancient Hall Of the Sages</KaotikaText>
      }
    </KaotikaBackground>
  );

}

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

const fetchInsidePlayersList = async (setPlayers) => {
  try {
    let playersList = await getAcolyteList();
    playersList = parseInsidePlayers(playersList);
    setPlayers(playersList);
  } catch (error) {
    console.log(`Error in 'fetchAcolytesList(): `, error);
  }
}

const parseInsidePlayers = (playersList) => {
  return playersList.filter(player => player.isInsideHall);
}

// Component for each item of the list
const PlayerItem = ({ player }) => {
  const [imageError, setImageError] = useState(false);
  return (
    <ItemContainer>
      <Avatar
        source={imageError ? defaultAcolyteImage : { uri: player.avatar }}
        style={styles.image}
        onError={() => setImageError(true)}
      />
      <KaotikaText fontSize={scale(25)}>{player.nickname}</KaotikaText>
    </ItemContainer>
  );
};

const mapPlayersData = (playersArray) => {
    
  // Filter the acolytes array to save in the state 'acolytes' only the data we need.
  return playersArray.map((playerJSON, index) => ({
      key: index, // Will be used in the key attribute of FlastList
      nickname: playerJSON.nickname, 
      avatar: playerJSON.avatar, 
      isInsideHall: playerJSON.isInsideLab
  }));

} 


// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

const ItemContainer = styled.View`
  flex-direction: column;
  align-items:center;
  justify-content:center;
  margin: ${scale(5)}px;
  padding: ${scale(7)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px; 
  background: ${BLUE_BACKGROUND};
`

const Avatar = styled.Image`
  width: ${scale(50)}px; 
  height: ${scale(50)}px; 
  borderRadius: ${scale(25)}px; 
  marginRight: ${scale(10)}px;
  borderWidth: ${scale(2)}px;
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
    justifyContent: 'center',
    alignItems: 'center',
  }
});