import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ConfirmationScreen = ({ navigation, route }) => {
  const { studentData } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Data Confirmed!</Text>
      <Text>Student ID: {studentData.studentId}</Text>
      <Text>Full Name: {studentData.fullName}</Text>
      <Text>Course: {studentData.course}</Text>
      <Text>Year Level: {studentData.yearLevel}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});

export default ConfirmationScreen;