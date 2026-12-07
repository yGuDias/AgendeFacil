import { useEffect, useState } from 'react';
import {
  listarServicos,
  listarAgendamentos,
  buscarAgendamentoPorId,
  criarAgendamento,
  atualizarAgendamento,
  atualizarStatusAgendamento,
  removerAgendamento
} from './services/api';
import { FeedbackMessage } from './components/FeedbackMessage';
import { ServicosVitrine } from './components/ServicosVitrine';
import { AgendamentoForm } from './components/AgendamentoForm';
import { AgendamentoList } from './components/AgendamentoList';
import { AgendamentoDetalhes } from './components/AgendamentoDetalhes';

export default function App() {
  const [telaAtiva, setTelaAtiva] = useState('inicio');
  const [servicoPreSelecionado, setServicoPreSelecionado] = useState('');

  const [servicos, setServicos] = useState([]);
  const [agendamentos, setAgendamentos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('Todos');

  const [agendamentoEmEdicao, setAgendamentoEmEdicao] = useState(null);

  const [detalhesAberto, setDetalhesAberto] = useState(false);
  const [agendamentoDetalhes, setAgendamentoDetalhes] = useState(null);
  const [carregandoDetalhes, setCarregandoDetalhes] = useState(false);
  const [erroDetalhes, setErroDetalhes] = useState('');

  async function carregarDados() {
    setCarregando(true);
    setErro('');
    try {
      const [listaServicos, listaAgendamentos] = await Promise.all([
        listarServicos(),
        listarAgendamentos()
      ]);
      setServicos(listaServicos);
      setAgendamentos(listaAgendamentos);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    let ativo = true;

    async function inicializar() {
      try {
        const [listaServicos, listaAgendamentos] = await Promise.all([
          listarServicos(),
          listarAgendamentos()
        ]);
        if (!ativo) return;
        setServicos(listaServicos);
        setAgendamentos(listaAgendamentos);
      } catch (e) {
        if (ativo) setErro(e.message);
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    inicializar();
    return () => {
      ativo = false;
    };
  }, []);

  function handleNavegar(novaTela) {
    setTelaAtiva(novaTela);
    setSucesso('');
    if (novaTela !== 'admin') {
      setAgendamentoEmEdicao(null);
    }
    if (novaTela !== 'agendar') {
      setServicoPreSelecionado('');
    }
  }

  function handleEscolherServico(servicoId) {
    setServicoPreSelecionado(String(servicoId));
    setAgendamentoEmEdicao(null);
    setSucesso('');
    setTelaAtiva('agendar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleVisualizar(id) {
    setDetalhesAberto(true);
    setCarregandoDetalhes(true);
    setErroDetalhes('');
    setAgendamentoDetalhes(null);

    try {
      const detalhe = await buscarAgendamentoPorId(id);
      setAgendamentoDetalhes(detalhe);
    } catch (e) {
      setErroDetalhes(e.message);
    } finally {
      setCarregandoDetalhes(false);
    }
  }

  async function handleCriar(dadosFormulario) {
    setSalvando(true);
    setErro('');
    setSucesso('');

    try {
      const criado = await criarAgendamento(dadosFormulario);
      setAgendamentos((atual) => [...atual, criado]);
      setServicoPreSelecionado('');
      setSucesso(
        `Agendamento #${criado.id} realizado com sucesso! Você já pode acompanhá-lo no Painel Administrativo.`
      );
      return true;
    } catch (e) {
      setErro(e.message);
      return false;
    } finally {
      setSalvando(false);
    }
  }

  async function handleEditarSalvar(dadosFormulario) {
    if (!agendamentoEmEdicao) return false;

    setSalvando(true);
    setErro('');
    setSucesso('');

    try {
      const atualizado = await atualizarAgendamento(agendamentoEmEdicao.id, dadosFormulario);
      setAgendamentos((atual) =>
        atual.map((item) => (item.id === atualizado.id ? atualizado : item))
      );
      if (agendamentoDetalhes?.id === atualizado.id) {
        setAgendamentoDetalhes(atualizado);
      }
      setAgendamentoEmEdicao(null);
      setSucesso(`Agendamento #${atualizado.id} atualizado com sucesso.`);
      return true;
    } catch (e) {
      setErro(e.message);
      return false;
    } finally {
      setSalvando(false);
    }
  }

  async function handleAlterarStatus(id, novoStatus) {
    setSalvando(true);
    setErro('');
    setSucesso('');

    try {
      const atualizado = await atualizarStatusAgendamento(id, novoStatus);
      setAgendamentos((atual) =>
        atual.map((item) => (item.id === atualizado.id ? atualizado : item))
      );
      if (agendamentoDetalhes?.id === atualizado.id) {
        setAgendamentoDetalhes(atualizado);
      }
      setSucesso(`Status do agendamento #${id} alterado para ${novoStatus}.`);
    } catch (e) {
      setErro(e.message);
    } finally {
      setSalvando(false);
    }
  }

  async function handleExcluir(agendamento) {
    const confirmou = window.confirm(
      `Deseja realmente excluir o agendamento #${agendamento.id} de ${agendamento.cliente}?`
    );
    if (!confirmou) return;

    setSalvando(true);
    setErro('');
    setSucesso('');

    try {
      await removerAgendamento(agendamento.id);
      setAgendamentos((atual) => atual.filter((item) => item.id !== agendamento.id));
      if (agendamentoEmEdicao?.id === agendamento.id) {
        setAgendamentoEmEdicao(null);
      }
      if (agendamentoDetalhes?.id === agendamento.id) {
        setDetalhesAberto(false);
        setAgendamentoDetalhes(null);
      }
      setSucesso(`Agendamento #${agendamento.id} excluído com sucesso.`);
    } catch (e) {
      setErro(e.message);
    } finally {
      setSalvando(false);
    }
  }

  const agendamentosFiltrados =
    filtroStatus === 'Todos'
      ? agendamentos
      : agendamentos.filter((item) => item.status === filtroStatus);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-conteudo">
          <h1>AgendeFácil</h1>
          <p>A sua solução simples e rápida para agendamentos</p>

          <nav className="app-nav" aria-label="Navegação principal">
            <ul>
              <li>
                <button
                  type="button"
                  className={`nav-btn ${telaAtiva === 'inicio' ? 'nav-btn-ativo' : ''}`}
                  onClick={() => handleNavegar('inicio')}
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-btn ${telaAtiva === 'agendar' ? 'nav-btn-ativo' : ''}`}
                  onClick={() => handleNavegar('agendar')}
                >
                  Agendar Horário
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-btn ${telaAtiva === 'admin' ? 'nav-btn-ativo' : ''}`}
                  onClick={() => handleNavegar('admin')}
                >
                  Painel Administrativo ({agendamentos.length})
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {carregando && (
          <FeedbackMessage tipo="carregando" mensagem="Carregando serviços e agendamentos da API..." />
        )}
        <FeedbackMessage tipo="erro" mensagem={erro} aoFechar={() => setErro('')} />
        <FeedbackMessage tipo="sucesso" mensagem={sucesso} aoFechar={() => setSucesso('')} />

        {telaAtiva === 'inicio' && (
          <ServicosVitrine
            servicos={servicos}
            carregando={carregando}
            aoEscolherServico={handleEscolherServico}
            aoRecarregar={carregarDados}
          />
        )}

        {telaAtiva === 'agendar' && (
          <AgendamentoForm
            key={`novo-${servicoPreSelecionado || 'livre'}`}
            servicos={servicos}
            servicoInicialId={servicoPreSelecionado}
            salvando={salvando}
            aoSalvar={handleCriar}
          />
        )}

        {telaAtiva === 'admin' && (
          <>
            {agendamentoEmEdicao && (
              <AgendamentoForm
                key={`editar-${agendamentoEmEdicao.id}`}
                servicos={servicos}
                agendamentoEmEdicao={agendamentoEmEdicao}
                salvando={salvando}
                aoSalvar={handleEditarSalvar}
                aoCancelarEdicao={() => setAgendamentoEmEdicao(null)}
              />
            )}

            <AgendamentoDetalhes
              aberto={detalhesAberto}
              agendamento={agendamentoDetalhes}
              carregando={carregandoDetalhes}
              erro={erroDetalhes}
              aoFechar={() => setDetalhesAberto(false)}
              aoEditar={(item) => {
                setAgendamentoEmEdicao(item);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <AgendamentoList
              agendamentos={agendamentosFiltrados}
              carregando={carregando}
              salvando={salvando}
              filtroStatus={filtroStatus}
              aoMudarFiltro={setFiltroStatus}
              aoRecarregar={carregarDados}
              aoVisualizar={handleVisualizar}
              aoEditar={(item) => {
                setAgendamentoEmEdicao(item);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aoAlterarStatus={handleAlterarStatus}
              aoExcluir={handleExcluir}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 AgendeFácil — Todos os direitos reservados (React + Vite + API REST)</p>
      </footer>
    </div>
  );
}