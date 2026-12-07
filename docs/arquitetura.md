# Decisões de Arquitetura — AgendeFácil

## Decisões de HTML Semântico — Etapa 02
- **Páginas Criadas:** `src/index.html` (vitrine de serviços), `src/agendar.html` (formulário de agendamento) e `src/admin.html` (painel administrativo).
- **Marcos Semânticos (Landmarks):** Utilizamos `<header>`, `<nav>`, `<main>` e `<footer>` para estruturar todas as interfaces, favorecendo acessibilidade e leitura por tecnologias assistivas.
- **Agrupamento de Conteúdo:** Utilizamos `<section>` e `<article>` na página inicial para organizar blocos temáticos e cartões independentes de serviço.
- **Formulários Acessíveis:** Em `src/agendar.html`, utilizamos `<fieldset>`, `<legend>` e `<label for="...">` associados aos respectivos campos por `id`.

## Decisões de Estilização e Responsividade — Etapa 03
- **CSS Externo:** Todo o estilo foi centralizado em `src/style.css`, evitando duplicação entre as páginas.
- **Flexbox e CSS Grid:** Utilizamos `display: flex` no menu de navegação (`nav ul`) e `display: grid` na vitrine de serviços (`#container-servicos`) para organizar os cartões em colunas proporcionais.
- **Múltiplos Breakpoints:** Implementamos dois pontos de quebra (`@media (max-width: 900px)` para tablets e `@media (max-width: 600px)` para smartphones), ajustando o grid de cartões, o empilhamento do menu e a visualização da tabela administrativa.

## Decisões de Interatividade — Etapa 04
- **Manipulação do DOM:** Utilizamos JavaScript Vanilla com `document.addEventListener("DOMContentLoaded")` para manipular elementos após o carregamento da árvore DOM.
- **Validação e Situações Inválidas:** Configuramos o atributo `min` dinâmico no campo de data e adicionamos validação explícita antes do envio para bloquear datas retroativas ou campos obrigatórios vazios, exibindo feedback visual na tela.
- **Prevenção de Comportamento Padrão:** Utilizamos `evento.preventDefault()` no formulário para interceptar o envio tradicional e processar a submissão sem recarregar a página.
- **Arrays, Iteração e Atualização Dinâmica:** Utilizamos arrays e `forEach` para percorrer serviços e botões de ação da tabela administrativa, alterando texto e estilo visual do status em tempo real.

## Decisões de Modularização e Comunicação Assíncrona — Etapa 05
- **Modularização (`ES Modules`):** A camada de comunicação foi isolada em `src/api.js` com `export`, sendo importada em `src/script.js` via `import`.
- **Fetch API e `async/await`:** Implementamos `buscarServicos()` (consulta assíncrona a `src/api/servicos.json`) e `enviarAgendamento(dados)` (simulação assíncrona de submissão do formulário).
- **Gestão de Estados:** A interface trata explicitamente os estados de **carregamento** ("Carregando serviços..." / "Enviando agendamento..."), **sucesso** (renderização dinâmica dos cartões e confirmação do agendamento) e **erro** (mensagens amigáveis em caso de falha de rede ou resposta inválida).

## Etapa 06 — API REST da Aplicação
- **Servidor e Framework:** Adoção de **Node.js** com **Express** e **CORS** na pasta `api/`, separando o back-end do front-end estático (`src/`).
- **Organização de Rotas e Responsabilidades:** Separação entre mapeamento de endpoints (`api/routes/agendamentos.routes.js`) e regras de validação/controle (`api/controllers/agendamentos.controller.js`).
- **Contrato REST e JSON:** Disponibilização do recurso `/api/agendamentos` com as 5 operações (`GET`, `GET /:id`, `POST`, `PATCH` e `DELETE`), validação de entradas obrigatórias, mensagens de erro padronizadas e códigos HTTP coerentes (`200`, `201`, `400`, `404` e `500`).
- **Armazenamento Inicial:** Uso temporário de arquivo JSON (`api/agendamentos.json`) antes da migração para banco de dados real na Etapa 07.

## Etapa 07 — Persistência Real com SQLite e Repository Pattern
- **Banco de Dados:** Substituição do arquivo estático `agendamentos.json` por banco relacional SQLite (`api/database/agendefacil.db`), escolhido pela simplicidade operacional, suporte a SQL padrão e integridade referencial.
- **Modelagem Relacional:** Criação das tabelas `servicos` e `agendamentos` com relacionamento 1:N (`servico_id` como `FOREIGN KEY` com `ON DELETE RESTRICT`) e restrições `CHECK`/`UNIQUE`.
- **Baixo Acoplamento:** Introdução da camada `api/repositories/`, isolando 100% das instruções SQL da camada de controle (`api/controllers/`) e das rotas (`api/routes/`).
- **Tratamento de Erros de Persistência:** Captura explícita de exceções `SQLITE_CONSTRAINT` (conflitos de unicidade e chave estrangeira retornando HTTP `409`/`400`) e falhas gerais retornando HTTP `500` de forma padronizada.
- **Simplificação da Entidade Cliente:** Em relação à modelagem conceitual da Etapa 01, optou-se por manter os dados do cliente (`cliente` e `telefone`) como atributos diretos da tabela `agendamentos` em vez de criar uma tabela separada `clientes`, priorizando agilidade no agendamento sem cadastro prévio e mantendo o relacionamento principal `1:N` entre `servicos` e `agendamentos`.

## Etapa 08 — Aplicação com Framework Front-End (React + Vite)
- **Framework e Empacotador:** Adoção de **React** com **Vite** em `frontend/`, mantendo `src/` preservado como histórico evolutivo das Etapas 02–05 e integrando diretamente com a API REST + SQLite em `api/`.
- **Componentização e Reutilização:** Separação da interface em componentes funcionais (`ServicosVitrine`, `AgendamentoForm`, `AgendamentoList`, `AgendamentoDetalhes`, `StatusBadge` e `FeedbackMessage`), reutilizando `AgendamentoForm` para criação e edição, `StatusBadge` na tabela e nos detalhes, e `FeedbackMessage` para carregamento, sucesso e erro.
- **Gerenciamento de Estado e Comunicação:** Estado compartilhado concentrado em `App.jsx` via `useState` e carga inicial via `useEffect`, utilizando fluxo unidirecional com passagem de dados por `props` e eventos por `callbacks` dos filhos para o pai.
- **Desacoplamento de Rede:** Toda comunicação HTTP (`Fetch API` + `async/await`) foi isolada em `frontend/src/services/api.js`, centralizando tratamento de erros de rede e de status HTTP para toda a jornada `consultar → visualizar → criar → editar → excluir`.