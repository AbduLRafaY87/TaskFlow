import { ListTodo } from 'lucide-react'

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <ListTodo className="size-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold tracking-tight">TaskFlow</span>
        </div>
        <span className="text-sm text-slate-500">Student productivity</span>
      </div>
    </header>
  )
}

export default Header
