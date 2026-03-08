import { StyleSheet, Text, View, Switch, TextInput, TouchableOpacity, Image, ScrollView, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import Back from '../components/essentials/Back';
import { SvgXml } from 'react-native-svg';
import NavBar from '../components/Navbar';
import * as ImagePicker from 'react-native-image-picker';
import { useFonts } from 'expo-font';
import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const EditProfile = ({ navigation }) => {

    const [fontsLoaded, fontError] = useFonts({
        'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
        'NotoNastaliqUrdu' : require('../assets/fonts/NotoNastaliqUrdu.ttf')
      });

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState("");
    const [name, setName] = useState("");
    const [profilePic, setProfilePic] = useState(null);
    const [isEnabled, setIsEnabled] = useState(false);
    const [imageUri, setImageUri] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    const [confirming, setConfirming] = useState(false);

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded || fontError) {
          console.log(fontsLoaded, fontError)
        }
      }, [fontsLoaded, fontError]);
    
      if (!fontsLoaded && !fontError) {
        return null;
      }

    const handleConfirm = async () => {
        if ((!audioFile && voicename) || (!voicename && audioFile)) {
            setError('Please fill all fields.');
        } else {
            try {
                setConfirming(true);
                setError('');
                const res = await fetch(
                    'https://above-grizzly-multiply.ngrok-free.app/login',
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        method: 'POST',
                        body: JSON.stringify({
                            voicename,
                            audioFile,
                            imageUri,
                        }),
                    },
                );

                const data = await res.json();
                if (data.error) {
                    setError(data.error);
                } else {
                    navigation.navigate('success');
                    // navigation.navigate('createstory');
                }
            } catch (err) {
                setError(String(err));
            } finally {
                setConfirming(false);
            }
        }
    };

    const handleSkip = () => {
        setVoiceName('');
        setAudioFile('');
        setImageUri(null);
        setPlayed(false);
        navigation.navigate('success');
    };

    const handleChooseImage = () => {
        const options = {
            title: 'Select Image',
            storageOptions: {
                skipBackup: true,
                path: 'images',
            },
        };

        ImagePicker.launchImageLibrary(options, response => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
                setError(response.error);
            } else {
                const uri = response.assets[0].uri;
                setImageUri(uri);
                setProfilePic(null);
                // console.log(uri);
            }
        });
    };

    const handleNotifications = () => {
        navigation.navigate('');
    };

    useEffect(() => {
        const retrieveProfile = async () => {
            setLoading(true);
            const userDataJSON = await AsyncStorage.getItem('userData');
            if (userDataJSON) {
                console.log("USERDATA", userDataJSON)
                const userData = JSON.parse(userDataJSON);
                setProfilePic(userData.imageUrl);
                setUsername(userData.username);
                setName(userData.fullname);
                setEmail(userData.email);
            }
            setLoading(false);
        };

        retrieveProfile();
    }, []);

    if(loading || username==="" || name==="" || profilePic===null){
        return <Loader text="Loading your profile..."/>
    }
    return (
        <View style={styles.container} onLayout={onLayoutRootView}>
            <View>
                <ScrollView>
                    <View style={styles.header}>
                        <Back navigationPath={'home'} />
                        <Text style={styles.title}>EDIT PROFILE</Text>
                        {/* <SvgXml xml={imageSvg} style={styles.icon} /> */}
                    </View>

                    <TouchableOpacity onPress={handleChooseImage} style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', marginTop: 25 }}>
                        {imageUri || profilePic? (

                            <View style={{
                                width: 120,
                                height: 120,
                                display: 'flex',
                                borderRadius: 75,
                            }}>
                                <Image source={{ uri: profilePic ? profilePic : imageUri }} style={styles.profileImage} />
                                <SvgXml xml={editImage} style={{
                                    position: 'relative',
                                    left: 74,
                                    top: -25,
                                }} />
                            </View>
                        ) : (
                            <View style={styles.imagePlaceholder}>
                                <Text style={{ paddingTop: 38, fontFamily: 'Poppins-Regular', }}>Select Image</Text>
                                <SvgXml xml={editImage} style={styles.imagePicker} />
                            </View>
                        )}
                    </TouchableOpacity>

                    {error ? (
                        <View style={styles.errorContainer}>
                            <Image
                                source={require('../assets/warning.png')}
                                style={styles.errorIcon}
                            />
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    ) : null}
                    <View style={styles.inputContainer}>
                        <View style={{ position: 'relative', marginVertical: 10, marginTop:20}}>
                            <Text
                                style={{
                                    color: 'black',
                                    backgroundColor: 'white',
                                    position: 'absolute',
                                    top: -9,
                                    left: 20,
                                    zIndex: 1000,
                                    paddingHorizontal: 10,
                                    fontFamily: 'Poppins-Regular',
                                }}>
                                Username
                            </Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter username"
                                keyboardType="default"
                                value={username}
                                onChangeText={setUsername}
                            />
                        </View>
                        <View style={{ position: 'relative', marginVertical: 10 }}>
                            <Text
                                style={{
                                    color: 'black',
                                    backgroundColor: 'white',
                                    position: 'absolute',
                                    top: -9,
                                    left: 20,
                                    zIndex: 1000,
                                    paddingHorizontal: 10,
                                    fontFamily: 'Poppins-Regular',
                                }}>
                                Name
                            </Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter name"
                                keyboardType="default"
                                value={name}
                                onChangeText={setName}
                            />
                        </View>
                        <View style={{ position: 'relative', marginVertical: 10 }}>
                            <Text
                                style={{
                                    color: 'black',
                                    fontFamily: 'Poppins-Regular',
                                    backgroundColor: 'white',
                                    position: 'absolute',
                                    top: -9,
                                    left: 20,
                                    zIndex: 1000,
                                    paddingHorizontal: 10,
                                }}>
                                Email
                            </Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter email"
                                keyboardType="default"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                        <TouchableOpacity
                            style={styles.signInButton}
                            onPress={handleConfirm}
                            disabled={false}>
                            <Text style={styles.signInButtonText}>
                                {confirming ? (
                                    <View
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            flexDirection: 'row',
                                            width: '100%',
                                        }}>
                                        <ActivityIndicator size="small" color="#ECB607" />
                                        <Text
                                            style={{
                                                marginHorizontal: 10,
                                                color: '#ECB607',
                                                fontSize: 16,
                                                fontFamily: 'Poppins-Regular',
                                            }}>
                                            Updating your profile....
                                        </Text>
                                    </View>
                                ) : (
                                    'UPDATE'
                                )}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.skipButton}
                            onPress={handleSkip}
                            disabled={false}>
                            <Text style={styles.skipText}>BACK</Text>
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </View>

            <NavBar />
        </View>
    )
}

export default EditProfile;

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
    profilePicture: {
        width: 150,
        height: 150,
        borderRadius: 200 / 2,
        marginTop: 20
    }, bookImage: {
        width: 100,
        height: 150,
        borderRadius: 8,
        // marginTop: 20
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
    },
    errorIcon: {
        width: 20,
        height: 20,
        marginRight: 5,
    },
    errorText: {
        color: 'red',
        fontSize: 14,
    },
    profileImage: {
        width: 120,
        height: 120,
        display: 'flex',
        borderRadius: 75,
        borderWidth: 3,
        borderColor: '#ECB607',
    },
    imagePlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 75,
        backgroundColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    imagePicker: {
        position: 'relative',
        left: 35,
        top: 20,
    },
    inputContainer: {
        width: '100%',
        paddingHorizontal: 30,
        marginTop: 20,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 10,
        fontFamily: 'Poppins-Regular',
    },
    signInButton: {
        width: '100%',
        backgroundColor: '#333333',
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
        marginTop: 10,
    },
    signInButtonText: {
        color: '#ECB607',
        fontWeight: '100',
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
    },
    skipText: {
        color: '#333333',
        fontWeight: '100',
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
    },
    skipButton: {
        width: '100%',
        backgroundColor: 'transparent',
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#333333',
    },
})

const imageSvg = `
<svg width="30" height="30" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M37.9741 30.3223C37.9741 34.4645 34.6164 37.8223 30.4741 37.8223C26.3319 37.8223 22.9741 34.4645 22.9741 30.3223C22.9741 26.18 26.3319 22.8223 30.4741 22.8223C34.6164 22.8223 37.9741 26.18 37.9741 30.3223Z" stroke="#666666" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M32.7356 7.97239C32.2211 7.82227 31.6389 7.82227 30.4741 7.82227C29.3094 7.82227 28.7271 7.82227 28.2126 7.97239C27.4596 8.19212 26.7944 8.64247 26.3106 9.26004C25.9801 9.68197 25.7639 10.2227 25.3314 11.3041C24.7096 12.8586 22.9839 13.659 21.3955 13.1298L19.9686 12.6543C18.9564 12.3169 18.4502 12.1482 17.954 12.1193C17.2251 12.0768 16.4996 12.2481 15.8666 12.612C15.4357 12.8598 15.0585 13.237 14.304 13.9915C13.5022 14.7934 13.1012 15.1943 12.8465 15.652C12.4723 16.3244 12.314 17.0956 12.3931 17.861C12.4469 18.382 12.6575 18.9085 13.0787 19.9614C13.7382 21.6103 13.1037 23.4942 11.5809 24.4081L10.8871 24.8244C9.8249 25.4618 9.29377 25.7805 8.90797 26.2193C8.56657 26.6075 8.30915 27.0623 8.15185 27.5548C7.97412 28.1113 7.97412 28.7368 7.97412 29.988C7.97412 31.4695 7.97412 32.21 8.21067 32.8443C8.4197 33.4045 8.75967 33.9065 9.20222 34.3088C9.70307 34.7638 10.384 35.0363 11.7458 35.581C13.1375 36.1375 13.854 37.6825 13.38 39.1045L12.8421 40.7183C12.4696 41.8358 12.2833 42.3948 12.2664 42.9438C12.246 43.604 12.4003 44.2578 12.7138 44.839C12.9745 45.3228 13.3911 45.7393 14.2241 46.5723C15.0572 47.4053 15.4737 47.8218 15.9572 48.0825C16.5386 48.396 17.1924 48.5505 17.8526 48.53C18.4017 48.513 18.9605 48.3268 20.0782 47.9543L21.3957 47.515C22.9839 46.9858 24.7096 47.786 25.3314 49.3405C25.7639 50.4218 25.9801 50.9625 26.3106 51.3845C26.7944 52.002 27.4596 52.4525 28.2126 52.6723C28.7271 52.8223 29.3094 52.8223 30.4741 52.8223C31.6389 52.8223 32.2211 52.8223 32.7356 52.6723C33.4886 52.4525 34.1539 52.002 34.6376 51.3845C34.9681 50.9625 35.1844 50.4218 35.6169 49.3405C36.2386 47.786 37.9644 46.9858 39.5524 47.5155L40.8689 47.9545C41.9866 48.327 42.5456 48.5133 43.0946 48.5303C43.7549 48.5505 44.4086 48.3963 44.9899 48.0828C45.4734 47.822 45.8901 47.4055 46.7231 46.5725C47.5561 45.7395 47.9726 45.3228 48.2334 44.8393C48.5469 44.258 48.7011 43.604 48.6809 42.944C48.6639 42.395 48.4776 41.836 48.1051 40.7183L47.5676 39.1058C47.0934 37.6833 47.8101 36.1378 49.2024 35.581C50.5641 35.0363 51.2451 34.7638 51.7461 34.3088C52.1886 33.9065 52.5286 33.4045 52.7376 32.8443C52.9741 32.21 52.9741 31.4695 52.9741 29.988C52.9741 28.7368 52.9741 28.1113 52.7964 27.5548C52.6391 27.0623 52.3816 26.6075 52.0404 26.2193C51.6544 25.7805 51.1234 25.4618 50.0611 24.8244L49.3664 24.4077C47.8436 23.4939 47.2089 21.6101 47.8686 19.9612C48.2896 18.9083 48.5004 18.3818 48.5541 17.8608C48.6331 17.0954 48.4749 16.3242 48.1006 15.6518C47.8459 15.1941 47.4451 14.7932 46.6431 13.9913C45.8886 13.2369 45.5114 12.8596 45.0806 12.6118C44.4476 12.2479 43.7221 12.0766 42.9931 12.1191C42.4969 12.148 41.9909 12.3167 40.9786 12.6541L39.5526 13.1294C37.9644 13.6589 36.2386 12.8585 35.6169 11.3041C35.1844 10.2227 34.9681 9.68197 34.6376 9.26004C34.1539 8.64247 33.4886 8.19212 32.7356 7.97239Z" stroke="#666666" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

`;

const editImage = `
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="16" cy="16" r="15" fill="white" stroke="black" stroke-width="2"/>
<rect width="18" height="18" transform="translate(7 7)" fill="white"/>
<path d="M24.4011 11.1237C24.0418 10.7473 23.5456 10.5249 22.981 10.5249H20.1407V10.4906C20.1407 10.0629 19.9696 9.65225 19.6787 9.37848C19.3878 9.08761 18.9943 8.9165 18.5665 8.9165H13.4335C12.9886 8.9165 12.5951 9.08761 12.3042 9.37848C12.0133 9.66936 11.8422 10.0629 11.8422 10.4906V10.5249H9.01901C8.45437 10.5249 7.95817 10.7473 7.59886 11.1237C7.23954 11.483 7 11.9964 7 12.5439V21.0648C7 21.6294 7.22243 22.1256 7.59886 22.4849C7.95817 22.8443 8.47148 23.0838 9.01901 23.0838H22.981C23.5456 23.0838 24.0418 22.8614 24.4011 22.4849C24.7605 22.1256 25 21.6123 25 21.0648V12.5439C25 11.9792 24.7776 11.483 24.4011 11.1237ZM24.1103 21.0648H24.0932C24.0932 21.3728 23.9734 21.6465 23.7681 21.8519C23.5627 22.0572 23.289 22.177 22.981 22.177H9.01901C8.71103 22.177 8.43726 22.0572 8.23194 21.8519C8.02662 21.6465 7.90684 21.3728 7.90684 21.0648V12.5439C7.90684 12.2359 8.02662 11.9621 8.23194 11.7568C8.43726 11.5515 8.71103 11.4317 9.01901 11.4317H12.3213C12.5779 11.4317 12.7833 11.2264 12.7833 10.9697V10.4735C12.7833 10.2853 12.8517 10.1142 12.9715 9.99445C13.0913 9.87468 13.2624 9.80624 13.4506 9.80624H18.5665C18.7548 9.80624 18.9259 9.87468 19.0456 9.99445C19.1654 10.1142 19.2338 10.2853 19.2338 10.4735V10.9697C19.2338 11.2264 19.4392 11.4317 19.6958 11.4317H22.9981C23.3061 11.4317 23.5798 11.5515 23.7852 11.7568C23.9905 11.9621 24.1103 12.2359 24.1103 12.5439V21.0648Z" fill="black"/>
<path d="M16.0001 12.5952C14.8366 12.5952 13.7758 13.0743 13.023 13.8272C12.253 14.5971 11.791 15.6408 11.791 16.8043C11.791 17.9678 12.2701 19.0287 13.023 19.7815C13.7929 20.5515 14.8366 21.0135 16.0001 21.0135C17.1636 21.0135 18.2245 20.5344 18.9773 19.7815C19.7473 19.0116 20.2093 17.9678 20.2093 16.8043C20.2093 15.6408 19.7302 14.58 18.9773 13.8272C18.2245 13.0743 17.1636 12.5952 16.0001 12.5952ZM18.3271 19.1484C17.7283 19.7302 16.907 20.1066 16.0001 20.1066C15.0933 20.1066 14.272 19.7302 13.6731 19.1484C13.0743 18.5496 12.715 17.7283 12.715 16.8215C12.715 15.9146 13.0914 15.0933 13.6731 14.4945C14.272 13.8956 15.0933 13.5363 16.0001 13.5363C16.907 13.5363 17.7283 13.9127 18.3271 14.4945C18.926 15.0933 19.2853 15.9146 19.2853 16.8215C19.3024 17.7283 18.926 18.5496 18.3271 19.1484Z" fill="black"/>
<path d="M22.0913 14.2549C22.5544 14.2549 22.9297 13.8796 22.9297 13.4165C22.9297 12.9535 22.5544 12.5781 22.0913 12.5781C21.6283 12.5781 21.2529 12.9535 21.2529 13.4165C21.2529 13.8796 21.6283 14.2549 22.0913 14.2549Z" fill="black"/>
</svg>

`;

const profile = `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12.4219 13.5H2.57863C2.04884 13.5 1.65761 12.9772 1.85743 12.4965C2.78457 10.2735 4.9627 8.99999 7.49989 8.99999C10.0378 8.99999 12.216 10.2735 13.1431 12.4965C13.3429 12.9772 12.9517 13.5 12.4219 13.5ZM4.4375 4.49999C4.4375 2.84549 5.81175 1.49999 7.49989 1.49999C9.18879 1.49999 10.5623 2.84549 10.5623 4.49999C10.5623 6.15449 9.18879 7.49999 7.49989 7.49999C5.81175 7.49999 4.4375 6.15449 4.4375 4.49999ZM14.9668 13.227C14.4102 10.7077 12.6692 8.84847 10.3778 8.00472C11.592 7.04697 12.3002 5.4982 12.0399 3.80245C11.7382 1.8352 10.0677 0.260983 8.05112 0.0314826C5.26741 -0.285767 2.9063 1.83674 2.9063 4.49999C2.9063 5.91749 3.57697 7.18047 4.62277 8.00472C2.33058 8.84847 0.590373 10.7077 0.033018 13.227C-0.1691 14.1427 0.584249 15 1.54048 15H13.4593C14.4163 15 15.1696 14.1427 14.9668 13.227Z" fill="#666666"/>
</svg>
`;

const arrow = `<svg width="9" height="17" viewBox="0 0 13 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.87332 20.8641C1.62157 20.8556 1.37407 20.7959 1.14635 20.6884C0.9185 20.5809 0.715023 20.4281 0.548348 20.2391C0.197223 19.8876 0 19.4111 0 18.9141C0 18.4174 0.197223 17.9406 0.548348 17.5891L8.04832 10.0891L0.548348 2.58916C0.400048 2.22913 0.367498 1.83189 0.455248 1.45251C0.542973 1.07314 0.746649 0.730509 1.03797 0.472159C1.32932 0.213809 1.69382 0.05256 2.08107 0.01081C2.46807 -0.03094 2.85857 0.0488852 3.19832 0.23916L11.9483 8.98911C12.2996 9.34086 12.4968 9.81736 12.4968 10.3141C12.4968 10.8111 12.2996 11.2876 11.9483 11.6391L3.19832 20.2391C3.03157 20.4281 2.82807 20.5809 2.60032 20.6884C2.37257 20.7959 2.12507 20.8556 1.87332 20.8641Z" fill="#666666"/>
</svg>

`;