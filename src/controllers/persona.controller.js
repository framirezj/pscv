import { getPersonas as getPersonasFromService, getPersonaByRut as getPersonaByRutFromService } from "../services/persona.service.js";

//controlla valida la entrada de datos antes de pasar al service

export const getPersonas = async (req, res) => {
  try {
    const inscripciones = await getPersonasFromService();
    res.status(200).json({
      success: true,
      data: inscripciones,
      count: inscripciones.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener los pacientes",
      error: error.message,
    });
  }
};


export const getPersonaByRut = async (req, res) => {

  const { rut } = req.params

  try {
    const persona = await getPersonaByRutFromService(rut);
    res.status(200).json({
      success: true,
      data: persona,
      count: persona.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener al Paciente",
      error: error.message,
    });
  }
};