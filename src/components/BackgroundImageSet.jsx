import { View, Text, ImageBackground, StyleSheet, Image } from 'react-native';
import React from 'react';

const BackgroundImageSet = () => {
    const localImage = require('../images/ReactNative.png');
    const remoteImage = {uri : 'https://www.shutterstock.com/image-vector/3d-smartphone-neon-light-on-600nw-2704548753.jpg'};
    const backgroundImage = {uri : 'https://img.freepik.com/free-vector/blue-futuristic-networking-technology-vector_53876-151537.jpg?semt=ais_rp_50_assets&w=740&q=80'};
  return (
    <View style={styles.container}>
      <ImageBackground
      source={backgroundImage} 
      style={styles.bg}
      resizeMode='cover'
      >
        <View style={styles.content}>
            <Text style={styles.text}>React Native!</Text>
            <Image 
                source={localImage}
                style={styles.img}
                resizeMode='cover'
            />
            <Image 
                source={remoteImage}
                style={styles.img}
                resizeMode='cover'
            />
        </View>
    
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:'#2c3e50',
    },
    bg: {
        height: "100%",
        width: "100%",
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding:25,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 10,
        width: '60%'
    },
    text: {
        fontSize: 24,
        color: 'black',
        marginBottom: 10,
        textAlign: 'center',
    },
    img: {
        width: 200,
        height: 200,
        borderRadius: 10,
        marginTop:10,
    },
});

export default BackgroundImageSet;