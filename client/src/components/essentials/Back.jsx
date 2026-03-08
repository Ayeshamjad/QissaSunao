import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { unloadAllAsync, useFonts } from 'expo-font';
import { useCallback } from 'react';

const Back = ({ navigationPath, sound }) => {
  const navigation = useNavigation();
  const handleBack = () => {
    navigation.navigate(navigationPath);
  };
  const unloadSound = async () => {
    if (sound) {
      await sound.unloadAsync();
    }
  };
  useEffect(() => {
    unloadSound();
    
  }, []);

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins-Regular.ttf'),
    'NotoNastaliqUrdu': require('../../assets/fonts/NotoNastaliqUrdu.ttf')
  });

  return (
    <View style={styles.back}>
      <TouchableOpacity onPress={handleBack}><SvgXml xml={svgBack} width={35} height={35} /></TouchableOpacity>
    </View>
  );
};


const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    top: 19,
    left: 25,
  },
});

export default Back;

const svgBack = `
<svg width="43" height="39" viewBox="0 0 43 39" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="39" height="39" rx="15" fill="#F4B77D"/>
<path d="M14.5726 19.0002L24.1625 26.774C24.3796 26.95 24.5016 27.1888 24.5016 27.4377C24.5016 27.6867 24.3796 27.9254 24.1625 28.1015C23.9454 28.2775 23.6509 28.3764 23.3439 28.3764C23.0368 28.3764 22.7424 28.2775 22.5252 28.1015L12.119 19.664C12.0113 19.5769 11.9259 19.4734 11.8676 19.3595C11.8093 19.2456 11.7793 19.1235 11.7793 19.0002C11.7793 18.8769 11.8093 18.7548 11.8676 18.6409C11.9259 18.527 12.0113 18.4235 12.119 18.3365L22.5252 9.89896C22.7424 9.72292 23.0368 9.62402 23.3439 9.62402C23.6509 9.62402 23.9454 9.72292 24.1625 9.89896C24.3796 10.075 24.5016 10.3138 24.5016 10.5627C24.5016 10.8117 24.3796 11.0504 24.1625 11.2265L14.5726 19.0002Z" fill="#121212"/>
</svg>
`;
