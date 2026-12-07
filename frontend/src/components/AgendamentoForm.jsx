import { useState } from 'react';

const STATUS_OPCOES = ['Pendente', 'Confirmado', 'Concluído', 'Cancelado'];

function obterDataHojeLocal() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function AgendamentoForm({
  servicos,
  servicoInicialId = '',
  agendamentoEmEdicao = null,
  salvando,
  aoSalvar,
  aoCancelarEdicao
}) {
  const [cliente, setCliente] = useState(agendamentoEmEdicao?.cliente || '');
  const [telefone, setTelefone] = useState(agendamentoEmEdicao?.telefone || '');
  const [servicoId, setServicoId] = useState(
    agendamentoEmEdicao?.servico_id
      ? String(agendamentoEmEdicao.servico_id)
      : servicoInicialId
        ? String(servicoInicialId)
        : ''
  );
  const [data, setData] = useState(agendamentoEmEdicao?.data || '');
  const [horario, setHorario] = useState(agendamentoEmEdicao?.horario || '');
  const [status, setStatus] = useState(agendamentoEmEdicao?.status || 'Pendente');
  const [erroLocal, setErroLocal] = useState('');

  const editando = Boolean(agendamentoEmEdicao);
  const hoje = obterDataHojeLocal();

  async function handleSubmit(evento) {
    evento.preventDefault();
    setErroLocal('');

    if (!cliente.trim() || !telefone.trim() || !servicoId || !data || !horario) {
      setErroLocal('Preencha todos os campos obrigatórios antes de salvar.');
      return;
    }

    if (!editando && data < hoje) {
      setErroLocal('Data inválida: não é permitido agendar em datas anteriores a hoje.');
      return;
    }

    const sucesso = await aoSalvar({
      cliente: cliente.trim(),
      telefone: telefone.trim(),
      servico_id: Number(servicoId),
      data,
      horario,
      status: editando ? status : 'Pendente'
    });

    if (sucesso && !editando) {
      setCliente('');
      setTelefone('');
      setServicoId('');
      setData('');
      setHorario('');
      setStatus('Pendente');
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2>{editando ? `Editar Agendamento #${agendamentoEmEdicao.id}` : 'Faça o seu Agendamento'}</h2>
          <p className="subtitulo-secao">
            {editando
              ? 'Altere os dados ou o status do atendimento e salve na API.'
              : 'Preencha os campos abaixo para reservar o seu horário com nossos profissionais.'}
          </p>
        </div>
        {editando && (
          <button type="button" className="btn btn-secundario" onClick={aoCancelarEdicao}>
            Cancelar edição
          </button>
        )}
      </div>

      {erroLocal && <p className="erro-inline">{erroLocal}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <fieldset className="form-fieldset">
          <legend>Informações do Cliente</legend>
          <div className="form-grid form-grid-2">
            <div className="campo">
              <label htmlFor="cliente">Nome Completo *</label>
              <input
                id="cliente"
                type="text"
                value={cliente}
                onChange={(e) => setCliente(e.target.value)}
                placeholder="Ex.: Ana Paula"
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="telefone">Telefone / WhatsApp *</label>
              <input
                id="telefone"
                type="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                placeholder="(62) 99999-9999"
                required
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="form-fieldset">
          <legend>Detalhes do Atendimento</legend>
          <div className="form-grid">
            <div className="campo">
              <label htmlFor="servico_id">Serviço *</label>
              <select
                id="servico_id"
                value={servicoId}
                onChange={(e) => setServicoId(e.target.value)}
                required
              >
                <option value="">Selecione um serviço...</option>
                {servicos.map((servico) => (
                  <option key={servico.id} value={servico.id}>
                    {servico.nome} — R$ {Number(servico.preco).toFixed(2)} ({servico.duracao_minutos} min)
                  </option>
                ))}
              </select>
            </div>

            <div className="campo">
              <label htmlFor="data">Data Desejada *</label>
              <input
                id="data"
                type="date"
                min={editando ? undefined : hoje}
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="horario">Horário *</label>
              <input
                id="horario"
                type="time"
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
                required
              />
            </div>

            {editando && (
              <div className="campo">
                <label htmlFor="status">Status do Agendamento</label>
                <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                  {STATUS_OPCOES.map((opcao) => (
                    <option key={opcao} value={opcao}>
                      {opcao}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </fieldset>

        <div className="form-acoes">
          <button type="submit" className="btn btn-primario" disabled={salvando}>
            {salvando ? 'Salvando...' : editando ? 'Salvar Alterações' : 'Confirmar Agendamento'}
          </button>
        </div>
      </form>
    </section>
  );
}