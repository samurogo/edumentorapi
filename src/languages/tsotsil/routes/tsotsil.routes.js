import express from "express";
import { TsotsilController } from "../infrastructure/controllers/TsotsilController.js";

const router = express.Router();
const controller = new TsotsilController();

router.get("/:word", (req, res) => controller.translate(req, res));

export default router;
