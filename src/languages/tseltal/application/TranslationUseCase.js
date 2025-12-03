// Caso de uso: orquesta repositorio + servicios de dominio
export default class TranslationUseCase {
  constructor({ repository, translationService }) {
    this.repository = repository;
    this.translationService = translationService;
  }

  // Buscar traducción exacta por palabra
  async translate(word) {
    const found = await this.repository.findByWord(word);
    if (!found) return null;
    return this.translationService.toDTO(found);
  }

  // Agregar nueva palabra
  async add(entry) {
    // entry: { palabra, traduccion, ejemplos }
    return this.repository.create(entry);
  }

  // Obtener todas (por si quieres listados)
  async listAll(limit = 100) {
    return this.repository.getAll(limit);
  }
}
