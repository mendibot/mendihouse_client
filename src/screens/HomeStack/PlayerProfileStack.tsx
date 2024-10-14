import React, { useState, useEffect } from "react";
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ImageBackground } from "react-native";
import KaotikaBackground from "../../components/KaotikaBackground";
import PlayerData from "../../components/PlayerData";
import { usePlayerData } from "../../context/PlayerDataContext";
import styled from "styled-components";
import KaotikaText from "../../components/KaotikaText";
import { CONTAINER_TYPES, MAIN_BORDER_COLOR } from '../../constants/constants.tsx';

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

	return (
		<>
      		<TabSelection selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
			{selectedTab === PLAYER_STACK_TABS.Attributes && <PlayerAttributes />}
			{selectedTab === PLAYER_STACK_TABS.Equipment && <PlayerEquipment />}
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
	height: 50px;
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


export default PlayerProfileStack;