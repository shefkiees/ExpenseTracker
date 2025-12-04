import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ExpenseProvider, useExpenses } from './ExpenseContext';
import ExpenseInputForm from './ExpenseInputForm';
import ExpenseList from './ExpenseList';
import SpendingChart from './SpendingChart';

// Komponenti TotalSpent për hook brenda provider-it
const TotalSpent = () => {
  const { totalAmount } = useExpenses();
  return (
    <View style={styles.balanceCard}>
      <Text style={styles.balanceLabel}>Total Spent</Text>
      <Text style={styles.balanceAmount}>€ {totalAmount.toFixed(2)}</Text>
    </View>
  );
};

function AppContent() {
  const [modalVisible, setModalVisible] = useState(false);
  const [showExpenses, setShowExpenses] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.headerCard}>
        <Text style={styles.headerIcon}>💳</Text>
        <Text style={styles.heading}>Expense Tracker</Text>
        <Text style={styles.subheading}>Track & manage spending easily</Text>

        {/* Total Spent */}
        <TotalSpent />
      </View>

      {/* BUTTONS */}
      <View style={styles.centerButtons}>
        <TouchableOpacity
          style={[styles.customButton, styles.buttonBlue]}
          onPress={() => setModalVisible(true)}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>+ Add Expense</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.customButton, styles.buttonGreen]}
          onPress={() => setShowExpenses(!showExpenses)}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>
            {showExpenses ? 'Hide Expenses' : 'Show Expenses'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* EXPENSE LIST */}
      {showExpenses && <ExpenseList />}

      {/* SPENDING CHART */}
      {showExpenses && <SpendingChart />}

      {/* MODAL */}
      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalInner}
          >
            <View style={styles.modalContent}>
              <ExpenseInputForm />

              <TouchableOpacity
                style={[styles.customButton, styles.buttonRed, { marginTop: 16 }]}
                onPress={() => setModalVisible(false)}
                activeOpacity={0.85}
              >
                <Text style={styles.buttonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ExpenseProvider>
      <AppContent />
    </ExpenseProvider>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#eef3ff' },

  /* HEADER */
  headerCard: {
    backgroundColor: '#4f46e5',
    borderRadius: 22,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 28,
    shadowColor: '#4f46e5',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 18,
    elevation: 12,
  },
  headerIcon: { fontSize: 60, marginBottom: 10 },
  heading: { fontSize: 28, fontWeight: '800', color: '#fff', textAlign: 'center' },
  subheading: { fontSize: 15, marginTop: 4, color: '#e0e7ff' },

  /* BALANCE */
  balanceCard: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 16,
    borderRadius: 14,
    width: '80%',
    alignItems: 'center',
  },
  balanceLabel: { fontSize: 14, color: '#e0e7ff' },
  balanceAmount: { fontSize: 30, fontWeight: '800', color: '#fff', marginTop: 6 },

  /* BUTTONS */
  centerButtons: { alignItems: 'center', marginBottom: 20 },
  customButton: {
    width: '82%',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 7,
    elevation: 6,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 17, textAlign: 'center' },
  buttonBlue: { backgroundColor: '#2563eb' },
  buttonGreen: { backgroundColor: '#16a34a' },
  buttonRed: { backgroundColor: '#dc2626' },

  /* MODAL */
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 20 },
  modalInner: { flex: 1, justifyContent: 'center' },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 10,
  },
});
