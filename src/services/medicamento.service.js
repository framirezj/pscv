import { getMedicamento as getMedicamentoFromModel } from "../model/medicamento.model.js";

export const getMedicamento = async (id_paciente) => {
    
    return await getMedicamentoFromModel(id_paciente);
   
}