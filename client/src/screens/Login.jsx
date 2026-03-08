import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import validateEmail from '../components/validations/ValidateEmail';
import { useFonts } from 'expo-font';
import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation }) => {

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'NotoNastaliqUrdu': require('../assets/fonts/NotoNastaliqUrdu.ttf')
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      console.log(fontsLoaded, fontError)
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // navigation.reset({
    //   index: 0,
    //   routes: [{name: 'login'}],
    // });
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        setError('');
        setEmail('');
        setPassword('');
      };
    }, []),
  );

  const handleLogin = async () => {
    if (!password.length === 0 || !email.length === 0 || !password || !email) {
      setError('Please fill all fields.');
    } else if (!validateEmail(email)) {
      setError('Incorrect email format. Please try again.');
    } else if (password.length < 8) {
      setError('Password length should be greater than 8.');
    } else {
      try {
        setLoading(true);
        setError('');
        const res = await fetch(
          process.env.EXPO_PUBLIC_NODEAPI + '/login',
          {
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
            body: JSON.stringify({
              email: email,
              password: password,
            }),
          },
        );

        const data = await res.json();
        console.log(data);
        if (data.error) {
          setError(data.error);
        } else {
          const { _id, fullname, username, email, imageUrl } = data.data;
          const userData = {
            _id, fullname, username, email, imageUrl
          }
          console.log("USER", userData);
          const userDataJSON = JSON.stringify(userData);
          console.log("USERJSON", userDataJSON);
          await AsyncStorage.setItem('userData', userDataJSON);
          console.log("SAVED");
          navigation.navigate('home');
        }
      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    }
  };

  const handleForget = () => {
    navigation.navigate('forget');
  };

  const handleSignUp = () => {
    navigation.navigate('signup');
  };

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <Image
        source={require('../assets/Login-Page.png')}
        style={styles.topImage}
      />
      <Text style={styles.logoText}>قصہ سناؤ</Text>
      <Text style={styles.headerText}>LOGIN TO YOUR ACCOUNT</Text>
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
            Password
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>
      </View>
      {/* <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      /> */}
      <TouchableOpacity
        onPress={handleForget}
        style={styles.forgotPasswordLink}>
        <Text style={styles.forgotPasswordText}>Forgot password?</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
        <Text style={styles.signInButtonText}>
          {loading ? (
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
                  fontFamily: "Poppins-Regular"
                }}>
                Signing in....
              </Text>
            </View>
          ) : (
            'SIGN IN'
          )}
        </Text>
      </TouchableOpacity>

      <View style={styles.signUpContainer}>
        <Text style={styles.signUpPrefix}>Don't have an account? </Text>
        <TouchableOpacity onPress={handleSignUp}>
          <Text style={styles.signUpText}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'white',
  },
  headerText: {
    fontSize: 18,
    marginBottom: 20,
    color: 'black',
    fontFamily: 'Poppins-Regular',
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
    fontFamily: 'Times New Roman',
  },
  signInButtonText: {
    color: '#ECB607',
    fontFamily: "Poppins-Regular",
    fontSize: 16,
  },
  forgotPasswordLink: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: '#FF6007',
    textDecorationLine: 'underline',
    fontFamily: 'Poppins-Regular'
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
  logoText: {
    fontSize: 30,
    color: 'black',
    marginBottom: 5,
    marginTop: 0,
    fontFamily: 'NotoNastaliqUrdu',
  },
  topImage: {
    width: '50%',
    aspectRatio: 1,
    resizeMode: 'contain',
    marginTop: 20,
  },
  signUpContainer: {
    flexDirection: 'row',
    marginTop: 60,
    justifyContent: 'center',
    bottom: 20,
    position: 'relative',
  },
  inputContainer: {
    width: '100%',
    // paddingHorizontal: 8,
    marginTop: 20,
  },
  signUpPrefix: {
    color: 'grey',
    fontSize: 15,
    fontFamily: 'Poppins-Regular'
  },
  signUpText: {
    color: '#FF6007',
    textDecorationLine: 'none',
    fontSize: 15,
    fontFamily: 'Poppins-Regular'
  },
});

export default Login;
