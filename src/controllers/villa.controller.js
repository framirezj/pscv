import { getVillas as getVillasFromService } from "../services/villa.service.js";

//controlla valida la entrada de datos antes de pasar al service

export const getVillas = async (req, res) => {
  try {
    const villas = await getVillasFromService();
    res.status(200).json({
      success: true,
      data: villas,
      count: villas.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener las villas",
      error: error.message,
    });
  }
};
