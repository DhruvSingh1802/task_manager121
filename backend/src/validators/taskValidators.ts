import { z } from 'zod';
import { TaskPriority, TaskStatus } from '../types';

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters')
    .trim(),
  description: z
    .string()
    .min(1, 'Description is required')
    .trim(),
  dueDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Invalid date format',
  }),
  priority: z.nativeEnum(TaskPriority, {
    errorMap: () => ({
      message: 'Invalid priority. Must be Low, Medium, High, or Urgent',
    }),
  }),
  status: z
    .nativeEnum(TaskStatus, {
      errorMap: () => ({
        message:
          'Invalid status. Must be To Do, In Progress, Review, or Completed',
      }),
    })
    .optional()
    .default(TaskStatus.TODO),
  assignedToId: z.string().optional().nullable(),
});

export const updateTaskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters')
    .trim()
    .optional(),
  description: z
    .string()
    .min(1, 'Description is required')
    .trim()
    .optional(),
  dueDate: z
    .string()
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Invalid date format',
    })
    .optional(),
  priority: z
    .nativeEnum(TaskPriority, {
      errorMap: () => ({
        message: 'Invalid priority. Must be Low, Medium, High, or Urgent',
      }),
    })
    .optional(),
  status: z
    .nativeEnum(TaskStatus, {
      errorMap: () => ({
        message:
          'Invalid status. Must be To Do, In Progress, Review, or Completed',
      }),
    })
    .optional(),
  assignedToId: z.string().optional().nullable(),
});

export const taskQuerySchema = z.object({
  status: z.nativeEnum(TaskStatus).optional(),
  priority: z.nativeEnum(TaskPriority).optional(),
  sortBy: z.enum(['dueDate', 'createdAt', 'priority', 'status']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type CreateTaskDTO = z.infer<typeof createTaskSchema>;
export type UpdateTaskDTO = z.infer<typeof updateTaskSchema>;
export type TaskQueryDTO = z.infer<typeof taskQuerySchema>;