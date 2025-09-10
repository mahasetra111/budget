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
      setAmount('');
      setDate('');
      setCategory('Ponctuelle');
      setDescription('');
    } catch (err) {
      console.error(err);
    }
  };

  const categories = ['Ponctuelle', 'Récurrente', 'Exceptionnelle', 'Personnelle', 'Professionnelle'];

  return (
    <form onSubmit={handleSubmit} className="bg-[#b0a7a7]/50 p-6 rounded-lg shadow-lg border border-[#09080D]">
      <FormInput
        label="Montant (Ar)"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Montant"
        
      />
      <FormInput
        label="Date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        placeholder="jj/mm/aaaa"
      />
      <div className="mb-4">
        <label className="block font-bold mb-2">Catégorie</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-2 bg-[#09080D]/50 border border-[#FFE4B5] rounded-md text-[#FFE4B5] focus:outline-none focus:ring-2 focus:ring-[#FF6600]"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat} className="bg-[#09080D] text-[#FFE4B5]">
              {cat}
            </option>
          ))}
        </select>
      </div>
      <FormInput
        label="Description (optionnel)"
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      />
      <button
        type="submit"
        className="w-full bg-[#FF6600] text-[#09080D] p-2 rounded-md font-medium hover:bg-[#FFE4B5] hover:text-[#09080D] transition"
      >
        Ajouter une dépense
      </button>
    </form>
  );
}

export default ExpenseForm;