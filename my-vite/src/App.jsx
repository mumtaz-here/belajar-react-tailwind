import Button from './components/Button'

function App() {
  return (
    <main className="min-h-screen bg-[#F9FAFB] flex items-center justify-center px-4">
      <section className="bg-white rounded-xl shadow-md p-6 w-full max-w-sm space-y-6">
        <header>
          <h1 className="text-xl font-semibold text-gray-800 tracking-tight">
            Task Manager
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Organize your day to organize your life.
          </p>
        </header>

        <div className="space-y-3">
          <Button variant="primary" size="md">
            ➕ Add Task
          </Button>

          <Button variant="success" size="md">
            ✅ Mark as Done
          </Button>

          <Button variant="danger" size="md">
            🗑️ Delete Task
          </Button>
        </div>
      </section>
    </main>
  )
}

export default App
