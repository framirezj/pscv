import pool from "../config/db.js";

export const getInscripciones = async () => {
  const query = `SELECT * FROM inscripciones`;
  const { rows } = await pool.query(query);
  return rows;
};


export const getFamilia = async (ficha_familiar) => {
  const query = `
    
      SELECT i.ficha_familiar, v.nombre AS villa, v.sector, 
             p.nombre AS miembro_nombre, p.rut, p.rango_edad, p.sexo
      FROM inscripciones i
      JOIN villas v ON i.villa_id = v.id
      LEFT JOIN personas p ON p.ficha_familiar_id = i.ficha_familiar
      WHERE i.ficha_familiar = $1
      ORDER BY i.ficha_familiar
    
  `
  const values = [ficha_familiar]

  const { rows } = await pool.query(query,values)
  return rows
}
