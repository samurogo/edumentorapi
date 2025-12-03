const Word = require("../../domain/entities/Word");
const TojolabalModel = require("../models/TojolabalWordModel");

class TojolabalRepository {
    async findByOriginal(originalWord) {
        const doc = await TojolabalModel.findOne({ original: originalWord });
        if (!doc) return null;

        return new Word(doc._id, doc.original, doc.translated);
    }

    async create(data) {
        const doc = await TojolabalModel.create(data);
        return new Word(doc._id, doc.original, doc.translated);
    }
}

module.exports = TojolabalRepository;
