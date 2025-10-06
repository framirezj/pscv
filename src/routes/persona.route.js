import express from "express";
import {getPersonas as getPersonasFromController,  getPersonaByRut as getPersonaByRutFromController} from "../controllers/persona.controller.js";
import { getMedicamento as getMedicamentoFromController } from '../controllers/medicamento.controller.js'

const router = express.Router();

router.get("/", getPersonasFromController);
router.get("/:rut", getPersonaByRutFromController)
router.get("/:id/medicamentos", getMedicamentoFromController)

export default router;
