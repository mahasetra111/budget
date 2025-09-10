import React from 'react';

function ExpenseTable({ expenses }) {
  return (
    <table className="w-full bg-[#09080D]/50 rounded-lg shadow-lg mt-4 border border-[#09080D]">
      <thead>
        <tr className="bg-[#FF6600] text-[#09080D]">
          <th className="p-2 font-bold">Catégorie</th>
          <th className="p-2 font-bold">Type</th>
          <th className="p-2 font-bold">Montant</th>
          <th className="p-2 font-bold">Date</th>
          <th className="p-2 font-bold">Description</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((exp) => (
          <tr key={exp.id} className="border-b border-[#09080D]">
            <td className="p-2 text-[#b0a7a7]">{exp.category}</td>
            <td className="p-2 text-[#b0a7a7]">{exp.type}</td>
            <td className="p-2 text-[#b0a7a7]">{exp.amount} Ar</td>
            <td className="p-2 text-[#b0a7a7]">{new Date(exp.date).toLocaleDateString()}</td>
            <td className="p-2 text-[#b0a7a7]">{exp.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseTable;