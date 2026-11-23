import { Router } from 'express';
import {
  listarServicos,
  buscarServicoPorId,
  criarServico,
  atualizarServico,
  removerServico
} from '../controllers/servicos.controller.js';

const router = Router();

router.get('/', listarServicos);
router.get('/:id', buscarServicoPorId);
router.post('/', criarServico);
router.put('/:id', atualizarServico);
router.patch('/:id', atualizarServico);
router.delete('/:id', removerServico);

export default router;