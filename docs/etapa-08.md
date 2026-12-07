# Documentação da Etapa 08 — Aplicação com Framework Front-End

## 1. Objetivo e Framework Escolhido
Nesta etapa foi implementada a interface final da aplicação **AgendeFácil** na pasta `frontend/`, utilizando **React** com **Vite**, conectada diretamente à API REST com persistência em SQLite desenvolvida nas Etapas 06 e 07 (`http://localhost:3000/api`).

A interface preserva as **três telas definidas na proposta original** (**Início**, **Agendar Horário** e **Painel Administrativo**) em uma Single Page Application (SPA) responsiva, mantendo a evolução incremental do projeto.

---

## 2. Como o React Organiza Componentes e Estado

### Organização em Componentes
No React, a interface é dividida em **componentes funcionais reutilizáveis**, cada um responsável por uma parte específica da tela e escrito de forma declarativa com JSX. A estrutura de componentes do AgendeFácil foi organizada assim:

- **`App.jsx` (Componente Raiz):** coordena a navegação entre as três telas (`Início`, `Agendar Horário` e `Painel Administrativo`), centraliza o estado principal da aplicação e chama a camada de API (`frontend/src/services/api.js`).
- **`ServicosVitrine.jsx` (Tela 1 — Início):** exibe os serviços carregados via `GET /api/servicos` em CSS Grid e permite clicar em **Agendar este serviço**, enviando o serviço escolhido ao componente pai.
- **`AgendamentoForm.jsx` (Reutilizado em Criar e Editar):** formulário controlado usado tanto em **Agendar Horário** (criação com status inicial automático `Pendente` e bloqueio de datas passadas) quanto no **Painel Administrativo** (edição de dados e alteração entre os 4 status: `Pendente`, `Confirmado`, `Concluído` e `Cancelado`).
- **`AgendamentoList.jsx` (Tela 3 — Painel Administrativo):** exibe a tabela de agendamentos com filtro por status, botão de recarregamento e botões de **Visualizar**, **Editar**, **Confirmar** e **Excluir**.
- **`AgendamentoDetalhes.jsx`:** exibe os detalhes individuais de um agendamento consultado sob demanda via `GET /api/agendamentos/:id`.
- **`StatusBadge.jsx` (Reutilizado):** etiqueta visual padronizada por cor usada tanto na tabela (`AgendamentoList`) quanto no painel de detalhes (`AgendamentoDetalhes`).
- **`FeedbackMessage.jsx` (Reutilizado):** barra de aviso usada para estados de carregamento, sucesso e erro em todas as telas.

### Gerenciamento de Estado e Comunicação entre Componentes
O React utiliza **fluxo de dados unidirecional (top-down)**:
- **Estado centralizado (`useState`):** `App.jsx` armazena os estados compartilhados (`telaAtiva`, `servicos`, `agendamentos`, `carregando`, `salvando`, `erro`, `sucesso`, `filtroStatus`, `agendamentoEmEdicao`, `agendamentoDetalhes` e `servicoPreSelecionado`).
- **Estado local (`useState`):** `AgendamentoForm.jsx` controla os valores dos campos do formulário (`cliente`, `telefone`, `servicoId`, `data`, `horario`, `status`) e mensagens de validação local (`erroLocal`).
- **Ciclo de vida (`useEffect`):** ao carregar o `App.jsx`, um `useEffect` dispara em paralelo (`Promise.all`) o carregamento inicial de serviços e agendamentos da API, atualizando carregamento, dados ou erro.
- **Comunicação (`props` e `callbacks`):** `App.jsx` envia dados para os componentes filhos via `props` e recebe eventos de volta via `callbacks` (`aoEscolherServico`, `aoSalvar`, `aoVisualizar`, `aoEditar`, `aoAlterarStatus`, `aoExcluir`). Após cada operação de CRUD concluída na API, `App.jsx` atualiza o estado `agendamentos` de forma imutável (`setAgendamentos`), atualizando a tela imediatamente.

---

## 3. Camada de Consumo da API Própria (`frontend/src/services/api.js`)

| Função | Método e Endpoint | Operação na Jornada |
| :--- | :--- | :--- |
| `listarServicos()` | `GET /api/servicos` | Carrega a vitrine de serviços e o `<select>` do formulário. |
| `listarAgendamentos()` | `GET /api/agendamentos` | **Consultar** todos os agendamentos no Painel Administrativo. |
| `buscarAgendamentoPorId(id)` | `GET /api/agendamentos/:id` | **Visualizar** os detalhes individuais de um agendamento. |
| `criarAgendamento(payload)` | `POST /api/agendamentos` | **Criar** novo agendamento com status inicial `Pendente`. |
| `atualizarAgendamento(id, payload)` | `PUT /api/agendamentos/:id` | **Editar** dados e status de um agendamento existente. |
| `atualizarStatusAgendamento(id, status)` | `PATCH /api/agendamentos/:id` | Confirmar rapidamente o status de um agendamento pendente. |
| `removerAgendamento(id)` | `DELETE /api/agendamentos/:id` | **Excluir** um agendamento do banco de dados. |

---

## 4. Tratamento de Carregamento, Erros e Validações
- **Carregamento:** mensagens visuais durante a carga inicial e consulta individual, além de botões desabilitados com texto *"Salvando..."* durante operações `POST`/`PUT`/`PATCH`/`DELETE`.
- **Erros:** falhas de conexão (API desligada) e erros HTTP (`400`, `404`, `409`, `500`) exibem mensagens claras via `FeedbackMessage` sem travar a interface.
- **Formulário:** validação de campos obrigatórios e bloqueio de datas anteriores à data atual na criação de novos agendamentos.

---

## 5. Instruções para Execução e Teste da Jornada Completa

### Execução (2 terminais simultâneos)
1. **Terminal 1 — Back-end (API + SQLite):**
```powershell
cd api
npm install
npm start
```
*(API disponível em `http://localhost:3000`)*

2. **Terminal 2 — Front-end (React + Vite):**
```powershell
cd frontend
npm install
npm run dev
```
*(Front-end disponível em `http://localhost:5173`)*

### Jornada Completa (`consultar → visualizar → criar → editar → excluir`)
1. **Início:** abra `http://localhost:5173`, confira os serviços carregados do SQLite e clique em **Agendar este serviço**.
2. **Criar:** em **Agendar Horário**, preencha os campos com data futura e clique em **Confirmar Agendamento**.
3. **Consultar:** abra **Painel Administrativo** e confirme o registro na tabela (inclusive após `F5`).
4. **Visualizar:** clique em **Visualizar** para exibir os detalhes obtidos via `GET /api/agendamentos/:id`.
5. **Editar:** clique em **Editar**, altere o status (ex.: `Confirmado`) e clique em **Salvar Alterações**.
6. **Excluir:** clique em **Excluir**, confirme a exclusão e verifique a remoção imediata na tabela.
7. **Erro:** desligue a API (`Ctrl + C`) e clique em **Recarregar** para confirmar o banner de erro tratado.

---

## 6. Matriz de Evidências da Etapa 08

| Requisito / Jornada | Comprovação | Evidência (Arquivo) |
| :--- | :--- | :--- |
| **Componentização e consumo de serviços** | Vitrine de serviços renderizada via `GET /api/servicos`. | `docs/evidencias/etapa-08/etapa08-inicio-servicos.png` |
| **Formulário e criação (`Criar`)** | Submissão de novo agendamento via `POST /api/agendamentos` com feedback de sucesso. | `docs/evidencias/etapa-08/etapa08-criar-agendamento.png` |
| **Listagem e estado (`Consultar`)** | Exibição dos agendamentos do SQLite com `StatusBadge` e filtro por status. | `docs/evidencias/etapa-08/etapa08-consultar-painel.png` |
| **Consulta individual (`Visualizar`)** | Exibição dos detalhes obtidos via `GET /api/agendamentos/:id`. | `docs/evidencias/etapa-08/etapa08-visualizar-detalhes.png` |
| **Reutilização do formulário (`Editar`)** | Reaproveitamento de `AgendamentoForm` para edição via `PUT /api/agendamentos/:id`. | `docs/evidencias/etapa-08/etapa08-editar-agendamento.png` |
| **Remoção e atualização da UI (`Excluir`)** | Exclusão via `DELETE /api/agendamentos/:id` com atualização imediata da tabela. | `docs/evidencias/etapa-08/etapa08-excluir-agendamento.png` |
| **Tratamento de erros** | Exibição do componente `FeedbackMessage` quando a API está indisponível. | `docs/evidencias/etapa-08/etapa08-erro-api.png` |