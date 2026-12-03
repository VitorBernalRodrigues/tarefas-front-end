import { useState } from 'react';
import { SENHA_MINIMA, validarCadastro } from '../utils/autenticacao.js';

const VAZIO = { nome: '', email: '', senha: '', confirmacao: '' };

export default function TelaCadastro({ aoCadastrar, aoIrParaLogin }) {
  const [campos, setCampos] = useState(VAZIO);
  const [mensagem, setMensagem] = useState('');
  const [enviando, setEnviando] = useState(false);

  function alterar(evento) {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    try {
      validarCadastro(campos);
    } catch (erro) {
      setMensagem(erro.message);
      return;
    }

    setEnviando(true);
    setMensagem('');
    try {
      await aoCadastrar({ nome: campos.nome, email: campos.email, senha: campos.senha });
    } catch (erro) {
      setMensagem(erro.message);
      setEnviando(false);
    }
  }

  return (
    <main className="tela-auth">
      <form className="formulario cartao-auth" onSubmit={enviar} noValidate>
        <div>
          <h1>Criar conta</h1>
          <p className="subtitulo">Cadastre-se para gerenciar as tarefas da equipe.</p>
        </div>

        <label>
          <span className="rotulo">Nome</span>
          <input name="nome" value={campos.nome} onChange={alterar} autoComplete="name" />
        </label>

        <label>
          <span className="rotulo">E-mail</span>
          <input type="email" name="email" value={campos.email} onChange={alterar} autoComplete="email" />
        </label>

        <label>
          <span className="rotulo">Senha</span>
          <input type="password" name="senha" value={campos.senha} onChange={alterar} autoComplete="new-password" />
          <span className="dica">Mínimo de {SENHA_MINIMA} caracteres.</span>
        </label>

        <label>
          <span className="rotulo">Confirmar senha</span>
          <input type="password" name="confirmacao" value={campos.confirmacao} onChange={alterar} autoComplete="new-password" />
        </label>

        {mensagem && <p className="mensagem-erro" role="alert">{mensagem}</p>}

        <button type="submit" className="botao-primario" disabled={enviando}>
          {enviando ? 'Criando conta...' : 'Criar conta'}
        </button>

        <p className="troca-tela">
          Já tem conta?{' '}
          <button type="button" className="botao-link" onClick={aoIrParaLogin} disabled={enviando}>
            Entrar
          </button>
        </p>
      </form>
    </main>
  );
}
