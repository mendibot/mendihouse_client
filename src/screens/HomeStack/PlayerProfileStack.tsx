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

const SCREENS_OPTIONS = {
	"Attributes": "Attributes",
	"Equipment": "Equipment",
	"Inventory": "Inventory",
}

const PlayerProfileStack = () => { 

	const [selectedTab, setSelectedTab] = useState(SCREENS_OPTIONS.Attributes);

	return (
		<>
      <TabSelection selectedTab={selectedTab} setSelectedTab={setSelectedTab} />

			{selectedTab === SCREENS_OPTIONS.Attributes && <PlayerAttributes />}
			{selectedTab === SCREENS_OPTIONS.Equipment && <PlayerEquipment />}
			{selectedTab === SCREENS_OPTIONS.Inventory && <PlayerInventory />}
			
		</>

	);
}

const TabSelection = ({selectedTab, setSelectedTab}) => {
	return (
			<TabContainer>
				<TabButton isSelected={selectedTab===SCREENS_OPTIONS.Attributes} onPress={() => setSelectedTab(SCREENS_OPTIONS.Attributes)}>
					<KaotikaText>Attributes</KaotikaText>
				</TabButton>
				<TabButton isSelected={selectedTab===SCREENS_OPTIONS.Equipment} onPress={() => setSelectedTab(SCREENS_OPTIONS.Equipment)}>
					<KaotikaText>Equipment</KaotikaText>
				</TabButton>
				<TabButton isSelected={selectedTab===SCREENS_OPTIONS.Inventory} onPress={() => setSelectedTab(SCREENS_OPTIONS.Inventory)}>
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