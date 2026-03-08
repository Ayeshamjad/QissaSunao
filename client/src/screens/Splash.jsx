import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, View, Text, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SplashScreenComponent = () => {
  const scaleValue = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();

  useEffect(() => {
    // SplashScreen.hide();
    Animated.timing(scaleValue, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    const navigateToNextScreen = () => {
      navigation.navigate('onboarding');
    };
    scaleValue.addListener(({ value }) => {
      if (value === 1) {
        navigateToNextScreen();
      }
    });
    return () => {
      scaleValue.removeAllListeners();
    };
  }, [navigation, scaleValue]);

  return (
    <View style={styles.container}>
      <View style={styles.centeredContainer}>
        <Animated.Image
          source={require('../assets/splash.png')}
          style={[styles.image, { transform: [{ scale: scaleValue }] }]}
          resizeMode="contain"
        />
      </View>
      <View style={styles.bottomContainer}>
        <Text style={styles.text}>Powered by AI</Text>
      </View>
    </View>
  );
};

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    paddingBottom: height * 0.05, 
  },
  image: {
    width: 200,
    height: 200,
  },
  text: {
    color: '#A0A0A0',
  },
});

export default SplashScreenComponent;
