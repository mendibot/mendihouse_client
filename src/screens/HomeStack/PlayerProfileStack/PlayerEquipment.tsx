import { useState, useEffect } from "react";
import { FlatList, View, Button, StyleSheet } from "react-native";
import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import { usePlayerData } from "../../../context/PlayerDataContext";
import styled from "styled-components";
import KaotikaItemSlot from "../../../components/PlayerProfileStack/KaotikaItemSlot.tsx";
import ProfileInfo from "../../../components/PlayerProfileStack/ProfileInfo.tsx";
import { CONTAINER_TYPES, MAIN_BORDER_COLOR } from '../../../constants/PlayerProfileConstants.tsx';

const backgroundImage = require('../../../assets/img/backgrounds/PlayerEquipmentBackground.png');

const PlayerEquipment = () => {
	const [loading, setLoading] = useState(false);
	const {playerData, setPlayerData} = usePlayerData();
	const [equipment, setEquipment] = useState(null);

	const BASE_IMAGE_URL = 'https://kaotika.vercel.app';	

	const parseEquipment = () => {
		const equipment = playerData.equipment;
		
		// Separate data into columns distribute them in the interface.
		const leftColumn = [{container: CONTAINER_TYPES.info, itemData: {value: playerData.profile.name, label: 'Profile'}},
												{container: CONTAINER_TYPES.circle, itemData: equipment.weapon},
											  {container: CONTAINER_TYPES.circle, itemData: equipment.artifact},
											];

		const middleColumn = [{container: CONTAINER_TYPES.square, itemData: equipment.helmet},	
													{container: CONTAINER_TYPES.square, itemData: equipment.armor},
													{container: CONTAINER_TYPES.square, itemData: equipment.boot}
												];

		const rightColumn = [{container: CONTAINER_TYPES.info, itemData: {value: playerData.level, label: 'Level'}},
												{container: CONTAINER_TYPES.circle, itemData: equipment.shield},	
												{container: CONTAINER_TYPES.circle, itemData: equipment.ring},
											];

		const potionsRow = [{container: CONTAINER_TYPES.potion, itemData: equipment.antidote_potion},
												{container: CONTAINER_TYPES.potion, itemData: equipment.healing_potion},
											  {container: CONTAINER_TYPES.potion, itemData: equipment.enhancer_potion}];
		
		const infoRow = [{container: CONTAINER_TYPES.info, itemData: {value: playerData.experience, label: 'Experience'}},
										 {container: CONTAINER_TYPES.info, itemData: {value: 'to do', label: 'Next Level'}},
										 {container: CONTAINER_TYPES.info, itemData: {value: playerData.gold, label: 'Gold'}}];

		setEquipment({leftColumn, middleColumn, rightColumn, potionsRow, infoRow});
	}

	useEffect(() => {
		parseEquipment();
	}, []);

	useEffect(() => {
		parseEquipment();
	}, [playerData.equipment]);

	const Item = ({item}) => {

			const {container, itemData} = item;

			if (container == CONTAINER_TYPES.info)
			{
				let {value, label} = itemData;

				return (
					<ProfileInfo info={value} label={label}/>
				)
				
			} else 
			{
				// Desestructure data
				const {name, image, type} = itemData;
				
				// Calculate URL
				const itemImage = BASE_IMAGE_URL + image;
				
				return (
					<KaotikaItemSlot itemImage={itemImage} container={container} />
				)
			}

	}

	return (
		<KaotikaBackground source={backgroundImage}>
			{!loading && equipment ? 
				<MainContainer>
					<ColumnContainer>
						<Column 
							data={equipment.leftColumn}
							renderItem={({item}) => <Item item={item} />}
							keyExtractor={item => item._id}
							contentContainerStyle={styles.column}
							/> 
						<Column 
							data={equipment.middleColumn}
							renderItem={({item}) => <Item item={item} />}
							keyExtractor={item => item._id}
							contentContainerStyle={styles.column}
							/> 
						<Column 
							data={equipment.rightColumn}
							renderItem={({item}) => <Item item={item} />}
							keyExtractor={item => item._id}
							contentContainerStyle={styles.column}
							/> 
					</ColumnContainer>
					<Row 
						data={equipment.potionsRow}
						renderItem={({item}) => <Item item={item} />}
						keyExtractor={item => item._id}
						contentContainerStyle={styles.row}
					/> 
					<Row 
						data={equipment.infoRow}
						renderItem={({item}) => <Item item={item} />}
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
	justify-content:space-between;
	align-items:center;
	gap: 30px;
	padding: 20px;
	border: 1px solid ${MAIN_BORDER_COLOR};
	margin: 10px;
	background: rgba(0,0,0,.5);
`

const ColumnContainer = styled.View`
	flex-direction: row;
`

const Column = styled.FlatList`
	height: fit-content;
`

const Row = styled.FlatList`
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