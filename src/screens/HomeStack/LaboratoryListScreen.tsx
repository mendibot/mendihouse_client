import React, {useEffect, useState} from 'react';
import { View, Text, Button, FlatList, Image, StyleSheet } from 'react-native';
import CustomSpinner from '../../components/CustomSpinner';
import KaotikaText from '../../components/KaotikaText';
import { useSocket } from '../../context/SocketContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';
import { SERVER_URL } from '@env'
import { getAcolyteList } from '../../api/api';
import { useLoading } from '../../context/LoadingContext';
import NavigateButton from '../../components/NavigateButton';

// -- IMAGES -- //

const backgroundImage = require('../../assets/img/backgrounds/TowerBackground.png');

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

const mapAcolytesData = (acolytesArray) => {
    
    // Filter the acolytes array to save in the state 'acolytes' only the data we need.
    return acolytesArray.map((acolyteJSON, index) => ({
        key: index, // Will be used in the key attribute of FlastList
        nickname: acolyteJSON.nickname, 
        avatar: acolyteJSON.avatar, 
        isInsideLab: acolyteJSON.isInsideLab, 
    }));

} 

// Component for each item of the list
const AcolyteItem = ({ acolyte }) => {
    const [imageError, setImageError] = useState(false);
    const borderColor = acolyte.isInsideLab ? 'green' : '#a82e25';

    return (
        <View style={styles.view}>
            <Image 
                source={imageError ? defaultAcolyteImage : { uri: acolyte.avatar }}
                style={[styles.image, {borderColor}]}
                onError={() => setImageError(true)}
            />
            <KaotikaText style={styles.text}>
                {acolyte.nickname}
            </KaotikaText>
        </View>
    );
};

const fetchAcolytesList = async (setAcolytes) => {

    try {
        let acolytesList = await getAcolyteList(); 
        acolytesList = acolytesList.filter(acolyte => !acolyte.isBetrayer);
        acolytesList = mapAcolytesData(acolytesList);
        setAcolytes(acolytesList);
    } catch (error) {
        console.log(`Error in 'fetchAcolytesList(): `, error);
    }
}

export default function LaboratoryAcolytesList() {

    const [acolytes, setAcolytes] = useState(null);
    const {socket} = useSocket();
    const { loading, setLoading, setLoadingMessage } = useLoading();

    useEffect(() => {
        
        if (socket) {
            socket.on("refreshMortimerList", (acolytesList) => {

                console.log("UPDATING ACOLYTE LIST");
                const acolytesMappedList = mapAcolytesData(acolytesList);
                setAcolytes(acolytesMappedList);

            });
        }
        return () => {
            if (socket) {
                socket.off('refreshMortimerList');
            }
        };
    }, [socket]);

    useEffect(() => {
      (async () => {
        setLoadingMessage('Fetching the list of acolytes');
        setLoading(true);
        await fetchAcolytesList(setAcolytes);
        setLoading(false);
      })();
    }, []);

    const renderItem = ({ item }) => <AcolyteItem acolyte={item} />;

    if (loading) {
			return <CustomSpinner loading={loading} />
    }

    return (
        <KaotikaBackground source={backgroundImage}>
			      <NavigateButton label='Return to Old School' screenName='Old School' />
						{(acolytes?.length>0)
							?
							<FlatList
								style={styles.flatList}
								contentContainerStyle={{justifyContent: 'center', maxWidth:'75%'}}
								data={acolytes}
								renderItem={renderItem}
								keyExtractor={item => item.key} />
							:
							<KaotikaText>There are no Acolytes.</KaotikaText>
						}
        </KaotikaBackground>
	);
}

const styles = StyleSheet.create({
    view: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: scale(10),
    },
    image: {
        width: scale(50), 
        height: scale(50), 
        borderRadius: scale(25), 
        marginRight: scale(10), 
        borderWidth: scale(2),
    },
    text: {
        fontSize: scale(25),
        flexShrink: 1,
    },
    flatList: {
        backgroundColor: 'rgba(0,0,0,.4)',
        alignSelf: 'center', // Centra el FlatList horizontalmente
        maxHeight: '75%',
        padding: scale(20),
        borderBlockColor: 'black',
        borderWidth: scale(2),
    },
});