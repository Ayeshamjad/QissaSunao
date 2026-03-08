import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, ScrollView, SafeAreaView, Share } from 'react-native';
import React, { useState, useEffect } from 'react';
import Back from '../components/essentials/Back';
import { SvgXml } from 'react-native-svg';
import NavBar from '../components/Navbar';
import { useFonts } from 'expo-font';
import Loader from '../components/animations/Loader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import * as ScreenOrientation from 'expo-screen-orientation';

const Profile = ({ navigation }) => {


    const [fontsLoaded, fontError] = useFonts({
        'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
        'NotoNastaliqUrdu': require('../assets/fonts/NotoNastaliqUrdu.ttf')
    });
    const [stories, setStories] = useState([]);
    const [favourites, setFavourites] = useState([]);
    const [username, setUsername] = useState("");
    const [name, setName] = useState("");
    const [profilePic, setProfilePic] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const handleSettings = () => {
        navigation.navigate('settings');
    };

    const handleStoryClick = (storyname, story, cover, images, voices) => {
        console.error("HELLO", story, storyname, cover, images, voices);
        navigation.navigate('viewstory', {
            storyname, story, cover, images, voices
        })
    }

    useFocusEffect(
        React.useCallback(() => {
            changeScreenOrientation();
            fetchAllStories();
        }, []),
    );
    async function changeScreenOrientation() {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.DEFAULT);
    }
    useEffect(() => {
        fetchAllStories();
    }, []);

    const shareStory = async (storyId) => {
        try {
            const result = await Share.share({
                message: `Check out this story: \n*${storyId}*\nCopy this story ID and then go to the QissaSunao App Settings. In the Settings, you will see the "Shared Story" option. Paste this code there and enjoy this story!`
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    console.log(`Shared with activity type: ${result.activityType}`);
                } else {
                    console.log('Shared successfully');
                }
            } else if (result.action === Share.dismissedAction) {
                console.log('Share dismissed');
            }
        } catch (error) {
            alert(error.message);
        }
    };


    const fetchAllStories = async () => {
        try {
            setLoading(true);
            const userDataJSON = await AsyncStorage.getItem('userData');
            if (userDataJSON) {
                const userData = JSON.parse(userDataJSON);
                setProfilePic(userData.imageUrl);
                setUsername(userData.username);
                setName(userData.fullname);
                const favs = await fetch(process.env.EXPO_PUBLIC_NODEAPI + '/get_user_favs', {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    method: 'POST',
                    body: JSON.stringify({
                        userId: userData._id,
                    })
                });

                const data = await favs.json();
                console.log(data);
                if (data) {
                    setFavourites(data.favStories);
                }

                const userStories = await fetch(process.env.EXPO_PUBLIC_NODEAPI + '/get_user_stories', {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    method: 'POST',
                    body: JSON.stringify({
                        userId: userData._id,
                    })
                });

                const userStory = await userStories.json();
                console.log(userStory);
                if (userStory) {
                    setStories(userStory);
                }
            }

        } catch (err) {
            setError(String(err));
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loader text="Loading your profile..." />
    }
    if (!fontsLoaded && !fontError) {
        return null;
    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Back navigationPath={'home'} />
                <Text style={styles.title}>PROFILE</Text>
                <SvgXml xml={imageSvg} style={styles.icon} onPress={handleSettings} />
            </View>

            <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Image source={{ uri: profilePic }} style={styles.profilePicture} />
                <Text style={{ color: 'black', fontSize: 20, marginTop: 10, fontFamily: 'Poppins-Regular' }}>{name}</Text>
                <View style={{ backgroundColor: '#E7E8F9', paddingVertical: 5, paddingHorizontal: 20, borderRadius: 15, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop: 12 }}><Text style={{ fontSize: 12, fontFamily: 'Poppins-Regular' }}>@{username}</Text></View>
            </View>

            <Text style={{ color: 'black', fontSize: 17, marginTop: 20, paddingHorizontal: 20, fontFamily: 'Poppins-Regular' }}>Favorites</Text>
            <View>
                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 20, marginTop: 10 }}>
                    {!favourites ? <Text>No Favourite Stories</Text> : favourites.map((favourite, rowIndex) => (
                        <TouchableOpacity
                            key={favourite._id}
                            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: 10 }}
                            onPress={() => handleStoryClick(favourite.story._id)}>

                            {/* Assuming story object has properties like image_path and storyname */}
                            <Image source={{ uri: favourite.story.image_path }} style={styles.bookImage} />
                            <Text style={{ color: 'black', fontSize: 11, fontFamily: 'NotoNastaliqUrdu' }}>{favourite.story.storyname}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

            </View>
            <Text style={{ color: 'black', fontSize: 17, paddingHorizontal: 20, marginTop: 20, fontFamily: 'Poppins-Regular' }}>Your Stories</Text>
            <ScrollView>
                <View
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        paddingHorizontal: 20,
                        marginTop: 10,
                        paddingBottom: 30
                    }}>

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
                            }}
                        >
                            <View style={{ width: '30%' }}>
                                <Image
                                    source={{ uri: story.storyimages.images[0].image }}
                                    style={[
                                        styles.image_path,
                                        {
                                            width: 100,
                                            height: 100,
                                            paddingRight: 10,
                                            borderRadius: 7,
                                            borderBottomLeftRadius: 7,
                                            borderBottomRightRadius: 7,
                                        },
                                    ]}
                                />
                            </View>
                            <View
                                style={{
                                    backgroundColor: 'white',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    width: '70%',
                                    // padding: 8,
                                    height: 'auto',
                                }}>
                                <Text
                                    style={{
                                        fontFamily: 'NotoNastaliqUrdu',
                                        textAlign: 'right',
                                        color: 'black',
                                        marginTop: 8,
                                        fontSize: 16,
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
                                            }}>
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
                                        width: '100%',
                                        // paddingHorizontal: 12,
                                        justifyContent: 'flex-end'
                                    }}>
                                    <TouchableOpacity
                                        style={{
                                            backgroundColor: '#F1B90C',
                                            paddingVertical: 6,
                                            paddingHorizontal: 8,
                                            borderRadius: 6,
                                            marginHorizontal: 6,
                                            marginVertical: 6,
                                        }}
                                        onPress={() => handleStoryClick(story.storyname, story.storycontent, story.storyimages.images[0].image, story.storyimages.images, story.storyvoices.voices)}>
                                        <Text style={{ color: 'white', fontSize: 16 }}>
                                            Listen Now
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={{
                                            backgroundColor: '#F1B90C',
                                            paddingVertical: 10,
                                            paddingHorizontal: 10,
                                            borderRadius: 6,
                                            marginHorizontal: 6,
                                            marginVertical: 6,
                                        }}
                                        onPress={() => shareStory(story._id)}>
                                        <SvgXml xml={share} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}

                </View>
            </ScrollView>
            <NavBar />
        </SafeAreaView>
    )
}

export default Profile;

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
        marginTop: 20,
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
    profilePicture: {
        width: 120,
        height: 120,
        borderRadius: 120 / 2,
        marginTop: 20,
        borderWidth: 2,
        borderColor: '#ECB607',
    }, bookImage: {
        width: 100,
        height: 150,
        borderRadius: 8,
        // marginTop: 20
    }

})

const imageSvg = `
<svg width="30" height="30" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M37.9741 30.3223C37.9741 34.4645 34.6164 37.8223 30.4741 37.8223C26.3319 37.8223 22.9741 34.4645 22.9741 30.3223C22.9741 26.18 26.3319 22.8223 30.4741 22.8223C34.6164 22.8223 37.9741 26.18 37.9741 30.3223Z" stroke="#666666" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M32.7356 7.97239C32.2211 7.82227 31.6389 7.82227 30.4741 7.82227C29.3094 7.82227 28.7271 7.82227 28.2126 7.97239C27.4596 8.19212 26.7944 8.64247 26.3106 9.26004C25.9801 9.68197 25.7639 10.2227 25.3314 11.3041C24.7096 12.8586 22.9839 13.659 21.3955 13.1298L19.9686 12.6543C18.9564 12.3169 18.4502 12.1482 17.954 12.1193C17.2251 12.0768 16.4996 12.2481 15.8666 12.612C15.4357 12.8598 15.0585 13.237 14.304 13.9915C13.5022 14.7934 13.1012 15.1943 12.8465 15.652C12.4723 16.3244 12.314 17.0956 12.3931 17.861C12.4469 18.382 12.6575 18.9085 13.0787 19.9614C13.7382 21.6103 13.1037 23.4942 11.5809 24.4081L10.8871 24.8244C9.8249 25.4618 9.29377 25.7805 8.90797 26.2193C8.56657 26.6075 8.30915 27.0623 8.15185 27.5548C7.97412 28.1113 7.97412 28.7368 7.97412 29.988C7.97412 31.4695 7.97412 32.21 8.21067 32.8443C8.4197 33.4045 8.75967 33.9065 9.20222 34.3088C9.70307 34.7638 10.384 35.0363 11.7458 35.581C13.1375 36.1375 13.854 37.6825 13.38 39.1045L12.8421 40.7183C12.4696 41.8358 12.2833 42.3948 12.2664 42.9438C12.246 43.604 12.4003 44.2578 12.7138 44.839C12.9745 45.3228 13.3911 45.7393 14.2241 46.5723C15.0572 47.4053 15.4737 47.8218 15.9572 48.0825C16.5386 48.396 17.1924 48.5505 17.8526 48.53C18.4017 48.513 18.9605 48.3268 20.0782 47.9543L21.3957 47.515C22.9839 46.9858 24.7096 47.786 25.3314 49.3405C25.7639 50.4218 25.9801 50.9625 26.3106 51.3845C26.7944 52.002 27.4596 52.4525 28.2126 52.6723C28.7271 52.8223 29.3094 52.8223 30.4741 52.8223C31.6389 52.8223 32.2211 52.8223 32.7356 52.6723C33.4886 52.4525 34.1539 52.002 34.6376 51.3845C34.9681 50.9625 35.1844 50.4218 35.6169 49.3405C36.2386 47.786 37.9644 46.9858 39.5524 47.5155L40.8689 47.9545C41.9866 48.327 42.5456 48.5133 43.0946 48.5303C43.7549 48.5505 44.4086 48.3963 44.9899 48.0828C45.4734 47.822 45.8901 47.4055 46.7231 46.5725C47.5561 45.7395 47.9726 45.3228 48.2334 44.8393C48.5469 44.258 48.7011 43.604 48.6809 42.944C48.6639 42.395 48.4776 41.836 48.1051 40.7183L47.5676 39.1058C47.0934 37.6833 47.8101 36.1378 49.2024 35.581C50.5641 35.0363 51.2451 34.7638 51.7461 34.3088C52.1886 33.9065 52.5286 33.4045 52.7376 32.8443C52.9741 32.21 52.9741 31.4695 52.9741 29.988C52.9741 28.7368 52.9741 28.1113 52.7964 27.5548C52.6391 27.0623 52.3816 26.6075 52.0404 26.2193C51.6544 25.7805 51.1234 25.4618 50.0611 24.8244L49.3664 24.4077C47.8436 23.4939 47.2089 21.6101 47.8686 19.9612C48.2896 18.9083 48.5004 18.3818 48.5541 17.8608C48.6331 17.0954 48.4749 16.3242 48.1006 15.6518C47.8459 15.1941 47.4451 14.7932 46.6431 13.9913C45.8886 13.2369 45.5114 12.8596 45.0806 12.6118C44.4476 12.2479 43.7221 12.0766 42.9931 12.1191C42.4969 12.148 41.9909 12.3167 40.9786 12.6541L39.5526 13.1294C37.9644 13.6589 36.2386 12.8585 35.6169 11.3041C35.1844 10.2227 34.9681 9.68197 34.6376 9.26004C34.1539 8.64247 33.4886 8.19212 32.7356 7.97239Z" stroke="#666666" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

`;

const share = `
<svg width="17" height="13" viewBox="0 0 17 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.8937 10.7897L15.7002 6.65261C15.89 6.4934 16 6.25508 16 6.00344C16 5.75181 15.89 5.51359 15.7002 5.35427L10.8937 1.21723C10.6373 0.992189 10.2785 0.93701 9.96916 1.07511C9.65984 1.2132 9.45434 1.52038 9.43976 1.8664V3.49812C2.69181 2.29771 1 8.49889 1 12C2.56538 9.33291 6.62187 4.49825 9.43976 8.49889V10.135C9.45241 10.482 9.65716 10.7911 9.96681 10.9305C10.2766 11.0699 10.6366 11.0152 10.8937 10.7897Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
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