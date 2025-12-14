import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import Discover from './components/Discover';
import Evolution from './components/Evolution';
import Regions from './components/Regions';
import MyTeam from './components/MyTeam';
import AuthModal from './components/AuthModal';
import CrudModal from './components/CrudModal';
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showCrud, setShowCrud] = useState(false);
  const [editingPokemon, setEditingPokemon] = useState(null);
  const [team, setTeam] = useState([]);

  const handleLoginClick = () => setShowLogin(true);
  const handleRegisterClick = () => setShowRegister(true);
  const handleAddPokemon = () => {
    setEditingPokemon(null);
    setShowCrud(true);
  };

  const handleEditPokemon = (pokemon) => {
    setEditingPokemon(pokemon);
    setShowCrud(true);
  };

  const handleDeletePokemon = (pokemon) => {
    setTeam(team.filter(p => p !== pokemon));
  };

  const handleCrudSubmit = (pokemon) => {
    if (editingPokemon) {
      setTeam(team.map(p => p === editingPokemon ? pokemon : p));
    } else {
      setTeam([...team, pokemon]);
    }
    setShowCrud(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <motion.header
        className="bg-white shadow-md"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-600">Pokémon App</h1>
          <div className="space-x-4">
            <button className="text-gray-600 hover:text-blue-600">Home</button>
            <button className="text-gray-600 hover:text-blue-600">Discover</button>
            <button className="text-gray-600 hover:text-blue-600">Evolution</button>
            <button className="text-gray-600 hover:text-blue-600">Regions</button>
            <button className="text-gray-600 hover:text-blue-600">My Team</button>
            <button onClick={handleLoginClick} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Login</button>
          </div>
        </nav>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Hero />
        <Discover />
        <Evolution />
        <Regions />
        <MyTeam team={team} onAdd={handleAddPokemon} onEdit={handleEditPokemon} onDelete={handleDeletePokemon} />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2023 Pokémon App. All rights reserved.</p>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal show={showLogin} onClose={() => setShowLogin(false)} type="login" />
      <AuthModal show={showRegister} onClose={() => setShowRegister(false)} type="register" />
      <CrudModal show={showCrud} onClose={() => setShowCrud(false)} onSubmit={handleCrudSubmit} editing={editingPokemon} />
    </div>
  );
}

export default App;
