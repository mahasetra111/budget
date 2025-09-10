import React from 'react';
import { PieChart, Pie, Cell } from 'recharts';

function PieChartComponent({ expenses, revenues }) {
  // Calcule les totaux pour les données
  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
  const totalRevenues = revenues.reduce((sum, r) => sum + parseFloat(r.amount || 0), 0);
  const data = [
    { name: 'Dépenses', value: totalExpenses },
    { name: 'Revenus', value: totalRevenues },
  ];

  const COLORS = ['#0088FE', '#00C49F'];

  return (
    <PieChart width={400} height={300}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        outerRadius={80}
        label
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
    </PieChart>
  );
}

export default PieChartComponent;