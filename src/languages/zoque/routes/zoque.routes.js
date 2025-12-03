import express from "express";
import { ZoqueController } from "../infrastructure/controllers/ZoqueController.js";

const router = express.Router();
const controller = new ZoqueController();

router.get("/translate/:palabra", (req, res) => controller.translate(req, res));
router.post("/add", (req, res) => controller.add(req, res));
router.get("/list", (req, res) => controller.list(req, res));

export default router;
