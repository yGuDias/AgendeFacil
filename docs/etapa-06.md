# Documentação da Etapa 06 — API REST da Aplicação

## 1. Visão Geral
Nesta etapa foi implementado o servidor Back-end da aplicação **AgendeFácil** na pasta `api/` utilizando **Node.js**, **Express** e **CORS**, disponibilizando o recurso principal **`agendamentos`** por meio de uma API REST com respostas em JSON, organização de rotas/controllers, validação de entradas e códigos HTTP padronizados.

*(Nota evolutiva: nesta Etapa 06 a API utilizou armazenamento inicial em arquivo JSON local; a partir da Etapa 07 a persistência foi migrada para banco de dados relacional SQLite mantendo o contrato REST).*

---

## 2. Organização dos Arquivos da API (Etapa 06)
- `api/server.js` — Inicialização do servidor Express, middlewares (`cors`, `express.json()`) e registro das rotas.
- `api/routes/agendamentos.routes.js` — Mapeamento dos endpoints HTTP do recurso `/api/agendamentos`.
- `api/controllers/agendamentos.controller.js` — Regras de validação, tratamento de erros, códigos HTTP e manipulação dos registros.
- `api/postman_collection.json` — Coleção executável para testes no Postman, Insomnia ou Thunder Client.

---

## 3. Instruções para Execução
1. Abra o terminal na pasta `api/` do projeto:
```bash
cd api
```
2. Instale as dependências:
```bash
npm install
```
3. Inicie o servidor:
```bash
npm start
```
4. A API ficará disponível em `http://localhost:3000`.
5. Para testes manuais ou automatizados, importe a coleção `api/postman_collection.json` no Postman, Insomnia ou Thunder Client (ou utilize `curl` / `Invoke-RestMethod`).

---

## 4. Endpoints Disponíveis (`/api/agendamentos`)

| Método | Rota | Descrição | Códigos HTTP |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/agendamentos` | Lista todos os agendamentos cadastrados | `200`, `500` |
| `GET` | `/api/agendamentos/:id` | Consulta um agendamento específico pelo ID | `200`, `400`, `404` |
| `POST` | `/api/agendamentos` | Cria um novo agendamento após validar os campos obrigatórios | `201`, `400`, `500` |
| `PATCH` | `/api/agendamentos/:id` | Atualiza parcialmente dados ou status de um agendamento | `200`, `400`, `404` |
| `DELETE` | `/api/agendamentos/:id` | Remove um agendamento pelo ID | `200`, `400`, `404` |

---

## 5. Exemplos de Requisições e Respostas

### 5.1. Listar Agendamentos (`GET /api/agendamentos`)
**Resposta (`200 OK`):**
```json
{
  "total": 2,
  "data": [
    {
      "id": 1,
      "cliente": "Carlos Silva",
      "telefone": "(62) 99999-1111",
      "servico": "Corte de Cabelo Clássico",
      "data": "2026-11-25",
      "horario": "09:00",
      "status": "Confirmado"
    },
    {
      "id": 2,
      "cliente": "Marcos Souza",
      "telefone": "(62) 99999-2222",
      "servico": "Barba Completa",
      "data": "2026-11-25",
      "horario": "10:30",
      "status": "Pendente"
    }
  ]
}
```

### 5.2. Consultar Agendamento por ID (`GET /api/agendamentos/1`)
**Resposta (`200 OK`):**
```json
{
  "data": {
    "id": 1,
    "cliente": "Carlos Silva",
    "telefone": "(62) 99999-1111",
    "servico": "Corte de Cabelo Clássico",
    "data": "2026-11-25",
    "horario": "09:00",
    "status": "Confirmado"
  }
}
```

**Resposta quando o ID não existe (`404 Not Found`):**
```json
{
  "erro": "Agendamento não encontrado."
}
```

### 5.3. Criar Agendamento (`POST /api/agendamentos`)
**Corpo da Requisição (`Content-Type: application/json`):**
```json
{
  "cliente": "Ana Paula",
  "telefone": "(62) 98888-3333",
  "servico": "Combo Corte + Barba",
  "data": "2026-11-26",
  "horario": "14:00"
}
```

**Resposta (`201 Created`):**
```json
{
  "mensagem": "Agendamento criado com sucesso.",
  "data": {
    "id": 3,
    "cliente": "Ana Paula",
    "telefone": "(62) 98888-3333",
    "servico": "Combo Corte + Barba",
    "data": "2026-11-26",
    "horario": "14:00",
    "status": "Pendente"
  }
}
```

**Resposta por dados inválidos ou ausentes (`400 Bad Request`):**
```json
{
  "erro": "Campos obrigatórios ausentes: cliente, servico, data e horario são obrigatórios."
}
```

### 5.4. Atualizar Status do Agendamento (`PATCH /api/agendamentos/2`)
**Corpo da Requisição (`Content-Type: application/json`):**
```json
{
  "status": "Confirmado"
}
```

**Resposta (`200 OK`):**
```json
{
  "mensagem": "Agendamento atualizado com sucesso.",
  "data": {
    "id": 2,
    "cliente": "Marcos Souza",
    "telefone": "(62) 99999-2222",
    "servico": "Barba Completa",
    "data": "2026-11-25",
    "horario": "10:30",
    "status": "Confirmado"
  }
}
```

### 5.5. Excluir Agendamento (`DELETE /api/agendamentos/2`)
**Resposta (`200 OK`):**
```json
{
  "mensagem": "Agendamento excluído com sucesso.",
  "data": {
    "id": 2,
    "cliente": "Marcos Souza",
    "telefone": "(62) 99999-2222",
    "servico": "Barba Completa",
    "data": "2026-11-25",
    "horario": "10:30",
    "status": "Confirmado"
  }
}
```