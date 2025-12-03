const TranslationUseCase = require("../../application/TranslationUseCase");
const TranslationService = require("../../domain/services/TranslationService");
const TojolabalRepository = require("../adapters/TojolabalRepository");

const repository = new TojolabalRepository();
const service = new TranslationService();
const useCase = new TranslationUseCase(repository, service);

class TojolabalController {
    async translate(req, res) {
        const { word } = req.params;
        const result = await useCase.translateWord(word);

        if (!result) {
            return res.status(404).json({ message: "Palabra no encontrada en tojolabal" });
        }

        res.json(result);
    }

    async create(req, res) {
        const newWord = await useCase.createWord(req.body);
        res.status(201).json(newWord);
    }
}

module.exports = new TojolabalController();
