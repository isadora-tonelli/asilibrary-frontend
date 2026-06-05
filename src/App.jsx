import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login/Login';
import Cadastro from './pages/Cadastro/Cadastro';
import Dashboard from './pages/Dashboard/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* URL inicial do site mostra a tela de Login */}
        <Route path="/" element={<Login />} />
        
        {/* URL /registrar mostra a tela de Cadastro */}
        <Route path="/registrar" element={<Cadastro />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* Nova Rota */}
      </Routes>
    </Router>
  );
}

export default App;