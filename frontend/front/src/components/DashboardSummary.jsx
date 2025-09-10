import React from 'react';

function DashboardSummary({ revenues, expenses }) {
  const totalRevenus = revenues.reduce((sum, r) => sum + parseFloat(r.amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
  const balance = totalRevenus - totalExpenses; // Afficher la balance réelle, positive ou négative

  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      <div className="bg-[#09080D]/50 p-4 rounded shadow-sm border border-[#09080D]">
        <h3 className="text-lg font-serif font-medium text-[#FF6600]">Revenus</h3>
        <p className="text-[#FFE4B5] text-xl">{totalRevenus} Ar</p>
      </div>
      <div className="bg-[#09080D]/50 p-4 rounded shadow-sm border border-[#09080D]">
        <h3 className="text-lg font-serif font-medium text-[#FF6600]">Dépenses</h3>
        <p className="text-[#FFE4B5] text-xl">{totalExpenses} Ar</p>
      </div>
      <div className="bg-[#09080D]/50 p-4 rounded shadow-sm border border-[#09080D]">
        <h3 className="text-lg font-serif font-medium text-[#FF6600]">Balance</h3>
        <p className={`text-xl ${balance < 0 ? 'text-[#FF6600]' : 'text-[#FFE4B5]'}`}>
          {balance} Ar
        </p>
      </div>
    </div>
  );
}

export default DashboardSummary;