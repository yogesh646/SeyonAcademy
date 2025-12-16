import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import API from '../api/api';
import { useFocusEffect } from '@react-navigation/native';
export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [mailError, setMailError] = useState('');
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{5,})/;
  const API_URL = 'http://192.168.29.121:5000/api';
  const isValidMail = raw => {
    if (!raw) return false;
    const value = raw.trim().toLowerCase();
    const re = /^[a-z0-9._%+-]+@gmail\.com$/;
    return re.test(value);
  };
  const isValidPassword = raw => {
    if (!raw) return false;
    return passwordRegex.test(raw.trim());
  };
  async function handleSignIn() {
    if (!email) {
      setMailError('Email is required.');
      return;
    }
    if (!password) {
      setPasswordError('Password is required.');
      return;
    }
    if (!isValidMail(email)) {
      setMailError('Please enter a valid Gmail address (example@gmail.com).');
      return;
    }
    if (!isValidPassword(password)) {
      setPasswordError(
        'Password must contain:\n• At least 1 uppercase letter\n• At least 1 special character\n• Minimum 5 characters',
      );
    }
    setMailError('');
    setPasswordError('');
    try {
      // const res = await API.post(`/api/auth/signin`, {
      const res = await axios.post(`${API_URL}/auth/signin`, {
        email,
        password,
      });
      const { token, user } = res.data;
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      Alert.alert('Welcome to Seyon Academy !!', 'Logged in.');
      navigation.navigate('HomeStack');
    } catch (err) {
      console.error(err?.response?.data || err.message);
      Alert.alert('Sign in failed', err?.response?.data?.message || 'Error');
    }
  }
  const handlepress = () => {
    // navigation.navigate("Login");
    setEmail('blee44921@gmail.com');
    setPassword('Yogesh@12345');
  };
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      {/* <Text style={{ fontSize: 24, marginBottom: 20 }}>Sign In</Text> */}
      <TextInput
        placeholder="Mail"
        value={email}
        onChangeText={t => {
          setEmail(t);
          if (mailError) setMailError('');
        }}
        style={{
          borderWidth: 1.5,
          marginBottom: 10,
          padding: 8,
          fontSize: 18,
          borderRadius: 5,
        }}
      />
      {mailError ? <Text style={styles.mailError}>{mailError}</Text> : null}
      <TextInput
        placeholder="Password"
        secureTextEntry={true}
        value={password}
        onChangeText={t => {
          setPassword(t);
          if (passwordError) setPasswordError('');
        }}
        style={{
          borderWidth: 1.5,
          marginBottom: 10,
          padding: 8,
          fontSize: 18,
          borderRadius: 5,
        }}
      />
      {passwordError ? (
        <Text style={styles.mailError}>{passwordError}</Text>
      ) : null}
      <View style={{ flex: 1 }}>
        <TouchableOpacity onPress={handleSignIn} style={styles.buttonText}>
          <Text style={styles.buttonInnerText}>Sign In</Text>
        </TouchableOpacity>
        <Text onPress={handlepress}>set</Text>
      </View>
      {/* <Button title="Sign In" onPress={handleSignIn} /> */}
      {/* <View style={{ flex: 1 }}> */}
      <View style={{ alignContent: 'center', alignItems: 'center' }}>
        <Text>Need Help</Text>
      </View>
      <TouchableOpacity
        style={styles.buttonTransparent}
        onPress={() => navigation.navigate('Register')}
        activeOpacity={1}
      >
        <Text style={styles.buttonTexts}>Create Account ?</Text>
      </TouchableOpacity>
      {/* </View> */}
    </View>
  );
}
const styles = StyleSheet.create({
  addStudentText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  mailError: { fontSize: 12, color: '#cc0000', marginBottom: 8 },
  passworderror: { fontSize: 12, color: '#cc0000', marginBottom: 8 },
  buttonTransparent: {
    width: 140,
    alignSelf: 'center',
    borderRadius: 10,
    backgroundColor: 'transparent', // truly transparent background
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 0,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  },
  buttonText: {
    backgroundColor: '#066e03',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonTexts: {
    color: '#066e03', // text color (change as needed)
    fontSize: 16,
    fontWeight: '600',
  },
  buttonInnerText: {
    fontFamily: 'FiraSans_700Bold',
    fontSize: 16,
    color: '#fff',
  },
});
