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

  // Style pour l'image de fond avec overlay implicite via opacité
  const backgroundStyle = {
    backgroundImage: `url('https://cdn.pixabay.com/photo/2019/10/19/16/30/poverty-4561704_1280.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    position: 'relative',
  };

  return (
    <div className="flex">
      <Sidebar /> {/* Sidebar fixée à gauche */}
      <div className="flex-1 ml-64 p-6 overflow-y-auto" style={{ minHeight: '100vh', ...backgroundStyle }}>
        <div className="bg-transparent p-6 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold mb-6">Gestion des Dépenses</h1>
          <ExpenseForm />
          <ExpenseTable expenses={expenses} />
        </div>
      </div>
    </div>
  );
}

export default Expenses;