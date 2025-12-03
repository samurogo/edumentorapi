const express = require("express");
const controller = require("../infrastructure/controllers/TojolabalController");

const router = express.Router();

router.get("/translate/:word", (req, res) => controller.translate(req, res));
router.post("/", (req, res) => controller.create(req, res));

module.exports = router;
