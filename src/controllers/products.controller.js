import { listClothes, findClothing, addClothing, removeClothing, updateClothing } from "../services/products.service.js";

export const getClothes = async (req, res) => {
  try {
    const clothes = await listClothes()
    res.json(clothes)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener la indumentaria" })
  }
}

export const getClothing = async (req, res) => {
  try {
    const clothing = await findClothing(req.params.id)
    if (!clothing) {
      return res.status(404).json({ error: "indumentaria no encontrada" })
    }
    res.json(clothing)
  } catch {
    res.status(500).json({ error: "error al obtener la indumentaria" })
  }
}

export const postClothing = async (req, res) => {
  try {
    const { name, price, color } = req.body ?? {}

    if (
      typeof name !== "string" || !name.trim() || typeof price !== "number" || price <= 0 || typeof color !== "string" || !color.trim()
    ) {
      return res.status(400).json({
        error: "Nombre, precio y color válidos son obligatorios"
      })
    }

    const clothing = await addClothing({ name, price, color })

    res.status(201).json(clothing)
  } catch (error) {
    res.status(500).json({ error: "Error al crear la prenda" })
  }
}

export const removeClothingById = async (req, res) => {
  try {
    const clothing = await removeClothing(req.params.id)
    if (!clothing) {
      return res.status(404).json({ error: "Prenda no encontrada" })
    }

    res.json({ message: "Prenda eliminada", clothing })
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la prenda" })
  }
}

export const updateClothingById = async (req, res) => {
  try {
    const { id } = req.params
    const { name, price, color } = req.body ?? {}

    if (
      typeof name !== "string" || !name.trim() || typeof price !== "number" || price <= 0 || typeof color !== "string" ||
      !color.trim()
    ) {
      return res.status(422).json({
        error: "Nombre, precio y color válidos son obligatorios"
      })
    }

    const updatedClothing = await updateClothing(id, { name, price, color })

    if (!updatedClothing) {
      return res.status(404).json({ error: "Prenda no encontrada" })
    }

    res.json(updatedClothing)
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: "Error al actualizar la prenda" })
  }
}