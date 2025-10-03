import pool from "../config/db.js";

export const getMedicamento = async (id_paciente) => {
  const query = `SELECT * FROM medicamentos WHERE persona_id = $1 ORDER BY fecha_registro DESC LIMIT 3`;
  const values = [id_paciente]
  const { rows } = await pool.query(query,values);
  return rows;
};


