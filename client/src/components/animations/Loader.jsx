import React from 'react';
import LottieView from 'lottie-react-native';
import Animation from '../../assets/loaders/loader.json';
import { Text, View, ActivityIndicator } from 'react-native';

export default Loader = ({ text }) => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' , width:250, height:250, alignSelf: 'center' }}>
        <ActivityIndicator size="large" color="#333333"/>
        <Text style={{marginTop:10, color:'gray'}}>{text}</Text>
      </View>
    );
};

