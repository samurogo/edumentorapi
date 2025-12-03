import TsotsilWordModel from "../models/TsotsilWordModel.js";

export class TsotsilRepository {

  async findByWord(word) {
    return await TsotsilWordModel.findOne({ word });
  }

  async create(wordData) {
    const word = new TsotsilWordModel(wordData);
    return word.save();
  }

  async getAll() {
    return TsotsilWordModel.find();
  }
}
