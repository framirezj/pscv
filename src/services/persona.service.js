import { getPersonas as getPersonasFromModel, getPersonaByRut as getPersonaByRutFromModel } from "../model/persona.model.js";

//service, valida las reglas de negocio

export const getPersonas = async () => {
  return await getPersonasFromModel()
};

export const getPersonaByRut = async (rut) => {
  return await getPersonaByRutFromModel(rut)
}
