import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import DashboardSummary from '../components/DashboardSummary';
import Alert from '../components/Alert';
import PieChartComponent from '../components/PieChart';
import BarChartComponent from '../components/BarChart';

function Dashboard() {
  const [revenues, setRevenues] = useState([]);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [revResponse, expResponse] = await Promise.all([
          api.get('/revenues'),
          api.get('/expenses'),
        ]);
        console.log('Revenus:', revResponse.data); // Log pour débogage
        console.log('Dépenses:', expResponse.data); // Log pour débogage
        setRevenues(revResponse.data);
        setExpenses(expResponse.data);
      } catch (err) {
        console.error('Erreur lors du chargement des données:', err);
      }
    };
    fetchData();
  }, []);

  const totalExpenses = expenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
  const totalRevenues = revenues.reduce((sum, r) => sum + (parseFloat(r.amount) || 0), 0);
  const budget = totalRevenues - totalExpenses < 0 ? 0 : totalRevenues - totalExpenses; // Budget à 0 si négatif
  console.log('totalRevenues:', totalRevenues, 'totalExpenses:', totalExpenses, 'budget:', budget); // Log pour débogage
  const alertMessage = totalRevenues < totalExpenses ? `Vos dépenses dépassent vos revenus de ${Math.abs(totalRevenues - totalExpenses)} Ar` : '';

  return (
 
      <div className="flex">
      <Sidebar /> {/* Ajoute la sidebar ici */}
      <div className=" ml-64  "></div>
      <div
        className="flex-1 p-4 bg-[#09080D] min-h-screen"
        style={{
          backgroundImage: `url('https://cdn.pixabay.com/photo/2019/10/19/16/30/poverty-4561704_1280.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="bg-[#09080D]/50 p-4 rounded shadow-sm">
          <h1 className="text-2xl font-serif font-medium mb-4 text-[#FF6600]">Tableau de bord</h1>
          <p className="text-[#FFE4B5] font-serif mb-4">
            Budget actuel : {budget} Ar
          </p>
          {alertMessage && <Alert message={alertMessage} />}
          <DashboardSummary revenues={revenues} expenses={expenses} />
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-[#09080D]/50 p-4 rounded shadow-sm">
              <h3 className="text-lg font-serif font-medium text-[#FF6600] mb-2">Répartition des dépenses</h3>
              <PieChartComponent expenses={expenses} revenues={revenues} />
            </div>
            <div className="bg-[#09080D]/50 p-4 rounded shadow-sm">
              <h3 className="text-lg font-serif font-medium text-[#FF6600] mb-2">Dépenses mensuelles</h3>
              <BarChartComponent expenses={expenses} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;