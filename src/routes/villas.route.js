import express from "express";
import {getVillas as getVillasFromController} from "../controllers/villa.controller.js";

const router = express.Router();

router.get("/", getVillasFromController);

export default router;
