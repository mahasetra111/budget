import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token'); // Supprime le token
    navigate('/'); // Redirige vers la page d'accueil
  };

  return (
    <div className="fixed left-0 top-0 bottom-0 bg-[#09080D] w-64 p-4 text-white shadow-lg z-20 overflow-y-auto" style={{ height: '100vh' }}>
      <h2 className="text-2xl font-bold mb-6">Menu</h2>
      <ul className="space-y-4">
        <li>
          <Link 
            to="/Dashboard" 
            className={`block p-2 rounded ${location.pathname === '/Dashboard' ? 'bg-[#FF6600] text-[#09080D]' : 'hover:bg-[#FF6600] hover:text-[#09080D]'}`}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link 
            to="/expenses" 
            className={`block p-2 rounded ${location.pathname === '/expenses' ? 'bg-[#FF6600] text-[#09080D]' : 'hover:bg-[#FF6600] hover:text-[#09080D]'}`}
          >
            Dépenses
          </Link>
        </li>
        <li>
          <Link 
            to="/revenues" 
            className={`block p-2 rounded ${location.pathname === '/revenues' ? 'bg-[#FF6600] text-[#09080D]' : 'hover:bg-[#FF6600] hover:text-[#09080D]'}`}
          >
            Revenus
          </Link>
        </li>
        <li>
          <button
            onClick={handleLogout}
            className="w-full text-left p-2 bg-transparent text-white rounded hover:bg-[#FF6600] hover:text-[#09080D] transition"
          >
            Déconnexion
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;