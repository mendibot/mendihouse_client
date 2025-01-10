import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, ImageBackground, Image, Dimensions } from 'react-native';
import KaotikaText from '../../../components/KaotikaText';
import { usePlayerData } from '../../../context/PlayerDataContext';

// Importa la imagen de fondo
const backgroundImage = require('../../../assets/img/backgrounds/Inventory.png');

const numColumns = 4;
const totalRows = 7; 
const totalCells = numColumns * totalRows;

// Obtener las dimensiones de la pantalla
const windowWidth = Dimensions.get('window').width;

const PlayerInventory = () => {
    const { playerData } = usePlayerData();
    const [inventoryItems, setInventoryItems] = useState([]);
    const BASE_IMAGE_URL = 'https://kaotika.vercel.app';

    const itemSize = (windowWidth - 95) / numColumns;

    // Función para parsear y extraer los elementos del inventario
    const parseInventory = () => {
        const inventory = playerData.inventory;


        const items: any = [];

        if (inventory) {

            console.log(inventory);
            
            if (inventory.armors && inventory.armors.length) {
                items.push(...inventory.armors);
            }
            if (inventory.antidote_potions && inventory.antidote_potions.length) {
                items.push(...inventory.antidote_potions);
            }
            if (inventory.enhancer_potions && inventory.enhancer_potions.length) {
                items.push(...inventory.enhancer_potions);
            }
            if (inventory.healing_potions && inventory.healing_potions.length) {
                items.push(...inventory.healing_potions);
            }
            if (inventory.helmets && inventory.helmets.length) {
                items.push(...inventory.helmets);
            }
            if (inventory.rings && inventory.rings.length) {
                items.push(...inventory.rings);
            }
            if (inventory.weapons && inventory.weapons.length) {
                items.push(...inventory.weapons);
            }
            if (inventory.boots && inventory.boots.length) {
                items.push(...inventory.boots);
            }
            if (inventory.shields && inventory.shields.length) {
                items.push(...inventory.shields);
            }
            if (inventory.artifacts && inventory.artifacts.length) {
                items.push(...inventory.artifacts);
            }
            if (inventory.ingredients && inventory.ingredients.length) {

                inventory.ingredients.forEach((ingredient: any) => {
                    const findIndex = items.findIndex((item: any) => item._id === (ingredient._id));
                    if (findIndex !== -1) {
                        items[findIndex].quantity++;
                    } else {
                        ingredient.quantity = 1;
                        items.push(ingredient);
                    }
                })

            }
        }

        const numEmptyCells = totalCells - items.length;

        for (let i = 0; i < numEmptyCells; i++) {
            items.push({ empty: true });
        }

        setInventoryItems(items);
    };

    // Actualiza los datos del inventario cuando playerData cambia
    useEffect(() => {
        if (playerData.inventory) {
            parseInventory();
        }
    }, [playerData.inventory]);

    // Renderiza cada ítem del grid
    const Item = ({ itemData }: any) => {
        if (itemData.empty) {
            return (
                <View style={[styles.gridItem, { width: itemSize, height: itemSize }]}>
                </View>
            );
        }

        // Desestructuramos los datos del ítem
        const { name, image, quantity } = itemData;

        const itemImage = `${BASE_IMAGE_URL}${image}`;
        const itemQty: string = "" + quantity;

        return (
            <View style={[styles.gridItem, { width: itemSize, height: itemSize }]}>
                <Image source={{ uri: itemImage }} style={styles.itemImage} />

                {(quantity !== undefined) && (quantity > 1) && (
                    <KaotikaText style={styles.itemText}>{itemQty}</KaotikaText>
                )}
                
            </View>
        );
    };

    return (
        <ImageBackground source={backgroundImage} style={styles.background}>
            <View style={styles.overlay}>

                <FlatList
                    data={inventoryItems}
                    keyExtractor={(item, index) => `${index}`}
                    numColumns={numColumns}
                    renderItem={({ item }) => <Item itemData={item} />}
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
    itemImage: {
        width: '80%',
        height: '80%',
        resizeMode: 'contain',
    },
    itemText: {
        color: 'white',
        fontSize: 40,
        position: 'absolute',
        textAlign: 'right'
    }
});

export default PlayerInventory;






