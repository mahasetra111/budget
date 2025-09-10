import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import RevenueForm from '../components/RevenueForm';
import RevenueTable from '../components/RevenueTable';

function Revenues() {
  const [revenues, setRevenues] = useState([]);

  useEffect(() => {
    const fetchRevenues = async () => {
      try {
        const { data } = await api.get('/revenues');
        setRevenues(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRevenues();
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gradient-to-r from-purple-600 to-pink-500 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">Gestion des Revenus</h1>
        <RevenueForm />
        <RevenueTable revenues={revenues} />
      </div>
    </div>
  );
}

export default Revenues;