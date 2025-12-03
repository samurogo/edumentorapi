import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/database.js";


import tsotsilRoutes from "./languages/tsotsil/routes/tsotsil.routes.js";


import tseltalRoutes from "./languages/tseltal/routes/tseltal.routes.js";
import zoqueRoutes from "./languages/zoque/routes/zoque.routes.js";
import tojolabalRoutes from "./languages/tojolabal/routes/tojolabal.routes.js";

dotenv.config();

// Conectar a MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());


// ✅ Solo registramos Tsotsil por ahora
app.use("/api/tsotsil", tsotsilRoutes);


app.use("/api/tseltal", tseltalRoutes);
app.use("/api/zoque", zoqueRoutes);
app.use("/api/tojolabal", tojolabalRoutes);

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        message: "API de Traducción de Lenguas Indígenas funcionando correctamente 🚀",
        // Solo mostramos la que funciona
        lenguas_activas: ["tsotsil"] 
    });
});

export default app;