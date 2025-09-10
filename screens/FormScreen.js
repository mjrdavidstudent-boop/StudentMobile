import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';

const FormScreen = ({ navigation }) => {
  const [studentId, setStudentId] = useState('');
  const [fullName, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [yearLevel, setYearLevel] = useState('');

  const handleSubmit = () => {
    const studentData = {
      studentId,
      fullName,
      course,
      yearLevel,
    };
    navigation.navigate('Confirmation', { studentData });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Student Registration</Text>

        <Text style={styles.label}>Student ID</Text>
        <TextInput
          style={styles.input}
          value={studentId}
          onChangeText={setStudentId}
          placeholder="Enter Student ID"
          placeholderTextColor="#b0b0b0"
        />

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter Full Name"
          placeholderTextColor="#b0b0b0"
        />

        <Text style={styles.label}>Course</Text>
        <TextInput
          style={styles.input}
          value={course}
          onChangeText={setCourse}
          placeholder="Enter Course"
          placeholderTextColor="#b0b0b0"
        />

        <Text style={styles.label}>Year Level</Text>
        <TextInput
          style={styles.input}
          value={yearLevel}
          onChangeText={setYearLevel}
          placeholder="Enter Year Level"
          placeholderTextColor="#b0b0b0"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 28,
    backgroundColor: '#f7faff',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3B5998',
    marginBottom: 30,
    alignSelf: 'center',
    letterSpacing: 1,
  },
  label: {
    fontSize: 16,
    color: '#3B5998',
    marginBottom: 6,
    marginTop: 10,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#6D94C5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#3B5998',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 24,
    alignItems: 'center',
    shadowColor: '#3B5998',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default FormScreen;