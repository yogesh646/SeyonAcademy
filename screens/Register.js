import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { api } from '../config';
import API from '../api/api';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Register({ navigation }) {
  const [names, setNames] = useState('');
  const [emails, setEmails] = useState('');
  const [passwords, setPasswords] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [nameError, setNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [register, setRegister] = useState([]);
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{5,})/;
  const API_URL = 'http://192.168.29.121:5000/api';
  const isFocused = useIsFocused();
  console.log('API');

  const isValidName = value => {
    const regex = /^[A-Za-z]+$/;
    if (value.length < 3) {
      setNameError('Father Name must be at least 3 letters');
    } else if (!regex.test(value)) {
      setNameError('Father Name should contain only alphabets');
    } else {
      setNameError('');
    }
    setNames(value);
  };
  //email error spoting
  const isValidGmail = raw => {
    if (!raw) return false;
    const value = raw.trim().toLowerCase();
    const re = /^[a-z0-9._%+-]+@gmail\.com$/;
    return re.test(value);
  };
  //email error spoting
  const isValidPassword = raw => {
    if (!raw) return false;
    return passwordRegex.test(raw.trim());
  };
  const handleRegister = async () => {
    const name = names.trim();
    const email = emails.trim();
    const password = passwords.trim();

    Alert.alert(`yes ${JSON.stringify(API)}`, JSON.stringify(API));
    if (!name) {
      setNameError('Name is required.');
      return;
    }
    if (!email) {
      setEmailError('Email is required.');
      return;
    }

    if (!isValidGmail(email)) {
      setEmailError('Please enter a valid Gmail address (example@gmail.com).');
      return;
    }
    if (!password) {
      setPasswordError('Password is required.');
      return;
    }

    if (!isValidPassword(password)) {
      setPasswordError(
        'Password must contain:\n• At least 1 uppercase letter\n• At least 1 special character\n• Minimum 5 characters',
      );
      return;
    }
    setEmailError('');
    setPasswordError('');

    try {
      const res = await API.post(`/api/auth/signup`, {
        name,
        email,
        password,
      });
      const { token, user } = res.data;
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      Alert.alert(`registered`);
      navigation.navigate('HomeStack');
    } catch (err) {
      // console.log('ERROR MESSAGE:', err.message);
      console.log('ERROR CODE:', err.code);
      console.log('STATUS:', err.response?.status);
      console.log('DATA:', err.response?.data);
      console.error(err?.response?.data || err.message);
      Alert.alert('Sign up failed', err?.response?.data?.message || 'Error');
    }
  };

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`${API_URL}/auth/signup`);
      Alert.alert('Success', 'All users deleted!');
    } catch (error) {
      Alert.alert('Error', 'Failed to delete students');
    }
  };
  const handlepress = () => {
    setNames('yogesh');
    setEmails('blee44921@gmail.com');
    setPasswords('Yogesh@12345');
  };
  useEffect(() => {
    if (isFocused) {
      setNames('');
      setEmails('');
      setPasswords('');
    }
  }, [isFocused]);
  //reg
  return (
    <View style={{ flex: 1, padding: 20, marginTop: 0 }}>
      <TextInput
        placeholder="Name"
        value={names}
        onChangeText={t => {
          isValidName(t);
          if (nameError) setNameError('');
        }}
        autoCapitalize="none"
        style={{
          borderWidth: 1.5,
          marginBottom: 10,
          padding: 8,
          fontSize: 18,
          borderRadius: 5,
        }}
      />
      {nameError ? <Text style={styles.emailerror}>{nameError}</Text> : null}
      <TextInput
        placeholder="Mail"
        value={emails}
        onChangeText={t => {
          setEmails(t);
          if (emailError) setEmailError(''); // clear error while typing
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{
          borderWidth: 1.5,
          marginBottom: 10,
          padding: 8,
          fontSize: 18,
          borderRadius: 5,
        }}
      />
      {emailError ? <Text style={styles.emailerror}>{emailError}</Text> : null}
      <TextInput
        placeholder="Password"
        value={passwords}
        onChangeText={t => {
          setPasswords(t);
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
      <Text onPress={handlepress}>set</Text>
      {passwordError ? (
        <Text style={styles.passworderror}>{passwordError}</Text>
      ) : null}
      {/* <TextInput placeholder="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} /> */}
      <TouchableOpacity
        style={styles.buttonTransparent}
        onPress={handleRegister}
        activeOpacity={1}
      >
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.buttonTransparent}
        onPress={handleDelete}
        activeOpacity={1}
      >
        <Text style={styles.buttonText}>Delete All</Text>
      </TouchableOpacity>
      {/* <FlatList
        data={register}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 10, padding: 20, borderWidth: 1 }}>
            <Text>Mail: {item.email}</Text>
            <Text>Password: {item.password}</Text>
          </View>
        )}
      /> */}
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
  emailerror: { fontSize: 12, color: '#cc0000', marginBottom: 8 },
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
    color: '#066e03', // text color (change as needed)
    fontSize: 16,
    fontWeight: '600',
  },
});
