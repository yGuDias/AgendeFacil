import { Router } from 'express';
import {
  listarAgendamentos,
  buscarAgendamentoPorId,
  criarAgendamento,
  atualizarAgendamento,
  removerAgendamento
} from '../controllers/agendamentos.controller.js';

const router = Router();

router.get('/', listarAgendamentos);
router.get('/:id', buscarAgendamentoPorId);
router.post('/', criarAgendamento);
router.put('/:id', atualizarAgendamento);
router.patch('/:id', atualizarAgendamento);
router.delete('/:id', removerAgendamento);

export default router;