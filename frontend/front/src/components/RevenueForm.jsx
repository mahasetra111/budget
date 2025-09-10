import React, { useState } from 'react';
import api from '../services/api';
import FormInput from './FormInput';

function RevenueForm() {
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [source, setSource] = useState('Fixe');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/revenues', { amount, date, source, description });
      alert('Revenu ajouté !');
      setAmount(''); setDate(''); setSource('Fixe'); setDescription('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg">
      <FormInput label="Montant (Ar)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Montant" />
      <FormInput label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="jj/mm/aaaa" />
      <FormInput label="Source" type="text" value={source} onChange={(e) => setSource(e.target.value)} placeholder="Source" />
      <FormInput label="Description (optionnel)" type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <button type="submit" className="w-full bg-purple-600 text-white p-2 rounded-md">Ajouter un revenu</button>
    </form>
  );
}

export default RevenueForm;