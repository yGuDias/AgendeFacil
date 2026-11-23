# Roteiro de Testes da Aplicação

Este documento registra os testes funcionais, de responsividade e de integração realizados de forma incremental no projeto **AgendeFácil**.

## Etapa 03 — Interface Responsiva com CSS
- **Teste 1:** Verificação do layout em Desktop (`1440 × 900 px`) com grid de 3 colunas e menu horizontal. *Status: Passou.*
- **Teste 2:** Verificação da adaptação em Tablet (`768 × 1024 px`) com grid de 2 colunas (`@media (max-width: 900px)`). *Status: Passou.*
- **Teste 3:** Validação do empilhamento vertical do menu, grid de 1 coluna e adaptação da tabela em Smartphone (`390 × 844 px`, `@media (max-width: 600px)`). *Status: Passou.*

## Etapa 04 — Interatividade Front-end
- **Teste 1:** Validação dinâmica do formulário de agendamento para impedir seleção de datas no passado (`min`) e campos vazios. *Status: Passou.*
- **Teste 2:** Interceptação do evento de submissão (`preventDefault`), exibição de feedback na interface e limpeza dos campos sem recarregar a página. *Status: Passou.*
- **Teste 3:** Escuta de eventos de clique na tabela do Painel Administrativo para alteração dinâmica do status (`Confirmado`, `Concluído`, `Cancelado`) e aplicação de estilos visuais. *Status: Passou.*

## Etapa 05 — Modularização e Comunicação Assíncrona
- **Teste 1:** Verificação do estado de carregamento assíncrono (`"Carregando serviços..."`) na página inicial antes da resolução do `fetch`. *Status: Passou.*
- **Teste 2:** Validação do sucesso da consulta (`Fetch API` com `async/await`) consumindo `src/api/servicos.json` e renderizando os cartões no DOM. *Status: Passou.*
- **Teste 3:** Teste de tratamento de erro forçando caminho inválido no `fetch` para comprovar a exibição da mensagem de erro ao usuário. *Status: Passou.*
- **Teste 4:** Teste de submissão assíncrona simulada do formulário de agendamento (`enviarAgendamento`) com exibição dos estados de envio e sucesso. *Status: Passou.*

## Etapa 06 — API REST da Aplicação
- **Teste 1:** Consulta de listagem (`GET /api/agendamentos`) e consulta por ID (`GET /api/agendamentos/:id`). *Status: Passou.*
- **Teste 2:** Criação (`POST /api/agendamentos`), atualização (`PATCH /api/agendamentos/:id`) e exclusão (`DELETE /api/agendamentos/:id`). *Status: Passou.*
- **Teste 3:** Validação de entradas inválidas (`400`) e ID inexistente (`404`) conforme `docs/etapa-06.md` e `api/postman_collection.json`. *Status: Passou.*

## Etapa 07 — Persistência e CRUD com Banco de Dados (SQLite)
- **Teste 1 (`GET /api/servicos`):** Verificação da carga inicial (seed) automática com os 3 serviços padrão no banco SQLite. *Status: Passou.*
- **Teste 2 (`POST /api/servicos`):** Cadastro de novo serviço (`Hidratação Capilar`), validando geração de ID incremental (`id: 4`). *Status: Passou.*
- **Teste 3 (`POST /api/agendamentos`):** Criação de agendamento relacionado via chave estrangeira (`servico_id: 1`), retornando os dados do serviço via `INNER JOIN`. *Status: Passou.*
- **Teste 4 (`GET /api/agendamentos`):** Listagem de agendamentos persistidos no SQLite com informações do serviço vinculado. *Status: Passou.*
- **Teste 5 (`PATCH /api/agendamentos/1`):** Atualização do status do agendamento para `Confirmado`. *Status: Passou.*
- **Teste 6 (Persistência pós-reinicialização):** Interrupção do servidor (`Ctrl + C`), reinício com `npm start` e nova execução de `GET /api/agendamentos`, confirmando a manutenção dos dados em disco. *Status: Passou.*
- **Teste 7 (Erro de integridade referencial):** Tentativa de `DELETE /api/servicos/1` com agendamento vinculado, confirmando o bloqueio (`ON DELETE RESTRICT`) com resposta `409 Conflict`. *Status: Passou.*
- **Teste 8 (`DELETE /api/agendamentos/1`):** Exclusão do agendamento cadastrado no banco de dados. *Status: Passou.*