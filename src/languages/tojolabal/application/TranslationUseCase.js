class TranslationUseCase {
    constructor(repository, service) {
        this.repository = repository;
        this.service = service;
    }

    async translateWord(word) {
        const found = await this.repository.findByOriginal(word);
        if (!found) return null;

        return this.service.translate(found);
    }

    async createWord(data) {
        return await this.repository.create(data);
    }
}

module.exports = TranslationUseCase;
