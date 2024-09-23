import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// GET RESPONSE FROM API AND CREATE CHARACTER
const PlayerData = ({ data }) => {
    // Verifica si 'data' está presente y tiene la estructura correcta
    return (
        <View style={styles.container}>
            {data && data.data ? (
                <View>
                    <Text style={styles.text}>Player Name: {data.data.name}</Text>
                    <Text style={styles.text}>Nickname: {data.data.nickname}</Text>
                    <Text style={styles.text}>Email: {data.data.email}</Text>
                    <Text style={styles.text}>Level: {data.data.level}</Text>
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