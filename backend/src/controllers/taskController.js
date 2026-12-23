import { supabase } from '../config/supabase.js'
import { toApiTask, toDatabaseTask } from '../utils/taskMapper.js'

// Supabase returns errors instead of throwing them, so each function checks "error".
// maybeSingle() returns null data when no row matched, which means 404, not 500.

function sendTaskNotFound(res) {
  res.status(404).json({ success: false, message: 'Task not found' })
}

export async function getTasks(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
      .order('id') // Keeps the order stable when tasks share a timestamp

    if (error) throw error
    res.status(200).json({ success: true, data: data.map(toApiTask) })
  } catch (error) {
    next(error)
  }
}

export async function getTask(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', req.params.id)
      .maybeSingle()

    if (error) throw error
    if (!data) return sendTaskNotFound(res)
    res.status(200).json({ success: true, data: toApiTask(data) })
  } catch (error) {
    next(error)
  }
}

export async function createTask(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .insert({ status: 'Pending', ...toDatabaseTask(req.taskData) })
      .select()
      .single()

    if (error) throw error
    res.status(201).json({ success: true, data: toApiTask(data) })
  } catch (error) {
    next(error)
  }
}

// Used by PUT and PATCH. The validators decide which fields each one requires.
export async function updateTask(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .update(toDatabaseTask(req.taskData))
      .eq('id', req.params.id)
      .select()
      .maybeSingle()

    if (error) throw error
    if (!data) return sendTaskNotFound(res)
    res.status(200).json({ success: true, data: toApiTask(data) })
  } catch (error) {
    next(error)
  }
}

export async function deleteTask(req, res, next) {
  try {
    // select() returns the deleted row, which proves that something was deleted.
    const { data, error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', req.params.id)
      .select()
      .maybeSingle()

    if (error) throw error
    if (!data) return sendTaskNotFound(res)
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: toApiTask(data),
    })
  } catch (error) {
    next(error)
  }
}
