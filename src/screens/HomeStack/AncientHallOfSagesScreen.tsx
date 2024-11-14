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
import { usePlayerData } from "../../context/PlayerDataContext";
import NavigateButton from "../../components/NavigateButton";

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function AncientHallOfSagesScreen({navigation}) {

  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [acolytes, setAcolytes] = useState([]);
  const { playerData } = usePlayerData();
  const { socket } = useSocket();


  useEffect(() => {

    if (socket) {
      socket.on("refreshAncientHallOfSagesList", (acolytesList) => {

        console.log("UPDATING ACOLYTE LIST  --- Ancient Hall Of Sages");
        acolytesList = parseInsideAcolytes(acolytesList);        
        const acolytesMappedList = mapAcolytesData(acolytesList);
        setAcolytes(acolytesMappedList);
      });
    }
    return () => {
      if (socket) {
        socket.emit('refreshAncientHallOfSagesListForPlayers');
        socket.off('refreshAncientHallOfSagesList');
      }
    };
  }, [socket]);

  useEffect(() => {
    socket.emit('refreshAncientHallOfSagesListForPlayers');
  }, []);

  if (loading) {
    return <CustomSpinner loading={loading} />
  }
  

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/AncientHallOfSagesBackground.png')}>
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
            <KaotikaText >Acolytes inside the Ancient Hall Of Sages.</KaotikaText>
          </View>
          :
          <KaotikaText fontSize={scale(40)} style={{ padding: scale(10) }}>There is no one in the Ancient Hall Of Sages</KaotikaText>
      }
    </KaotikaBackground>
  );

}

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

const fetchAcolytesList = async (setAcolytes) => {

  try {
    let acolytesList = await getAcolyteList();
    console.log(acolytesList);
    
    acolytesList = parseInsideAcolytes(acolytesList);
    acolytesList = mapAcolytesData(acolytesList);
    setAcolytes(acolytesList);
    console.log(acolytesList);
    
  } catch (error) {
    console.log(`Error in 'fetchAcolytesList(): `, error);
  }
}

const parseInsideAcolytes = (playersList) => {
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

const mapAcolytesData = (acolytesArray) => {

  // Filter the acolytes array to save in the state 'acolytes' only the data we need.
  return acolytesArray.map((acolyteJSON, index) => ({
    key: index, // Will be used in the key attribute of FlastList
    nickname: acolyteJSON.nickname,
    avatar: acolyteJSON.avatar,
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
  border: 1px solid rgb(205 168 130);
  border-radius: 5px; 
  background: #232428;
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
  },
  image: {
    width: scale(50), 
    height: scale(50), 
    borderRadius: scale(25), 
    marginRight: scale(10), 
    borderWidth: scale(2),
},
});