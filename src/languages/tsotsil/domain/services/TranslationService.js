export class TranslationService {

  translateWord(wordEntity) {
    if (!wordEntity) return null;

    return {
      palabra: wordEntity.word,
      traduccion: wordEntity.translation,
      ejemplos: wordEntity.examples
    };
  }
}
