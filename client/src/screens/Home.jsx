import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  ActivityIndicator,
  SafeAreaView
} from 'react-native';

import NavBar from '../components/Navbar';
import { SvgXml } from 'react-native-svg';
import Loader from '../components/animations/Loader';
import LottieView from 'lottie-react-native';
import Animation from '../assets/loaders/record.json';
import { useFonts } from 'expo-font';
import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Home = ({ navigation }) => {
  const [value, onChangeText] = useState('');
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [username, setUsername] = useState("");
  const animation = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleNotifications = () => {
    navigation.navigate('');
  };

  useEffect(() => {
    const fetchAllStories = async () => {
      try {
        console.log(process.env.NODEAPI);
        setLoading(true);
        const res = await fetch(process.env.EXPO_PUBLIC_NODEAPI + '/get_all_stories', {
          headers: {
            'Content-Type': 'application/json',
          },
          method: 'GET',
        });

        const data = await res.json();
        // console.log(data);
        if (data) {
          setStories(data);
        }
        const userDataJSON = await AsyncStorage.getItem('userData');
        if (userDataJSON) {
          console.log("USERDATA", userDataJSON)
          const userData = JSON.parse(userDataJSON);
          setProfilePic(userData.imageUrl);
          setUsername(userData.username);
        }



      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchAllStories();
  }, []);

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'NotoNastaliqUrdu': require('../assets/fonts/NotoNastaliqUrdu.ttf')
  });


  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      console.log(fontsLoaded, fontError)
    }
  }, [fontsLoaded, fontError]);



  if (loading || username === "" || stories.length === 0 || profilePic === null) {
    return <Loader text="Fetching interesting stories for you....." />
  }

  if (!fontsLoaded) {
    return null;
  }
  const handleStoryClick = (id) => {
    navigation.navigate('story', {
      storyId: id
    });
  };
const renderSearchResults = () => (
    <View style={styles.searchResultsContainer}>
      {stories
        .filter(story => story.storyname.toLowerCase().includes(value.toLowerCase()))
        .map((story) => (
          <TouchableOpacity
            key={story._id}
            style={styles.searchResultItem}
            onPress={() => handleStoryClick(story._id)}
          >
            <Image source={{ uri: story.image_path }} style={styles.searchResultImage} />
            <View style={styles.searchResultTextContainer}>
              <Text style={styles.searchResultTitle}>{story.storyname}</Text>
              <Text style={styles.searchResultWriter}>{story.writer}</Text>
            </View>
          </TouchableOpacity>
        ))}
    </View>
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f8f8' }} onLayout={onLayoutRootView}>
      <View style={styles.header}>
        <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 20 }}>HOME</Text>
      </View>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          marginVertical: 10,
          paddingHorizontal: 20,
        }}>
        <Image source={{ uri: profilePic }} style={styles.logo} />
        <View
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'start',
          }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                color: 'black',
                marginRight: 4,
                fontSize: 20,
              }}>
              Hey {username},
            </Text>
          </View>
          <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 17 }}>
            Welcome to Qissa Sunao!
          </Text>
        </View>
      </View>
      {/* <View> */}
      <ScrollView>
        <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
          <View
            style={{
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
              style={{ paddingHorizontal: 10 }}
            />
            <TextInput
              style={{
                height: 40,
                paddingHorizontal: 10,
                fontFamily: 'Poppins-Regular',
                fontSize: 16,
                fontWeight: '400',
                lineHeight: 24,
                letterSpacing: 0,
                flex: 1,
              }} // Apply custom font and other styles
              placeholder="Search"
              onChangeText={text => onChangeText(text)}
              value={value}
              onFocus={() => setIsFocused(true)}
            />
          </View>
          
          <Text
            style={{
              fontSize: 22,
              color: 'black',
              fontFamily: 'Poppins-Regular',
              marginTop: 17,
            }}>
            Trending
          </Text>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 16,
            }}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              {stories.map((story, rowIndex) => (
                <TouchableOpacity
                  key={story._id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: 220,
                    marginRight: 15,
                    // elevation: 2,
                    // shadowOffset: {
                    //   width: 0,
                    //   height: 10,
                    // },
                    // borderWidth: 1,

                  }}
                  activeOpacity={0.7}
                  onPress={() => handleStoryClick(story._id)}>
                  <Image
                    source={{ uri: story.image_path }}
                    style={styles.image_path}
                  />
                  <View
                    style={{
                      backgroundColor: 'white',
                      borderBottomRightRadius: 14,
                      borderBottomStartRadius: 14,
                      paddingBottom: 10
                    }}>
                    <Text
                      style={{
                        fontFamily: 'NotoNastaliqUrdu-Bold',
                        textAlign: 'right',
                        color: 'black',
                        marginTop: 8,
                        fontSize: 14,
                        paddingRight: 12,
                        // borderWidth: 1,
                        lineHeight: 37,
                      }}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {story.storyname}
                    </Text>
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '100%',
                        paddingHorizontal: 12,
                        // borderWidth: 1,
                      }}>
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <SvgXml xml={profile} />
                        <Text
                          style={{
                            fontFamily: 'NotoNastaliqUrdu',
                            fontSize: 12,
                            marginLeft: 3,
                            minWidth: 55,
                            maxWidth: 70
                          }}
                          numberOfLines={1}
                          ellipsizeMode="tail"
                        >
                          {story.writer}
                        </Text>
                      </View>
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <SvgXml xml={time} />
                        <Text
                          style={{
                            fontSize: 12,
                            marginLeft: 3,
                            fontFamily: 'Poppins-Regular'
                          }}>
                          18 Jun, 2PM
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <View
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}>
            <Text
              style={{
                fontSize: 22,
                color: 'black',
                fontFamily: 'Poppins-Regular',
                marginTop: 17,
                marginBottom: 15,
              }}>
              Stories
            </Text>
            <ScrollView>
              {stories.map((story, rowIndex) => (
                <TouchableOpacity
                  key={story._id}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    marginBottom: 20,
                    padding: 10,
                    borderRadius: 7,
                    // width:'100%'
                    // elevation: 2,
                    // shadowOffset: {
                    //   width: 0,
                    //   height: 10,
                    // },
                    // borderWidth: 1,
                  }}
                  activeOpacity={1}
                  disabled={true}
                  onPress={() => handleStoryClick(story._id)}>
                  <View style={{}}>
                    <Image
                      source={{ uri: story.image_path }}
                      style={[
                        styles.image_path,
                        {
                          width: 100,
                          height: 100,
                          borderRadius: 0,
                          borderTopLeftRadius: 7,
                          borderBottomLeftRadius: 7
                          // borderBottomLeftRadius: 7,
                          // borderBottomRightRadius: 7,
                        },
                      ]}
                    />
                  </View>
                  <View
                    style={{
                      backgroundColor: 'white',
                      display: 'flex',
                      flexDirection: 'column',
                      width: '68%',
                      // padding: 8,
                      height: '100%',
                    }}>
                    <Text
                      style={{
                        fontFamily: 'NotoNastaliqUrdu-Bold',
                        textAlign: 'right',
                        color: 'black',
                        marginTop: 8,
                        fontSize: 14,
                        paddingRight: 12,
                        // borderWidth: 1,
                        lineHeight: 37,
                      }}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {story.storyname}
                    </Text>
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        // width: '100%',
                        paddingHorizontal: 12,
                        // borderWidth: 1,
                      }}>
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <SvgXml xml={profile} />
                        <Text
                          style={{
                            fontFamily: 'NotoNastaliqUrdu',
                            fontSize: 11,
                            marginLeft: 3,
                            minWidth: 50,
                            maxWidth: 70
                          }}
                          numberOfLines={1}
                          ellipsizeMode="tail"
                        >
                          {story.writer}
                        </Text>
                      </View>
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <SvgXml xml={time} />
                        <Text
                          style={{
                            fontSize: 12,
                            marginLeft: 3,
                            fontFamily: 'Poppins-Regular'
                          }}>
                          18 Jun, 2PM
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        // width: '100%',
                        justifyContent: 'space-between',
                        paddingHorizontal: 12,
                      }}>
                      <SvgXml xml={time} />
                      <TouchableOpacity
                        style={{
                          backgroundColor: '#F1B90C',
                          paddingVertical: 6,
                          paddingHorizontal: 8,
                          borderRadius: 6,
                          marginHorizontal: 6,
                          marginVertical: 6,
                        }}
                        activeOpacity={0.7}
                        onPress={() => navigation.navigate('storyread', {
                          storyname: story.storyname,
                          story: story.story,
                          storyimage: story.image_path,
                          storywriter: story.writer
                        })}
                      >
                        <Text style={{ color: 'white', fontSize: 16, fontFamily: 'Poppins-Regular' }}>
                          Read Now
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>
      <NavBar />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  logo: {
    width: 45,
    height: 45,
    borderRadius: 45 / 2,
    padding: 1,
    borderWidth: 1,
    marginRight: 10,
  },
  map: {
    flex: 1,
    marginTop: 10,
  },
  locationButton: {
    position: 'absolute',
    bottom: 115,
    right: 20,
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 10,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    paddingTop: 20,
    paddingBottom: 10,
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

    marginTop: 3,
    fontFamily: 'Poppins-Regular',
  },
  image_path: {
    height: 150,
    width: '100%',
    borderRadius: 14,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
});

const notificationIcon = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 17.8476C17.6392 17.8476 20.2481 17.1242 20.5 14.2205C20.5 11.3188 18.6812 11.5054 18.6812 7.94511C18.6812 5.16414 16.0452 2 12 2C7.95477 2 5.31885 5.16414 5.31885 7.94511C5.31885 11.5054 3.5 11.3188 3.5 14.2205C3.75295 17.1352 6.36177 17.8476 12 17.8476Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14.3888 20.8572C13.0247 22.3719 10.8966 22.3899 9.51945 20.8572" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const search = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.7666 20.7552C16.7309 20.7552 20.7552 16.7309 20.7552 11.7666C20.7552 6.80239 16.7309 2.77808 11.7666 2.77808C6.80239 2.77808 2.77808 6.80239 2.77808 11.7666C2.77808 16.7309 6.80239 20.7552 11.7666 20.7552Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18.0183 18.4851L21.5423 22" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const profile = `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12.4219 13.5H2.57863C2.04884 13.5 1.65761 12.9772 1.85743 12.4965C2.78457 10.2735 4.9627 8.99999 7.49989 8.99999C10.0378 8.99999 12.216 10.2735 13.1431 12.4965C13.3429 12.9772 12.9517 13.5 12.4219 13.5ZM4.4375 4.49999C4.4375 2.84549 5.81175 1.49999 7.49989 1.49999C9.18879 1.49999 10.5623 2.84549 10.5623 4.49999C10.5623 6.15449 9.18879 7.49999 7.49989 7.49999C5.81175 7.49999 4.4375 6.15449 4.4375 4.49999ZM14.9668 13.227C14.4102 10.7077 12.6692 8.84847 10.3778 8.00472C11.592 7.04697 12.3002 5.4982 12.0399 3.80245C11.7382 1.8352 10.0677 0.260983 8.05112 0.0314826C5.26741 -0.285767 2.9063 1.83674 2.9063 4.49999C2.9063 5.91749 3.57697 7.18047 4.62277 8.00472C2.33058 8.84847 0.590373 10.7077 0.033018 13.227C-0.1691 14.1427 0.584249 15 1.54048 15H13.4593C14.4163 15 15.1696 14.1427 14.9668 13.227Z" fill="#666666"/>
</svg>
`;

const time = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M13.1666 7.00016C13.1666 10.4062 10.4059 13.1668 6.99992 13.1668C3.59392 13.1668 0.833252 10.4062 0.833252 7.00016C0.833252 3.59416 3.59392 0.833496 6.99992 0.833496C10.4059 0.833496 13.1666 3.59416 13.1666 7.00016Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.28775 8.96162L6.77441 7.46229V4.23096" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
