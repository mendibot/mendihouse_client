import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// GET RESPONSE FROM API AND CREATE CHARACTER
const PlayerData = ({ playerData }) => {
    // Verifica si 'playerData' está presente y tiene la estructura correcta
    return (
        <View style={styles.container}>
            {playerData ? (
                <View>
                    <Text style={styles.text}>Player Name: {playerData.name}</Text>
                    <Text style={styles.text}>Nickname: {playerData.nickname}</Text>
                    <Text style={styles.text}>Email: {playerData.email}</Text>
                    <Text style={styles.text}>Level: {playerData.level}</Text>
                </View>
            ) : (
                <Text style={styles.text}>No player data found.</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 16,
        color: '#000',
        marginBottom: 10,
    },
});

export default PlayerData;