import { getvillas as getVillasFromModel } from "../model/villa.model.js";

//service, valida las reglas de negocio

export const getVillas = async () => {
  return await getVillasFromModel()
};

