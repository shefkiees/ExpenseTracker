import React, { useMemo, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useExpenses } from './ExpenseContext';

const categoryColors = {
  Food: '#f87171',
  Transport: '#60a5fa',
  Entertainment: '#fbbf24',
  Shopping: '#a78bfa',
  Bills: '#34d399',
};

const MIN_BAR_PERCENT = 10; // minimum percentage width për bar-et

const SpendingChart = () => {
  const { expenses } = useExpenses();

  const totals = useMemo(() => {
    const result = {};
    expenses.forEach((expense) => {
      if (result[expense.category]) {
        result[expense.category] += parseFloat(expense.amount);
      } else {
        result[expense.category] = parseFloat(expense.amount);
      }
    });
    return result;
  }, [expenses]);

  const grandTotal = Object.values(totals).reduce((sum, val) => sum + val, 0);

  const animatedValues = useRef({});
  Object.keys(categoryColors).forEach(cat => {
    if (!animatedValues[cat]) animatedValues[cat] = new Animated.Value(0);
  });

  useEffect(() => {
    Object.keys(categoryColors).forEach(category => {
      const rawPercentage = totals[category] ? (totals[category] / grandTotal) * 100 : 0;
      // vendosim minimum për bar-in
      const displayPercentage = rawPercentage > 0 && rawPercentage < MIN_BAR_PERCENT ? MIN_BAR_PERCENT : rawPercentage;

      Animated.timing(animatedValues[category], {
        toValue: displayPercentage,
        duration: 1000,
        easing: Easing.out(Easing.exp),
        useNativeDriver: false,
      }).start();
    });
  }, [totals, grandTotal]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Spending Breakdown</Text>
      {Object.keys(categoryColors).map(category => {
        const amount = totals[category] || 0;
        const rawPercentage = grandTotal ? (amount / grandTotal) * 100 : 0;
        const displayPercentage = rawPercentage > 0 && rawPercentage < MIN_BAR_PERCENT ? MIN_BAR_PERCENT : rawPercentage;

        return (
          <View key={category} style={styles.barContainer}>
            <Text style={styles.label}>
              {category}: € {amount.toFixed(2)} ({rawPercentage.toFixed(1)}%)
            </Text>
            <View style={styles.barBackground}>
              <Animated.View
                style={[
                  styles.barFill,
                  {
                    backgroundColor: categoryColors[category],
                    width: animatedValues[category].interpolate({
                      inputRange: [0, 100],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
            </View>
          </View>
        );
      })}
      {grandTotal === 0 && <Text style={styles.noExpenses}>No expenses yet</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#eef3ff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, color: '#1f2937' },
  barContainer: { marginBottom: 14 },
  label: { marginBottom: 6, fontSize: 14, fontWeight: '600', color: '#374151' },
  barBackground: {
    height: 24,
    width: '100%',
    backgroundColor: '#e5e7eb',
    borderRadius: 12,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 12 },
  noExpenses: { textAlign: 'center', marginTop: 10, fontStyle: 'italic', color: '#555' },
});

export default SpendingChart;
