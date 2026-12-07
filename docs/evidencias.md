# Matriz e Evidências de Funcionamento

Este documento centraliza as evidências visuais e as comprovações das etapas do projeto **AgendeFácil**.

## Etapa 03 — Interface Responsiva com CSS
As capturas de tela documentam o comportamento do layout nos 3 viewports padronizados:
- **Desktop (1440 × 900 px):** `docs/evidencias/etapa-03/desktop-tela-01.png`, `docs/evidencias/etapa-03/desktop-tela-02.png`, `docs/evidencias/etapa-03/desktop-tela-03.png`
- **Tablet (768 × 1024 px):** `docs/evidencias/etapa-03/tablet-tela-01.png`, `docs/evidencias/etapa-03/tablet-tela-02.png`, `docs/evidencias/etapa-03/tablet-tela-03.png`
- **Smartphone (390 × 844 px):** `docs/evidencias/etapa-03/smartphone-tela-01.png`, `docs/evidencias/etapa-03/smartphone-tela-02.png`, `docs/evidencias/etapa-03/smartphone-tela-03.png`

## Etapa 04 — Interatividade com JavaScript

| Requisito | Funcionalidade relacionada | Arquivo(s) | Evidência |
| :--- | :--- | :--- | :--- |
| Manipulação do DOM | Bloqueio de data retroativa; criação de cartões e alteração de status | `src/script.js` | `docs/evidencias/etapa-04/bloqueio-data.png`, `docs/evidencias/etapa-04/mudanca-status.png` |
| Tratamento de eventos | Cliques nos botões da tabela e submissão do formulário | `src/script.js` | `docs/evidencias/etapa-04/alerta-sucesso.png`, `docs/evidencias/etapa-04/mudanca-status.png` |
| Validação de formulários | Bloqueio de datas no passado e checagem de campos obrigatórios | `src/script.js` | `docs/evidencias/etapa-04/bloqueio-data.png` |
| Alteração dinâmica da interface | Atualização imediata de texto, cor e mensagens de feedback | `src/script.js` | `docs/evidencias/etapa-04/mudanca-status.png` |
| Uso de funções | Funções `validarAgendamento`, `exibirFeedbackAgendamento` e `atualizarStatusLinha` | `src/script.js` | Código-fonte em `src/script.js` |
| Uso de arrays | Lista de campos obrigatórios e coleção de serviços/botões | `src/script.js` | Código-fonte em `src/script.js` |
| Métodos de iteração | Uso de `.forEach()` e `.filter()` para validar campos e vincular eventos | `src/script.js` | Código-fonte em `src/script.js` |
| Tratamento de situações inválidas | Bloqueio de data retroativa/vazia e exibição de alerta de erro na interface | `src/script.js` | `docs/evidencias/etapa-04/bloqueio-data.png` |

## Etapa 05 — Modularização e Comunicação Assíncrona

| Requisito (Etapa 05) | Comprovação | Evidência |
| :--- | :--- | :--- |
| **Operação de consulta** | Os serviços são lidos a partir de `src/api/servicos.json` via `Fetch API` e apresentados no DOM. | `docs/evidencias/etapa-05/etapa05-sucesso.png` |
| **Operação submetida** | O formulário em `src/agendar.html` envia os dados de forma assíncrona via `enviarAgendamento()`. | `docs/evidencias/etapa-05/etapa05-envio.png` |
| **Tratamento de carregamento** | Exibição da mensagem *"Carregando serviços..."* enquanto a requisição assíncrona está em andamento. | `docs/evidencias/etapa-05/etapa05-carregamento.png` |
| **Tratamento de sucesso** | Construção dinâmica dos cartões `<article>` quando o `fetch` resolve com sucesso. | `docs/evidencias/etapa-05/etapa05-sucesso.png` |
| **Tratamento de erro** | Exibição de mensagem de erro em vermelho quando a requisição assíncrona falha. | `docs/evidencias/etapa-05/etapa05-erro.png` |

## Etapa 06 — API REST da Aplicação
Na Etapa 06, a comprovação de funcionamento da API REST (endpoints `GET`, `GET /:id`, `POST`, `PATCH` e `DELETE`, validações e códigos HTTP) foi registrada por meio da coleção de testes e da documentação de requisições e respostas:

| Requisito (Etapa 06) | Comprovação | Evidência (Arquivo) |
| :--- | :--- | :--- |
| **Endpoints e exemplos de requisições/respostas** | Documentação completa das rotas `/api/agendamentos`, payloads JSON e códigos HTTP (`200`, `201`, `400`, `404`). | `docs/etapa-06.md` |
| **Coleção executável para testes** | Coleção compatível com Postman, Insomnia e Thunder Client com as 5 operações obrigatórias. | `api/postman_collection.json` |
| **Roteiro de validação** | Registro da execução e aprovação dos testes das rotas e erros. | `tests/roteiro-testes.md` |

## Etapa 07 — Persistência e CRUD com Banco de Dados (SQLite)

| Requisito (Etapa 07) | Comprovação | Evidência (Arquivo) |
| :--- | :--- | :--- |
| **Entidade `servicos` e operação `POST`** | Cadastro de novo serviço no SQLite gerando ID incremental (`id: 4`). | `docs/evidencias/etapa-07/etapa07-servicos-post.png` |
| **Entidade `agendamentos`, relacionamento 1:N e `POST`** | Criação de agendamento vinculado a `servico_id: 1` com retorno via `INNER JOIN`. | `docs/evidencias/etapa-07/etapa07-agendamentos-post.png` |
| **Operação de atualização (`PATCH`)** | Alteração de status do agendamento para `Confirmado` persistida no banco. | `docs/evidencias/etapa-07/etapa07-agendamentos-patch.png` |
| **Operação de consulta (`GET`) e persistência pós-reinício** | Consulta após encerrar e reiniciar o servidor (`npm start`), comprovando dados mantidos em disco. | `docs/evidencias/etapa-07/etapa07-persistencia-reinicio.png` |
| **Validações e erros de persistência (`FOREIGN KEY`)** | Bloqueio de exclusão de serviço vinculado a agendamento (`409 Conflict`). | `docs/evidencias/etapa-07/etapa07-erro-integridade.png` |
| **Operação de exclusão (`DELETE`)** | Remoção de agendamento existente no banco de dados. | `docs/evidencias/etapa-07/etapa07-agendamentos-delete.png` |

## Etapa 08 — Aplicação com Framework Front-End (React + Vite)

| Requisito (Etapa 08) | Comprovação | Evidência (Arquivo) |
| :--- | :--- | :--- |
| **Consumo da API própria (`GET /api/servicos`)** | Vitrine de serviços renderizada dinamicamente na tela Início. | `docs/evidencias/etapa-08/etapa08-inicio-servicos.png` |
| **Formulários e criação (`POST /api/agendamentos`)** | Cadastro de novo agendamento com status inicial `Pendente` e alerta de sucesso. | `docs/evidencias/etapa-08/etapa08-criar-agendamento.png` |
| **Consulta e gerenciamento de estado (`GET /api/agendamentos`)** | Listagem atualizada no Painel Administrativo com filtro e `StatusBadge`. | `docs/evidencias/etapa-08/etapa08-consultar-painel.png` |
| **Visualização individual (`GET /api/agendamentos/:id`)** | Abertura do painel de detalhes consultando o registro individual na API. | `docs/evidencias/etapa-08/etapa08-visualizar-detalhes.png` |
| **Edição e reutilização de componente (`PUT /api/agendamentos/:id`)** | Reaproveitamento de `AgendamentoForm` para alterar dados/status e atualizar a interface. | `docs/evidencias/etapa-08/etapa08-editar-agendamento.png` |
| **Exclusão e atualização da UI (`DELETE /api/agendamentos/:id`)** | Remoção de agendamento com atualização imediata da tabela e persistência no SQLite. | `docs/evidencias/etapa-08/etapa08-excluir-agendamento.png` |
| **Tratamento de erros e carregamento** | Exibição de feedback amigável (`FeedbackMessage`) ao falhar a conexão com a API. | `docs/evidencias/etapa-08/etapa08-erro-api.png` |