import { getMedicamento as getMedicamentoFromService } from "../services/medicamento.service.js";

//controlla valida la entrada de datos antes de pasar al service

export const getMedicamento = async (req, res) => {

  const { id_paciente } = req.params

  try {
    const medicamento = await getMedicamentoFromService(id_paciente);
    res.status(200).json({
      success: true,
      data: medicamento,
      count: medicamento.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener los farmacos vigentes",
      error: error.message,
    });
  }
};
