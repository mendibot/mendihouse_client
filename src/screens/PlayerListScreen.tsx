import React from 'react';
import { View, Text, Button } from 'react-native';

function PlayerList() {
  let players = [
    {name: 'name1', isInside: false},
    {name: 'name2', isInside: true},
    {name: 'name3', isInside: false},
  ];

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {players.map((player, index) => {
        console.log(player.name);
        return (
          <React.Fragment key={index}>
            <Text style={{color:'black'}}>{player.name}</Text>
          </React.Fragment>
        );
      })}
    </View>
  );
}

export default PlayerList;
