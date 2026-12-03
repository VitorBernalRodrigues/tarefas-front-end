import { useEffect, useState } from 'react';
import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from '../api.js';
import { filtrarTarefas } from '../utils/tarefas.js';
import FormularioTarefa from './FormularioTarefa.jsx';
import ListaTarefas from './ListaTarefas.jsx';
import Busca from './Busca.jsx';

export default function Dashboard({ usuario, aoSair }) {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [termo, setTermo] = useState('');
  const [emEdicao, setEmEdicao] = useState(null);
  const [saindo, setSaindo] = useState(false);
  const [idOcupada, setIdOcupada] = useState(null);

  useEffect(() => {
    const controlador = new AbortController();

    async function carregar() {
      try {
        const lista = await apiGet('/tarefas', { signal: controlador.signal });
        setTarefas(lista);
        setErro('');
      } catch (falha) {
        if (falha.name === 'AbortError') return;
        setErro(falha.message);
      } finally {
        if (!controlador.signal.aborted) setCarregando(false);
      }
    }

    carregar();
    return () => controlador.abort();
  }, []);

  async function salvar(dados) {
    if (emEdicao) {
      const atualizada = await apiPut(`/tarefas/${emEdicao.id}`, dados);
      setTarefas((atuais) => atuais.map((t) => (t.id === atualizada.id ? atualizada : t)));
      setEmEdicao(null);
      setAviso('Tarefa atualizada.');
    } else {
      const criada = await apiPost('/tarefas', dados);
      setTarefas((atuais) => [criada, ...atuais]);
      setAviso('Tarefa cadastrada.');
    }
  }

  async function excluir(tarefa) {
    setAviso('');
    try {
      await apiDelete(`/tarefas/${tarefa.id}`);
      setTarefas((atuais) => atuais.filter((t) => t.id !== tarefa.id));
      if (emEdicao?.id === tarefa.id) setEmEdicao(null);
      setAviso('Tarefa excluída.');
    } catch (falha) {
      setAviso(falha.message);
    }
  }

  // acao: 'iniciar' (Pendente → Em Andamento) ou 'concluir' (Em Andamento → Concluída)
  async function mudarStatus(tarefa, acao, mensagem) {
    setAviso('');
    setIdOcupada(tarefa.id);
    try {
      const atualizada = await apiPatch(`/tarefas/${tarefa.id}/${acao}`);
      setTarefas((atuais) => atuais.map((t) => (t.id === atualizada.id ? atualizada : t)));
      if (emEdicao?.id === atualizada.id) setEmEdicao(atualizada);
      setAviso(mensagem);
    } catch (falha) {
      setAviso(falha.message);
    } finally {
      setIdOcupada(null);
    }
  }

  function editar(tarefa) {
    setAviso('');
    setEmEdicao(tarefa);
  }

  async function sair() {
    setSaindo(true);
    try {
      await aoSair();
    } catch (falha) {
      setAviso(falha.message);
      setSaindo(false);
    }
  }

  const visiveis = filtrarTarefas(tarefas, termo);

  return (
    <div className="app">
      <header className="cabecalho">
        <div>
          <h1>Tarefas da equipe</h1>
          <p>Cadastre, acompanhe e conclua o que cada um tem para fazer.</p>
        </div>
        <div className="sessao">
          <span className="contador">{tarefas.length === 1 ? '1 tarefa' : `${tarefas.length} tarefas`}</span>
          <span className="usuario-logado">Olá, {usuario.name}</span>
          <button type="button" className="botao-secundario" onClick={sair} disabled={saindo}>
            {saindo ? 'Saindo...' : 'Sair'}
          </button>
        </div>
      </header>

      <main className="conteudo">
        <section className="painel-formulario">
          <FormularioTarefa tarefaEmEdicao={emEdicao} aoSalvar={salvar} aoCancelar={() => setEmEdicao(null)} />
        </section>

        <section className="painel-lista">
          <div className="lista-topo">
            <h2>Tarefas</h2>
            <Busca termo={termo} aoMudar={setTermo} />
          </div>
          {aviso && <p className="aviso" role="status">{aviso}</p>}
          <ListaTarefas
            tarefas={visiveis}
            carregando={carregando}
            erro={erro}
            temBusca={termo.trim() !== ''}
            idEmEdicao={emEdicao?.id}
            idOcupada={idOcupada}
            aoEditar={editar}
            aoExcluir={excluir}
            aoIniciar={(tarefa) => mudarStatus(tarefa, 'iniciar', 'Tarefa em andamento.')}
            aoConcluir={(tarefa) => mudarStatus(tarefa, 'concluir', 'Tarefa concluída.')}
          />
        </section>
      </main>
    </div>
  );
}
