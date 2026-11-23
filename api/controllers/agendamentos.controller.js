import * as agendamentosRepo from '../repositories/agendamentos.repository.js';
import * as servicosRepo from '../repositories/servicos.repository.js';

const STATUS_VALIDOS = ['Pendente', 'Confirmado', 'Concluído', 'Cancelado'];
const REGEX_DATA = /^\d{4}-\d{2}-\d{2}$/;
const REGEX_HORARIO = /^([01]\d|2[0-3]):[0-5]\d$/;

function validarId(paramId) {
  const id = Number(paramId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validarPayloadAgendamento({ cliente, telefone, servico_id, data, horario, status }) {
  const erros = [];

  if (!cliente || typeof cliente !== 'string' || !cliente.trim()) {
    erros.push('O campo "cliente" é obrigatório.');
  }
  if (!telefone || typeof telefone !== 'string' || !telefone.trim()) {
    erros.push('O campo "telefone" é obrigatório.');
  }
  if (!Number.isInteger(Number(servico_id)) || Number(servico_id) <= 0) {
    erros.push('O campo "servico_id" deve ser um número inteiro positivo.');
  }
  if (!data || !REGEX_DATA.test(data)) {
    erros.push('O campo "data" é obrigatório e deve estar no formato AAAA-MM-DD.');
  }
  if (!horario || !REGEX_HORARIO.test(horario)) {
    erros.push('O campo "horario" é obrigatório e deve estar no formato HH:MM.');
  }
  if (status !== undefined && !STATUS_VALIDOS.includes(status)) {
    erros.push(`O campo "status" deve ser um dos seguintes valores: ${STATUS_VALIDOS.join(', ')}.`);
  }

  return erros;
}

function tratarErroPersistencia(res, erro) {
  console.error('[Erro de Persistência - Agendamentos]:', erro.message);

  if (erro.code === 'SQLITE_CONSTRAINT') {
    if (erro.message.includes('FOREIGN KEY')) {
      return res.status(400).json({
        erro: 'Serviço inválido',
        mensagem: 'O servico_id informado não existe na tabela de serviços.'
      });
    }
    return res.status(400).json({
      erro: 'Violação de restrição do banco de dados',
      mensagem: 'Os dados informados violam as regras de integridade do banco.'
    });
  }

  return res.status(500).json({
    erro: 'Erro interno de persistência',
    mensagem: 'Não foi possível concluir a operação no banco de dados.'
  });
}

export async function listarAgendamentos(req, res) {
  try {
    const agendamentos = await agendamentosRepo.listarTodos();
    return res.status(200).json({ total: agendamentos.length, data: agendamentos });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function buscarAgendamentoPorId(req, res) {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: 'ID inválido', mensagem: 'Informe um ID numérico inteiro positivo.' });
  }

  try {
    const agendamento = await agendamentosRepo.buscarPorId(id);
    if (!agendamento) {
      return res.status(404).json({ erro: 'Não encontrado', mensagem: `Agendamento com ID ${id} não encontrado.` });
    }
    return res.status(200).json({ data: agendamento });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function criarAgendamento(req, res) {
  const erros = validarPayloadAgendamento(req.body);
  if (erros.length > 0) {
    return res.status(400).json({ erro: 'Dados inválidos', detalhes: erros });
  }

  try {
    const servicoId = Number(req.body.servico_id);
    const servicoExiste = await servicosRepo.buscarPorId(servicoId);
    if (!servicoExiste) {
      return res.status(404).json({
        erro: 'Serviço não encontrado',
        mensagem: `Não existe serviço cadastrado com ID ${servicoId}.`
      });
    }

    const novo = await agendamentosRepo.criar({
      cliente: req.body.cliente.trim(),
      telefone: req.body.telefone.trim(),
      servico_id: servicoId,
      data: req.body.data,
      horario: req.body.horario,
      status: req.body.status || 'Pendente'
    });

    return res.status(201).json({ mensagem: 'Agendamento criado com sucesso.', data: novo });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function atualizarAgendamento(req, res) {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: 'ID inválido', mensagem: 'Informe um ID numérico inteiro positivo.' });
  }

  try {
    const existente = await agendamentosRepo.buscarPorId(id);
    if (!existente) {
      return res.status(404).json({ erro: 'Não encontrado', mensagem: `Agendamento com ID ${id} não encontrado.` });
    }

    const dadosAtualizados = {
      cliente: req.body.cliente !== undefined ? req.body.cliente : existente.cliente,
      telefone: req.body.telefone !== undefined ? req.body.telefone : existente.telefone,
      servico_id: req.body.servico_id !== undefined ? Number(req.body.servico_id) : existente.servico_id,
      data: req.body.data !== undefined ? req.body.data : existente.data,
      horario: req.body.horario !== undefined ? req.body.horario : existente.horario,
      status: req.body.status !== undefined ? req.body.status : existente.status
    };

    const erros = validarPayloadAgendamento(dadosAtualizados);
    if (erros.length > 0) {
      return res.status(400).json({ erro: 'Dados inválidos', detalhes: erros });
    }

    const servicoExiste = await servicosRepo.buscarPorId(dadosAtualizados.servico_id);
    if (!servicoExiste) {
      return res.status(404).json({
        erro: 'Serviço não encontrado',
        mensagem: `Não existe serviço cadastrado com ID ${dadosAtualizados.servico_id}.`
      });
    }

    const atualizado = await agendamentosRepo.atualizar(id, {
      ...dadosAtualizados,
      cliente: dadosAtualizados.cliente.trim(),
      telefone: dadosAtualizados.telefone.trim()
    });

    return res.status(200).json({ mensagem: 'Agendamento atualizado com sucesso.', data: atualizado });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function removerAgendamento(req, res) {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: 'ID inválido', mensagem: 'Informe um ID numérico inteiro positivo.' });
  }

  try {
    const removido = await agendamentosRepo.remover(id);
    if (!removido) {
      return res.status(404).json({ erro: 'Não encontrado', mensagem: `Agendamento com ID ${id} não encontrado.` });
    }
    return res.status(200).json({ mensagem: `Agendamento ${id} removido com sucesso.` });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}