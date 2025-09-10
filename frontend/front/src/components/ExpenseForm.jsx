import React, { useState } from 'react';
import api from '../services/api';
import FormInput from './FormInput';

function ExpenseForm() {
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('Ponctuelle');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/expenses', { amount, date, category, description });
      alert('Dépense ajoutée !');
      setAmount(''); setDate(''); setCategory('Ponctuelle'); setDescription('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg">
      <FormInput label="Montant (Ar)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Montant" />
      <FormInput label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="jj/mm/aaaa" />
      <FormInput label="Catégorie" type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Catégorie" />
      <FormInput label="Description (optionnel)" type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <button type="submit" className="w-full bg-purple-600 text-white p-2 rounded-md">Ajouter une dépense</button>
    </form>
  );
}

export default ExpenseForm;