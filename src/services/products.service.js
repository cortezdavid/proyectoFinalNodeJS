import { getAllClothes, getClothingById, createClothing, deleteClothing, updateClothingById } from "../models/products.model.js";

export const listClothes = async () => {
  return await getAllClothes()
}

export const findClothing = async (id) => {
  return await getClothingById(id)
}

export const addClothing = async (data) => {
  return await createClothing(data)
}

export const removeClothing = async (id) => {
  return await deleteClothing(id)
}

export const updateClothing = async (id, data) => {
  return await updateClothingById(id, data)
}