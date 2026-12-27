import { Router } from 'express'
import { z } from 'zod'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

// Only the fields we need. Zod drops everything else.
const usersSchema = z.array(
  z.object({
    id: z.number(),
    name: z.string(),
    email: z.string(),
  }),
)

export const typicode = Router()

typicode.get('/users', async (_req, res) => {
  try {
    const response = await fetch(USERS_URL, { signal: AbortSignal.timeout(5000) })

    if (!response.ok) {
      throw new Error(`Typicode responded with ${response.status}`)
    }

    const users = usersSchema.parse(await response.json())

    res.json(users)
  } catch (error) {
    console.error(error)
    res.status(502).json({ error: 'Failed to load users' })
  }
})
