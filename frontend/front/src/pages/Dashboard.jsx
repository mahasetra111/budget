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
  const [budget] = useState(300); // Exemple de budget

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [revResponse, expResponse] = await Promise.all([
          api.get('/revenues'),
          api.get('/expenses'),
        ]);
        setRevenues(revResponse.data);
        setExpenses(expResponse.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  const alertMessage = totalExpenses > budget ? `Vous avez dépassé votre budget de ${budget} Ar` : '';

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gradient-to-r from-purple-600 to-pink-500 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">Tableau de bord</h1>
        {alertMessage && <Alert message={alertMessage} />}
        <DashboardSummary revenues={revenues} expenses={expenses} />
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-white p-4 rounded-lg shadow-lg">
            <h3>Répartition des dépenses</h3>
            <PieChartComponent expenses={expenses} revenues={revenues} />
          </div>
          <div className="bg-white p-4 rounded-lg shadow-lg">
            <h3>Dépenses mensuelles</h3>
            <BarChartComponent expenses={expenses} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;