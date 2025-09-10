import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      console.error(err);
      alert('Erreur de connexion');
    }
  };

  // Style pour l'image de fond avec overlay
  const backgroundStyle = {
    backgroundImage: `url('https://cdn.pixabay.com/photo/2019/10/19/16/30/poverty-4561704_1280.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh',
    position: 'relative',
  };

  // Style pour l'overlay semi-transparent
  const overlayStyle = {
    content: '',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Opacité réduite (40%)
    zIndex: 1,
  };

  return (
    <div className="min-h-screen" style={backgroundStyle}>
      {/* Overlay */}
      <div style={overlayStyle}></div>

      {/* Contenu centré */}
      <div className="container mx-auto flex items-center justify-center min-h-screen relative z-10">
        <div className="bg-white bg-opacity-90 p-6 rounded-lg shadow-lg w-full max-w-md">
          <h1 className="text-3xl font-bold mb-6 text-[#09080D] text-center">Connexion</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#09080D]">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full p-2 border border-gray-300 rounded"
                placeholder="Entrez votre email"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#09080D]">Mot de passe</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full p-2 border border-gray-300 rounded"
                placeholder="Entrez votre mot de passe"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#FF6600] text-[#09080D] p-2 rounded hover:bg-[#FFE4B5] hover:text-[#09080D] transition"
            >
              Connexion
            </button>
          </form>
          <p className="mt-4 text-center text-[#09080D]">
            Pas de compte ?{' '}
            <Link to="/register" className="text-[#FF6600] hover:underline">Inscrivez-vous</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;