import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
    ActivityIndicator,
  } from 'react-native';
  import React, {useEffect, useState} from 'react';
  import Back from '../components/essentials/Back';
  import {SvgXml} from 'react-native-svg';
  import NavBar from '../components/Navbar';
import Loader from '../components/animations/Loader';
import { useFonts } from 'expo-font';
import { useCallback } from 'react';
  
  export default Browse = ({navigation}) => {
    const [modalState, setModalState] = useState(false);
    const [value, onChangeText] = useState('');
    const [stories, setStories] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedStory, setSelectedStory] = useState('');
    const handleFilterModal = () => {
      setModalState(true);
    };

    const [fontsLoaded, fontError] = useFonts({
      'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
      'NotoNastaliqUrdu' : require('../assets/fonts/NotoNastaliqUrdu.ttf')
    });
  
  
    useEffect(() => {
      const fetchAllStories = async () => {
        try {
          setLoading(true); 
          console.log(process.env.EXPO_PUBLIC_NODEAPI);
          const res = await fetch(process.env.EXPO_PUBLIC_NODEAPI+'/get_all_stories', {
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'GET',
          });
  
          const data = await res.json();
          console.log(data);
          if (data) {
            setStories(data);
          }
        } catch (err) {
          setError(String(err));
        } finally {
          setLoading(false);
        }
      };
  
      fetchAllStories();
    }, []);

    if(loading || stories.length===0){
        return <Loader text="Fetching library of stories for you..."/>
    }


  
    if (!fontsLoaded && !fontError) {
      return null;
    }
  
    const handleStoryClick = (id) => {
      navigation.navigate('story',{
        storyId: id
      });
    };
  
    const applyFilters = () => {
      console.log('Selected categories:', selectedCategories);
      console.log('Selected distance:', distance);
      setModalState(false);
    };
  
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Back navigationPath={'login'} />
          <Text style={styles.title}>Browse Story</Text>
          
        </View>
  
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 20,
            paddingHorizontal: 20,
          }}>
          <View
            style={{
              flex: 1,
              backgroundColor: '#F0F0F0',
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 10,
              borderRadius: 10,
            }}>
            <SvgXml
              xml={search}
              size={22}
              color="gray"
              style={{paddingHorizontal: 10}}
            />
            <TextInput
              style={{
                height: 40,
                paddingHorizontal: 10,
                fontFamily: 'Poppins-Regular',
                fontSize: 16,
                lineHeight: 24,
                letterSpacing: 0,
                flex: 1,
              }} // Apply custom font and other styles
              placeholder="Search"
              onChangeText={text => onChangeText(text)}
              value={value}
            />
          </View>
        </View>
        {/* <View>{stories ? stories : ''}</View> */}
        {/* <View> */}
        {/* <ScrollView> */}
        <ScrollView
          style={{
            flex: 1,
            //   alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.05)',
            width: '100%',
            marginTop: 10,
            //   height: 50,
          }}>
          <View
            showsVerticalScrollIndicator={false}
            style={{
              // flex: 1,
              flexWrap: 'wrap',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              width: '100%',
              // backgroundColor: 'blue',
            }}>
            {/* {stories ? (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                style={{alignSelf: 'center'}}
              />
            ) : ( */}
            {stories.map((story, rowIndex) => (
              <View
                key={story._id}
                style={{
                  marginVertical: 10,
                  // backgroundColor: 'red',
                  // marginHori: 10,
                  marginTop: rowIndex % 2 !== 0 ? 80 : 6,
                }}>
                {/* {row.map((story) => ( */}
                <TouchableOpacity
                  key={story._id}
                  style={
                    story._id === selectedStory
                      ? [styles.cardContainer, styles.selectedStory]
                      : styles.cardContainer
                  }
                  onPress={() => handleStoryClick(story._id)}>
                  <View
                    style={{
                      width: 150,
                      height: 200,
                      backgroundColor: 'white',
                      borderRadius: 8,
                      alignItems: 'center',
                    }}>
                    <Image
                      source={{uri: story.image_path}}
                      style={styles.image_path}
                    />
                    <Text
                      style={{
                        fontFamily: 'NotoNastaliqUrdu',
                        textAlign: 'center',
                        color: 'black',
                        marginTop: 8,
                        fontSize: 12,
                      }}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {story.storyname}
                    </Text>
                  </View>
                </TouchableOpacity>
                {/* <TouchableOpacity>backbutton</TouchableOpacity> */}
              </View>
            ))}
            {/* )} */}
          </View>
        </ScrollView>
        {/* </ScrollView> */}
        {/* </View> */}
        {/* <View style={{position: 'absolute', marginBottom: 10}}> */}
        <NavBar />
        {/* </View> */}
      </View>
    );
  };
  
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
      marginTop:20,
      paddingBottom: 10,
    },
    icon: {
      width: 23,
      height: 23,
      marginLeft: 'auto',
    },
    title: {
      fontSize: 20,
      color: '#121212',
      marginLeft: 8,
      left: 40,
      marginTop: 3,
      fontFamily: 'Poppins-Regular',
    },
    cardContainer: {
      flexDirection: 'column',
      alignItems: 'center',
      marginHorizontal: 15,
    //   marginLeft: 1,
    },
    selectedStory: {
      padding: 5,
      backgroundColor: 'white',
      borderRadius: 8,
      shadowColor: '#8c8c8c',
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowOpacity: 0.3,
      shadowRadius: 3.84,
      elevation: 5,
    },
    storyImage: {
      // width: 80,
      // height: 200,
      // borderRadius: 6,
    },
  
    image_path: {
      height: 150,
      width: '100%',
      borderRadius: 8,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
  });
  
  const imageSvg = `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 17.8476C17.6392 17.8476 20.2481 17.1242 20.5 14.2205C20.5 11.3188 18.6812 11.5054 18.6812 7.94511C18.6812 5.16414 16.0452 2 12 2C7.95477 2 5.31885 5.16414 5.31885 7.94511C5.31885 11.5054 3.5 11.3188 3.5 14.2205C3.75295 17.1352 6.36177 17.8476 12 17.8476Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M14.3889 20.8572C13.0247 22.3719 10.8967 22.3899 9.51953 20.8572" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  `;
  
  const search = `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M11.7666 20.7552C16.7309 20.7552 20.7552 16.7309 20.7552 11.7666C20.7552 6.80239 16.7309 2.77808 11.7666 2.77808C6.80239 2.77808 2.77808 6.80239 2.77808 11.7666C2.77808 16.7309 6.80239 20.7552 11.7666 20.7552Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18.0183 18.4851L21.5423 22" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  `;
  