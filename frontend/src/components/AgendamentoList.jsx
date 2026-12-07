import { StatusBadge } from './StatusBadge';

export function AgendamentoList({
  agendamentos,
  carregando,
  salvando,
  filtroStatus,
  aoMudarFiltro,
  aoRecarregar,
  aoVisualizar,
  aoEditar,
  aoAlterarStatus,
  aoExcluir
}) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Agendamentos Cadastrados ({agendamentos.length})</h2>
        <div className="barra-filtros">
          <label htmlFor="filtro-status" className="sr-only">
            Filtrar por status
          </label>
          <select
            id="filtro-status"
            value={filtroStatus}
            onChange={(e) => aoMudarFiltro(e.target.value)}
          >
            <option value="Todos">Todos os status</option>
            <option value="Pendente">Pendente</option>
            <option value="Confirmado">Confirmado</option>
            <option value="Concluído">Concluído</option>
            <option value="Cancelado">Cancelado</option>
          </select>
          <button
            type="button"
            className="btn btn-secundario"
            onClick={aoRecarregar}
            disabled={carregando}
          >
            {carregando ? 'Atualizando...' : 'Recarregar'}
          </button>
        </div>
      </div>

      {carregando ? (
        <p className="estado-vazio">Carregando agendamentos da API...</p>
      ) : agendamentos.length === 0 ? (
        <p className="estado-vazio">Nenhum agendamento encontrado para o filtro selecionado.</p>
      ) : (
        <div className="tabela-wrapper">
          <table className="tabela-agendamentos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Serviço</th>
                <th>Data / Horário</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {agendamentos.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td>
                    <strong>{item.cliente}</strong>
                    <div className="subtexto">{item.telefone}</div>
                  </td>
                  <td>
                    {item.servico_nome || `Serviço #${item.servico_id}`}
                    {item.servico_preco !== undefined && (
                      <div className="subtexto">R$ {Number(item.servico_preco).toFixed(2)}</div>
                    )}
                  </td>
                  <td>
                    {item.data} às {item.horario}
                  </td>
                  <td>
                    <StatusBadge status={item.status} />
                  </td>
                  <td>
                    <div className="acoes-linha">
                      <button
                        type="button"
                        className="btn btn-pequeno btn-info"
                        onClick={() => aoVisualizar(item.id)}
                      >
                        Visualizar
                      </button>
                      <button
                        type="button"
                        className="btn btn-pequeno btn-secundario"
                        onClick={() => aoEditar(item)}
                      >
                        Editar
                      </button>
                      {item.status === 'Pendente' && (
                        <button
                          type="button"
                          className="btn btn-pequeno btn-sucesso"
                          disabled={salvando}
                          onClick={() => aoAlterarStatus(item.id, 'Confirmado')}
                        >
                          Confirmar
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-pequeno btn-perigo"
                        disabled={salvando}
                        onClick={() => aoExcluir(item)}
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}