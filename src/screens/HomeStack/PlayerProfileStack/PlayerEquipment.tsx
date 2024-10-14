import { useState, useEffect } from "react";
import { StyleSheet } from "react-native";
import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import styled from "styled-components";
import KaotikaItemSlot from "../../../components/PlayerProfileStack/KaotikaItemSlot.tsx";
import ProfileInfo from "../../../components/PlayerProfileStack/ProfileInfo.tsx";
import { CONTAINER_TYPES, MAIN_BORDER_COLOR } from '../../../constants/constants.tsx';

const backgroundImage = require('../../../assets/img/backgrounds/PlayerEquipmentBackground.png');

const PlayerEquipment = ({equipment}) => {
	const [loading, setLoading] = useState(false);

	const BASE_IMAGE_URL = 'https://kaotika.vercel.app';	

	const Item = ({item}) => {

		const {container, itemData} = item;

		if (container == CONTAINER_TYPES.info)
		{
			let {value, label} = itemData;

			return <ProfileInfo info={value} label={label}/>;
			
		} else 
		{
			// Desestructure data
			const {name, image, type} = itemData;
			
			// Calculate URL
			const itemImage = BASE_IMAGE_URL + image;
			
			return <KaotikaItemSlot itemImage={itemImage} container={container} />;
		}
	}

	return (
		<KaotikaBackground source={backgroundImage}>
			{!loading && equipment 
				? 
				<MainContainer>
					<ColumnContainer>
						<Column 
							data={equipment.leftColumn}
							renderItem={({item}) => <Item item={item} />}
							keyExtractor={(item, index) => 'Col1' + index}
							contentContainerStyle={styles.column}
							/> 
						<Column 
							data={equipment.middleColumn}
							renderItem={({item}) => <Item item={item} />}
							keyExtractor={(item, index) => 'Col2' + index}
							contentContainerStyle={styles.column}
							/> 
						<Column 
							data={equipment.rightColumn}
							renderItem={({item}) => <Item item={item} />}
							keyExtractor={(item, index) => 'Col3' + index}
							contentContainerStyle={styles.column}
							/> 
					</ColumnContainer>
					<Row 
						data={equipment.potionsRow}
						renderItem={({item}) => <Item item={item} />}
						keyExtractor={(item, index) => 'Row1' + index}
						contentContainerStyle={styles.row}
					/> 
					<Row 
						data={equipment.infoRow}
						renderItem={({item}) => <Item item={item} />}
						keyExtractor={(item, index) => 'Row2' + index}
						contentContainerStyle={styles.row}
					/> 
				</MainContainer>
				:
				<KaotikaText>Loading Data...</KaotikaText>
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