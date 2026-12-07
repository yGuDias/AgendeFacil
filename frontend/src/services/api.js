const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function requisicao(endpoint, opcoes = {}) {
  let resposta;

  try {
    resposta = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...opcoes.headers
      },
      ...opcoes
    });
  } catch {
    throw new Error(
      'Não foi possível conectar à API (http://localhost:3000). Verifique se o servidor Back-end está em execução.'
    );
  }

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    const detalhes = Array.isArray(dados.detalhes) ? ` ${dados.detalhes.join(' ')}` : '';
    const mensagem = dados.mensagem || dados.erro || `Erro HTTP ${resposta.status}`;
    throw new Error(`${mensagem}${detalhes}`.trim());
  }

  return dados;
}

export async function listarServicos() {
  const resultado = await requisicao('/servicos');
  return Array.isArray(resultado) ? resultado : (resultado.data ?? []);
}

export async function listarAgendamentos() {
  const resultado = await requisicao('/agendamentos');
  return Array.isArray(resultado) ? resultado : (resultado.data ?? []);
}

export async function buscarAgendamentoPorId(id) {
  const resultado = await requisicao(`/agendamentos/${id}`);
  return resultado.data ?? resultado;
}

export async function criarAgendamento(payload) {
  const resultado = await requisicao('/agendamentos', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return resultado.data ?? resultado;
}

export async function atualizarAgendamento(id, payload) {
  const resultado = await requisicao(`/agendamentos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
  return resultado.data ?? resultado;
}

export async function atualizarStatusAgendamento(id, status) {
  const resultado = await requisicao(`/agendamentos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  });
  return resultado.data ?? resultado;
}

export async function removerAgendamento(id) {
  return requisicao(`/agendamentos/${id}`, {
    method: 'DELETE'
  });
}