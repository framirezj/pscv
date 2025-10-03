import express from "express";
import {getPersonas as getPersonasFromController,  getPersonaByRut as getPersonaByRutFromController} from "../controllers/persona.controller.js";

const router = express.Router();

router.get("/", getPersonasFromController);
router.get("/:rut", getPersonaByRutFromController)

export default router;
