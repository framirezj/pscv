import express from "express";
const app = express();
import villasRoute from "./src/routes/villas.route.js";
import inscripcionesRouter from "./src/routes/inscripcion.route.js"
import personasRouter from "./src/routes/persona.route.js"
import pool from "./src/config/db.js"; //comprueba la conexión
import cors from 'cors'

/* middleware */
app.use(cors())
app.use(express.json()); //body

/* routes */
app.use("/villas", villasRoute);
app.use("/inscripciones", inscripcionesRouter)
app.use("/pacientes", personasRouter)

app.listen(3000, () => {
  console.log("Server: http://localhost:3000");
});
