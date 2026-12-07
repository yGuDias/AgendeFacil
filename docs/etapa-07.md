# Documentação da Etapa 07 — Persistência e CRUD com Banco de Dados

## 1. Escolha do Banco de Dados e Justificativa
Nesta etapa, os dados temporários em arquivo JSON (`api/agendamentos.json`) foram substituídos por persistência real em banco de dados relacional **SQLite** (`api/database/agendefacil.db`), acessado no Node.js por meio das bibliotecas `sqlite` e `sqlite3`.

**Justificativa técnica:**
- **Modelo relacional aderente ao domínio:** o AgendeFácil possui relacionamento direto entre serviços e agendamentos (`1:N`), beneficiando-se de chaves estrangeiras (`FOREIGN KEY`) e restrições `UNIQUE` e `CHECK`.
- **Integridade referencial nativa:** com `PRAGMA foreign_keys = ON`, o próprio banco impede agendamentos vinculados a serviços inexistentes e impede a exclusão de serviços que possuam agendamentos associados (`ON DELETE RESTRICT`).
- **Portabilidade e simplicidade de execução:** dispensa instalação de servidor de banco externo (como MySQL ou PostgreSQL), permitindo clonar e executar o projeto em qualquer máquina apenas com `npm install` e `npm start`.

---

## 2. Modelo do Banco de Dados (DER)
```text
+-----------------------------------+        +----------------------------------------+
|             servicos              |        |              agendamentos              |
+-----------------------------------+        +----------------------------------------+
| PK id              INTEGER        | 1    N | PK id              INTEGER             |
| UQ nome            TEXT NOT NULL  |-------<|    cliente         TEXT NOT NULL       |
|    descricao       TEXT NOT NULL  |        |    telefone        TEXT NOT NULL       |
|    duracao_minutos INTEGER        |        | FK servico_id      INTEGER NOT NULL    |
|    preco           REAL           |        |    data            TEXT NOT NULL       |
+-----------------------------------+        |    horario         TEXT NOT NULL       |
                                             |    status          TEXT NOT NULL       |
                                             |    criado_em       TEXT NOT NULL       |
                                             +----------------------------------------+
```

---

## 3. Descrição das Entidades

### 3.1. Entidade `servicos`
Representa os serviços oferecidos pelo estabelecimento.

| Coluna | Tipo | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identificador único do serviço |
| `nome` | `TEXT` | `NOT NULL UNIQUE` | Nome do serviço (não permite duplicidade) |
| `descricao` | `TEXT` | `NOT NULL` | Descrição detalhada do atendimento |
| `duracao_minutos` | `INTEGER` | `NOT NULL CHECK (duracao_minutos > 0)` | Duração estimada em minutos |
| `preco` | `REAL` | `NOT NULL CHECK (preco >= 0)` | Valor cobrado pelo serviço |

### 3.2. Entidade `agendamentos`
Representa as reservas de horário realizadas pelos clientes, vinculadas a um serviço existente.

| Coluna | Tipo | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identificador único do agendamento |
| `cliente` | `TEXT` | `NOT NULL` | Nome do cliente |
| `telefone` | `TEXT` | `NOT NULL` | Telefone ou WhatsApp de contato |
| `servico_id` | `INTEGER` | `NOT NULL`, `FOREIGN KEY` | Referência ao `id` da tabela `servicos` |
| `data` | `TEXT` | `NOT NULL` | Data do atendimento no formato `AAAA-MM-DD` |
| `horario` | `TEXT` | `NOT NULL` | Horário do atendimento no formato `HH:MM` |
| `status` | `TEXT` | `NOT NULL DEFAULT 'Pendente' CHECK (...)` | Estado: `Pendente`, `Confirmado`, `Concluído` ou `Cancelado` |
| `criado_em` | `TEXT` | `NOT NULL DEFAULT (datetime('now', 'localtime'))` | Data e hora de criação do registro |

---

## 4. Descrição dos Relacionamentos e Baixo Acoplamento
- **Relacionamento `1:N` (`servicos` → `agendamentos`):** um serviço pode estar vinculado a vários agendamentos, enquanto cada agendamento pertence obrigatoriamente a um único serviço (`FOREIGN KEY (servico_id) REFERENCES servicos(id) ON DELETE RESTRICT`).
- **Integridade referencial:** `PRAGMA foreign_keys = ON` é ativado em toda conexão em `api/database/db.js`. A tentativa de excluir um serviço vinculado a agendamentos é bloqueada e tratada com retorno `409 Conflict`.
- **Desacoplamento (Repository Pattern):** todas as consultas SQL ficam isoladas em `api/repositories/servicos.repository.js` e `api/repositories/agendamentos.repository.js`, enquanto `api/controllers/` concentra validações e códigos HTTP e `api/routes/` apenas mapeia os endpoints.

---

## 5. Instruções para Criação e Inicialização do Banco
O banco de dados é criado e populado automaticamente na primeira execução da API a partir de `api/database/schema.sql` e da carga inicial (seed) em `api/database/db.js`:

1. Acesse a pasta da API:
```bash
cd api
```
2. Instale as dependências (`express`, `cors`, `sqlite`, `sqlite3`):
```bash
npm install
```
3. Inicie o servidor:
```bash
npm start
```
4. O arquivo `api/database/agendefacil.db` será gerado automaticamente com as tabelas `servicos` e `agendamentos` e 3 serviços iniciais (*Corte de Cabelo Clássico*, *Barba Completa* e *Combo Corte + Barba*). O arquivo `.db` fica listado no `.gitignore` para não versionar dados locais no repositório.

---

## 6. Exemplos de Operações CRUD e Erros de Persistência

### 6.1. Criar Serviço (`POST /api/servicos`)
**Requisição:**
```json
{
  "nome": "Hidratação Capilar",
  "descricao": "Tratamento hidratante para cabelos masculinos.",
  "duracao_minutos": 20,
  "preco": 30.0
}
```
**Resposta (`201 Created`):**
```json
{
  "mensagem": "Serviço criado com sucesso.",
  "data": {
    "id": 4,
    "nome": "Hidratação Capilar",
    "descricao": "Tratamento hidratante para cabelos masculinos.",
    "duracao_minutos": 20,
    "preco": 30
  }
}
```

### 6.2. Criar Agendamento Relacionado (`POST /api/agendamentos`)
**Requisição:**
```json
{
  "cliente": "Ana Paula",
  "telefone": "(62) 98888-3333",
  "servico_id": 1,
  "data": "2026-11-28",
  "horario": "15:00"
}
```
**Resposta (`201 Created` com `INNER JOIN` do serviço):**
```json
{
  "mensagem": "Agendamento criado com sucesso.",
  "data": {
    "id": 1,
    "cliente": "Ana Paula",
    "telefone": "(62) 98888-3333",
    "servico_id": 1,
    "servico_nome": "Corte de Cabelo Clássico",
    "servico_preco": 45,
    "servico_duracao": 30,
    "data": "2026-11-28",
    "horario": "15:00",
    "status": "Pendente"
  }
}
```

### 6.3. Atualizar Status (`PATCH /api/agendamentos/1`)
**Requisição:**
```json
{
  "status": "Confirmado"
}
```
**Resposta (`200 OK`):** retorna o agendamento `#1` atualizado com `"status": "Confirmado"`.

### 6.4. Erro de Integridade Referencial (`DELETE /api/servicos/1` com agendamento vinculado)
**Resposta (`409 Conflict`):**
```json
{
  "erro": "Violação de integridade referencial",
  "mensagem": "Não é possível remover um serviço que possui agendamentos vinculados."
}
```

### 6.5. Excluir Agendamento (`DELETE /api/agendamentos/1`)
**Resposta (`200 OK`):**
```json
{
  "mensagem": "Agendamento 1 removido com sucesso."
}
```

### 6.6. Teste de Persistência entre Reinicializações
Após criar e atualizar registros, o servidor foi encerrado (`Ctrl + C`) e iniciado novamente (`npm start`). Uma nova consulta `GET /api/agendamentos` retornou os dados intactos gravados em `api/database/agendefacil.db`.

---

## 7. Evidências da Etapa 07

| Requisito / Operação | Evidência (Arquivo) |
| :--- | :--- |
| Cadastro de serviço (`POST /api/servicos`) | `docs/evidencias/etapa-07/etapa07-servicos-post.png` |
| Cadastro de agendamento relacionado (`POST /api/agendamentos`) | `docs/evidencias/etapa-07/etapa07-agendamentos-post.png` |
| Atualização de status (`PATCH /api/agendamentos/:id`) | `docs/evidencias/etapa-07/etapa07-agendamentos-patch.png` |
| Persistência após reiniciar o servidor (`npm start` + `GET`) | `docs/evidencias/etapa-07/etapa07-persistencia-reinicio.png` |
| Erro de integridade referencial (`409 Conflict` / `FOREIGN KEY`) | `docs/evidencias/etapa-07/etapa07-erro-integridade.png` |
| Exclusão de agendamento (`DELETE /api/agendamentos/:id`) | `docs/evidencias/etapa-07/etapa07-agendamentos-delete.png` |