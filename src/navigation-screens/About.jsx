import { View, Text, Button } from 'react-native';
import React from 'react';

const About = (props) => {
  // const { username, age } = props.route.params;
  const { username } = props.route.params;

  // console.log(props.route.params);
  // console.log(props.route);
  // console.log(props);
  return (
    <View>
      <Text>Welcome {username}</Text>
      {/* <Text>{username} {age}</Text> */}
      {/* <Text>{username}</Text> */}
      {/* <Text>Welcome </Text> */}
      <Button title="Go Back" onPress={() => props.navigation.goBack()}/>
    </View>
  );
};

export default About;