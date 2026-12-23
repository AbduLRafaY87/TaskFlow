// Run with: npm run db:check
// Sends one real, read-only query to the Supabase tasks table.
try {
  const { supabase } = await import('../config/supabase.js')

  const { data, count, error } = await supabase
    .from('tasks')
    .select('id, title, description, priority, due_date, status, created_at, updated_at', {
      count: 'exact',
    })
    .order('due_date')
    .limit(5)

  if (error) throw new Error(`${error.message} (code: ${error.code || 'none'})`)

  console.log(`Database connection successful. Tasks in table: ${count}`)
  console.table(
    data.map(({ title, priority, due_date, status }) => ({ title, priority, due_date, status })),
  )
} catch (error) {
  console.error('Database check failed:', error.message)
  process.exitCode = 1
}
