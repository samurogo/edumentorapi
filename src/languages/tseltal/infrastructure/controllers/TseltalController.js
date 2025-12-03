import { TseltalRepository } from "../adapters/TseltalRepository.js";
import { TranslationService } from "../../domain/services/TranslationService.js";
import TranslationUseCase from "../../application/TranslationUseCase.js";

const repo = new TseltalRepository();
const service = new TranslationService();
const usecase = new TranslationUseCase({ repository: repo, translationService: service });

export class TseltalController {
  // GET /tseltal/translate/:palabra
  async translate(req, res) {
    try {
      const { palabra } = req.params;
      if (!palabra) return res.status(400).json({ ok: false, message: "palabra requerida" });

      const result = await usecase.translate(palabra);
      if (!result) return res.status(404).json({ ok: false, message: "no encontrada" });

      return res.json({ ok: true, data: result });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ ok: false, message: "error del servidor" });
    }
  }

  // POST /tseltal/add
  async add(req, res) {
    try {
      const { palabra, traduccion, ejemplos } = req.body;
      if (!palabra || !traduccion) return res.status(400).json({ ok: false, message: "palabra y traduccion son requeridos" });

      const created = await usecase.add({ palabra, traduccion, ejemplos });
      return res.status(201).json({ ok: true, id: created._id });
    } catch (err) {
      console.error(err);
      if (err.code === 11000) return res.status(409).json({ ok: false, message: "entrada duplicada" });
      return res.status(500).json({ ok: false, message: "error del servidor" });
    }
  }

  // GET /tseltal/list
  async list(req, res) {
    try {
      const limit = parseInt(req.query.limit || "100", 10);
      const data = await usecase.listAll(limit);
      return res.json({ ok: true, data });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ ok: false, message: "error del servidor" });
    }
  }
}
