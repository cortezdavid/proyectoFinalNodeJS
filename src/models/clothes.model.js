import { collection, getDocs, doc, getDoc, addDoc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase.js"

const clothesCollection = collection(db, "clothing")

export const getAllClothes = async () => {
  const snapshot = await getDocs(clothesCollection)

  return snapshot.docs.map(item => ({
    ...item.data(),
    id: item.id
  }))
}

export const getClothingById = async (id) => {
  const reference = doc(db, "clothing", id)
  const snapshot = await getDoc(reference)

  if (!snapshot.exists()) {
    return null
  }

  return { ...snapshot.data(), id: snapshot.id }
}

export const createClothing = async (data) => {
  const reference = await addDoc(clothesCollection, data)

  return { ...data, id: reference.id }
}

export const deleteClothing = async (id) => {
  const reference = doc(db, "clothing", id)
  const snapshot = await getDoc(reference)

  if (!snapshot.exists()) {
    return null
  }

  await deleteDoc(reference)

  return { ...snapshot.data(), id: snapshot.id }
}

export const updateClothingById = async (id, { name, price, color }) => {
  const reference = doc(db, "clothing", id)
  const snapshot = await getDoc(reference)

  if (!snapshot.exists()) {
    return null
  }

  await updateDoc(reference, { name, price, color })

  return { id: snapshot.id, name, price, color }
}
