import React from 'react';
import LottieView from 'lottie-react-native';
import Animation from '../../assets/loaders/record.json';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {SvgXml} from 'react-native-svg';

export default Recording = ({stopRecording}) => {
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'row',
      }}>
      <TouchableOpacity onPress={stopRecording}>
        <SvgXml xml={stopSvg} style={styles.imagePicker} />
      </TouchableOpacity>

      <View style={{width: 90, height: 90}}>
        <LottieView source={Animation} autoPlay loop />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  imagePicker: {},
});

const stopSvg = `<svg width="30" height="30" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M25 50C38.807 50 50 38.807 50 25C50 11.1929 38.807 0 25 0C11.1929 0 0 11.1929 0 25C0 38.807 11.1929 50 25 50ZM16.4645 16.4645C15 17.9289 15 20.286 15 25C15 29.714 15 32.071 16.4645 33.5355C17.9289 35 20.286 35 25 35C29.714 35 32.071 35 33.5355 33.5355C35 32.071 35 29.714 35 25C35 20.286 35 17.9289 33.5355 16.4645C32.071 15 29.714 15 25 15C20.286 15 17.9289 15 16.4645 16.4645Z" fill="#333333"/>
</svg>
`;
