import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login/Login';
import Cadastro from './pages/Cadastro/Cadastro';
import Dashboard from './pages/Dashboard/Dashboard';
import RecuperarSenha from './pages/RecuperacaoSenha/RecuperarSenha'; // 🔥 1. IMPORTAÇÃO ADICIONADA!

function App() {
  return (
    <Router>
      <Routes>
        {/* URL inicial do site mostra a tela de Login */}
        <Route path="/" element={<Login />} />
        
        {/* URL /registrar mostra a tela de Cadastro */}
        <Route path="/registrar" element={<Cadastro />} />
        
        {/* URL /dashboard mostra a tela de Dashboard principal */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* 🔥 2. NOVA ROTA DE RECUPERAÇÃO DE SENHA ADICIONADA! */}
        <Route path="/recuperar-senha" element={<RecuperarSenha />} /> 
      </Routes>
    </Router>
  );
}

export default App;