import { Router } from 'express'
import {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask,
} from '../controllers/taskController.js'
import {
  validateCreate,
  validateId,
  validatePatch,
  validateReplace,
} from '../validators/taskValidator.js'

const router = Router()

router.get('/', getTasks)
router.get('/:id', validateId, getTask)
router.post('/', validateCreate, createTask)
router.put('/:id', validateId, validateReplace, updateTask)
router.patch('/:id', validateId, validatePatch, updateTask)
router.delete('/:id', validateId, deleteTask)

export default router
