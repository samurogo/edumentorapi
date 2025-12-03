const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/database");

// Conectar a MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// RUTAS DE CADA LENGUA
const tsotsilRoutes = require("./languages/tsotsil/routes/tsotsil.routes");
const tseltalRoutes = require("./languages/tseltal/routes/tseltal.routes");
const zoqueRoutes = require("./languages/zoque/routes/zoque.routes");
const tojolabalRoutes = require("./languages/tojolabal/routes/tojolabal.routes");

// Registro de rutas
app.use("/api/tsotsil", tsotsilRoutes);
app.use("/api/tseltal", tseltalRoutes);
app.use("/api/zoque", zoqueRoutes);
app.use("/api/tojolabal", tojolabalRoutes);

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        message: "API de Traducción de Lenguas Indígenas funcionando correctamente 🚀",
        lenguas: ["tsotsil", "tseltal", "zoque", "tojolabal"]
    });
});

module.exports = app;
