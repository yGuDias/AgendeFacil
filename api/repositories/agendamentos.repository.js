import { getDb } from '../database/db.js';

const BASE_SELECT = `
  SELECT
    a.id,
    a.cliente,
    a.telefone,
    a.servico_id,
    s.nome AS servico_nome,
    s.preco AS servico_preco,
    s.duracao_minutos AS servico_duracao,
    a.data,
    a.horario,
    a.status,
    a.criado_em
  FROM agendamentos a
  INNER JOIN servicos s ON s.id = a.servico_id
`;

export async function listarTodos() {
  const db = await getDb();
  return db.all(`${BASE_SELECT} ORDER BY a.data ASC, a.horario ASC`);
}

export async function buscarPorId(id) {
  const db = await getDb();
  return db.get(`${BASE_SELECT} WHERE a.id = ?`, [id]);
}

export async function criar({ cliente, telefone, servico_id, data, horario, status = 'Pendente' }) {
  const db = await getDb();
  const resultado = await db.run(
    `INSERT INTO agendamentos (cliente, telefone, servico_id, data, horario, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [cliente, telefone, servico_id, data, horario, status]
  );
  return buscarPorId(resultado.lastID);
}

export async function atualizar(id, campos) {
  const db = await getDb();
  await db.run(
    `UPDATE agendamentos
     SET cliente = ?, telefone = ?, servico_id = ?, data = ?, horario = ?, status = ?
     WHERE id = ?`,
    [
      campos.cliente,
      campos.telefone,
      campos.servico_id,
      campos.data,
      campos.horario,
      campos.status,
      id
    ]
  );
  return buscarPorId(id);
}

export async function remover(id) {
  const db = await getDb();
  const resultado = await db.run('DELETE FROM agendamentos WHERE id = ?', [id]);
  return resultado.changes > 0;
}