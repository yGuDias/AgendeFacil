import { StatusBadge } from './StatusBadge';
import { FeedbackMessage } from './FeedbackMessage';

export function AgendamentoDetalhes({
  aberto,
  agendamento,
  carregando,
  erro,
  aoFechar,
  aoEditar
}) {
  if (!aberto) return null;

  return (
    <section className="card card-detalhes" aria-label="Detalhes do agendamento">
      <div className="card-header">
        <h2>Detalhes do Agendamento</h2>
        <button type="button" className="btn btn-secundario" onClick={aoFechar}>
          Fechar
        </button>
      </div>

      {carregando && <FeedbackMessage tipo="carregando" mensagem="Consultando detalhes na API..." />}
      {erro && <FeedbackMessage tipo="erro" mensagem={erro} />}

      {!carregando && !erro && agendamento && (
        <div className="detalhes-grid">
          <div>
            <span className="detalhe-rotulo">ID</span>
            <p>#{agendamento.id}</p>
          </div>
          <div>
            <span className="detalhe-rotulo">Status</span>
            <p>
              <StatusBadge status={agendamento.status} />
            </p>
          </div>
          <div>
            <span className="detalhe-rotulo">Cliente</span>
            <p>{agendamento.cliente}</p>
          </div>
          <div>
            <span className="detalhe-rotulo">Telefone</span>
            <p>{agendamento.telefone}</p>
          </div>
          <div>
            <span className="detalhe-rotulo">Serviço</span>
            <p>{agendamento.servico_nome || `Serviço #${agendamento.servico_id}`}</p>
          </div>
          <div>
            <span className="detalhe-rotulo">Valor e Duração</span>
            <p>
              {agendamento.servico_preco !== undefined
                ? `R$ ${Number(agendamento.servico_preco).toFixed(2)} (${agendamento.servico_duracao} min)`
                : 'Consulte o catálogo'}
            </p>
          </div>
          <div>
            <span className="detalhe-rotulo">Data</span>
            <p>{agendamento.data}</p>
          </div>
          <div>
            <span className="detalhe-rotulo">Horário</span>
            <p>{agendamento.horario}</p>
          </div>
          <div className="detalhes-acoes">
            <button
              type="button"
              className="btn btn-primario"
              onClick={() => aoEditar(agendamento)}
            >
              Editar este agendamento
            </button>
          </div>
        </div>
      )}
    </section>
  );
}