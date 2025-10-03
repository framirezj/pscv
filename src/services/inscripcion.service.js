import {
  getInscripciones as getInscripcionesFromModel,
  getFamilia as getFamiliaFromModel,
} from "../model/inscripcion.model.js";

//service, valida las reglas de negocio

export const getInscripciones = async () => {
  return await getInscripcionesFromModel();
};

export const getFamilia = async (ficha_familiar) => {
  const rows = await getFamiliaFromModel(ficha_familiar);

  // Creamos el objeto de la familia
  const familia = {
    ficha_familiar: rows[0].ficha_familiar,
    villa: rows[0].villa,
    sector: rows[0].sector,
    total_miembros: 0,
    miembros: [],
  };

  rows.forEach((row) => {
    if (row.miembro_nombre) {
      familia.miembros.push({
        nombre: row.miembro_nombre,
        rut: row.rut,
        edad: row.rango_edad,
        sexo: row.sexo,
      });
      familia.total_miembros += 1;
    }
  });

  return familia;
};
