import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-purple-900 text-white p-4">
      <h2 className="text-2xl font-bold mb-6">💰 BudgetApp</h2>
      <nav>
        <ul>
          <li className="mb-4"><Link to="/dashboard" className="hover:text-purple-300">Tableau de bord</Link></li>
          <li className="mb-4"><Link to="/expenses" className="hover:text-purple-300">Ajouter une dépense</Link></li>
          <li className="mb-4"><Link to="/revenues" className="hover:text-purple-300">Ajouter un revenu</Link></li>
          <li className="mb-4"><Link to="/settings" className="hover:text-purple-300">Paramètres</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;