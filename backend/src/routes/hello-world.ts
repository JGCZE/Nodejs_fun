import { Router } from 'express'
import { z } from 'zod'

const querySchema = z.object({
  name: z.string().trim().min(1).max(50).default('world'),
})

export const helloRouter = Router()

helloRouter.get('/', (req, res) => {
  const query = querySchema.safeParse(req.query)

  if (!query.success) {
    res.status(400).json({ error: z.prettifyError(query.error) })
    return
  }

  res.json({ message: `Hello, ${query.data.name}!` })
})
