import { useState } from 'react';
import { validarLogin } from '../utils/autenticacao.js';

export default function TelaLogin({ aoEntrar, aoIrParaCadastro }) {
  const [campos, setCampos] = useState({ email: '', senha: '' });
  const [mensagem, setMensagem] = useState('');
  const [enviando, setEnviando] = useState(false);

  function alterar(evento) {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    try {
      validarLogin(campos);
    } catch (erro) {
      setMensagem(erro.message);
      return;
    }

    setEnviando(true);
    setMensagem('');
    try {
      await aoEntrar(campos);
    } catch (erro) {
      setMensagem(erro.message);
      setEnviando(false);
    }
  }

  return (
    <main className="tela-auth">
      <form className="formulario cartao-auth" onSubmit={enviar} noValidate>
        <div>
          <h1>Entrar</h1>
          <p className="subtitulo">Acesse as tarefas da sua equipe.</p>
        </div>

        <label>
          <span className="rotulo">E-mail</span>
          <input type="email" name="email" value={campos.email} onChange={alterar} autoComplete="email" />
        </label>

        <label>
          <span className="rotulo">Senha</span>
          <input type="password" name="senha" value={campos.senha} onChange={alterar} autoComplete="current-password" />
        </label>

        {mensagem && <p className="mensagem-erro" role="alert">{mensagem}</p>}

        <button type="submit" className="botao-primario" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>

        <p className="troca-tela">
          Ainda não tem conta?{' '}
          <button type="button" className="botao-link" onClick={aoIrParaCadastro} disabled={enviando}>
            Criar conta
          </button>
        </p>
      </form>
    </main>
  );
}
