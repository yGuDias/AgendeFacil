# Documentação da Etapa 07 — Persistência e CRUD com Banco de Dados

## 1. Escolha do Banco de Dados e Justificativa
Foi adotado o **SQLite** (banco de dados relacional embutido em arquivo local `api/database/agendefacil.db`), acessado no Node.js por meio das bibliotecas `sqlite` e `sqlite3`.

**Justificativa técnica:**
- **Modelo relacional aderente ao domínio:** o AgendeFácil possui relação clara entre serviços e agendamentos, beneficiando-se de chaves estrangeiras (`FOREIGN KEY`) e restrições `CHECK` e `UNIQUE`.
- **Integridade referencial nativa:** com `PRAGMA foreign_keys = ON`, o próprio banco impede agendamentos ligados a serviços inexistentes e impede a exclusão de serviços em uso.
- **Portabilidade e simplicidade de execução:** dispensa instalação de servidor externo (como MySQL ou PostgreSQL), permitindo que o projeto seja clonado e executado em qualquer máquina apenas com `npm install` e `npm start`.

## 2. Modelo do Banco de Dados (DER)
```text
+-----------------------------------+          +----------------------------------------+
|             servicos              |          |              agendamentos              |
+-----------------------------------+          +----------------------------------------+
| PK  id              INTEGER       | 1      N | PK  id             INTEGER             |
| UQ  nome            TEXT NOT NULL |--------<<|     cliente        TEXT NOT NULL       |
|     descricao       TEXT NOT NULL |          |     telefone       TEXT NOT NULL       |
|     duracao_minutos INTEGER       |          | FK  servico_id     INTEGER NOT NULL    |
|     preco           REAL          |          |     data           TEXT NOT NULL       |
+-----------------------------------+          |     horario        TEXT NOT NULL       |
                                               |     status         TEXT NOT NULL       |
                                               |     criado_em      TEXT NOT NULL       |
                                               +----------------------------------------+