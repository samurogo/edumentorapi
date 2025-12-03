import express from "express";
import { TseltalController } from "../infrastructure/controllers/TseltalController.js";

const router = express.Router();
const controller = new TseltalController();

// Traducir palabra (exacta)
router.get("/translate/:palabra", (req, res) => controller.translate(req, res));

// Agregar nueva palabra
router.post("/add", (req, res) => controller.add(req, res));

// Listar
router.get("/list", (req, res) => controller.list(req, res));

export default router;
