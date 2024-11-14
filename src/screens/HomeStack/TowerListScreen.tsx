import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View, Image, ToastAndroid } from "react-native";
import { Text } from "react-native";
import { getAcolyteList } from "../../api/api";
import { useLoading } from "../../context/LoadingContext";
import CustomSpinner from "../../components/CustomSpinner";
import KaotikaBackground from "../../components/KaotikaBackground";
import KaotikaText from "../../components/KaotikaText";
import { scale } from "../../utils/scaling";
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from "../../constants/constants";
import styled from "styled-components";
import { getCurrentRoute } from "../../utils/navigationRef";
import messaging from '@react-native-firebase/messaging';
import NavigateButton from "../../components/NavigateButton";

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function TowerListScreen() {

  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [acolytes, setAcolytes] = useState(null);

  useEffect(() => {
      (async () => {
        setLoadingMessage('Fetching the list of acolytes');
        setLoading(true);
        await fetchAcolytesList(setAcolytes);
        setLoading(false);
      })();

      messaging().onMessage(async remoteMessage => {
        console.log("%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%");
        console.log("Notification Received: ", remoteMessage);
        console.log("%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%");
      
        if ((remoteMessage.data?.topic === "SuccessOpeningDoor") && (getCurrentRoute() === "Tower Acolytes List")) {
          ToastAndroid.show(remoteMessage.notification?.body! , 8000);
          await fetchAcolytesList(setAcolytes);
        }
        
      })

  }, []);

  if (loading) {
    return <CustomSpinner loading={loading} />
  }

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/TowerBackground.png')}>
      <NavigateButton label='Return to Map' screenName='Map' />
      {
        acolytes?.length>0
        ?
        <View style={styles.view}>
          <KaotikaText>List of acolytes inside the tower.</KaotikaText>
          <FlatList
            style={styles.flatList}
            contentContainerStyle={styles.flatListContainer}
            data={acolytes}
            renderItem={({ item }) => <AcolyteItem acolyte={item} />}
            keyExtractor={item => item.key} 
            numColumns={2}
          />
          </View>
        :
        <KaotikaText fontSize={scale(40)} style={{padding: scale(10)}}>There are no Acolytes inside the tower.</KaotikaText>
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
    acolytesList = parseInsideAcolytes(acolytesList);
    setAcolytes(acolytesList);
  } catch (error) {
    console.log(`Error in 'fetchAcolytesList(): `, error);
  }
}

const parseInsideAcolytes = (acolytesList) => {
  return acolytesList.filter(acoylte => acoylte.isInsideTower);
}

// Component for each item of the list
const AcolyteItem = ({ acolyte }) => {
  const [imageError, setImageError] = useState(false);
  return (
      <ItemContainer>
          <Avatar 
              source={imageError ? defaultAcolyteImage : { uri: acolyte.avatar }}
              style={styles.image}
              onError={() => setImageError(true)}
          />
          <KaotikaText fontSize={scale(25)}>{acolyte.nickname}</KaotikaText>
      </ItemContainer>
  );
};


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
    flex:1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  flatList: {
    flex:1,
    width: '90%',
    maxHeight: '80%',
    padding: scale(20),
  },
  flatListContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  }
});