import { View, Text, Button } from 'react-native';
import React from 'react';

const OnPress = () => {
  let name = 'Maryam';
  const getName = (name) => {
    // console.log('Functions');
    name = 'Akbar';
    console.log('Name:',name);
  };
  return (
    <View>
      <Text style={ { fontSize : 30 } }> {name} </Text>
      {/* <Button title="Press" onPress={getName}/> */}
      {/* <Button title="Press" onPress={getName('Maryam')}/> */}
      <Button title="Press" onPress={() => getName('Maryam')}/>
    </View>
  );
};

export default OnPress;