import { useState, useEffect } from "react";
import { FlatList, View, Button, StyleSheet } from "react-native";
import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import { usePlayerData } from "../../../context/PlayerDataContext";
import styled from "styled-components";
import KaotikaItemSlot from "../../../components/KaotikaItemSlot";

const backgroundImage = require('../../../assets/img/backgrounds/PlayerEquipmentBackground.png');

const PlayerEquipment = () => {
	const [loading, setLoading] = useState(false);
	const {playerData, setPlayerData} = usePlayerData();
	const [equipment, setEquipment] = useState(null);

	const BASE_IMAGE_URL = 'https://kaotika.vercel.app';	

	const parseEquipment = () => {
		const equipment = playerData.equipment;
		
		// Separate data into columns distribute them in the interface.
		const leftColumn = [playerData.profile.name,
												equipment.artifact,
												equipment.weapon,
											  equipment.shield,
												equipment.ring
											];

		const middleColumn = [equipment.helmet,	
													equipment.armor,
													equipment.boot
												];

		const rightColumn = [equipment.helmet,
												equipment.armor,
												equipment.boot
											];

		const potionsRow = [equipment.antidote_potion, equipment.healing_potion, equipment.enhancer_potion];
		const infoRow = [playerData.experience, playerData.experience, playerData.gold]

		console.log("   ---   EQUIPMENT ---- ");
		console.log(leftColumn, middleColumn, rightColumn, potionsRow, infoRow);

		setEquipment({leftColumn, middleColumn, rightColumn, potionsRow, infoRow});
	}

	useEffect(() => {
		parseEquipment();
	}, []);

	useEffect(() => {
		parseEquipment();
	}, [playerData.equipment]);

	const Item = ({itemData}) => {

			console.log(" == ITEM ==");
			console.log(itemData);

			// Desestructure data
			const {name, image, type} = itemData;
			
			// Calculate URL
			const itemImage = BASE_IMAGE_URL + image;

			// Evaluate if it is a potion. (Potions are in circular slot)
			const potionTypes = ["antidote", "healing", "enhancer"]
			const isPotion = potionTypes.includes(type);

			console.log("type");
			console.log(potionTypes.includes(type));

			return (
					<KaotikaItemSlot itemImage={itemImage} circular={isPotion} />
			)
	}

	return (
		<KaotikaBackground source={backgroundImage}>
			{!loading && equipment ? 
				<MainContainer>
					{/* <Column 
						data={equipment.clothes}
						renderItem={({item}) => <PlayerItem itemData={item} />}
						keyExtractor={item => item._id}
						contentContainerStyle={styles.column}
					/>  */}
					<Row 
						data={equipment.potionsRow}
						renderItem={({item}) => <Item itemData={item} />}
						keyExtractor={item => item._id}
						contentContainerStyle={styles.row}
					/> 
					<Row 
						data={equipment.infoRow}
						renderItem={({item}) => <Item itemData={item} />}
						keyExtractor={item => item._id}
						contentContainerStyle={styles.row}
					/> 
				</MainContainer>
				:
				<KaotikaText>Loading Data</KaotikaText>
			}
		</KaotikaBackground>
	)
}

const MainContainer = styled.View`
	background:blue;
	justify-content:space-between;
	align-items:center;
`

const Column = styled.FlatList`
	background: orange;
	height: fit-content;
`

const Row = styled.FlatList`
	background: red;
`

const styles = StyleSheet.create({
	column: {
		gap: 10,
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center',
	},
	row: {
		gap: 40,
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
	}
});

export default PlayerEquipment;