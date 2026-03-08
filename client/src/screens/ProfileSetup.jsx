import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {Buffer} from 'buffer';
import Back from '../components/essentials/Back';
import {SvgXml} from 'react-native-svg';
import * as ImagePicker from 'react-native-image-picker';
import '../assets/fonts/Poppins-Regular.ttf';
const ProfileSetup = ({navigation}) => {
  const [error, setError] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(true);
  const [voicename, setVoiceName] = useState("");

  const handleConfirm = async () => {
   
  };

  const handleSkip = () => {
    setImageUri(null);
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
        // console.log(uri);
      }
    });
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <Back navigationPath={'signup'} />
        <Text style={styles.logoText}>قصہ سناؤ</Text>
        <Text style={styles.headerText}>SETUP YOUR PROFILE</Text>
        {error ? (
          <View style={styles.errorContainer}>
            <Image
              source={require('../assets/warning.png')}
              style={styles.errorIcon}
            />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}
        <TouchableOpacity onPress={handleChooseImage}>
          {imageUri ? (
            <Image source={{uri: imageUri}} style={styles.profileImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={{paddingTop: 30}}>Select Image</Text>
              <SvgXml xml={imageSvg} style={styles.imagePicker} />
            </View>
          )}
        </TouchableOpacity>
        <View style={styles.inputContainer}>
          <View style={{position: 'relative'}}>
            <Text
              style={{
                color: 'black',
                fontWeight: 'bold',
                backgroundColor: 'white',
                position: 'absolute',
                top: -9,
                left: 20,
                zIndex: 1000,
                paddingHorizontal: 10,
              }}>
              Voice Name
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter voice person name"
              keyboardType="default"
              value={voicename}
              onChangeText={setVoiceName}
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
                    }}>
                    Setting up your profile....
                  </Text>
                </View>
              ) : (
                'CONFIRM'
              )}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkip}
            disabled={false}>
            <Text style={styles.skipText}>SKIP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const {height} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  logoText: {
    fontSize: 35,
    color: 'black',
    marginTop: 25,
    fontFamily: 'NotoNastaliqUrdu-Regular',
  },
  headerText: {
    fontWeight: 'medium',
    fontSize: 18,
    marginBottom: 20,
    color: 'black',
    fontFamily: 'Poppins',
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
  recordingContent: {
    color: 'black',
    fontSize: 13,
    paddingHorizontal: 30,
    marginTop: 16,
    fontFamily: 'NotoNastaliqUrdu-Bold',
  },
  recordingContainer: {
    marginTop: 10,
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
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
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
});

export default ProfileSetup;

const recordingSvg = `
<svg width="71" height="71" viewBox="0 0 71 71" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_864_5272)">
<path d="M67 32.5C67 49.897 52.897 64 35.5 64C18.103 64 4 49.897 4 32.5C4 15.103 18.103 1 35.5 1C52.897 1 67 15.103 67 32.5Z" fill="#FF6007"/>
<path d="M44.8444 33.843C45.0253 33.8721 45.1994 33.9416 45.3568 34.0475C45.5141 34.1533 45.6516 34.2934 45.7613 34.4598C45.871 34.6263 45.9508 34.8157 45.9962 35.0173C46.0415 35.2189 46.0516 35.4287 46.0256 35.6347C45.6773 38.3792 44.5479 40.9176 42.8107 42.8606C41.0735 44.8036 38.8246 46.0438 36.4089 46.3908V48.0717C36.4089 48.4915 36.2625 48.894 36.0018 49.1908C35.7412 49.4877 35.3877 49.6544 35.0192 49.6544C34.6506 49.6544 34.2971 49.4877 34.0365 49.1908C33.7759 48.894 33.6295 48.4915 33.6295 48.0717V46.3908C31.2141 46.0432 28.9656 44.8028 27.2287 42.8599C25.4918 40.917 24.3626 38.3788 24.0141 35.6347C23.9617 35.2191 24.0565 34.7969 24.2775 34.4609C24.4985 34.1249 24.8277 33.9026 25.1926 33.843C25.5574 33.7834 25.9282 33.8913 26.2232 34.143C26.5182 34.3947 26.7134 34.7696 26.7657 35.1852C27.0531 37.4447 28.0455 39.5106 29.5613 41.0048C31.077 42.4989 33.0145 43.3213 35.0192 43.3213C37.0238 43.3213 38.9614 42.4989 40.4771 41.0048C41.9928 39.5106 42.9852 37.4447 43.2726 35.1852C43.2985 34.9794 43.3598 34.7814 43.4528 34.6026C43.5459 34.4238 43.669 34.2676 43.8151 34.143C43.9612 34.0183 44.1274 33.9277 44.3042 33.8762C44.4811 33.8248 44.6637 33.8135 44.8444 33.843ZM35.0192 18C36.862 18 38.6294 18.8338 39.9325 20.3178C41.2356 21.8019 41.9677 23.8148 41.9677 25.9136V33.8272C41.9677 35.926 41.2356 37.9389 39.9325 39.423C38.6294 40.9071 36.862 41.7408 35.0192 41.7408C33.1763 41.7408 31.4089 40.9071 30.1058 39.423C28.8027 37.9389 28.0706 35.926 28.0706 33.8272V25.9136C28.0706 23.8148 28.8027 21.8019 30.1058 20.3178C31.4089 18.8338 33.1763 18 35.0192 18Z" fill="white"/>
</g>
<defs>
<filter id="filter0_d_864_5272" x="0" y="0" width="71" height="71" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="3"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_864_5272"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_864_5272" result="shape"/>
</filter>
</defs>
</svg>


`;

const imageSvg = `
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="16" cy="16" r="15" fill="white" stroke="black" stroke-width="2"/>
<rect width="18" height="18" transform="translate(7 7)" fill="white"/>
<path d="M24.4011 11.1237C24.0418 10.7473 23.5456 10.5249 22.981 10.5249H20.1407V10.4906C20.1407 10.0629 19.9696 9.65225 19.6787 9.37848C19.3878 9.08761 18.9943 8.9165 18.5665 8.9165H13.4335C12.9886 8.9165 12.5951 9.08761 12.3042 9.37848C12.0133 9.66936 11.8422 10.0629 11.8422 10.4906V10.5249H9.01901C8.45437 10.5249 7.95817 10.7473 7.59886 11.1237C7.23954 11.483 7 11.9964 7 12.5439V21.0648C7 21.6294 7.22243 22.1256 7.59886 22.4849C7.95817 22.8443 8.47148 23.0838 9.01901 23.0838H22.981C23.5456 23.0838 24.0418 22.8614 24.4011 22.4849C24.7605 22.1256 25 21.6123 25 21.0648V12.5439C25 11.9792 24.7776 11.483 24.4011 11.1237ZM24.1103 21.0648H24.0932C24.0932 21.3728 23.9734 21.6465 23.7681 21.8519C23.5627 22.0572 23.289 22.177 22.981 22.177H9.01901C8.71103 22.177 8.43726 22.0572 8.23194 21.8519C8.02662 21.6465 7.90684 21.3728 7.90684 21.0648V12.5439C7.90684 12.2359 8.02662 11.9621 8.23194 11.7568C8.43726 11.5515 8.71103 11.4317 9.01901 11.4317H12.3213C12.5779 11.4317 12.7833 11.2264 12.7833 10.9697V10.4735C12.7833 10.2853 12.8517 10.1142 12.9715 9.99445C13.0913 9.87468 13.2624 9.80624 13.4506 9.80624H18.5665C18.7548 9.80624 18.9259 9.87468 19.0456 9.99445C19.1654 10.1142 19.2338 10.2853 19.2338 10.4735V10.9697C19.2338 11.2264 19.4392 11.4317 19.6958 11.4317H22.9981C23.3061 11.4317 23.5798 11.5515 23.7852 11.7568C23.9905 11.9621 24.1103 12.2359 24.1103 12.5439V21.0648Z" fill="black"/>
<path d="M16.0001 12.5952C14.8366 12.5952 13.7758 13.0743 13.023 13.8272C12.253 14.5971 11.791 15.6408 11.791 16.8043C11.791 17.9678 12.2701 19.0287 13.023 19.7815C13.7929 20.5515 14.8366 21.0135 16.0001 21.0135C17.1636 21.0135 18.2245 20.5344 18.9773 19.7815C19.7473 19.0116 20.2093 17.9678 20.2093 16.8043C20.2093 15.6408 19.7302 14.58 18.9773 13.8272C18.2245 13.0743 17.1636 12.5952 16.0001 12.5952ZM18.3271 19.1484C17.7283 19.7302 16.907 20.1066 16.0001 20.1066C15.0933 20.1066 14.272 19.7302 13.6731 19.1484C13.0743 18.5496 12.715 17.7283 12.715 16.8215C12.715 15.9146 13.0914 15.0933 13.6731 14.4945C14.272 13.8956 15.0933 13.5363 16.0001 13.5363C16.907 13.5363 17.7283 13.9127 18.3271 14.4945C18.926 15.0933 19.2853 15.9146 19.2853 16.8215C19.3024 17.7283 18.926 18.5496 18.3271 19.1484Z" fill="black"/>
<path d="M22.0913 14.2549C22.5544 14.2549 22.9297 13.8796 22.9297 13.4165C22.9297 12.9535 22.5544 12.5781 22.0913 12.5781C21.6283 12.5781 21.2529 12.9535 21.2529 13.4165C21.2529 13.8796 21.6283 14.2549 22.0913 14.2549Z" fill="black"/>
</svg>

`;

const voicewave = `<svg width="311" height="133" viewBox="0 0 211 33" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M41.6165 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M46.9602 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M30.9285 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M52.3042 10.3125V22.6875" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M36.2725 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M67.5259 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M72.8701 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M56.8381 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M78.2139 10.3125V22.6875" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M62.1821 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M93.436 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M98.7798 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M82.748 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M104.124 10.3125V22.6875" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M88.0918 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M118.482 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M123.826 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M107.794 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M129.169 10.3125V22.6875" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M113.138 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M144.392 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M149.736 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M133.704 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M155.08 10.3125V22.6875" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M139.048 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M170.302 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M175.646 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M159.614 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M180.989 10.3125V22.6875" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M164.958 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M196.211 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M201.555 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M185.523 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M190.867 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M14.843 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M20.1868 2.75V30.25" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M4.15503 7.5625V25.4375" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M25.5308 10.3125V22.6875" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
<path d="M9.49902 12.375V20.625" stroke="#135758" stroke-width="2.75" stroke-linecap="round"/>
</svg>
`;

const play = `<svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.7646 7.65576L7.59381 0.671569C6.16358 -0.222646 4.40175 -0.223935 2.97041 0.668186C1.53907 1.56031 0.655077 3.21069 0.650635 4.9991V19.0009C0.655077 20.7893 1.53907 22.4397 2.97041 23.3318C4.40175 24.2239 6.16358 24.2226 7.59381 23.3284L18.7646 16.3442C20.1996 15.4497 21.0841 13.7931 21.0841 12C21.0841 10.2069 20.1996 8.55033 18.7646 7.65576Z" fill="#FF6007"/>
</svg>
`;

const repeat = `<svg width="26" height="30" viewBox="0 0 26 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.247 3.86422L15.3553 2.75589C15.7569 2.32494 15.7451 1.65337 15.3285 1.23686C14.912 0.820339 14.2405 0.80849 13.8095 1.21006L10.8928 4.12672C10.4663 4.55375 10.4663 5.24553 10.8928 5.67256L13.8095 8.58922C14.2365 9.01572 14.9283 9.01572 15.3553 8.58922C15.7818 8.1622 15.7818 7.47041 15.3553 7.04339L14.3928 6.08089C19.3036 6.68918 23.1307 10.6306 23.5941 15.5572C24.0575 20.4837 21.0327 25.0697 16.3215 26.5832C11.6103 28.0966 6.48054 26.1302 3.98812 21.8555C1.49571 17.5807 2.31133 12.1478 5.94909 8.79339C6.30161 8.37422 6.28974 7.75893 5.92132 7.35367C5.5529 6.9484 4.94152 6.87812 4.49075 7.18922C0.0547716 11.2752 -0.914836 17.9089 2.16612 23.0936C5.24708 28.2782 11.5372 30.5979 17.2467 28.655C22.9562 26.7121 26.5257 21.0372 25.8047 15.0494C25.0838 9.06164 20.2691 4.39629 14.2616 3.86422H14.247Z" fill="#FF6007"/>
</svg>
`;

const pause = `<svg width="28" height="43" viewBox="0 0 28 43" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4 4V39M24 4V39" stroke="#FF6007" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
