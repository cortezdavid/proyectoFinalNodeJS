import express from "express"
import cors from "cors"

import clothesRouter from "./src/routes/products.route.js"
import authRouter from "./src/routes/auth.route.js"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.json({ message: "Api de indumentaria funcionando" })
})

app.use("/api/products", clothesRouter)
app.use("/auth", authRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`servidor en http://localhost:${PORT}`);
})