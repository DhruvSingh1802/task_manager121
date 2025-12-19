import { Router } from 'express';
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getMyAssignedTasks,
  getMyCreatedTasks,
  getMyOverdueTasks,
} from '../controllers/taskController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

// Main CRUD routes
router.post('/', authenticate, createTask);
router.get('/', authenticate, getAllTasks);
router.get('/:id', authenticate, getTaskById);
router.put('/:id', authenticate, updateTask);
router.delete('/:id', authenticate, deleteTask);

// User-specific task views
router.get('/assigned/me', authenticate, getMyAssignedTasks);
router.get('/created/me', authenticate, getMyCreatedTasks);
router.get('/overdue/me', authenticate, getMyOverdueTasks);

export default router;
