import pool from "../config/db.js";

export const getvillas = async () => {
  const query = `SELECT * FROM villas`;
  const { rows } = await pool.query(query);
  return rows;
};
