import React from 'react';
import { Link } from 'react-router-dom';
import Login from '../pages/Login';

function Home() {
  // Style pour l'image de fond avec overlay
  const backgroundStyle = {
    backgroundImage: `url('https://cdn.pixabay.com/photo/2019/10/19/16/30/poverty-4561704_1280.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh',
    position: 'relative', // Pour l'overlay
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

      {/* Navbar */}
      <nav className="bg-[#09080D] p-4 shadow-md relative z-10">
        <div className="container mx-auto flex justify-between items-center">
          {/* Logo à gauche */}
          <div className="w-24 h-12 flex items-center">
            <img 
              src="https://media.istockphoto.com/id/155099285/photo/reclycle-cash-theme.jpg?s=1024x1024&w=is&k=20&c=XLQkh8Sfuq9dTqQpO6rJjpB8Q8SV5NUcZ6aQq3pxjcA=" 
              alt="BudgetApp Logo" 
              className="w-full h-full object-contain" 
              onError={(e) => { e.target.style.display = 'none'; console.log('Logo failed to load'); }}
            />
          </div>
          {/* Boutons à droite */}
          <div className="space-x-6">
            <Link to="/Login" className="bg-[#FF6600] text-[#09080D] px-4 py-2 rounded hover:bg-[#FFE4B5] hover:text-[#09080D] transition">Se connecter</Link>
            <Link to="/register" className="bg-[#FF6600] text-[#09080D] px-4 py-2 rounded hover:bg-[#FFE4B5] hover:text-[#09080D] transition">S'inscrire</Link>
          </div>
        </div>
      </nav>

      {/* Contenu principal centré */}
      <div className="container mx-auto flex items-center justify-center min-h-[calc(100vh-64px)] relative z-10">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Maîtrisez Vos Finances avec BudgetApp</h1>
          <p className="text-lg mb-6">Suivez chaque centime de vos dépenses, optimisez vos revenus et découvrez vos sources d'argent. Obtenez des résultats clairs pour prendre le contrôle de votre budget aujourd'hui !</p>
          <div className="space-x-4">
            <a href="https://admin.hei.school/login" target="_blank" rel="noopener noreferrer" className="bg-[#FF6600] text-[#09080D] px-6 py-3 rounded hover:bg-[#FFE4B5] hover:text-[#09080D] transition">À propos de nous</a>
            <a href="https://admin.hei.school/login" target="_blank" rel="noopener noreferrer" className="bg-[#FF6600] text-[#09080D] px-6 py-3 rounded hover:bg-[#FFE4B5] hover:text-[#09080D] transition">Contact</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;