import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useExpenses } from './ExpenseContext';

const ExpenseInputForm = () => {
  const { addExpense } = useExpenses();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const handleAddExpense = () => {
    if (!title || !amount) {
      Alert.alert('Error', 'Please enter both title and amount');
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Error', 'Amount must be a positive number');
      return;
    }

    const expense = {
      title,
      amount: parsedAmount,
      category,
      date: new Date().toISOString(),
    };

    addExpense(expense);

    // Clear inputs
    setTitle('');
    setAmount('');
    setCategory('Food');

    Alert.alert('Success', 'Expense added!');
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.heading}>Add New Expense</Text>

        <TextInput
          style={styles.input}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Amount"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
        />

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={category}
            onValueChange={(itemValue) => setCategory(itemValue)}
          >
            <Picker.Item label="Food" value="Food" />
            <Picker.Item label="Transport" value="Transport" />
            <Picker.Item label="Entertainment" value="Entertainment" />
            <Picker.Item label="Shopping" value="Shopping" />
            <Picker.Item label="Bills" value="Bills" />
          </Picker>
        </View>

        <Button title="Add Expense" color="#1E90FF" onPress={handleAddExpense} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#f2f6f9', // soft light blue-gray background
    padding: 20,
  },
  container: {
    backgroundColor: '#ffffff', // white card
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2a3eb1', // professional dark blue
  },
  input: {
    height: 50,
    borderColor: '#c4c4c4',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fefefe',
    color: '#333',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#c4c4c4',
    borderRadius: 10,
    marginBottom: 15,
    overflow: 'hidden',
    backgroundColor: '#fefefe',
  },
});
export default ExpenseInputForm;

