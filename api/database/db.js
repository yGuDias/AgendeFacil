import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'agendefacil.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

let dbInstance = null;

export async function getDb() {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });

  // No SQLite, chaves estrangeiras precisam ser ativadas explicitamente por conexão
  await dbInstance.exec('PRAGMA foreign_keys = ON;');
  return dbInstance;
}

export async function initDatabase() {
  const db = await getDb();
  const schemaSql = await fs.readFile(SCHEMA_PATH, 'utf-8');
  await db.exec(schemaSql);

  // Carga inicial (seed) executada apenas na primeira criação do banco vazio
  const { total } = await db.get('SELECT COUNT(*) AS total FROM servicos');
  if (total === 0) {
    await db.run(
      `INSERT INTO servicos (nome, descricao, duracao_minutos, preco) VALUES
        (?, ?, ?, ?),
        (?, ?, ?, ?),
        (?, ?, ?, ?)`,
      [
        'Corte de Cabelo Clássico', 'Corte tradicional na tesoura ou máquina com acabamento.', 30, 45.0,
        'Barba Completa', 'Alinhamento e modelagem de barba com toalha quente.', 25, 35.0,
        'Combo Corte + Barba', 'Pacote completo de cabelo e barba com desconto.', 55, 70.0
      ]
    );
  }

  return db;
}