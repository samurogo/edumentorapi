class TranslationService {
    translate(wordEntity) {
        // Aplica reglas si después deseas agregar lógica lingüística
        return {
            tojolabal: wordEntity.original,
            español: wordEntity.translated
        };
    }
}

module.exports = TranslationService;
