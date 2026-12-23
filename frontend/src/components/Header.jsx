// The logo repeats the bars of the deadline timeline.
function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
      <div className="flex items-center gap-3">
        <img src="/favicon.svg" alt="" className="size-10" />
        <span className="text-xl font-bold tracking-tight">TaskFlow</span>
      </div>
      <span className="text-sm text-muted">Student productivity</span>
    </header>
  )
}

export default Header
