const mongoose = require("mongoose");

const TojolabalWordSchema = new mongoose.Schema({
    original: { type: String, required: true },   // palabra tojolabal
    translated: { type: String, required: true }, // traducción
});

module.exports = mongoose.model("TojolabalWord", TojolabalWordSchema);
