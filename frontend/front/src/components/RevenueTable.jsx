import React from 'react';

function RevenueTable({ revenues }) {
  return (
    <table className="w-full bg-white rounded-lg shadow-lg mt-4">
      <thead>
        <tr className="bg-purple-500 text-white">
          <th className="p-2">Source</th>
          <th className="p-2">Type</th>
          <th className="p-2">Montant</th>
          <th className="p-2">Date</th>
          <th className="p-2">Description</th>
        </tr>
      </thead>
      <tbody>
        {revenues.map((rev) => (
          <tr key={rev.id} className="border-b">
            <td className="p-2">{rev.source}</td>
            <td className="p-2">{rev.type}</td>
            <td className="p-2">{rev.amount} Ar</td>
            <td className="p-2">{new Date(rev.date).toLocaleDateString()}</td>
            <td className="p-2">{rev.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RevenueTable;