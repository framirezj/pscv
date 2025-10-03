import express from 'express'
const router = express.Router()
import { getMedicamento as getMedicamentoFromController } from '../controllers/medicamento.controller.js'

router.get('/:id_paciente', getMedicamentoFromController)

export default router