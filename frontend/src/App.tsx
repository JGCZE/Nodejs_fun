import { Button } from '@/components/ui/button'

const App = () => {


  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-3xl font-semibold tracking-tight">Node Fullstack Fun</h1>

      <Button >
        Call the backend
      </Button>

      <div aria-live="polite" className="min-h-6">
        Response
      </div>
    </main>
  )
}

export default App