import express from "express";
import {getInscripciones as getInscripcionesFromController, getFamilia as getFamiliaFromController} from "../controllers/inscripcion.controller.js";

const router = express.Router();

router.get("/", getInscripcionesFromController);
router.get("/:ficha_familiar", getFamiliaFromController)

export default router;
