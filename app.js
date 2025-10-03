import express from "express";
const app = express();
import villasRoute from "./src/routes/villas.route.js";
import inscripcionesRouter from "./src/routes/inscripcion.route.js"
import personasRouter from "./src/routes/persona.route.js"
import medicamentoRouter from "./src/routes/medicamento.route.js"
import pool from "./src/config/db.js"; //comprueba la conexión

/* middleware */
app.use(express.json()); //body

/* routes */
app.use("/villas", villasRoute);
app.use("/inscripciones", inscripcionesRouter)
app.use("/personas", personasRouter)
app.use("/medicamentos", medicamentoRouter)

app.listen(3000, () => {
  console.log("Server: http://localhost:3000");
});
