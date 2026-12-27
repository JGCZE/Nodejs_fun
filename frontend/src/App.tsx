import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { z } from 'zod';

const ENDPOINT = "/api/typico/users"

const usersSchema = z.array(
  z.object({
    id: z.number(),
    name: z.string(),
    email: z.string(),
  })
)

type Users = z.infer<typeof usersSchema>

const App = () => {
  const [users, setUsers] = useState<Users>([])

  const callTheBackend = async () => {
    try {
      const response = await fetch(ENDPOINT)

      if (!response.ok) {
        throw new Error(`Request failed with status: ${response.status}`)
      }

      const users = await response.json()

      const checkedUsers = usersSchema.parse(users)

      setUsers(checkedUsers)
    } catch (error) {
      console.error(`Endpoint: ${ENDPOINT},`, error)
    }
  }


  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-3xl font-semibold tracking-tight">Node Fullstack Fun</h1>

      <Button onClick={callTheBackend} >
        Call the backend
      </Button>

      <div aria-live="polite" className="min-h-6">
        <b>
          Response:
        </b>


        {!!users && users.map((user) =>
          <ul key={user.id}>
            {user.name}
          </ul>
        )}
      </div>
    </main>
  )
}

export default App