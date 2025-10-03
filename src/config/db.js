import pkg from "pg";
//import dotenv from "dotenv";

//dotenv.config(); // Cargar variables de entorno desde .env

const { Pool } = pkg;

// Crear un pool de conexiones
const pool = new Pool({
  user: process.env.DB_USER || "postgres",       // usuario de la DB
  host: process.env.DB_HOST || "localhost",       // host (ej: localhost)
  database: process.env.DB_NAME || "pscv_mur",   // nombre de la base
  password: process.env.DB_PASS || "postgres",   // contraseña
  port: process.env.DB_PORT || 5432, // puerto de PostgreSQL
});

// Probar la conexión al iniciar
pool.connect()
  .then(client => {
    console.log("✅ Conectado a PostgreSQL");
    client.release(); // liberar cliente
  })
  .catch(err => {
    console.error("❌ Error al conectar a PostgreSQL:", err.message);
  });

// Exportar pool para usar en queries
export default pool;