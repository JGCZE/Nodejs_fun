import express from 'express'
import helmet from 'helmet'
import { errorHandler, notFoundHandler } from './middleware/error-handler.ts'
import { helloRouter } from './routes/hello-world.ts'
import { typicode } from './routes/typicode.ts'
import { users } from './routes/users.ts'

export const app = express()

app.use(helmet())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/hello-world', helloRouter)

app.use('/api/typico', typicode)

app.use('/api/users', users)

// Must stay last: they handle whatever the routes above did not.
app.use(notFoundHandler)
app.use(errorHandler)
