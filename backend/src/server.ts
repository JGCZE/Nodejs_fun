import { app } from './app.ts'
import { env } from './env.ts'

const server = app.listen(env.PORT, (error) => {
  if (error) {
    console.error(error)
    process.exit(1)
  }
  console.log(`Backend listening on http://localhost:${env.PORT}`)
})

// Finish in-flight requests before exiting.
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    server.close(() => process.exit(0))
  })
}
