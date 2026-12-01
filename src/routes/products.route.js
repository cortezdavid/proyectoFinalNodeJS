import { Router } from "express";
import { getClothes, getClothing, postClothing, removeClothingById, updateClothingById } from "../controllers/products.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router()

router.get("/", getClothes)
router.get("/:id", getClothing)

router.post("/create", verifyToken, postClothing)

router.delete("/:id", verifyToken, removeClothingById)

router.put("/:id", verifyToken, updateClothingById)

export default router