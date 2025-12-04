import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useExpenses } from './ExpenseContext';

// Optional: color codes for categories
const categoryColors = {
  All: '#999',
  Food: '#FFB6C1',
  Transport: '#87CEFA',
  Entertainment: '#FFD700',
  Shopping: '#98FB98',
  Bills: '#FFA07A',
};

const ExpenseList = () => {
  const { expenses, deleteExpense } = useExpenses();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter expenses based on selected category
  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((exp) => exp.category === selectedCategory);

  // Calculate total of filtered expenses
  const totalAmount = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(id) },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={[styles.itemContainer, { backgroundColor: categoryColors[item.category] || '#e0e0e0' }]}>
      <View style={styles.itemInfo}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <View style={styles.itemRight}>
        <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>
        <TouchableOpacity onPress={() => handleDelete(item.id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const categories = ['All', 'Food', 'Transport', 'Entertainment', 'Shopping', 'Bills'];

  return (
    <View style={styles.listContainer}>
      <Text style={styles.heading}>Expenses</Text>

      {/* Category Filter Buttons */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              { backgroundColor: selectedCategory === cat ? categoryColors[cat] : '#f0f0f0' },
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.categoryButtonText,
                { color: selectedCategory === cat ? '#fff' : '#333' },
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Expense List */}
      {filteredExpenses.length === 0 ? (
        <Text style={styles.noExpenses}>No expenses in this category</Text>
      ) : (
        <FlatList
          data={filteredExpenses}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      {/* Total */}
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: ${totalAmount.toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2a3eb1',
    textAlign: 'center',
  },
  categoryRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  noExpenses: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#555',
    marginVertical: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemInfo: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  category: {
    fontSize: 14,
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#555',
  },
  itemRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  amount: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  delete: {
    color: 'red',
    marginTop: 5,
  },
  totalContainer: {
    marginTop: 10,
    padding: 15,
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    color: '#2a3eb1',
  },
});

export default ExpenseList;
