
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import KaotikaText from '../../components/KaotikaText';
// Import Player Stack Screens
import PlayerAttributes from './PlayerProfileStack/PlayerAttributes';
import PlayerEquipment from './PlayerProfileStack/PlayerEquipment';
import PlayerInventory from './PlayerProfileStack/PlayerInventory';

const PlayerTab = createMaterialTopTabNavigator();

export default function PlayerProfileStack() {
  return (
    <PlayerTab.Navigator
      initialRouteName="Attributes"
      screenOptions={{
        swipeEnabled: false, // Enable swipe if desired
        // Add any additional screen options here
      }}
      tabBar={(props) => <PlayerStackTabBar {...props} />} // Custom Tab Bar
    >
      <PlayerTab.Screen 
        name="Attributes" 
        component={PlayerAttributes} 
        options={{ title: 'Attributes' }} 
      />
      <PlayerTab.Screen 
        name="Equipment" 
        component={PlayerEquipment} 
        options={{ title: 'Equipment' }} 
      />
      <PlayerTab.Screen 
        name="Inventory" 
        component={PlayerInventory} 
        options={{ title: 'Inventory' }} 
      />
    </PlayerTab.Navigator>
  );
}


function PlayerStackTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.playerStackTabBarContainer}>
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
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: isFocused ? 'red' : 'blue'}}
              key={index}
            >
             <KaotikaText>{label}</KaotikaText>
            </TouchableOpacity>
          );
        })}
      </View>
  );
}


const styles = StyleSheet.create({
    playerStackTabBarContainer: {
      width:'100%',
      height: 50,
      flexDirection: 'row'
    },
  });
  