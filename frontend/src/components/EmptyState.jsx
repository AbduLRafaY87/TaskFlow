// "children" is the button that helps the user continue.
function EmptyState({ title, message, children }) {
  return (
    <div className="flex flex-col items-center rounded-[2rem] border-2 border-dashed border-[#b9c4ea] px-5 py-14 text-center">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 mb-6 text-sm text-muted">{message}</p>
      {children}
    </div>
  )
}

export default EmptyState
