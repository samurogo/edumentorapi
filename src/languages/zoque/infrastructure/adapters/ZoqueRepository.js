import ZoqueWordModel from "../models/ZoqueWordModel.js";

export class ZoqueRepository {
  async create(entry) {
    const doc = new ZoqueWordModel(entry);
    return doc.save();
  }

  async findByWord(palabra) {
    if (!palabra) return null;
    return ZoqueWordModel.findOne({ palabra }).lean();
  }

  async findByWordFuzzy(palabra) {
    const regex = new RegExp(palabra, "i");
    return ZoqueWordModel.findOne({ palabra: regex }).lean();
  }

  async getAll(limit = 100) {
    return ZoqueWordModel.find().limit(limit).lean();
  }

  async updateById(id, update) {
    return ZoqueWordModel.findByIdAndUpdate(id, update, { new: true }).lean();
  }

  async deleteById(id) {
    return ZoqueWordModel.findByIdAndDelete(id).lean();
  }
}
