import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import KaotikaText from './KaotikaText';
import { scale } from '../utils/scaling';

// GET RESPONSE FROM API AND CREATE CHARACTER
const PlayerData = ({ playerData }) => {
    // Verifica si 'playerData' está presente y tiene la estructura correcta
    return (
        <View style={styles.container}>
            {playerData ? (
                <View>
                    <KaotikaText style={styles.text}>Player Name: {playerData.name}</KaotikaText>
                    <KaotikaText style={styles.text}>Nickname: {playerData.nickname}</KaotikaText>
                    <KaotikaText style={styles.text}>Email: {playerData.email}</KaotikaText>
                    <KaotikaText style={styles.text}>Level: {playerData.level}</KaotikaText>
                    <KaotikaText style={styles.text}>Role: {playerData.role}</KaotikaText>
                </View>
            ) : (
                <KaotikaText style={styles.text}>No player data found.</KaotikaText>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: scale(20),
        backgroundColor: 'rgba(0,0,0,.75)',
        borderWidth: 1,
        borderBottomColor: 'black',
    },
    text: {
        fontSize: scale(22),
    }
});

export default PlayerData;