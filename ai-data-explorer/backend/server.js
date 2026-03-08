const express = require("express")
const { Pool } = require("pg")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "dataexplorer",
  password: "password",
  port: 5432
})

app.get("/api/data", async (req, res) => {
  const result = await pool.query("SELECT * FROM sectors")
  res.json(result.rows)
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})