import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // Adicionado o Link aqui

function Login() {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Faz a requisição para o Java
      const resposta = await axios.post('http://localhost:8081/api/usuarios/login', { login, senha });
      
      // O Java agora nos devolve o objeto do usuário completo em resposta.data
      const usuarioLogado = resposta.data; 

      // Armazenamos os dados REAIS de sessão vindos do banco de dados!
      localStorage.setItem('usuarioId', usuarioLogado.id); // Captura o ID real do banco!
      localStorage.setItem('usuarioLogin', usuarioLogado.login);
      
      alert(`Bem-vindo de volta, ${usuarioLogado.login}!`);
      navigate('/dashboard'); // Redireciona para a página principal
    } catch (error) {
      // Se der Erro 404 (Usuário não cadastrado), joga direto para a criação de conta!
      if (error.response && error.response.status === 404) {
        alert("Usuário não encontrado! Redirecionando para a tela de cadastro...");
        navigate('/registrar');
      } else {
        setMensagem(error.response?.data || 'Erro ao tentar fazer login.');
      }
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>Login - Bookboxd 📚</h2>
      
      <form onSubmit={handleLogin}>
        <input 
          type="text" 
          placeholder="Usuário" 
          value={login} 
          onChange={(e) => setLogin(e.target.value)} 
          required 
          style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} 
        />
        
        <input 
          type="password" 
          placeholder="Senha" 
          value={senha} 
          onChange={(e) => setSenha(e.target.value)} 
          required 
          style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} 
        />
        
        <button 
          type="submit" 
          style={{ width: '100%', padding: '10px', background: '#00c030', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Entrar
        </button>
      </form>

      {/* Exibição de mensagens de erro do Java */}
      {mensagem && <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>{mensagem}</p>}
      
      {/* 🔐 LINK DE RECUPERAÇÃO DE SENHA ADICIONADO AQUI */}
      <div style={{ marginTop: '15px', textAlign: 'center' }}>
        <Link 
          to="/recuperar-senha" 
          style={{ color: '#0077ff', textDecoration: 'none', fontSize: '14px' }}
        >
          Esqueci minha senha
        </Link>
      </div>

      <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '15px 0' }} />

      <p 
        onClick={() => navigate('/registrar')} 
        style={{ cursor: 'pointer', color: '#666', fontSize: '14px', textAlign: 'center' }}
      >
        Não tem uma conta? <span style={{ color: '#0077ff' }}>Crie uma aqui.</span>
      </p>
    </div>
  );
}

export default Login;