import { getDb } from '../database/db.js';

export async function listarTodos() {
  const db = await getDb();
  return db.all('SELECT id, nome, descricao, duracao_minutos, preco FROM servicos ORDER BY id ASC');
}

export async function buscarPorId(id) {
  const db = await getDb();
  return db.get('SELECT id, nome, descricao, duracao_minutos, preco FROM servicos WHERE id = ?', [id]);
}

export async function criar({ nome, descricao, duracao_minutos, preco }) {
  const db = await getDb();
  const resultado = await db.run(
    'INSERT INTO servicos (nome, descricao, duracao_minutos, preco) VALUES (?, ?, ?, ?)',
    [nome, descricao, duracao_minutos, preco]
  );
  return buscarPorId(resultado.lastID);
}

export async function atualizar(id, { nome, descricao, duracao_minutos, preco }) {
  const db = await getDb();
  await db.run(
    'UPDATE servicos SET nome = ?, descricao = ?, duracao_minutos = ?, preco = ? WHERE id = ?',
    [nome, descricao, duracao_minutos, preco, id]
  );
  return buscarPorId(id);
}

export async function remover(id) {
  const db = await getDb();
  const resultado = await db.run('DELETE FROM servicos WHERE id = ?', [id]);
  return resultado.changes > 0;
}