import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import API from '../api/api';

import { AppLoading } from 'expo-app-loading';
import { Dropdown } from 'react-native-element-dropdown';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { courseData, eligibilityData } from '../components/Datas';
import { useFocusEffect } from '@react-navigation/native';

export default function AddItemScreen({ navigation }) {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [fathername, setFatherName] = useState('');
  const [fatherNameError, setFatherNameError] = useState('');
  const [course, setCourse] = useState('');
  const [courseError, setCourseError] = useState('');
  const [fees, setFees] = useState('');
  const [feesError, setFeesError] = useState('');
  const [students, setStudents] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [eligibility, setELigibility] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fatherNumber, setFatherNumber] = useState('');
  const [address, setAddress] = useState('');
  const [addressError, setAddressError] = useState('');
  const [eligibilityError, setELigibilityError] = useState('');
  const [phoneNumberError, setPhoneNumberError] = useState('');
  const [fatherNumberError, setFatherNumberError] = useState('');

  useFocusEffect(
    useCallback(() => {
      return () => {
        setName('');
        setFatherName('');
        setCourse(null);
        setELigibility(null);
        setFees('');
        setAddress('');
        setPhoneNumber('');
        setFatherNumber('');
      };
    }, []),
  );
  const validateName = value => {
    const regex = /^[A-Za-z]+$/;
    if (value.length < 3) {
      setNameError('Name must be at least 3 letters');
    } else if (!regex.test(value)) {
      setNameError('Name should contain only alphabets');
    } else {
      setNameError('');
    }
    setName(value);
  };
  const validateFatherName = value => {
    const regex = /^[A-Za-z]+$/;

    if (value.length < 3) {
      setFatherNameError('Father Name must be at least 3 letters');
    } else if (!regex.test(value)) {
      setFatherNameError('Father Name should contain only alphabets');
    } else {
      setFatherNameError('');
    }
    setFatherName(value);
  };

  const validateAddress = value => {
    const regex = /^[A-Za-z]+$/;

    if (value.length < 13) {
      setAddressError('Address must be at least 13 letters');
    } else {
      setAddressError('');
    }
    setAddress(value);
  };
  const validateCourse = value => {
    setCourse(value);
    if (value == 'React') {
      setFees('1200');
    } else if (value == '') {
      setCourseError('Select Course');
    }
    if (value == 'Python') {
      setFees('2000');
    } else if (value == 'Java') {
      setFees('10000');
    } else {
      console.log('error');
    }
    if (value && value.toString().trim().length > 0) {
      setCourseError('');
    }
  };
  //validate eligible
  const validateEligibility = value => {
    setELigibility(value);
    if (value && value.toString().trim().length > 0) {
      setELigibilityError('');
    }
  };
  const validateFees = value => {
    const regex = /^[0-9]*$/;
    if (!regex.test(value)) {
      return;
    }
    setFees(value);
  };
  //phone number
  let valid = true;
  const validatePhone = text => {
    const digits = text.replace(/\D/g, '').slice(0, 10);

    if (/^[0-9]{10}$/.test(digits)) {
      setPhoneNumberError('');
    } else {
      setPhoneNumberError('Phone must be 10 digits');
      valid = false;
    }
    setPhoneNumber(digits);
  };

  //father number
  const validateFatherNumber = text => {
    const digits = text.replace(/\D/g, '').slice(0, 10);

    if (/^[0-9]{10}$/.test(digits)) {
      setFatherNumberError('');
    } else {
      setFatherNumberError('Phone must be 10 digits');
      valid = false;
    }
    setFatherNumber(digits);
  };
  const addStudent = async () => {
    const trimmedName = name.trim();
    const trimmedFees = fees.trim();
    const trimmedFather = fathername.trim();
    const trimmedCourse = course.toString().trim();
    const trimmedAddress = address.trim();
    const trimmedphoneno = phoneNumber.trim();
    const trimmedEligibility = eligibility.trim();
    const trimmedfatherno = fatherNumber.trim();
    let hasError = false;
    if (!trimmedName) {
      setNameError('Enter Name...');
      hasError(true);
    }
    if (!trimmedFather) {
      setFatherNameError('Father Name Required...');
    }
    if (!trimmedCourse) {
      setCourseError('Select Course...');
      hasError(true);
    }
    if (!trimmedFees) {
      setFeesError('Enter Fees...');
      hasError(true);
    }
    if (isNaN(Number(trimmedFees))) {
      setFeesError('Fees must be a number');
      return;
    }
    if (!trimmedFather) {
      setFatherNameError('Enter Father Name...');
      hasError(true);
    }
    if (!trimmedEligibility) {
      setELigibilityError('Select Eligibility...');
      hasError(true);
    }
    if (!trimmedAddress) {
      setAddressError('Enter address...');
      hasError(true);
    }
    if (!trimmedphoneno) {
      setPhoneNumberError('Enter Mobile no...');
    }

    if (!trimmedfatherno) {
      setFatherNumberError('Enter Mobile no...');
    }
    console.log('unables', valid);
    if (hasError) {
      return;
    }
    if ((phoneNumberError || fatherNumberError || addressError) != '') {
      Alert.alert(`phone number error`);
    } else {
      try {
        setSubmitting(true);
        const res = await API.post(`/api/auth/create`, {
          name: trimmedName,
          course: trimmedCourse,
          fees: trimmedFees,
          fathername: trimmedFather,
          address: trimmedAddress,
          phoneNumber: trimmedphoneno,
          eligibility: trimmedEligibility,
          fatherNumber: trimmedfatherno,
        });
        const { student } = res.data;
        await AsyncStorage.setItem('datas', JSON.stringify(student));
        Alert.alert('Success', 'Student added!');
        setName('');
        setCourse('');
        setFees('');
        setFatherName('');
        setAddress('');
        setELigibility('');
        setPhoneNumber('');
        setFatherNumber('');
        navigation.goBack();
      } catch (err) {
        console.error(err?.response?.data || err.message);
        Alert.alert('Sign up failed', err?.response?.data?.message || 'Error');
      } finally {
        setSubmitting(false);
      }
    }
  };
  const deleteAllStudents = async () => {
    try {
      const res = await API.delete(`/auth/deleteall`);
      Alert.alert('Success', 'All students deleted!');
    } catch (error) {
      Alert.alert('Error', 'Failed to delete students');
    }
  };

  // if (!fontsLoaded) return null;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} // tweak if needed
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <TextInput
            placeholder="Name"
            value={name}
            onChangeText={validateName}
            style={{
              height: 50,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              borderRadius: 8,
              fontFamily: 'FiraSans_400Regular',
              paddingHorizontal: 10,
            }}
          />
          {nameError ? <Text style={{ color: 'red' }}>{nameError}</Text> : null}
          <TextInput
            placeholder="Father Name"
            value={fathername}
            onChangeText={validateFatherName}
            style={{
              height: 50,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              borderRadius: 8,
              marginTop: 8,
              fontFamily: 'FiraSans_400Regular',
              paddingHorizontal: 10,
            }}
          />
          {fatherNameError ? (
            <Text style={{ color: 'red' }}>{fatherNameError}</Text>
          ) : null}
          <Dropdown
            style={{
              height: 50,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              borderRadius: 8,
              marginTop: 8,
              fontFamily: 'FiraSans_400Regular',
              paddingHorizontal: 10,
            }}
            data={courseData}
            labelField="label"
            valueField="value"
            placeholder="Select Course"
            value={course}
            onChange={item => validateCourse(item.value)}
          />
          {courseError ? (
            <Text style={{ color: 'red' }}>{courseError}</Text>
          ) : null}
          <TextInput
            placeholder="Fees"
            value={fees}
            keyboardType="numeric"
            editable={false}
            onChangeText={validateFees}
            style={{
              height: 50,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              color: 'black',
              marginTop: 8,
              fontFamily: 'FiraSans_400Regular',
              borderRadius: 8,
              paddingHorizontal: 10,
            }}
          />

          <Dropdown
            style={{
              height: 50,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              borderRadius: 8,
              marginTop: 8,
              fontFamily: 'FiraSans_400Regular',
              paddingHorizontal: 10,
            }}
            data={eligibilityData}
            labelField="label"
            valueField="value"
            placeholder="Eligibility"
            maxHeight={440}
            value={eligibility}
            onChange={item => validateEligibility(item.value)}
          />
          {eligibilityError ? (
            <Text style={{ color: 'red' }}>{eligibilityError}</Text>
          ) : null}
          <TextInput
            placeholder="Address"
            value={address}
            onChangeText={validateAddress}
            multiline={true}
            style={{
              height: 120,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              borderRadius: 8,
              marginTop: 8,
              textAlignVertical: 'top',
              fontFamily: 'FiraSans_400Regular',
              paddingHorizontal: 10,
              padding: 12,
            }}
          />
          {addressError ? (
            <Text style={{ color: 'red' }}>{addressError}</Text>
          ) : null}
          <TextInput
            placeholder="Mobile no."
            value={phoneNumber}
            onChangeText={validatePhone}
            keyboardType="numeric"
            style={{
              height: 50,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              marginTop: 8,
              borderRadius: 8,
              fontFamily: 'FiraSans_400Regular',
              paddingHorizontal: 10,
            }}
          />
          {phoneNumberError ? (
            <Text style={{ color: 'red' }}>{phoneNumberError}</Text>
          ) : null}
          <TextInput
            placeholder="Father Mobile no."
            value={fatherNumber}
            onChangeText={validateFatherNumber}
            keyboardType="numeric"
            style={{
              height: 50,
              borderColor: '#6f6c6cff',
              borderWidth: 1,
              marginTop: 8,
              borderRadius: 8,
              fontFamily: 'FiraSans_400Regular',
              paddingHorizontal: 10,
            }}
          />
          {fatherNumberError ? (
            <Text style={{ color: 'red' }}>{fatherNumberError}</Text>
          ) : null}
          <View style={{ flex: 1 }}>
            <TouchableOpacity
              onPress={addStudent}
              style={{
                backgroundColor: '#066e03',
                paddingVertical: 14,
                borderRadius: 6,
                alignItems: 'center',
                marginTop: 20,
              }}
            >
              <Text
                style={{
                  fontFamily: 'FiraSans_700Bold',
                  fontSize: 16,
                  color: '#fff',
                }}
              >
                Add Course
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ flex: 1 }}>
            <TouchableOpacity
              onPress={deleteAllStudents}
              style={{
                backgroundColor: '#066e03',
                paddingVertical: 14,
                borderRadius: 6,
                alignItems: 'center',
                marginTop: 20,
              }}
            >
              <Text
                style={{
                  fontFamily: 'FiraSans_700Bold',
                  fontSize: 16,
                  color: '#fff',
                }}
              >
                delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pickerWrapper: {
    height: 100,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#3d3a3aff',
    backgroundColor: '#fff',
    overflow: 'hidden', // ensures Android dropdown displays properly inside border
  },
  picker: {
    height: 108,
    width: '100%',
    color: 'black',
    backgroundColor: 'yellow',
    fontSize: 24,
  },
  container: { flexGrow: 1, justifyContent: 'flex-start', padding: 16 },
  card: { width: '100%' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
  },
});
