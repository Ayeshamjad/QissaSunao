import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {SvgXml} from 'react-native-svg';

const Success = ({navigation}) => {
  const handleContinuePress = () => {
    navigation.navigate('createstory');
  };
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <SvgXml xml={successSvg} style={styles.image} />
        {/* <Image source={require('../assets/Success.png')} style={styles.image} /> */}
        <Text style={styles.title}>Successfully Registered</Text>
        <Text style={styles.subtitle}>
          Congratulations you have successfully registered on Qissa Sunao.
        </Text>
      </View>
      <TouchableOpacity
        style={styles.signInButton}
        onPress={handleContinuePress}>
        <Text style={styles.signInButtonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Success;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    marginBottom: 30,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  title: {
    fontFamily: 'Poppins',
    fontSize: 24,
    fontWeight: '500',
    lineHeight: 17,
    textAlign: 'center',
    margin: 10,
    paddingTop: 30,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '300',
    lineHeight: 24,
    letterSpacing: 0,
    textAlign: 'center',
    marginHorizontal: 30,
    marginBottom: 20,
  },
  signInButton: {
    backgroundColor: '#333333',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignSelf: 'center',
    width: 320,
    position: 'absolute',
    bottom: 0,
    marginBottom: 30,
  },
  signInButtonText: {
    fontFamily: 'Poppins',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ECB607',
  },
});

const successSvg = `<svg width="108" height="100" viewBox="0 0 122 114" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="59.9325" cy="61" rx="35.9325" ry="36" fill="#F4B77D"/>
  <path d="M48 61.8593L55.6667 69.6111L71 53" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="15" cy="5" r="5" fill="#ECB607"/>
  <circle cx="117" cy="28" r="5" fill="#ECB607"/>
  <circle cx="62" cy="7" r="4" fill="#ECB607"/>
  <circle cx="108" cy="70" r="4" fill="#ECB607"/>
  <circle cx="41" cy="110" r="4" fill="#ECB607"/>
  <circle cx="94.5" cy="103.5" r="2.5" fill="#ECB607"/>
  <circle cx="5.5" cy="42.5" r="2.5" fill="#ECB607"/>
  <circle cx="5" cy="82" r="5" fill="#ECB607"/>
  </svg>
  `;
