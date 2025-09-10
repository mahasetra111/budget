import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

function BarChartComponent({ expenses }) {
  const monthlyExpenses = expenses.reduce((acc, e) => {
    const month = new Date(e.date).toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + parseFloat(e.amount || 0);
    return acc;
  }, {});
  const data = Object.keys(monthlyExpenses).map(month => ({
    name: month,
    uv: monthlyExpenses[month],
  }));

  return (
    <BarChart width={500} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" stroke="#2c3e50" />
      <YAxis stroke="#2c3e50" />
      <Tooltip />
      <Legend wrapperStyle={{ color: '#2c3e50' }} />
      <Bar dataKey="uv" fill="#3498db" />
    </BarChart>
  );
}

export default BarChartComponent;