import { View, Text, TextInput, Button } from 'react-native';
import React, { useState } from 'react';

const Login = ({navigation}) => {
    const [username, setUsername] = useState('');
  return (
    <View>
      <TextInput 
        placeholder="Enter username"
        placeholderTextColor={'#ccc'}
        onChangeText={setUsername}
      />
      <Button title="Login"
      // onPress={() => navigation.navigate('About')}
      // onPress={() => navigation.navigate('About', {username: 'Maryam'})} 
      // onPress={() => navigation.navigate('About', {username: 'Maryam', age: 22})}

            //  user input data
      // onPress={() => navigation.navigate('About', {username: username})}
      onPress={() => navigation.navigate('About', {username})} 
      />
    </View>
  );
};

export default Login;