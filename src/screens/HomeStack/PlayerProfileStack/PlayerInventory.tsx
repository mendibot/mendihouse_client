import React from 'react';
import { View, StyleSheet, FlatList, ImageBackground, Text, Dimensions } from 'react-native';
import KaotikaText from '../../../components/KaotikaText';
import { usePlayerData } from '../../../context/PlayerDataContext';

// Importa la imagen de fondo
const backgroundImage = require('../../../assets/img/backgrounds/Inventory.png');

const numColumns = 4;
const numRows = 7;
const totalItems = numColumns * numRows;

// Obtener las dimensiones de la pantalla
const windowWidth = Dimensions.get('window').width;

const PlayerInventory = () => {

    const {playerData} = usePlayerData();

    console.log(playerData.inventory.armors);
    

    const gridData = Array.from({ length: totalItems }, (_, index) => ({
        key: `${index + 1}`,
    }));
 
    const itemSize = (windowWidth - 65) / numColumns; 

    return (
        <ImageBackground source={backgroundImage} style={styles.background}>
            <View style={styles.overlay}>
                <KaotikaText style={styles.title}>Player Inventory</KaotikaText>

                <FlatList
                    data={gridData}
                    keyExtractor={(item) => item.key}
                    numColumns={numColumns}
                    renderItem={({ item }) => (
                        <View style={[styles.gridItem, { width: itemSize, height: itemSize }]}>
                            <Text style={styles.gridText}></Text>
                        </View>
                    )}
                    contentContainerStyle={styles.grid}
                />
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        resizeMode: 'cover',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        padding: 10,
    },
    title: {
        fontSize: 30,
        marginBottom: 10,
        color: '#fff',
        textAlign: 'center',
    },
    grid: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    gridItem: {
        margin: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: '#fff',
    },
    gridText: {
        fontSize: 16,
        color: '#000',
    },
});

export default PlayerInventory;



