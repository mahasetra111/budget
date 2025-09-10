import React from 'react';

function DashboardSummary({ revenues, expenses }) {
  const totalRevenus = revenues.reduce((sum, r) => sum + parseFloat(r.amount || 0), 0);
const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
const balance = totalRevenus - totalExpenses;

  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-lg font-bold">Revenus</h3>
        <p>{totalRevenus} Ar</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-lg font-bold">Dépenses</h3>
        <p>{totalExpenses} Ar</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-lg font-bold">Balance</h3>
        <p className={balance < 0 ? 'text-red-500' : ''}>{balance} Ar</p>
      </div>
    </div>
  );
}

export default DashboardSummary;