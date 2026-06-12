import React, { useState } from 'react';
import axios from 'axios';

export default function RecuperarSenha() {
    // Estados para os inputs
    const [email, setEmail] = useState('');
    const [token, setToken] = useState('');
    const [novaSenha, setNovaSenha] = useState('');

    // Estados para controle da tela e mensagens
    const [passoDois, setPassoDois] = useState(false);
    const [mensagem, setMensagem] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

  // ETAPA 1: Solicitar o envio do e-mail com o token (Body Seguro!)
    const manipularSolicitacaoEmail = async (e) => {
        e.preventDefault();
        setCarregando(true);
        setMensagem('');
        setErro('');

        try {
            // A URL fica limpa e o e-mail vai escondido no objeto abaixo
            await axios.post('http://localhost:8081/api/usuarios/recuperar-senha', {
                email: email
            });
            
            setMensagem('Código de verificação enviado para o seu e-mail!');
            setPassoDois(true); // Libera os campos de redefinição na tela
        } catch (err) {
            setErro(err.response?.data || 'Erro ao tentar solicitar recuperação.');
        } finally {
            setCarregando(false);
        }
    };

    // ETAPA 2: Enviar o token e a nova senha no Corpo (Seguro!)
    const manipularRedefinicaoSenha = async (e) => {
        e.preventDefault();
        setCarregando(true);
        setMensagem('');
        setErro('');

        try {
            // Aqui enviamos o objeto limpo no BODY (segurança máxima que ajustamos!)
            const resposta = await axios.post('http://localhost:8081/api/usuarios/redefinir-senha', {
                email: email,
                token: token,
                novaSenha: novaSenha
            });

            setMensagem(resposta.data);
            // Limpa os campos após o sucesso
            setToken('');
            setNovaSenha('');
        } catch (err) {
            setErro(err.response?.data || 'Erro ao redefinir senha. Verifique os dados.');
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Recuperação de Senha 📚</h2>
            
            {/* Exibição de alertas de feedback */}
            {mensagem && <p style={{ color: 'green', fontWeight: 'bold' }}>{mensagem}</p>}
            {erro && <p style={{ color: 'red', fontWeight: 'bold' }}>{erro}</p>}

            {/* SE NÃO FOR O PASSO 2: Mostra apenas o formulário de e-mail */}
            {!passoDois ? (
                <form onSubmit={manipularSolicitacaoEmail}>
                    <p>Digite o e-mail cadastrado para receber o código de validação.</p>
                    <div style={{ marginBottom: '15px' }}>
                        <label>E-mail:</label>
                        <input 
                            type="email" 
                            required 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        />
                    </div>
                    <button type="submit" disabled={carregando} style={{ padding: '10px 20px', cursor: 'pointer' }}>
                        {carregando ? 'Enviando...' : 'Enviar Código'}
                    </button>
                </form>
            ) : (
                /* SE FOR O PASSO 2: Esconde o botão de enviar e-mail e mostra os campos do token e senha */
                <form onSubmit={manipularRedefinicaoSenha}>
                    <p>Insira o código de 6 dígitos enviado ao seu e-mail e escolha sua nova senha.</p>
                    
                    <div style={{ marginBottom: '15px' }}>
                        <label>Código de Verificação (Token):</label>
                        <input 
                            type="text" 
                            required 
                            maxLength="6"
                            value={token} 
                            onChange={(e) => setToken(e.target.value)}
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label>Nova Senha:</label>
                        <input 
                            type="password" 
                            required 
                            value={novaSenha} 
                            onChange={(e) => setNovaSenha(e.target.value)}
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        />
                    </div>

                    <button type="submit" disabled={carregando} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
                        {carregando ? 'Salvando...' : 'Alterar Senha'}
                    </button>
                    
                    <button type="button" onClick={() => setPassoDois(false)} style={{ display: 'block', marginTop: '10px', background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}>
                        Voltar/Reenviar e-mail
                    </button>
                </form>
            )}
        </div>
    );
}