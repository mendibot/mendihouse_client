import React, {useEffect, useState} from 'react';
import { View, Text, FlatList, Image } from 'react-native';
import CustomSpinner from '../components/CustomSpinner';

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../assets/acolyte.png');

const getAcolyteList = async (setAcolytes, setLoading) => {

    setLoading(true);

    console.log('========== GET ACOLYTES LIST ==========');
    console.log('Fetching players list from server...');

    try {

        const response = await fetch('http://127.0.0.1:3000/api/players/acolytes');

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

            // Filter the acolytes array to save in the state only the data we need.
            acolytesArray = acolytesArray.map((acolyteJSON, index) => ({
                    key: index, // Will be used in the key attribute of FlastList
                    nickname: acolyteJSON.nickname, 
                    avatar: acolyteJSON.avatar, 
                    isInside: acolyteJSON.isInside, 
            }));

            setAcolytes(acolytesArray);
        }

    } catch (error) {
        console.error('Request failed:', error);
    } finally
    {
        setLoading(false);
    }
}

// Component for each item of the list
const AcolyteItem = ({ acolyte }) => {
    const [imageError, setImageError] = useState(false);
    const borderColor = acolyte.isInside ? 'green' : '#a82e25';

    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
            <Image 
                source={imageError ? defaultAcolyteImage : { uri: acolyte.avatar }}
                style={{ 
                    width: 50, 
                    height: 50, 
                    borderRadius: 25, 
                    marginRight: 10, 
                    borderWidth: 2, 
                    borderColor 
                }}
                onError={() => setImageError(true)}
            />
            <Text style={{ color: 'black', fontSize: 18, flexShrink: 1 }}>
                {acolyte.nickname}
            </Text>
        </View>
    );
};


export default function PlayerList() {

    const [loading, setLoading] = useState(true);
    const [acolytes, setAcolytes] = useState(null);

    useEffect(() => {
        getAcolyteList(setAcolytes, setLoading);
    }, []);

    const renderItem = ({ item }) => <AcolyteItem acolyte={item} />;

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {loading 
                ? 
                <CustomSpinner loading={loading} /> 
                : 
                ((acolytes?.length>0) 
                    ?
                    <FlatList
                        contentContainerStyle={{flex: 1, justifyContent: 'center', maxWidth:'75%'}}
                        data={acolytes}
                        renderItem={renderItem}
                        keyExtractor={item => item.key} />
                    :
                    <Text style={{color:'black'}}>There are no Acolytes on the Database.</Text>
                )
            }
        </View>
    );
}