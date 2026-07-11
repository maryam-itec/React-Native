import { View, Text, ImageBackground, Image, StyleSheet, registerCallableModule } from 'react-native';
import React from 'react';

const ImageComponentExample = () => {
    const localImage = require('../images/gulab.jpg');
    const remoteImage = {uri : 'https://d1v1e13ebw3o15.cloudfront.net/data/32530/pool_and_spa_master/adobestock_102784556.jpg'};
    const backgroundImage = {uri : 'https://w0.peakpx.com/wallpaper/759/715/HD-wallpaper-park-trees-grass-green-nature.jpg'};
  return (
    <View style={styles.container}>
      <ImageBackground
      source={backgroundImage}
      style={styles.background}
      resizeMode="cover"
      >
        <View style={styles.content}>
            <Text style={styles.text}>Nature Beauty</Text>
            <Image 
                source={localImage}
                style={styles.image}
                resizeMode="cover"
            />
            <Image 
                source={remoteImage}
                style={styles.image}
                resizeMode="cover"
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
    background: {
        height: "100%",
        width: "100%",
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 10,
    },
    text: {
        fontSize: 24,
        color: 'black',
        marginBottom: 20,
    },
    image: {
        width: 200,
        height: 200,
        borderRadius: 10,
        marginTop: 10,
    },
});

export default ImageComponentExample;