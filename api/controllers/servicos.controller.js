import * as servicosRepo from '../repositories/servicos.repository.js';

function validarId(paramId) {
  const id = Number(paramId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validarPayloadServico({ nome, descricao, duracao_minutos, preco }) {
  const erros = [];

  if (!nome || typeof nome !== 'string' || !nome.trim()) {
    erros.push('O campo "nome" é obrigatório.');
  }
  if (!descricao || typeof descricao !== 'string' || !descricao.trim()) {
    erros.push('O campo "descricao" é obrigatório.');
  }
  if (typeof duracao_minutos !== 'number' || !Number.isInteger(duracao_minutos) || duracao_minutos <= 0) {
    erros.push('O campo "duracao_minutos" deve ser um número inteiro maior que zero.');
  }
  if (typeof preco !== 'number' || Number.isNaN(preco) || preco < 0) {
    erros.push('O campo "preco" deve ser um número maior ou igual a zero.');
  }

  return erros;
}

function tratarErroPersistencia(res, erro) {
  console.error('[Erro de Persistência - Serviços]:', erro.message);

  if (erro.code === 'SQLITE_CONSTRAINT') {
    if (erro.message.includes('UNIQUE')) {
      return res.status(409).json({
        erro: 'Conflito de unicidade',
        mensagem: 'Já existe um serviço cadastrado com esse nome.'
      });
    }
    if (erro.message.includes('FOREIGN KEY')) {
      return res.status(409).json({
        erro: 'Violação de integridade referencial',
        mensagem: 'Não é possível excluir este serviço porque existem agendamentos vinculados a ele.'
      });
    }
    return res.status(400).json({
      erro: 'Violação de restrição do banco de dados',
      mensagem: 'Os dados enviados violam as regras de integridade do banco.'
    });
  }

  return res.status(500).json({
    erro: 'Erro interno de persistência',
    mensagem: 'Não foi possível concluir a operação no banco de dados.'
  });
}

export async function listarServicos(req, res) {
  try {
    const servicos = await servicosRepo.listarTodos();
    return res.status(200).json({ total: servicos.length, data: servicos });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function buscarServicoPorId(req, res) {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: 'ID inválido', mensagem: 'Informe um ID numérico inteiro positivo.' });
  }

  try {
    const servico = await servicosRepo.buscarPorId(id);
    if (!servico) {
      return res.status(404).json({ erro: 'Não encontrado', mensagem: `Serviço com ID ${id} não encontrado.` });
    }
    return res.status(200).json({ data: servico });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function criarServico(req, res) {
  const erros = validarPayloadServico(req.body);
  if (erros.length > 0) {
    return res.status(400).json({ erro: 'Dados inválidos', detalhes: erros });
  }

  try {
    const novo = await servicosRepo.criar({
      nome: req.body.nome.trim(),
      descricao: req.body.descricao.trim(),
      duracao_minutos: req.body.duracao_minutos,
      preco: req.body.preco
    });
    return res.status(201).json({ mensagem: 'Serviço cadastrado com sucesso.', data: novo });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function atualizarServico(req, res) {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: 'ID inválido', mensagem: 'Informe um ID numérico inteiro positivo.' });
  }

  try {
    const existente = await servicosRepo.buscarPorId(id);
    if (!existente) {
      return res.status(404).json({ erro: 'Não encontrado', mensagem: `Serviço com ID ${id} não encontrado.` });
    }

    const dadosAtualizados = {
      nome: req.body.nome !== undefined ? req.body.nome : existente.nome,
      descricao: req.body.descricao !== undefined ? req.body.descricao : existente.descricao,
      duracao_minutos: req.body.duracao_minutos !== undefined ? req.body.duracao_minutos : existente.duracao_minutos,
      preco: req.body.preco !== undefined ? req.body.preco : existente.preco
    };

    const erros = validarPayloadServico(dadosAtualizados);
    if (erros.length > 0) {
      return res.status(400).json({ erro: 'Dados inválidos', detalhes: erros });
    }

    const atualizado = await servicosRepo.atualizar(id, {
      ...dadosAtualizados,
      nome: dadosAtualizados.nome.trim(),
      descricao: dadosAtualizados.descricao.trim()
    });

    return res.status(200).json({ mensagem: 'Serviço atualizado com sucesso.', data: atualizado });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}

export async function removerServico(req, res) {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: 'ID inválido', mensagem: 'Informe um ID numérico inteiro positivo.' });
  }

  try {
    const existente = await servicosRepo.buscarPorId(id);
    if (!existente) {
      return res.status(404).json({ erro: 'Não encontrado', mensagem: `Serviço com ID ${id} não encontrado.` });
    }

    await servicosRepo.remover(id);
    return res.status(200).json({ mensagem: `Serviço ${id} removido com sucesso.` });
  } catch (erro) {
    return tratarErroPersistencia(res, erro);
  }
}