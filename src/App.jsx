import { useState } from 'react';
import { authClient, cadastrar, entrar, sair } from './auth.js';
import TelaLogin from './components/TelaLogin.jsx';
import TelaCadastro from './components/TelaCadastro.jsx';
import Dashboard from './components/Dashboard.jsx';

export default function App() {
  // useSession acompanha o login: muda sozinho depois de entrar, cadastrar ou sair
  const { data: sessao, isPending } = authClient.useSession();
  const [tela, setTela] = useState('login');

  if (isPending) {
    return <p className="estado tela-carregando">Carregando...</p>;
  }

  if (sessao) {
    return <Dashboard usuario={sessao.user} aoSair={sair} />;
  }

  if (tela === 'cadastro') {
    return <TelaCadastro aoCadastrar={cadastrar} aoIrParaLogin={() => setTela('login')} />;
  }

  return <TelaLogin aoEntrar={entrar} aoIrParaCadastro={() => setTela('cadastro')} />;
}
