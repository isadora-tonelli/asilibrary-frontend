import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Cadastro() {
  const [email, setEmail] = useState('');
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const navigate = useNavigate();

  const handleCadastro = async (e) => {
    e.preventDefault();
    try {
      // Envia os dados para o seu Java na porta 8081
      const resposta = await axios.post('http://localhost:8081/api/usuarios/registrar', {
        email,
        login,
        senha
      });
      alert(resposta.data); // "Usuário registrado com sucesso!"
      navigate('/'); // Joga o usuário de volta para o Login
    } catch (error) {
      setMensagem(error.response?.data || 'Erro ao realizar o cadastro.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>Criar Conta - Bookboxd</h2>
      <form onSubmit={handleCadastro}>
        <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input type="text" placeholder="Nome de Usuário (Login)" value={login} onChange={(e) => setLogin(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#00c030', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Cadastrar</button>
      </form>
      {mensagem && <p style={{ color: 'red', marginTop: '10px' }}>{mensagem}</p>}
      <p onClick={() => navigate('/')} style={{ cursor: 'pointer', color: '#0077ff', marginTop: '15px', textAlign: 'center' }}>Já tem uma conta? Faça login aqui.</p>
    </div>
  );
}

export default Cadastro;