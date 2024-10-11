import React, { useState, useEffect } from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import KaotikaBackground from "../../components/KaotikaBackground";
import PlayerData from "../../components/PlayerData";
import { usePlayerData } from "../../context/PlayerDataContext";
import styled from "styled-components";

// Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Tabs
import PlayerAttributes from "./PlayerProfileStack/PlayerAttributes";
import PlayerEquipment from "./PlayerProfileStack/PlayerEquipment";
import PlayerInventory from "./PlayerProfileStack/PlayerInventory";
import KaotikaText from "../../components/KaotikaText";

const Tab = createMaterialTopTabNavigator();

const PlayerProfileScreen = () =>{

	return (
    <Tab.Navigator 
			screenOptions={{
				swipeEnabled: false,
			}}
			initialRouteName="Attributes"
			// tabBar={(props) => <TabBar {...props}/>} // Custom component as header
		>
      <Tab.Screen name="Attributes" component={PlayerAttributes} />
      <Tab.Screen name="Equipment" component={PlayerEquipment} />
      <Tab.Screen name="Inventory" component={PlayerInventory} />
      
    </Tab.Navigator>
  );
}


function TabBar({ state, descriptors, navigation }) {
  return (
    <View>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
          options.tabBarLabel !== undefined
          ? options.tabBarLabel
          : options.title !== undefined
          ? options.title
          : route.name;
          
          const isFocused = state.index === index;
          
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };
          
          return (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}
              key={index}
            >
              <KaotikaText>{label}</KaotikaText>
            </TouchableOpacity>
          );
        })}
    </View>
  );
}

// const TabContainer = styled.View`
// 	width:100%;
// 	height: 50px;
// 	flex-wrap: wrap;
// 	flex-direction: row;
// `

// const styles = StyleSheet.create({
// 		tabView: {
// 			height: 50,
// 			width: '100%',
//     }, 
//     mainView: {
// 			flex: 1, 
// 			justifyContent: 'center',
// 			alignItems: 'center',
//     },
// 		tabBarItemStyle: {
// 			backgroundColor: 'rgba(0, 0, 0, .5)'
// 		}
// });

export default PlayerProfileScreen;
