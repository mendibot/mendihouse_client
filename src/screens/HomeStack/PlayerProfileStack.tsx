import React, { useState, useEffect } from "react";
import { View, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import KaotikaBackground from "../../components/KaotikaBackground";
import PlayerData from "../../components/PlayerData";
import { usePlayerData } from "../../context/PlayerDataContext";
import styled from "styled-components";
import KaotikaText from "../../components/KaotikaText";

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

	const [selectedTab, setSelectedTab] = useState(PLAYER_STACK_TABS.Equipment);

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
				<TabButton isSelected={selectedTab===PLAYER_STACK_TABS.Attributes} onPress={() => setSelectedTab(PLAYER_STACK_TABS.Attributes)}>
					<KaotikaText>Attributes</KaotikaText>
				</TabButton>
				<TabButton isSelected={selectedTab===PLAYER_STACK_TABS.Equipment} onPress={() => setSelectedTab(PLAYER_STACK_TABS.Equipment)}>
					<KaotikaText>Equipment</KaotikaText>
				</TabButton>
				<TabButton isSelected={selectedTab===PLAYER_STACK_TABS.Inventory} onPress={() => setSelectedTab(PLAYER_STACK_TABS.Inventory)}>
					<KaotikaText>Inventory</KaotikaText>
					</TabButton>
			</TabContainer>
	);
}

const TabContainer = styled.View`
	width:100%;
	height: 50px;
	flex-wrap: wrap;
	flex-direction: row;
	`

const TabButton = styled.TouchableOpacity`
	flex:1;
	height:100%;
	justify-content: center;
	background: ${props => props.isSelected ? 'blue' : 'red'};
`


export default PlayerProfileStack;