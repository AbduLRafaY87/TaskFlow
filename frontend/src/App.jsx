import { ListTodo } from 'lucide-react'

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 px-4 text-center text-slate-900">
      <ListTodo className="size-12 text-indigo-600" aria-hidden="true" />
      <h1 className="text-3xl font-bold">TaskFlow</h1>
      <p className="text-slate-600">Student Task Tracker. Project setup is complete.</p>
    </main>
  )
}

export default App
