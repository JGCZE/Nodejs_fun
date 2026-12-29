import { Router } from "express"
import { pool } from "../db.ts"

export const users = Router()

users.get('/', async (_, res) => {
  try {
    const response = await pool.query('SELECT * FROM users')

    res.json(response.rows)
  } catch (error) {
    console.error("Failed to load users", error)
    res.status(500).json({ error: "Failed to load users from DB" })
  }
})