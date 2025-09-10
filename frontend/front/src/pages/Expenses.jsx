import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseTable from '../components/ExpenseTable';

function Expenses() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const { data } = await api.get('/expenses');
        setExpenses(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchExpenses();
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gradient-to-r from-purple-600 to-pink-500 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">Gestion des Dépenses</h1>
        <ExpenseForm />
        <ExpenseTable expenses={expenses} />
      </div>
    </div>
  );
}

export default Expenses;