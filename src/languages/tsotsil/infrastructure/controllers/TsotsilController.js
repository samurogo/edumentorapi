import { TsotsilRepository } from "../adapters/TsotsilRepository.js";
import { TranslationService } from "../../domain/services/TranslationService.js";
import { TranslationUseCase } from "../../application/TranslationUseCase.js";

const repo = new TsotsilRepository();
const service = new TranslationService();
const useCase = new TranslationUseCase(repo, service);

export class TsotsilController {

  async translate(req, res) {
    const { word } = req.params;

    const result = await useCase.translate(word);

    if (!result) {
      return res.status(404).json({
        message: "Palabra no encontrada en Tsotsil."
      });
    }

    res.json(result);
  }
}
