import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import Back from '../components/essentials/Back';
import { SvgXml } from 'react-native-svg';
import NavBar from '../components/Navbar';
import { useRoute } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import Orientation from 'react-native-orientation-locker';
const Story = ({ navigation }) => {

  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favCheck, setFavCheck] = useState(0);
  const route = useRoute();
  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'NotoNastaliqUrdu': require('../assets/fonts/NotoNastaliqUrdu.ttf'),
    'NotoNastaliqUrdu-Bold': require('../assets/fonts/NotoNastaliqUrdu-Bold.ttf')
  });
  const handleAddStory = () => {
    navigation.navigate('addStory');
  };

  const { storyId } = route.params;

  const favourite = async ()=>{
    console.log("FAV BUTTON");
    setFavCheck(favCheck===1?0:1);
    console.log(process.env.EXPO_PUBLIC_NODEAPI);
    const userDataJSON = await AsyncStorage.getItem('userData');
        if (userDataJSON) {
          console.log("USERDATA", userDataJSON)
          const userData = JSON.parse(userDataJSON);
          const res = await fetch(process.env.EXPO_PUBLIC_NODEAPI + '/add_to_fav', {
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
            body: JSON.stringify({
              storyId: storyId,
              userId: userData._id
            })
          });
      
          const data = await res.json();
          console.log(data);
          if (data.fav) {
            setFavCheck(1);
          }
          else if(data.unfav){
            setFavCheck(0);
          }
        }
  }
  useEffect(() => {
    const fetchStory = async () => {
      try {
        setLoading(true);
        const userDataJSON = await AsyncStorage.getItem('userData');
        if (userDataJSON) {
          console.log("USERDATA", userDataJSON)
          const userData = JSON.parse(userDataJSON);
          console.log(process.env.EXPO_PUBLIC_NODEAPI);
          const res = await fetch(process.env.EXPO_PUBLIC_NODEAPI + '/get_single_story', {
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
            body: JSON.stringify({
              storyId: storyId,
              userId: userData._id
            })
          });

          const data = await res.json();
          console.log(data);
          if (data) {
            setStory(data.story);
            setFavCheck(data.fav);
          }
        }

      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchStory();
  }, []);

  if (loading || !story) {
    return <Loader text="Wait for one minute..." />
  }


  // const onLayoutRootView = useCallback(async () => {
  //   if (fontsLoaded || fontError) {
  //     console.log(fontsLoaded, fontError)
  //   }
  // }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <View style={styles.container} >
      <View style={styles.header}>
        <Back navigationPath={'home'} />
        
      </View>
      <ScrollView>
        <View style={{ paddingBottom: 20 }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'rgba(100,97,97,0.2)',
              borderBottomEndRadius: 20,
              borderBottomStartRadius: 20,
            }}>
            <Image
              source={{ uri: story ? story.image_path : '' }}
              style={styles.topImage}
            />
            <Text
              style={{
                color: 'black',
                fontSize: 20,
                // fontStyle: 'italic',
                marginTop: 10,
                fontFamily: 'NotoNastaliqUrdu-Bold'
              }}>
              {story.storyname}
            </Text>
            <Text
              style={{
                color: 'black',
                fontSize: 18,
                // fontStyle: 'italic',
                fontFamily: 'NotoNastaliqUrdu'
              }}>
              {story.writer}
            </Text>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                position: 'relative',
                marginTop: 50,
              }}>
              <TouchableOpacity
                style={{
                  backgroundColor: '#333333',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  // marginHorizontal: 12,
                  position: 'absolute',
                  left: 60,
                  paddingVertical: 7,
                  paddingHorizontal: 10,
                  borderRadius: 10,
                  top: -22,
                }}
                onPress={() => navigation.navigate('storyread', {
                  storyname: story.storyname,
                  story: story.story,
                  storyimage: story.image_path,
                  storywriter: story.writer
                })}>
                <SvgXml xml={create} style={styles.icon} />
                <Text
                  style={{
                    color: '#ECB607',
                    fontSize: 17,
                    marginHorizontal: 8,
                    fontFamily: 'Poppins-Regular'
                  }}>
                  READ
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  backgroundColor: '#333333',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  // marginHorizontal: 12,
                  position: 'absolute',
                  left: 220,
                  paddingVertical: 7,
                  paddingHorizontal: 10,
                  borderRadius: 10,
                  top: -22,
                }}
                onPress={() => navigation.navigate('createstory')}>
                <SvgXml xml={read} style={styles.icon} />
                <Text
                  style={{
                    color: '#ECB607',
                    fontSize: 17,
                    marginHorizontal: 8,
                    fontFamily: 'Poppins-Regular'
                  }}>
                  CREATE
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView>
          <View style={{ marginTop: 40, paddingBottom:100 }}>
          
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-around',
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}>
                <Text style={{ fontFamily: 'Poppins-Regular', color:'gray' }}>Language</Text>
                <Text style={{ color: 'black', fontFamily: 'Poppins-Regular', fontSize: 20 }}>
                  Urdu
                </Text>
              </View>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}>
                <Text style={{ fontFamily: 'Poppins-Regular', color:'gray' }}>Pages</Text>
                <Text style={{ color: 'black', fontFamily: 'Poppins-Regular', fontSize: 20 }}>
                  02
                </Text>
              </View>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}>
                <Text style={{ fontFamily: 'Poppins-Regular', color:'gray' }}>Favourite</Text>
                <TouchableOpacity onPress={favourite}><SvgXml xml={favCheck===1?fav:fav2} width={20} height={25} /></TouchableOpacity>
              </View>
            </View>
            <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
              <Text style={{ color: 'black', fontSize: 20, fontFamily:'Poppins-Regular' }}>Overview</Text>
              <Text style={{ textAlign: 'right', marginTop: 6, fontSize: 16, fontFamily: 'NotoNastaliqUrdu' }}>
                {story.description}
              </Text>
            </View>
            
          </View>
          </ScrollView>
        </View>
      </ScrollView>
      <NavBar />
    </View>
  );
};

export default Story;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: 'rgba(100,97,97,0.2)',
  },
  icon: {
    width: 23,
    height: 23,
    marginLeft: 'auto',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#121212',
    marginLeft: 8,
    left: 40,
    marginTop: 3,
    fontFamily: 'Poppins-Regular',
  },
  createimgContainer: {
    position: 'relative',
    width: '100%',
    alignItems: 'flex-end',
  },
  createimg: {
    position: 'absolute',
    top: 16,
    right: 30,
  },
  titleMain: {
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Regular',
    marginBottom: 10,
    color: 'black',
    width: '68%',
  },
  subtitleMain: {
    fontSize: 18,
    fontFamily: 'Poppins-Regular',
    marginBottom: 20,
    lineHeight: 25,
    color: 'black',
  },
  iconMain: {
    marginBottom: 8,
  },
  forgetButton: {
    width: '100%',
    backgroundColor: '#333333',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
    fontFamily: 'Poppins-Regular',
  },
  forgetButtonText: {
    color: '#ECB607',
    fontWeight: 'bold',
    fontSize: 16,
  },
  topImage: {
    width: 200,
    height: 250,
    borderRadius: 15,
  },
});

const imageSvg = `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 17.8476C17.6392 17.8476 20.2481 17.1242 20.5 14.2205C20.5 11.3188 18.6812 11.5054 18.6812 7.94511C18.6812 5.16414 16.0452 2 12 2C7.95477 2 5.31885 5.16414 5.31885 7.94511C5.31885 11.5054 3.5 11.3188 3.5 14.2205C3.75295 17.1352 6.36177 17.8476 12 17.8476Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14.3889 20.8572C13.0247 22.3719 10.8967 22.3899 9.51953 20.8572" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;
const fav = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.0836 0.864014C15.0973 0.864014 13.2379 1.76335 11.9999 3.27017C10.7619 1.76335 8.90253 0.864014 6.91623 0.864014C3.28638 0.864014 0.333252 3.81709 0.333252 7.44699C0.333252 10.2893 2.02807 13.577 5.37069 17.2186C7.9431 20.0211 10.7414 22.1909 11.5377 22.7891L11.9998 23.1363L12.4618 22.7892C13.2582 22.1909 16.0566 20.021 18.6289 17.2187C21.9717 13.5771 23.6666 10.2894 23.6666 7.44699C23.6666 3.81709 20.7135 0.864014 17.0836 0.864014Z" fill="#FF0000" stroke="#FF0000" stroke-width="0.3663"/>
</svg>
`;

const fav2 = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.0836 1.86401C16.0973 1.86401 14.2379 2.76335 12.9999 4.27017C11.7619 2.76335 9.90253 1.86401 7.91623 1.86401C4.28638 1.86401 1.33325 4.81709 1.33325 8.44699C1.33325 11.2893 3.02807 14.577 6.37069 18.2186C8.9431 21.0211 11.7414 23.1909 12.5377 23.7891L12.9998 24.1363L13.4618 23.7892C14.2582 23.1909 17.0566 21.021 19.6289 18.2187C22.9717 14.5771 24.6666 11.2894 24.6666 8.44699C24.6666 4.81709 21.7135 1.86401 18.0836 1.86401Z" stroke="#7B7B7B" stroke-width="2"/>
</svg>

`;
const read = `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<rect width="28" height="28" fill="url(#pattern0_1193_2151)"/>
<defs>
<pattern id="pattern0_1193_2151" patternContentUnits="objectBoundingBox" width="1" height="1">
<use xlink:href="#image0_1193_2151" transform="scale(0.01)"/>
</pattern>
<image id="image0_1193_2151" width="100" height="100" xlink:href="data:image/png;base64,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"/>
</defs>
</svg>
`;

const create = `
<svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<rect width="26" height="26" fill="url(#pattern0_1229_2174)"/>
<defs>
<pattern id="pattern0_1229_2174" patternContentUnits="objectBoundingBox" width="1" height="1">
<use xlink:href="#image0_1229_2174" transform="scale(0.01)"/>
</pattern>
<image id="image0_1229_2174" width="100" height="100" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAAAXNSR0IArs4c6QAABSBJREFUeAHtnUGLHEUYhlsx/fXG9STmYLwYiKDoQfCuJ/EQ8Af4AyIKEQI5CvkHwasHBU/xICK7Ve2KEMgl1+QkesgpxDhVHeImQjTqSI0bUlM7Mz1d7+y709tfIKR7qut9vn6+7d7ZzrBVFPpHDagBNaAG1MAaGGjsxkveyMeuLmtv5Cdv5IG3Mh7y30Npy6928wVv5DNn5NGQ5c86d3pDnJEzzsjvs4rR12RMbYiv5SNn5W8VP/+2TGvI5Mqw8k/aDGfkhq/lXGPL1+7sFM/SCloTUOqDUpb74fiL+25TRh66Ws6OLxZPU4pYU8ihNKSx8vkUODTDVm+vqSNqWVNeLOF7SHhrm76bClcG9azXGEZvSPg5I4aG7xlDv03FXx+xm7Adjx3ItrNip6C1nDsQUE9Dp9wwGuKt/BxDw7upnro7kLJjN2H7QCBxqN+W+zF0dKXYjMeHvh274TQkeTY19Aak568NSY0c8n6vGjLaktMjI994K7tp4Wu8v+vq6mu/tXFymV6n57HMHOiYXGBohjNVk87vy76z4pZpSno+kOxlJucC966MXv/fiLPV5TZHuX7acueO5wJ7dpua+YXjjNybK2ZvINdPW+7c8Vxg7ry5hZAGutbd9Xj4NHKBufPggsGArnV3PR4sryhygbnz4ILBgK51dz0eLE8b0iZQG9JmCBzvKrjr8WB5eoW0CdSGtBkCx7sK7no8WJ5eIW0Ce9OQfR+KSJ4apyeyjvtH6gfDyQO6HjYh/sI4Wo9OtjZOTh7Q9bQpofbw8acjc8sKJzL5PJetLvfp9hVqDVfGMs0I5xhfUWG7rYHwOB0IV8wNoPuhA7k+YRrdDx0IK+IG0P3QgVyfMI3uhw6EFXED6H7oQK5PmEb3QwfCirgBdD90INcnTKP7oQNhRdwAuh86kOsTptH90IGwIm4A3Q8dyPUJ0+h+6EBYETeA7ocO5PqEaXQ/dCCsiBtA90MHcn3CNLofOhBWxA2g+6EDuT5hGt0PHQgr4gbQ/dCBXJ8wje6HDoQVcQPofuhArk+YRvdDB8KKuAF0P3Qg1ydMo/uhA2FF3AC6HzqQ6xOm0f3QgbAibgDdDx3I9QnT6H7oQFgRN4Duhw7k+oRpdD90IKyIG0D3QwdyfcI0uh86EFbEDaD7oQO5PmEa3Q8dCCviBtD90IFcnzCN7ocOhBVxA+h+6ECuT5hG90MHwoq4AXQ/dCDXJ0yj+1kEdEZecbVc8Lb83pnyprfyR3r80PbhDrcFpELD8SN77E1v5Ts3Ywmk9Pih7bf5hMdToc5UF52Rv9LXdf//hcJg4W0BKnr+imyz3LT5hMdnQR+/tnfL+tbZ8oPftqtTt7eK4zBQAxYbeCw//dcZuX7XlG8snq2jKzeQNiLsN0auDnHNwpXLzQlMGxJWPLizs3kiJ0vnrMBA2pDGlp+uIFYjcg2kDbm7Xb6em6XzVmAgbYi+k1qBVCQiXSVn98fnnkfydC5oYLIadPSbRV1dvQNG6nTEgDfll9O3rfILJE/nggYaI+/FDQkL3Dtz7C0wVqfnGhhfKZ5Jl191trx1b6d6OTdT54EGGivvxlfJZNvIyJvyfTBap+cacFYu7WuKlfHIlNeckQ/9dvmqPk7JtZsxL6yh7uvyq1lN0deePKLPUJs/ZTwunmqMfOKs/KlNeNKE2EW+XWBmeOweVvJ0Rv6Ni9Ftwi/jX9S3sN5tY+R8+JCDt/KLN/Jg6E1Z5EvH1IAaUANqQA2s0sB/SH0+Jdymv+YAAAAASUVORK5CYII="/>
</defs>
</svg>

`;
