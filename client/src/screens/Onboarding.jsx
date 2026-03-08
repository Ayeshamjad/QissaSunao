import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useFonts } from 'expo-font';
import { useCallback } from 'react';

const Onboarding = ({ navigation }) => {

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'NotoNastaliqUrdu' : require('../assets/fonts/NotoNastaliqUrdu.ttf')
  });


  

const [currentScreenIndex, setCurrentScreenIndex] = useState(0);
if (!fontsLoaded && !fontError) {
  return null;
}

  const onboardingData = [
    {
      image: require('../assets/Onboarding1.png'),
      heading: "Bring your \nNarrative to Life",
      description: "Welcome to Qissa Sunao, where stories come alive with imagination, narration, and creativity. Let's embark on an unforgettable adventure together."
    },
    {
        image: require('../assets/Onboarding2.png'),
        heading: "Craft Your Tale \n and Begin Your Journey",
        description: "Embark on an adventure where every story begins with your imagination. Choose voices, explore captivating tales waiting to be discovered."
      },
      {
        image: require('../assets/Onboarding3.png'),
        heading: "Embark on \n  Magical Narratives",
        description: "Experience the magic of storytelling. Your narrated tales are beautifully illustrated. \n Let the journey begin!!"
      },
    
  ];

  const nextButtons = [
    {
        svgXmlCode : `
        <svg width="79" height="79" viewBox="0 0 79 79" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="38.9437" cy="40.0565" r="33.3802" fill="#333333"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M34.7714 51.183C34.2283 51.7261 33.3476 51.7261 32.8044 51.183C32.2613 50.6398 32.2613 49.7592 32.8044 49.216L40.9808 41.0397C41.5239 40.4966 41.5239 39.6159 40.9808 39.0728L32.8044 30.8964C32.2613 30.3533 32.2613 29.4726 32.8044 28.9295C33.3476 28.3864 34.2283 28.3864 34.7714 28.9295L44.9146 39.0728C45.4578 39.6159 45.4578 40.4966 44.9146 41.0397L34.7714 51.183Z" fill="white"/>
        <path d="M78.9999 39.5C78.9999 61.3152 61.3152 78.9999 39.5 78.9999C17.6847 78.9999 0 61.3152 0 39.5C0 17.6847 17.6847 0 39.5 0C61.3152 0 78.9999 17.6847 78.9999 39.5ZM2.90365 39.5C2.90365 59.7115 19.2884 76.0963 39.5 76.0963C59.7115 76.0963 76.0963 59.7115 76.0963 39.5C76.0963 19.2884 59.7115 2.90365 39.5 2.90365C19.2884 2.90365 2.90365 19.2884 2.90365 39.5Z" fill="#FF6007"/>
        <path d="M39.5 77.5482C39.5 78.35 38.8497 79.0028 38.0484 78.9733C32.0538 78.7529 26.1813 77.1696 20.8798 74.3359C15.151 71.2738 10.2658 66.8461 6.65694 61.445C3.04806 56.044 0.826902 49.8362 0.190201 43.3717C-0.446499 36.9072 0.520916 30.3854 3.00675 24.3841C5.49259 18.3827 9.42012 13.0871 14.4414 8.96616C19.4628 4.84527 25.4229 2.02634 31.7939 0.75907C38.1649 -0.508196 44.7501 -0.184687 50.9662 1.70094C56.7187 3.44594 61.9907 6.47887 66.3854 10.5618C66.9728 11.1076 66.971 12.029 66.404 12.596C65.8371 13.1629 64.9197 13.1606 64.3307 12.6165C60.2749 8.87034 55.4188 6.08593 50.1233 4.47957C44.3641 2.73254 38.263 2.43281 32.3604 3.60692C26.4577 4.78104 20.9357 7.39275 16.2835 11.2107C11.6313 15.0287 7.99248 19.9351 5.68937 25.4952C3.38627 31.0554 2.48997 37.0978 3.07987 43.0871C3.66976 49.0764 5.72765 54.8278 9.07124 59.8319C12.4148 64.8359 16.9409 68.9381 22.2486 71.7751C27.1289 74.3837 32.5316 75.8486 38.0484 76.0676C38.8496 76.0994 39.5 76.7464 39.5 77.5482Z" fill="white"/>
        </svg>
        `
    },
    {
        svgXmlCode :`
<svg width="79" height="79" viewBox="0 0 79 79" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="38.9437" cy="40.0565" r="33.3802" fill="#333333"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M34.7711 51.183C34.228 51.7261 33.3473 51.7261 32.8042 51.183C32.2611 50.6398 32.2611 49.7592 32.8042 49.216L40.9806 41.0397C41.5237 40.4966 41.5237 39.6159 40.9806 39.0728L32.8042 30.8964C32.2611 30.3533 32.2611 29.4726 32.8042 28.9295C33.3473 28.3864 34.228 28.3864 34.7711 28.9295L44.9144 39.0728C45.4576 39.6159 45.4576 40.4966 44.9144 41.0397L34.7711 51.183Z" fill="white"/>
<path d="M78.9999 39.5C78.9999 61.3152 61.3152 78.9999 39.5 78.9999C17.6847 78.9999 0 61.3152 0 39.5C0 17.6847 17.6847 0 39.5 0C61.3152 0 78.9999 17.6847 78.9999 39.5ZM2.90365 39.5C2.90365 59.7115 19.2884 76.0963 39.5 76.0963C59.7115 76.0963 76.0963 59.7115 76.0963 39.5C76.0963 19.2884 59.7115 2.90365 39.5 2.90365C19.2884 2.90365 2.90365 19.2884 2.90365 39.5Z" fill="#FF6007"/>
<path d="M5.53666 56.651C4.82092 57.0124 3.94505 56.7261 3.61014 55.9976C0.0722114 48.3013 -0.903094 39.6575 0.851126 31.3444C2.70543 22.557 7.4989 14.6639 14.4412 8.96639C21.3834 3.26891 30.06 0.107268 39.0403 0.00276776C47.5359 -0.0961019 55.8234 2.54664 62.6817 7.51795C63.3309 7.98853 63.4408 8.90343 62.9467 9.53491C62.4526 10.1664 61.5417 10.2752 60.8911 9.80648C54.5539 5.24096 46.9095 2.81503 39.0741 2.90622C30.754 3.00304 22.7152 5.93227 16.2832 11.2109C9.8513 16.4896 5.4102 23.8025 3.69221 31.9439C2.07431 39.611 2.96241 47.5818 6.204 54.6879C6.53677 55.4174 6.2524 56.2896 5.53666 56.651Z" fill="white"/>
</svg>
`
      },
      {
        svgXmlCode : `
<svg width="79" height="79" viewBox="0 0 79 79" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="38.9437" cy="40.0565" r="33.3802" fill="#333333"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M34.7711 51.183C34.228 51.7261 33.3473 51.7261 32.8042 51.183C32.2611 50.6398 32.2611 49.7592 32.8042 49.216L40.9806 41.0397C41.5237 40.4966 41.5237 39.6159 40.9806 39.0728L32.8042 30.8964C32.2611 30.3533 32.2611 29.4726 32.8042 28.9295C33.3473 28.3864 34.228 28.3864 34.7711 28.9295L44.9144 39.0728C45.4576 39.6159 45.4576 40.4966 44.9144 41.0397L34.7711 51.183Z" fill="white"/>
<path d="M78.9999 39.5C78.9999 61.3152 61.3152 78.9999 39.5 78.9999C17.6847 78.9999 0 61.3152 0 39.5C0 17.6847 17.6847 0 39.5 0C61.3152 0 78.9999 17.6847 78.9999 39.5ZM2.90365 39.5C2.90365 59.7115 19.2884 76.0963 39.5 76.0963C59.7115 76.0963 76.0963 59.7115 76.0963 39.5C76.0963 19.2884 59.7115 2.90365 39.5 2.90365C19.2884 2.90365 2.90365 19.2884 2.90365 39.5Z" fill="#FF6007"/>
</svg>

`
      },
    
  ];

  const handleNext = () => {
    if (currentScreenIndex < onboardingData.length - 1) {
      setCurrentScreenIndex(currentScreenIndex + 1);
    } else {
      navigation.navigate('login');
    }
  };

  const handleBack = () => {
    if (currentScreenIndex > 0) {
      setCurrentScreenIndex(currentScreenIndex - 1);
    }
  };

  const handleSkip = () => {
      navigation.navigate('login');
  };


  return (
    <View style={styles.container} >
      <View style={styles.skip}>
        <TouchableOpacity onPress={handleSkip}><Text style={{color:'black', fontFamily:'Poppins-Regular'}}>Skip</Text></TouchableOpacity>
      </View>
      {
        currentScreenIndex===1 || currentScreenIndex===2?
        <View style={styles.back}>
        <TouchableOpacity onPress={handleBack}><SvgXml xml={svgBack} width={30} height={30}/></TouchableOpacity>
      </View>:''
      }
      <View style={styles.imageContainer}>
        <Image
          source={onboardingData[currentScreenIndex].image}
          style={styles.onboardingImage}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.heading}>{onboardingData[currentScreenIndex].heading}</Text>
        <Text style={styles.description}>{onboardingData[currentScreenIndex].description}</Text>
      </View>
      <View style={styles.nextButtonContainer}>
        <TouchableOpacity onPress={handleNext}>
          <SvgXml xml={nextButtons[currentScreenIndex].svgXmlCode} width={60} height={60} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container:{
    flex:1,
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    backgroundColor:'white'
  },
  skip:{
    position:'absolute',
    top:30,
    right:30,
  },
  back:{
    position:'absolute',
    top:19,
    left:25,
  },
  imageContainer:{
    marginTop:60,
    width:'75%',
    height:'45%',
  },
  onboardingImage:{
    width:'100%',
    height:'100%'
  },
  content:{
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    paddingHorizontal:20,
    marginTop:20
  },
  heading:{
    textAlign:'center',
    fontSize:30,
    color:'black',
    fontFamily:'Poppins-Regular'
  },
  description:{
    textAlign:'center',
    fontSize:17,
    color:'black',
    lineHeight:30,
    marginTop: 5,
    fontFamily:'Poppins-Regular'
  },
  nextButtonContainer:{
    position:'absolute',
    bottom:30,
    right:40
  }
});

export default Onboarding;

const svgBack = `
<svg width="43" height="39" viewBox="0 0 43 39" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="39" height="39" rx="15" fill="#F4B77D"/>
<path d="M14.5726 19.0002L24.1625 26.774C24.3796 26.95 24.5016 27.1888 24.5016 27.4377C24.5016 27.6867 24.3796 27.9254 24.1625 28.1015C23.9454 28.2775 23.6509 28.3764 23.3439 28.3764C23.0368 28.3764 22.7424 28.2775 22.5252 28.1015L12.119 19.664C12.0113 19.5769 11.9259 19.4734 11.8676 19.3595C11.8093 19.2456 11.7793 19.1235 11.7793 19.0002C11.7793 18.8769 11.8093 18.7548 11.8676 18.6409C11.9259 18.527 12.0113 18.4235 12.119 18.3365L22.5252 9.89896C22.7424 9.72292 23.0368 9.62402 23.3439 9.62402C23.6509 9.62402 23.9454 9.72292 24.1625 9.89896C24.3796 10.075 24.5016 10.3138 24.5016 10.5627C24.5016 10.8117 24.3796 11.0504 24.1625 11.2265L14.5726 19.0002Z" fill="#121212"/>
</svg>
`;