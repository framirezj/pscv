import { getInscripciones as getInscripcionesFromService, getFamilia as getFamiliaFromService } from "../services/inscripcion.service.js";

//controlla valida la entrada de datos antes de pasar al service

export const getInscripciones = async (req, res) => {
  try {
    const inscripciones = await getInscripcionesFromService();
    res.status(200).json({
      success: true,
      data: inscripciones,
      count: inscripciones.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener las inscripciones",
      error: error.message,
    });
  }
};

export const getFamilia = async (req, res) => {
  try {

    //obtener la ficha mediante el params
    const { ficha_familiar } = req.params

    const familia = await getFamiliaFromService(ficha_familiar);
    res.status(200).json({
      success: true,
      data: familia,
      count: familia.length, //deberia ser 1
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener la Familia",
      error: error.message,
    });
  }
};
