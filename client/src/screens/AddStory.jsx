import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import Back from '../components/essentials/Back';
import {SvgXml} from 'react-native-svg';
import * as DocumentPicker from 'expo-document-picker';
import NavBar from '../components/Navbar';
import { useFonts } from 'expo-font';
import { useCallback } from 'react';

const AddStory = ({navigation}) => {

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'NotoNastaliqUrdu' : require('../assets/fonts/NotoNastaliqUrdu.ttf')
  });
  const [storyname, setStoryName] = useState('');
  const [story, setStory] = useState('');
  const [pdfUri, setPdfUri] = useState(null);
  const [error, setError] = useState('');
  const [pdfName, setPdfName] = useState('');

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      console.log(fontsLoaded, fontError)
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const handlePDFPick = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
      });

      if (result) {
        console.log(result);
        setPdfUri(result.assets[0].uri);
        setPdfName(result.assets[0].name);
      } else {
        setError('Pdf not uploaded. Try Again!');
      }

    } catch (err) {
        setError('Error while fetching pdf');
    }
  };

  const handleNext = () => {
    setError('');
    if (!storyname) {
      setError('Story name is missing');
    } else if (!story && !pdfUri) {
      setError('Please enter story or pdf');
    } else {
      navigation.navigate('addVoice', {
        storyname: storyname,
        story: story,
        pdfUri: pdfUri,
      });
    }
  };

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingBottom:120}}>
        <View style={styles.header}>
          <Back navigationPath={'createstory'} />
          <Text style={styles.title}>ADD STORY</Text>
          
        </View>

        <View style={styles.createimgContainer}>
          <SvgXml
            style={styles.createimg}
            xml={svgCreate}
            width={180}
            height={180}
          />
        </View>
        <View
          style={{
            alignItems: 'flex-start',
            paddingHorizontal: 25,
            marginTop: 160,
          }}>
          <SvgXml xml={no1Svg} style={styles.iconMain} />
          <Text style={styles.titleMain}>Write Your Own Story or Upload</Text>
          {error ? (
            <View style={styles.errorContainer}>
              <Image
                source={require('../assets/warning.png')}
                style={styles.errorIcon}
              />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
          <Text style={styles.label}>Story Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter story name in roman ‘Aab e hayaat’"
            keyboardType="default"
            value={storyname}
            onChangeText={setStoryName}
          />
          <Text style={styles.label}>Write Story</Text>
          <View
            style={{
              width: '100%',
              flexDirection: 'column',
            }}>
            <View>
              <TextInput
                style={[styles.input, {marginBottom: 0, fontFamily:'NotoNastaliqUrdu'}]}
                placeholder=" میرے دل میں ایک خواب ہے، جو میں ہر روز دیکھتا..."
                keyboardType="default"
                value={story}
                onChangeText={setStory}
              />
            </View>
            <View>
              <View
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    marginVertical: 5,
                    fontWeight: '700',
                    color: 'gray',
                    fontSize: 15,
                  }}>
                  or
                </Text>
              </View>
              <TouchableOpacity
                onPress={handlePDFPick}
                style={{
                  width: '100%',
                  borderWidth: 1,
                  borderColor: '#ccc',
                  borderRadius: 8,
                  paddingHorizontal: 15,
                  paddingVertical: 12,
                  marginBottom: 10,
                  justifyContent: 'center',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <SvgXml xml={uploadSvg} style={{}} width={29} height={29} />
                <Text style={{fontFamily:'Poppins-Regular'}}>{pdfUri ? pdfName : 'Upload story pdf'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={{marginHorizontal: 20}}>
          <TouchableOpacity style={styles.forgetButton} onPress={handleNext}>
            <Text style={styles.forgetButtonText}>NEXT</Text>
          </TouchableOpacity>
        </View>
        </View>
      
     
      </ScrollView>
      <NavBar />
    </View>
  );
};

export default AddStory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    height:'100%'
    // marginBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    marginTop:20
  },
  icon: {
    width: 23,
    height: 23,
    marginLeft: 'auto',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    justifyContent: 'center',
    width: '100%',
  },
  errorIcon: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    fontFamily:'Poppins-Regular'
  },
  title: {
    fontSize: 20,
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
    fontFamily: 'Poppins-Regular',
    marginBottom: 10,
    color: 'black',
    width: '68%',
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
    marginTop: 15,
    fontFamily: 'Poppins-Regular',
  },
  forgetButtonText: {
    color: '#ECB607',
    fontFamily:'Poppins-Regular',
    fontSize: 16,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
    fontFamily:'Poppins-Regular'
  },
  label: {
    marginTop: 10,
    fontSize: 16,
    fontFamily:'Poppins-Regular',
    marginBottom: 5,
    color: '#333333',
  },
});

const uploadSvg = `
<svg width="29" height="36" viewBox="0 0 29 36" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<rect width="29" height="36" fill="url(#pattern0_1119_1592)"/>
<defs>
<pattern id="pattern0_1119_1592" patternContentUnits="objectBoundingBox" width="1" height="1">
<use xlink:href="#image0_1119_1592" transform="matrix(0.0258621 0 0 0.0208333 -0.12069 0)"/>
</pattern>
<image id="image0_1119_1592" width="48" height="48" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAACPUlEQVR4nO2ZO2gVQRSGvyDBB+ILjJqkErGzUrAxSWOVKBiRWCRCOitfoN5CQSQpU2lamzRB0UIRLDRREcQiVUSChRY2WlioEdQUGRn4F4bl3k3u7szcKPPDgd0zwznz7Tx2dhaSkpJWq2PADPATMCXtM3AL2EpkjVdodD17C3TEfPI26W/gMrCnZJx1rYKYVULb+KpyGx8NYlHJdnsE2AnM63qhQq82ldR3rGgQoQCsokCEBIgCERogOIRPgO+K1V2nrCPU6uQT4IFiPY4JYTwC7Ae+NvHGfrPWAKy6gLvOcDIF9mwtAkSXSQDl9Er2z/aA8ZU3AZSUST3wvw6hTcB5oCa7APQ65RuBc075JeA4sD73eXnWqZNZXwyA0w3emtNAG3CiQfkn4KBiHG5Q53kMgDO6nwS2AweAd/L1A0O6ngL2AoeAOw7EBqBH909UJ7P2mAATju+qfNcdgNu5OK/lP+kA3G8ibzCANm3OrG+0AOCmA9njbJlrsou5g4PgAO+1v8+GzwdgcwHANflvOAAmZ6MxAb4Ac8AL9Yb9LKQA4KH8ww7AI80ja1tWyBt0DrjKA7RryVwGvgHbWj0HRlYAOKVy+8HyEVjS/S9gUHWOtBJgH/ASONqg/i4tofdk05rAdpnMtAN4quEUHSCWTAKQUg+UlElDSPqhJxH0DL/O2VG2FFfWjIJdIZ5qymlzV9aA84/M7jo7CadONf6PctrcXjS2imNA3zaGZw2oS7N/ZiFsUTm8PfmkJIr1F3GfhVZtl0BUAAAAAElFTkSuQmCC"/>
</defs>
</svg>

`;

const imageSvg = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 17.8476C17.6392 17.8476 20.2481 17.1242 20.5 14.2205C20.5 11.3188 18.6812 11.5054 18.6812 7.94511C18.6812 5.16414 16.0452 2 12 2C7.95477 2 5.31885 5.16414 5.31885 7.94511C5.31885 11.5054 3.5 11.3188 3.5 14.2205C3.75295 17.1352 6.36177 17.8476 12 17.8476Z" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14.3889 20.8572C13.0247 22.3719 10.8967 22.3899 9.51953 20.8572" stroke="#666666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
const no1Svg = `
<svg width="54" height="48" viewBox="0 0 54 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_1141_1891)">
<ellipse cx="27" cy="20" rx="23" ry="20" fill="#FADF8F"/>
</g>
<path d="M22.648 15.296V11.48H29.296V29H25.024V15.296H22.648Z" fill="black"/>
<defs>
<filter id="filter0_d_1141_1891" x="0" y="0" width="54" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1141_1891"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1141_1891" result="shape"/>
</filter>
</defs>
</svg>
`;
const svgCreate = `
<svg width="203" height="194" viewBox="0 0 203 194" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M143.28 84.4366C145.881 88.9368 135.815 94.7486 130.238 89.1607C124.202 83.0823 140.496 79.6379 143.28 84.4366Z" fill="#FADF8F"/>
<path d="M194.679 122.358C193.804 117.73 193.73 117.026 197.985 119.692C204.682 116.952 198.763 121.046 202.613 125.397C199.2 126.08 198.987 125.899 197.078 129.055C194.092 124.48 195.959 126.848 191.341 124.79C191.032 123.872 194.402 123.105 194.679 122.358Z" fill="#FADF8F"/>
<path d="M26.0089 122.709C24.068 117.377 23.5135 114.541 31.9806 117.985C35.6277 115.149 37.5258 114.061 37.7498 120.513C43.0817 123.712 42.4419 124.97 37.1739 126.271C36.1928 135.154 32.7058 133.448 30.2531 128.137C23.5455 129.737 21.3274 129.577 26.0089 122.709Z" fill="#FADF8F"/>
<path d="M89.1173 76.3212C89.1173 70.4241 99.7812 75.3508 98.8641 79.4137C97.7977 84.2765 89.1173 82.0051 89.1173 76.3212Z" fill="#FADF8F"/>
<path d="M160.106 167.167C160.863 160.459 161.951 161.835 165.683 165.802C171.581 165.375 170.834 166.484 167.944 170.419C167.944 171.966 170.077 174.024 169.011 174.994C163.967 174.162 164.83 174.237 160.479 177.287C158.027 171.432 162.196 174.258 155.361 169.822C155.403 168.521 159.52 168.127 160.106 167.167Z" fill="#FADF8F"/>
<path d="M166.91 30.8936C177.414 36.3855 184.708 48.7236 179.973 71.4163C177.243 84.4902 196.747 105.711 171.442 110.787C172.754 104.474 172.914 90.9738 158.261 88.8304C155.382 90.9632 154.252 95.4633 150.733 95.1541C169.011 57.8305 121.311 57.2014 113.985 36.3109C103.748 56.5722 72.0442 36.0016 86.0885 82.5494C39.4554 24.602 124.766 -33.8147 166.91 30.8936ZM132.551 37.3559C132.913 39.7553 135.75 40.811 139.781 41.9307C143.823 50.4618 147.939 50.3658 150.381 42.176C159.616 43.509 160.938 37.9105 153.324 32.024C155.404 25.743 151.725 23.5569 145.806 26.2762C140.133 22.4052 136.294 24.538 137.712 30.9043C133.767 33.4956 132.231 35.3938 132.551 37.3559Z" fill="#F4B77D"/>
<path d="M35.7771 170.1C43.2418 171.166 38.9763 170.846 44.6495 168.105C45.5239 168.457 45.2467 172.531 45.7905 173.032C51.4743 174.813 49.4909 175.997 45.6305 177.778C45.7159 184.528 43.2738 182.832 40.8851 178.449C39.7654 178.108 35.8305 180.177 35.1586 179.089C37.3234 171.88 38.1125 178.204 35.7771 170.1Z" fill="#FADF8F"/>
<path d="M82.4311 179.218C82.9003 178.066 81.258 173.982 83.1029 173.619C92.4338 180.753 96.2621 169.418 93.6921 181.777C98.2989 187.813 98.043 187.685 90.7915 187.866C89.5865 188.751 88.2642 193.529 86.2594 193.049C82.6763 181.83 85.3636 188.197 76.8752 183.334C76.9072 181.692 81.7486 180.849 82.4311 179.218Z" fill="#FADF8F"/>
<path d="M140.24 33.0048C141.882 31.9384 140.144 28.8672 140.656 27.4062C141.029 27.4062 142.127 27.6942 144.921 29.3471C145.129 29.4736 145.364 29.5492 145.607 29.5677C145.85 29.5862 146.093 29.5472 146.318 29.4537C149.901 27.9608 150.712 28.27 150.797 28.27C150.882 28.27 151 29.0058 150.04 32.1197C149.948 32.4205 149.948 32.7421 150.042 33.0426C150.135 33.3431 150.316 33.6086 150.562 33.8046C155.19 37.4943 155.158 38.9339 155.158 38.9339C147.257 40.1922 149.752 35.7347 145.646 45.1296C144.846 45.2469 143.727 41.3013 141.274 39.0832C139.973 38.7313 136.017 37.6649 135.644 36.8544C135.654 36.8651 135.846 35.8627 140.24 33.0048Z" fill="#FADF8F"/>
<path d="M118.496 178.759C118.968 178.484 119.42 178.177 119.851 177.842C119.744 175.421 117.099 170.654 120.053 169.385C122.389 168.223 125.748 171.635 128.104 172.904C135.964 166.751 138.267 168.233 136.284 177.842C142.511 183.376 140.165 186.138 132.466 186.213C131.336 188.249 130.888 191.833 127.944 191.886C127.697 191.887 127.454 191.829 127.233 191.718C127.013 191.607 126.822 191.445 126.675 191.246C125.396 189.476 124.607 188.281 124.041 187.396C122.527 185.082 123.562 186.458 116.577 184.474C116.312 184.392 116.074 184.241 115.887 184.037C115.699 183.833 115.569 183.583 115.51 183.312C114.966 180.955 117.089 179.633 118.496 178.759ZM122.346 182.619C125.726 182.928 126.249 185.381 128.254 188.079C130.685 181.595 130.781 183.643 136.486 182.64C135.619 181.513 134.637 180.48 133.554 179.558C132.487 178.663 133.554 176.956 133.874 172.712C126.974 177.394 129.128 177.17 121.855 172.552C123.082 177.458 124.329 179.271 119.285 181.968C120.672 182.31 121.642 182.491 122.346 182.619Z" fill="#001434"/>
<path d="M50.4611 150.19C49.6614 147.535 45.5024 142.405 48.4457 140.784C50.5784 139.345 54.4814 142.107 56.9767 142.832C64.9746 137.159 67.7259 138.278 66.7555 147.695C74.988 153.293 71.1917 155.82 63.5564 157.164C62.6926 159.713 62.9485 164.629 59.8347 164.991C59.6223 165.013 59.4079 164.991 59.2043 164.927C59.0008 164.863 58.8125 164.758 58.651 164.618C52.1887 159.116 56.7208 159.542 48.9788 159.361C48.2537 159.265 46.2809 159.542 45.7797 158.881C42.5485 155.426 49.0535 152.109 50.4611 150.19ZM49.0535 156.236C57.3073 156.236 55.3665 157.111 59.4828 161.184C60.9757 152.76 60.8371 155.01 67.9392 152.771C66.8056 151.625 65.5422 150.616 64.1748 149.763C63.9497 149.605 63.7694 149.392 63.6516 149.143C63.5338 148.894 63.4827 148.619 63.503 148.345C63.7276 146.416 63.7705 144.47 63.631 142.533C56.6142 145.732 59.4401 147.641 50.8344 143.685C54.6734 151.288 54.8973 150.616 48.563 156.215L49.0535 156.236Z" fill="#001434"/>
<path d="M182.18 137.713C186.915 133.448 189.272 135.847 188.578 141.915C190.295 142.981 193.473 143.813 192.791 146.319C192.108 148.825 189.314 148.366 187.459 148.686C187.011 150.329 187.203 153.123 184.462 153.293C184.208 153.305 183.954 153.252 183.725 153.14C183.496 153.029 183.298 152.861 183.151 152.653C181.508 150.35 180.837 149.23 179.034 149.369C178.213 149.188 176.283 149.529 175.547 148.526C174.097 146.234 176.528 144.773 177.573 143.376C175.355 138.556 176.944 135.868 182.18 137.713ZM184.313 148.868C184.505 146.394 186.264 145.391 188.578 145.434C184.505 143.728 185.582 142.576 185.507 139.036C184.857 139.281 183.375 141.414 182.052 140.902C181.332 140.653 180.599 140.442 179.855 140.273C180.069 140.976 180.463 142.011 180.762 142.832C181.178 144.122 180.058 145.317 179.248 146.191C181.839 146.479 182.479 146.522 184.27 148.868H184.313Z" fill="#001434"/>
<path d="M11.2821 117.751C13.0038 111.763 14.2237 105.642 14.9291 99.4516C21.8926 91.9123 14.172 118.839 14.2573 118.561C10.3437 133.117 9.52255 136.157 43.0497 146.98C43.4156 147.13 43.7115 147.412 43.8782 147.77C44.045 148.129 44.0702 148.537 43.9488 148.913C43.8275 149.289 43.5686 149.605 43.2239 149.799C42.8792 149.992 42.4742 150.048 42.09 149.956C7.11253 138.641 6.8246 134.301 11.2821 117.751Z" fill="#001434"/>
<path d="M0.457886 130.558C2.91057 120.779 6.65359 102.256 10.002 94.3006C16.4857 85.7695 28.9304 83.5088 38.1866 86.7719C45.2994 77.0784 56.8804 70.3495 66.4992 64.0899C45.4807 9.53357 129.736 -23.6417 165.534 20.368C180.219 35.852 203.508 32.9727 194.945 71.8212C192.247 89.8218 202.41 111.981 171.805 117.868C169.757 131.389 164.425 141.989 155.884 149.347C136.038 166.996 99.4398 160.982 92.7003 139.505C89.2238 137.798 87.1551 135.41 86.5366 132.36C79.4877 134.023 71.9057 134.802 71.9164 128.734C72.7055 124.693 80.7248 121.344 86.6965 119.563C85.6301 109.763 104.367 102.928 110.434 111.683C118.72 109.465 123.913 112.6 119.584 119.681C125.332 121.589 129.011 117.175 130.877 111.043C130.998 110.647 131.269 110.315 131.631 110.116C131.993 109.917 132.419 109.867 132.818 109.976C135.132 110.851 133.148 113.741 132.668 115.212C145.956 112.013 160.394 123.946 161.866 137.521C164.303 133.433 166.138 129.016 167.315 124.405C168.792 119.19 169.665 113.823 169.917 108.409C170.067 100.155 166.718 91.3467 157.824 90.3763C138.32 112.77 105.572 101.157 82.9428 83.1249C71.2126 93.6181 64.9849 103.791 64.3984 113.368C64.374 113.765 64.1996 114.138 63.9105 114.411C63.6214 114.684 63.2393 114.837 62.8415 114.839C58.8212 113.026 63.4813 104.25 64.8569 100.539C62.4896 95.271 55.2594 83.4768 46.0459 82.6023C44.2708 84.2456 42.6304 86.0286 41.1405 87.9342C48.9678 91.8905 53.4786 99.3126 53.0414 107.449C57.5629 111.715 57.6588 116.652 57.7548 123.093C56.7417 125.044 60.73 139.654 57.4349 139.249C57.0715 139.248 56.7197 139.121 56.4396 138.89C56.1595 138.658 55.9685 138.336 55.8993 137.98C51.943 123.189 61.0179 111.427 42.2495 104.922C33.9317 110.883 18.5011 108.068 22.1802 96.0388C19.8021 95.1324 13.937 92.9463 12.892 95.4736C10.3433 101.616 7.13347 115.671 5.21397 124.074C-2.83725 142.331 15.8778 144.922 40.3407 153.517C40.5508 153.523 40.7576 153.571 40.9492 153.657C41.1409 153.743 41.3137 153.866 41.4577 154.019C41.6018 154.172 41.7143 154.352 41.7889 154.549C41.8635 154.745 41.8986 154.954 41.8923 155.165C41.886 155.375 41.8384 155.581 41.7522 155.773C41.666 155.965 41.5429 156.137 41.3899 156.282C41.2369 156.426 41.057 156.538 40.8605 156.613C40.664 156.687 40.4548 156.722 40.2448 156.716C18.6504 150.147 -3.47708 143.077 0.457886 130.558ZM83.4227 123.978C77.1737 126.516 74.817 128.404 75.1049 129.577C76.1713 130.494 80.0103 130.888 85.6621 129.363C83.9772 127.977 82.7402 126.058 83.4227 123.978ZM89.821 118.486C95.5369 116.353 102.234 113.89 107 112.568C101.679 108.078 90.1516 112.898 89.789 118.486H89.821ZM117.91 114.647C115.777 112.12 99.2799 118.337 93.1375 120.598C100.709 122.016 108.355 124.98 116.182 119.254C118.102 116.311 118.155 114.946 117.91 114.647ZM129.725 119.723C128.252 121.449 126.238 122.625 124.011 123.059C121.783 123.493 119.475 123.159 117.462 122.112C105.732 130.974 91.5272 119.915 86.5366 124.575C85.6728 127.625 94.2785 130.408 96.2833 130.814C96.6677 130.876 97.0149 131.08 97.2573 131.385C97.4998 131.69 97.6201 132.074 97.5948 132.462C97.5695 132.851 97.4004 133.216 97.1205 133.487C96.8407 133.758 96.47 133.915 96.0807 133.927C93.8332 133.539 91.6555 132.821 89.6184 131.795C90.3436 134.994 93.5534 137.18 99.3545 138.428C99.725 138.515 100.051 138.735 100.272 139.045C100.492 139.356 100.592 139.736 100.553 140.114C100.514 140.493 100.338 140.845 100.059 141.103C99.7792 141.362 99.4152 141.51 99.0346 141.52C98.1531 141.384 97.2832 141.181 96.4326 140.912C105.881 159.659 140.666 163.84 159.051 141.541C159.829 126.921 142.767 112.514 129.725 119.713V119.723ZM168.979 93.5434C173.095 99.3339 173.682 108.014 172.487 114.583C199.264 109.145 188.814 87.7636 191.949 71.0214C198.347 47.0064 186.947 36.7371 176.305 32.3436C161.162 24.8789 160.309 14.311 141.21 6.99557C98.8746 -13.9482 38.6452 39.1791 79.5517 76.3107C66.5418 36.7691 95.9314 52.4343 113.143 32.8768C125.268 53.426 175.068 52.9675 159.424 87.4331C161.342 87.7672 163.175 88.4795 164.815 89.5285C166.456 90.5776 167.871 91.9423 168.979 93.5434ZM84.2438 80.1176C152.098 135.634 192.055 54.4497 124.532 54.0019C124.135 53.9918 123.757 53.8317 123.474 53.5537C123.19 53.2758 123.023 52.9007 123.005 52.5043C122.988 52.1078 123.121 51.7194 123.379 51.4174C123.636 51.1155 123.999 50.9225 124.393 50.8773C124.617 50.8773 127.592 50.7387 131.73 50.984C124.041 47.4009 116.641 43.4446 112.791 37.3556C109.411 41.4825 105.081 43.6899 100.656 45.2148C103.207 45.8609 105.703 46.7096 108.12 47.7528C108.506 47.9254 108.808 48.2442 108.959 48.6391C109.11 49.0341 109.098 49.4729 108.925 49.8589C108.753 50.245 108.434 50.5467 108.039 50.6977C107.644 50.8487 107.205 50.8366 106.819 50.6641C101.37 47.3796 85.8327 45.2042 80.7461 54.4604C78.3147 59.1952 79.4451 67.577 84.2438 80.1176ZM66.7551 97.1798C70.5379 91.2133 75.1642 85.8255 80.4902 81.184C75.4572 77.2422 71.2164 72.3827 67.9921 66.8625C61.7324 70.9147 55.1955 74.871 49.0424 79.9897C57.1043 82.2184 63.46 90.8775 66.7124 97.1692L66.7551 97.1798ZM26.8829 103.45C33.1106 109.07 43.9451 97.7663 44.6702 102.501C46.5167 103.232 48.3 104.113 50.0022 105.135C47.0163 81.0027 16.9549 92.0292 26.8403 103.439L26.8829 103.45ZM23.7371 93.3195C25.6655 91.0352 28.2135 89.3576 31.0738 88.4888C26.5265 88.232 22.0008 89.2829 18.0319 91.5173C19.9782 91.9667 21.8858 92.5693 23.7371 93.3195Z" fill="#001434"/>
<path d="M95.6542 51.9128C108.451 52.0407 113.783 71.9182 97.787 72.5473C83.2734 73.1125 79.6264 51.7315 95.6542 51.9128ZM103.236 67.4287C110.925 57.8312 88.808 48.8309 88.3068 60.8917C93.1908 61.5742 99.1733 64.4428 103.236 67.4287Z" fill="#001434"/>
<path d="M50.1196 137.468C46.6965 135.986 48.8079 129.353 48.1254 124.981C48.7866 120.715 46.3339 114.605 49.0105 113.613C53.2761 113.613 50.2475 132.19 51.6658 135.687C51.698 135.909 51.6821 136.135 51.6191 136.35C51.5561 136.564 51.4475 136.763 51.3007 136.932C51.1539 137.101 50.9725 137.237 50.7686 137.329C50.5648 137.422 50.3434 137.469 50.1196 137.468Z" fill="#001434"/>
<path d="M112.77 78.3907C115.554 80.2355 119.873 79.7876 121.493 77.4949C121.731 77.1569 122.093 76.9272 122.5 76.8562C122.907 76.7852 123.326 76.8788 123.664 77.1163C124.002 77.3539 124.231 77.716 124.302 78.123C124.373 78.53 124.28 78.9485 124.042 79.2864C118.369 87.3163 104.506 78.5186 112.77 78.3907Z" fill="#001434"/>
<path d="M119.84 68.6972C117.526 69.3157 117.825 64.6556 115.852 65.2528C112.845 65.5407 115.02 70.83 112.354 71.2459C107.673 69.8489 112.962 61.5631 115.362 62.1603C117.409 60.9766 123.53 66.3512 119.84 68.6972Z" fill="#001434"/>
<path d="M135.58 58.0115C150.338 58.2675 153.1 80.491 136.305 79.3393C122.186 78.3902 119.562 57.4144 135.58 58.0115ZM143.194 74.3486C151.639 64.0899 128.264 54.3858 127.731 67.3211C132.882 68.0889 139.227 71.2241 143.194 74.3486Z" fill="#001434"/>
</svg>

`;

const play = `<svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.7646 7.65576L7.59381 0.671569C6.16358 -0.222646 4.40175 -0.223935 2.97041 0.668186C1.53907 1.56031 0.655077 3.21069 0.650635 4.9991V19.0009C0.655077 20.7893 1.53907 22.4397 2.97041 23.3318C4.40175 24.2239 6.16358 24.2226 7.59381 23.3284L18.7646 16.3442C20.1996 15.4497 21.0841 13.7931 21.0841 12C21.0841 10.2069 20.1996 8.55033 18.7646 7.65576Z" fill="#FF6007"/>
</svg>
`;
