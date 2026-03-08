import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import SplashScreenComponent from './src/screens/Splash';
import {StyleSheet, useColorScheme} from 'react-native';
import Login from './src/screens/Login';
import Signup from './src/screens/Signup';
import Success from './src/screens/Success';
import Onboarding from './src/screens/Onboarding';
import ProfileSetup from './src/screens/ProfileSetup';
import ForgetPassword from './src/screens/ForgetPassword';
import Otp from './src/screens/Otp';
import NewPassword from './src/screens/NewPassword';
import CreateStory from './src/screens/CreateStory';
import AddStory from './src/screens/AddStory';
import AddVoice from './src/screens/AddVoice';
import Loading from './src/screens/Loading';
import Home from './src/screens/Home';
import Browse from './src/screens/Browse';
import Voices from './src/screens/Voices';
import Profile from './src/screens/Profile';
import Settings from './src/screens/Settings';
import EditProfile from './src/screens/EditProfile';
import ChangePassword from './src/screens/ChangePassword';
import Story from './src/screens/Story';
import BrowseStorySelection from './src/screens/BrowseStorySelection';
import StoryRead from './src/screens/StoryRead';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ViewStory from './src/screens/ViewStory';
import { LogBox } from 'react-native';
import SharedStories from './src/screens/SharedStories';
LogBox.ignoreLogs(['Warning: ...']); 
LogBox.ignoreAllLogs();

function App(){
  const [initialRoute, setInitialRoute] = useState('');
  const isDarkMode = useColorScheme() === 'dark';
  const Stack = createNativeStackNavigator();
  // console.log(api);
  console.disableYellowBox = true;
  useEffect(() => { 
    const checkUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        // console.log("USERSDATA:",userData);
        const parsedUserData = JSON.parse(userData);
        if (parsedUserData) {
          // console.log('User data found. Redirecting to Home');
          setInitialRoute('profile');
        }
        else{
          // console.log('No user data found. Redirecting to Welcome');
          setInitialRoute('splash');
        }
      } catch (error) {
        console.error('Error checking user data:', error);
      }
    };

    const removeItemFromStorage = async () => {
      try {
        await AsyncStorage.removeItem('userData');
        console.log(`Item with key removed successfully!`);
      } catch (error) {
        console.error('Error removing item from AsyncStorage:', error);
      }
    };

    // removeItemFromStorage();
    checkUserData();
  }, []);

  console.log("Initial Route:", initialRoute);

  return (
      <NavigationContainer>
        {
          initialRoute? <Stack.Navigator initialRouteName={initialRoute}>
          <Stack.Screen
            options={{headerShown: false}}
            name="splash"
            component={SplashScreenComponent}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="onboarding"
            component={Onboarding}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="login"
            component={Login}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="signup"
            component={Signup}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="profileSetup"
            component={ProfileSetup}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="success"
            component={Success}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="forget"
            component={ForgetPassword}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="otp"
            component={Otp}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="newpassword"
            component={NewPassword}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="createstory"
            component={CreateStory}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="addStory"
            component={AddStory}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="addVoice"
            component={AddVoice}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="loading"
            component={Loading}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="home"
            component={Home}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="browse"
            component={Browse}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="voices"
            component={Voices}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="profile"
            component={Profile}
          />
           <Stack.Screen
            options={{headerShown: false}}
            name="settings"
            component={Settings}
          />
           <Stack.Screen
            options={{headerShown: false}}
            name="editprofile"
            component={EditProfile}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="changepassword"
            component={ChangePassword}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="sharedstories"
            component={SharedStories}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="story"
            component={Story}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="browseSelection"
            component={BrowseStorySelection}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="storyread"
            component={StoryRead}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="viewstory"
            component={ViewStory}
          />
        </Stack.Navigator>:''
        }
      </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
