import React, {useEffect, useState} from 'react';
import { View, Text, Button, FlatList, Image, StyleSheet } from 'react-native';
import CustomSpinner from '../../components/CustomSpinner';
import KaotikaText from '../../components/KaotikaText';
import { useSocket } from '../../context/SocketContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';
import { SERVER_URL } from '@env'

// -- IMAGES -- //

const backgroundImage = require('../../assets/img/backgrounds/MortimerBackground.png');

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

const getAcolyteList = async (setAcolytes, setLoading) => {

    console.log('========== GET ACOLYTES LIST ==========');
    console.log('Fetching players list from server...');

    try {

        const response = await fetch(`${SERVER_URL}/api/players/acolytes`);

        // console.log('====== RESPONSE =======');
        // console.log( response);
        // console.log('Response status: ', response.status);
        // console.log('=======================');

        const responseData = await response.json();

        // Validate if the API response was correct.
        if (!response.ok) {
            console.log('THERE WAS AN ERROR FETCHING ACOLYTES FROM SERVER.');
            console.log(responseData);
            throw new Error('Network response not correct.');
        }

        // If the response is correct update data.
        if (responseData?.data)
        {
            let acolytesArray = responseData?.data;
            
            acolytesArray = mapAcolytesData(acolytesArray);

            setAcolytes(acolytesArray);
            
            console.log('Acolytes list updated correctly');
        }

    } catch (error) {
        console.error('Request failed:', error);
    } finally
    {
        setLoading(false);
    }
}

const mapAcolytesData = (acolytesArray) => {
    
    // Filter the acolytes array to save in the state 'acolytes' only the data we need.
    return acolytesArray.map((acolyteJSON, index) => ({
        key: index, // Will be used in the key attribute of FlastList
        nickname: acolyteJSON.nickname, 
        avatar: acolyteJSON.avatar, 
        isInside: acolyteJSON.isInside, 
    }));

} 

// Component for each item of the list
const AcolyteItem = ({ acolyte }) => {
    const [imageError, setImageError] = useState(false);
    const borderColor = acolyte.isInside ? 'green' : '#a82e25';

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

export default function LaboratoryAcolytesList() {

    const [loading, setLoading] = useState(true);
    const [acolytes, setAcolytes] = useState(null);
    const {socket} = useSocket();
    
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
        setLoading(true);
        getAcolyteList(setAcolytes, setLoading);
    }, []);

    const renderItem = ({ item }) => <AcolyteItem acolyte={item} />;

    return (
        <KaotikaBackground source={backgroundImage}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                {loading 
                    ? 
                    <CustomSpinner loading={loading} /> 
                    : 
                    ((acolytes?.length>0) 
                    ?
                        <FlatList
                            style={styles.flatList}
                            contentContainerStyle={{justifyContent: 'center', maxWidth:'75%'}}
                            data={acolytes}
                            renderItem={renderItem}
                            keyExtractor={item => item.key} />
                    :
                    <KaotikaText>There are no Acolytes.</KaotikaText>
                )
            }
            </View>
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