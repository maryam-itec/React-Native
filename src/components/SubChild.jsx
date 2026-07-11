import { View, Text, Button, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { CounterContext } from './Parent';

const SubChild = () => {
    //destruct the value then Use
    const {count, incrementCount} = useContext(CounterContext);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Counter: {count}</Text>
      <Button title="Counter" onPress={incrementCount}/>
    </View>
  );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 26,
        marginBottom: 10,
    },
});
export default SubChild;