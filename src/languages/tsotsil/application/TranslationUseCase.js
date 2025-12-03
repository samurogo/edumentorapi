export class TranslationUseCase {
  constructor(repository, translationService) {
    this.repository = repository;
    this.translationService = translationService;
  }

  async translate(word) {
    const found = await this.repository.findByWord(word);

    return this.translationService.translateWord(found);
  }
}
