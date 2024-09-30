import React from 'react';
import { View, Text, FlatList, Image } from 'react-native';

const players = [
    { nickname: 'Izeta', avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIWPV28aeLsP20wDM8j0pzjPVb5EU0vXvmo6Az_Vf8wuMdn=s96-c', isInside: false },
    { nickname: 'Dr. Github', avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIWPV28aeLsP20wDM8j0pzjPVb5EU0vXvmo6Az_Vf8wuMdn=s96-c', isInside: true },
    { nickname: 'Ander', avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIWPV28aeLsP20wDM8j0pzjPVb5EU0vXvmo6Az_Vf8wuMdn=s96-c', isInside: true },
    { nickname: 'Mikel', avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIWPV28aeLsP20wDM8j0pzjPVb5EU0vXvmo6Az_Vf8wuMdn=s96-c', isInside: false },
];


const listItem = ({ item }) => {
	let borderColor = item.isInside ? 'green' : '#a82e25';
	return ( 
		<View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10}}>
			<Image 
				source={{ uri: item.avatar }}
				style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10, borderWidth: 2, borderColor }}
			/>
			<Text style={{ color: 'black', fontSize: 18, flexShrink:1 }}>{item.nickname}</Text>
		</View>
	);
};


function PlayerList() {

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <FlatList
				contentContainerStyle={{flex: 1, justifyContent: 'center', maxWidth:'75%'}}
                data={players}
                renderItem={listItem}
                keyExtractor={item => item.nickname}
            />
        </View>
    );
}

export default PlayerList;