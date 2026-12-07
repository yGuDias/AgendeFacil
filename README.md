# AgendeFácil — Sistema de Agendamento para Pequenos Negócios

## Descrição da Aplicação
O **AgendeFácil** é uma aplicação Web full-stack responsiva para organização de agendamentos de pequenos negócios (como barbearias, salões de beleza e profissionais autônomos). A aplicação permite que clientes visualizem os serviços disponíveis e solicitem horários de forma autônoma, enquanto gestores consultam, visualizam detalhes, editam status e removem registros em um painel administrativo integrado a uma API REST com banco de dados SQLite.

## Problema que a Aplicação Resolve
Pequenos prestadores de serviço que controlam horários manualmente (por aplicativos de mensagens ou anotações em papel) enfrentam conflitos de agenda, esquecimentos e dificuldade para acompanhar os atendimentos do dia. O AgendeFácil centraliza e automatiza esse fluxo ponta a ponta.

## Tecnologias Utilizadas
- **Front-end Final (`frontend/` — Etapa 08):** React, Vite, JavaScript (ES Modules), CSS3 responsivo (Flexbox, CSS Grid e Media Queries) e `Fetch API` (`async/await`).
- **Protótipo Evolutivo (`src/` — Etapas 02 a 05):** HTML5 Semântico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<table>`), CSS3 responsivo e JavaScript modular.
- **Back-end (`api/` — Etapas 06 e 07):** Node.js, Express e CORS, estruturados em camadas (`routes/`, `controllers/` e `repositories/`).
- **Banco de Dados (`api/database/` — Etapa 07):** SQLite (`sqlite` e `sqlite3`) com tabelas relacionadas (`servicos` e `agendamentos`) e integridade referencial (`FOREIGN KEY` com `ON DELETE RESTRICT`).

## Estrutura do Repositório
```text
AgendeFacil/
├── api/                 # API REST em Node.js + Express + SQLite (Etapas 06 e 07)
│   ├── controllers/     # Validações, regras de resposta e códigos HTTP
│   ├── database/        # Conexão (db.js) e estrutura relacional (schema.sql)
│   ├── repositories/    # Camada de acesso a dados (Repository Pattern)
│   ├── routes/          # Mapeamento das rotas /api/servicos e /api/agendamentos
│   └── postman_collection.json
├── frontend/            # Aplicação final em React + Vite (Etapa 08)
│   └── src/
│       ├── components/  # Componentes reutilizáveis e telas (Vitrine, Formulário, Lista, Detalhes, Badge, Feedback)
│       └── services/    # Camada centralizada de consumo da API (api.js)
├── src/                 # Protótipo evolutivo HTML/CSS/JS (Etapas 02 a 05)
├── docs/                # Proposta, arquitetura, detalhamento por etapa (etapa-03 a etapa-08) e evidências
├── tests/               # Roteiro incremental de testes (roteiro-testes.md)
└── README.md
```

## Instruções para Execução

### Pré-requisitos
- **Node.js** (v18 ou superior) e **npm** instalados.

### 1. Iniciar o Back-end (API REST + SQLite)
Abra o **Terminal 1** na pasta raiz do projeto e execute:
```powershell
cd api
npm install
npm start
```
A API ficará disponível em `http://localhost:3000`. Na primeira execução, o arquivo `api/database/agendefacil.db`, as tabelas e os serviços iniciais são criados automaticamente.

### 2. Iniciar o Front-end Final (React + Vite)
Com o servidor da API rodando, abra um **Terminal 2** na pasta raiz do projeto e execute:
```powershell
cd frontend
npm install
npm run dev
```
Acesse no navegador o endereço exibido no terminal (por padrão, `http://localhost:5173`).

*(Opcional — Protótipo das Etapas 02–05: os arquivos estáticos em `src/` permanecem preservados para histórico evolutivo e podem ser abertos via extensão **Live Server** a partir de `src/index.html`.)*

## Instruções para Teste

### 1. Jornada Completa no Front-end (`http://localhost:5173`)
1. **Início (Consulta de Serviços):** verifique os cartões de serviços carregados do SQLite (`GET /api/servicos`) e clique em **Agendar este serviço**.
2. **Agendar Horário (Validação e Criação):** tente informar uma data anterior a hoje para confirmar o bloqueio; depois preencha cliente, telefone, data futura e horário e clique em **Confirmar Agendamento** (`POST /api/agendamentos`).
3. **Painel Administrativo — Consultar:** acesse a aba **Painel Administrativo**, confirme o novo registro com status inicial `Pendente`, teste o filtro por status e recarregue a página (`F5`) para validar a persistência no SQLite.
4. **Painel Administrativo — Visualizar:** clique em **Visualizar** para consultar o registro individual via `GET /api/agendamentos/:id` no painel de detalhes.
5. **Painel Administrativo — Editar:** clique em **Editar**, altere os dados ou o status (`Pendente`, `Confirmado`, `Concluído`, `Cancelado`) e clique em **Salvar Alterações** (`PUT /api/agendamentos/:id`), ou use o botão rápido **Confirmar** (`PATCH /api/agendamentos/:id`).
6. **Painel Administrativo — Excluir:** clique em **Excluir** e confirme para remover o registro do banco e atualizar a tabela imediatamente (`DELETE /api/agendamentos/:id`).
7. **Tratamento de Erros:** interrompa o Terminal 1 (`Ctrl + C`) e clique em **Recarregar** na tela para validar a exibição do banner de erro amigável sem quebrar a interface.

### 2. Testes Diretos na API REST
Importe o arquivo `api/postman_collection.json` no Postman, Insomnia ou Thunder Client para executar as requisições `GET`, `GET /:id`, `POST`, `PATCH` e `DELETE` nos recursos `/api/servicos` e `/api/agendamentos`.

## Funcionalidades Implementadas
- **Etapa 01:** Especificação de requisitos, entidades (`Cliente`, `Serviço`, `Agendamento`), telas e operações do domínio (`docs/proposta.md`).
- **Etapa 02:** Três interfaces representativas em HTML5 semântico e acessível (`src/index.html`, `src/agendar.html`, `src/admin.html`).
- **Etapa 03:** Layout responsivo com Flexbox, CSS Grid e breakpoints para Desktop, Tablet e Smartphone (`docs/etapa-03.md`).
- **Etapa 04:** Validação de datas retroativas, tratamento de entradas inválidas e atualização dinâmica de status no DOM (`docs/etapa-04.md`).
- **Etapa 05:** Modularização em ES Modules (`src/api.js` e `src/script.js`), consumo assíncrono com `Fetch API`/`async/await` e tratamento de estados (`docs/etapa-05.md`).
- **Etapa 06:** API REST em Node.js + Express com rotas e controllers organizados, validações e códigos HTTP padronizados (`docs/etapa-06.md`).
- **Etapa 07:** Persistência real em SQLite com entidades relacionadas (`servicos` e `agendamentos`, 1:N), Repository Pattern e tratamento de integridade referencial (`docs/etapa-07.md`).
- **Etapa 08:** Interface final em React + Vite preservando as três telas da proposta, com componentização, reutilização de componentes, comunicação via `props`/`callbacks`, gerenciamento de estado (`useState`/`useEffect`), tratamento de carregamento/erros e jornada completa `consultar → visualizar → criar → editar → excluir` consumindo a API própria (`docs/etapa-08.md`).

## Documentação Complementar
- `docs/proposta.md` — Especificação inicial e visão geral do domínio.
- `docs/arquitetura.md` — Decisões técnicas e evolução arquitetural (Etapas 02 a 08).
- `docs/evidencias.md` — Matriz consolidada de evidências visuais por etapa.
- `docs/etapa-03.md` a `docs/etapa-08.md` — Detalhamento individual de cada entrega.
- `tests/roteiro-testes.md` — Roteiro de testes executados em cada etapa.

## Limitações Conhecidas
- Ainda não há autenticação ou controle de perfil para restringir o acesso à aba **Painel Administrativo** apenas a gestores.
- Ainda não há validação automática de conflito para impedir dois agendamentos na mesma data e horário.
- O CRUD de serviços está implementado na API (`/api/servicos`), mas ainda não possui tela dedicada de cadastro/edição no front-end.