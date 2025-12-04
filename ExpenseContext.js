import React, { createContext, useContext, useState } from 'react';

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
    const [expenses, setExpenses] = useState([]);

    const addExpense = (expense) => {
        setExpenses((prev) => [...prev, { ...expense, id: Date.now().toString() }]);
    };

    const deleteExpense = (id) => {
        setExpenses((prev) => prev.filter((exp) => exp.id !== id));
    };

    const updateExpense = (updatedExpense) => {
        setExpenses((prev) =>
            prev.map((exp) => (exp.id === updatedExpense.id ? { ...exp, ...updatedExpense } : exp))
        );
    };

    // 🟣 TOTAL SPENT (Dynamic)
    const totalAmount = expenses.reduce(
        (sum, exp) => sum + parseFloat(exp.amount || 0),
        0
    );

    return (
        <ExpenseContext.Provider
            value={{ expenses, addExpense, deleteExpense, updateExpense, totalAmount }}
        >
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpenses = () => {
    const context = useContext(ExpenseContext);
    if (!context) {
        throw new Error('useExpenses must be used within an ExpenseProvider');
    }
    return context;
};
