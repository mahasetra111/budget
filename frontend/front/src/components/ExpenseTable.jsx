import React from 'react';

function ExpenseTable({ expenses }) {
  return (
    <table className="w-full bg-white rounded-lg shadow-lg mt-4">
      <thead>
        <tr className="bg-purple-500 text-white">
          <th className="p-2">Catégorie</th>
          <th className="p-2">Type</th>
          <th className="p-2">Montant</th>
          <th className="p-2">Date</th>
          <th className="p-2">Description</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((exp) => (
          <tr key={exp.id} className="border-b">
            <td className="p-2">{exp.category}</td>
            <td className="p-2">{exp.type}</td>
            <td className="p-2">{exp.amount} Ar</td>
            <td className="p-2">{new Date(exp.date).toLocaleDateString()}</td>
            <td className="p-2">{exp.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseTable;