import React, { useState, useEffect } from "react";
import { usePlayerData } from "../../context/PlayerDataContext";
import styled from "styled-components";
import KaotikaText from "../../components/KaotikaText";
import { CONTAINER_TYPES, MAIN_BORDER_COLOR } from '../../constants/constants.tsx';
import { scale, verticalScale } from "../../utils/scaling.tsx";

// Tabs
import PlayerAttributes from "./PlayerProfileStack/PlayerAttributes";
import PlayerEquipment from "./PlayerProfileStack/PlayerEquipment";
import PlayerInventory from "./PlayerProfileStack/PlayerInventory";

const PLAYER_STACK_TABS = {
	"Attributes": "Attributes",
	"Equipment": "Equipment",
	"Inventory": "Inventory",
}

const PlayerProfileStack = () => { 

	const [selectedTab, setSelectedTab] = useState(PLAYER_STACK_TABS.Attributes);
	const [equipment, setEquipment] = useState(null);
	const {playerData, setPlayerData} = usePlayerData();

	useEffect(() => {
		if (playerData) {
			parseEquipment(playerData, equipment, setEquipment);
		}
	}, []);

	useEffect(() => {
		if (playerData && equipment) {
			parseEquipment(playerData, equipment, setEquipment);
		} 
	}, [playerData?.equipment]);

	return (
		<>
			<TabSelection selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
			{selectedTab === PLAYER_STACK_TABS.Attributes && <PlayerAttributes />}
			{selectedTab === PLAYER_STACK_TABS.Equipment && <PlayerEquipment equipment={equipment} />}
			{selectedTab === PLAYER_STACK_TABS.Inventory && <PlayerInventory />}
		</>
	);
}

const TabSelection = ({selectedTab, setSelectedTab}) => {
	return (
		<TabContainer>
			<TabButton text="Attributes" isSelected={selectedTab===PLAYER_STACK_TABS.Attributes} onPress={() => setSelectedTab(PLAYER_STACK_TABS.Attributes)} />
			<TabButton text="Equipment" isSelected={selectedTab===PLAYER_STACK_TABS.Equipment} onPress={() => setSelectedTab(PLAYER_STACK_TABS.Equipment)} />
			<TabButton text="Inventory" isSelected={selectedTab===PLAYER_STACK_TABS.Inventory} onPress={() => setSelectedTab(PLAYER_STACK_TABS.Inventory)} />
		</TabContainer>
	);
}

const TabButton = ({isSelected, onPress, text}) => {
	return (
		<TabButtonElement onPress={onPress}>
			<KaotikaText>{text}</KaotikaText> 	
			<TabBackground isSelected={isSelected}  />
		</TabButtonElement>
	)
}

const TabContainer = styled.View`
	width:100%;
	height: ${verticalScale(50)}px;
	flex-wrap: wrap;
	flex-direction: row;
`

const TabBackground = styled.View`
	width: 100%;
	height: 100%;
	position:absolute;
	top:0;
	left:0;
	z-index:-1;
	background: #232428;
	border: 1px solid ${(props) => props.isSelected ? MAIN_BORDER_COLOR : '#424140'};
`

const TabButtonElement = styled.TouchableOpacity`
	flex:1;
	height:100%;
	justify-content: center;
`

// -- EQUIPMENT PAGE -- //
const parseEquipment = (playerData, equipment, setEquipment) => {
	
	// Separate data into columns distribute them in the interface.
	const leftColumn = [{container: CONTAINER_TYPES.info, itemData: {value: playerData?.profile.name, label: 'Profile'}},
						{container: CONTAINER_TYPES.circle, itemData: playerData?.equipment.weapon},
						{container: CONTAINER_TYPES.circle, itemData: playerData?.equipment.artifact},
	];

	const middleColumn = [{container: CONTAINER_TYPES.square, itemData: playerData?.equipment.helmet},	
						{container: CONTAINER_TYPES.square, itemData: playerData?.equipment.armor},
						{container: CONTAINER_TYPES.square, itemData: playerData?.equipment.boot}
	];

	const rightColumn = [{container: CONTAINER_TYPES.info, itemData: {value: playerData?.level, label: 'Level'}},
						{container: CONTAINER_TYPES.circle, itemData: playerData?.equipment.shield},	
						{container: CONTAINER_TYPES.circle, itemData: playerData?.equipment.ring},
	];

	const potionsRow = [{container: CONTAINER_TYPES.potion, itemData: playerData?.equipment.antidote_potion},
						{container: CONTAINER_TYPES.potion, itemData: playerData?.equipment.healing_potion},
						{container: CONTAINER_TYPES.potion, itemData: playerData?.equipment.enhancer_potion
	}];
	
	const infoRow = [{container: CONTAINER_TYPES.info, itemData: {value: playerData?.experience, label: 'Experience'}},
					{container: CONTAINER_TYPES.info, itemData: {value: playerData?.gold, label: 'Gold'}}];

	setEquipment({leftColumn, middleColumn, rightColumn, potionsRow, infoRow});
}



export default PlayerProfileStack;