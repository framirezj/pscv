import pool from "../config/db.js";

export const getPersonas = async () => {
  const query = `SELECT * FROM personas`;
  const { rows } = await pool.query(query);
  return rows;
};

export const getPersonaByRut = async (rut) => {
  const query = `SELECT * FROM personas WHERE rut = $1`;
  const values = [rut];

  const { rows } = await pool.query(query, values);
  return rows[0];
};
