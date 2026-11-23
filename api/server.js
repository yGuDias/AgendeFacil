import express from 'express';
import cors from 'cors';
import { initDatabase } from './database/db.js';
import servicosRoutes from './routes/servicos.routes.js';
import agendamentosRoutes from './routes/agendamentos.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    aplicacao: 'AgendeFácil API',
    versao: 'Etapa 07 - Persistência com SQLite',
    endpoints: ['/api/servicos', '/api/agendamentos']
  });
});

app.use('/api/servicos', servicosRoutes);
app.use('/api/agendamentos', agendamentosRoutes);

// Tratamento de JSON malformado enviado no corpo da requisição
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      erro: 'JSON inválido',
      mensagem: 'Verifique a sintaxe do JSON enviado no corpo da requisição.'
    });
  }
  return next(err);
});

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Banco SQLite inicializado e Servidor AgendeFácil rodando em http://localhost:${PORT}`);
    });
  })
  .catch((erro) => {
    console.error('Falha crítica ao inicializar o banco de dados:', erro);
    process.exit(1);
  });