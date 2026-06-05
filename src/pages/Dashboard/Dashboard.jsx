import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [livros, setLivros] = useState([]);
  const [nomeLivro, setNomeLivro] = useState('');
  const [autorLivro, setAutorLivro] = useState('');
  
  // Estados para a Avaliação
  const [livroSelecionado, setLivroSelecionado] = useState('');
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState('');
  
  const navigate = useNavigate();
  
  // Pegamos o ID e o nome do utilizador que guardámos no Login
  const usuarioId = localStorage.getItem('usuarioId');
  const usuarioLogin = localStorage.getItem('usuarioLogin');

  // Função para procurar os livros no Java assim que a página abre
  const carregarLivros = async () => {
    try {
      const resposta = await axios.get('http://localhost:8081/api/livros');
      setLivros(resposta.data);
    } catch (error) {
      console.error("Erro ao carregar livros", error);
    }
  };

  useEffect(() => {
    // Se o utilizador não estiver logado, expulsa-o para a tela de login
    if (!usuarioId) {
      navigate('/');
    } else {
      carregarLivros();
    }
  }, [usuarioId]);

  // 1. Função para Cadastrar um Livro Novo
  const handleCadastrarLivro = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8081/api/livros/cadastrar', {
        nome: nomeLivro,
        autor: autorLivro
      });
      alert('Livro adicionado ao catálogo!');
      setNomeLivro('');
      setAutorLivro('');
      carregarLivros(); // Atualiza a lista automaticamente
    } catch (error) {
      alert('Erro ao cadastrar livro.');
    }
  };

  // 2. Função para Enviar a Avaliação (Voto estilo Letterboxd)
  const handleEnviarAvaliacao = async (e) => {
    e.preventDefault();
    if (!livroSelecionado) {
      alert('Por favor, selecione um livro para avaliar!');
      return;
    }

    try {
      const resposta = await axios.post(
        `http://localhost:8081/api/avaliacoes/votar?usuarioId=${usuarioId}&livroId=${livroSelecionado}`,
        {
          nota: parseFloat(nota),
          comentario: comentario
        }
      );
      alert(resposta.data);
      setComentario('');
      setLivroSelecionado('');
    } catch (error) {
      alert('Erro ao enviar avaliação.');
    }
  };

  // Função para fazer Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <h2>Bookboxd 📚</h2>
        <div>
          <span>Olá, <strong>{usuarioLogin}</strong>! </span>
          <button onClick={handleLogout} style={{ background: '#ff4444', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Sair</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
        
        {/* LADO ESQUERDO: Catálogo e Cadastro de Livros */}
        <div style={{ flex: 1 }}>
          <h3>Catálogo de Livros</h3>
          {livros.length === 0 ? (
            <p style={{ color: 'gray' }}>Nenhum livro cadastrado ainda.</p>
          ) : (
            <ul style={{ paddingLeft: '20px' }}>
              {livros.map((livro) => (
                <li key={livro.id} style={{ marginBottom: '5px' }}>
                  <strong>{livro.nome}</strong> - {livro.autor} <span style={{ color: 'gray', fontSize: '12px' }}>(ID: {livro.id})</span>
                </li>
              ))}
            </ul>
          )}

          <h4 style={{ marginTop: '30px' }}>Adicionar Novo Livro</h4>
          <form onSubmit={handleCadastrarLivro}>
            <input type="text" placeholder="Nome do Livro" value={nomeLivro} onChange={(e) => setNomeLivro(e.target.value)} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
            <input type="text" placeholder="Autor" value={autorLivro} onChange={(e) => setAutorLivro(e.target.value)} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
            <button type="submit" style={{ padding: '8px 15px', background: '#0077ff', color: 'white', border: 'none', cursor: 'pointer' }}>Adicionar</button>
          </form>
        </div>

        {/* LADO DIREITO: Formuário de Avaliação */}
        <div style={{ flex: 1, background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
          <h3>Deixar uma Avaliação</h3>
          <form onSubmit={handleEnviarAvaliacao}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Escolha o Livro:</label>
            <select 
              value={livroSelecionado} 
              onChange={(e) => setLivroSelecionado(e.target.value)}
              style={{ width: '100%', padding: '8px', marginBottom: '15px' }}
            >
              <option value="">-- Selecione um Livro --</option>
              {livros.map((livro) => (
                <option key={livro.id} value={livro.id}>{livro.nome}</option>
              ))}
            </select>

            <label style={{ display: 'block', marginBottom: '5px' }}>Nota (0 a 5):</label>
            <input 
              type="number" 
              step="0.5" 
              min="0" 
              max="5" 
              value={nota} 
              onChange={(e) => setNota(e.target.value)} 
              style={{ width: '100%', padding: '8px', marginBottom: '15px' }}
            />

            <label style={{ display: 'block', marginBottom: '5px' }}>Comentário / Resenha:</label>
            <textarea 
              placeholder="O que achou deste livro?" 
              value={comentario} 
              onChange={(e) => setComentario(e.target.value)} 
              required 
              style={{ width: '100%', padding: '8px', height: '8px', minHeight: '80px', marginBottom: '15px' }}
            />

            <button type="submit" style={{ width: '100%', padding: '10px', background: '#00c030', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
              Submeter Avaliação
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;