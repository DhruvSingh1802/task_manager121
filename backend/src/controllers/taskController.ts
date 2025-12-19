import { Response, NextFunction } from 'express';
import { TaskService } from '../services/taskService';
import { createTaskSchema, updateTaskSchema, taskQuerySchema } from '../validators/taskValidators';
import { IAuthRequest } from '../types';
import { TaskPriority, TaskStatus } from '../types';
import { io } from '../server';
import { emitTaskCreated, emitTaskUpdate, emitTaskDeleted, emitTaskAssignment } from '../config/socket';

const taskService = new TaskService();


export const createTask = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    
    // Validate request body
    const validatedData = createTaskSchema.parse(req.body);

    // Create task
    const task = await taskService.createTask(
      validatedData.title,
      validatedData.description,
      new Date(validatedData.dueDate),
      validatedData.priority,
      validatedData.status || TaskStatus.TODO,
      userId,
      validatedData.assignedToId || undefined
    );

    // Emit socket event for real-time update
    emitTaskCreated(io, task);

    // If task is assigned, send notification
    if (validatedData.assignedToId && validatedData.assignedToId !== userId) {
      emitTaskAssignment(io, validatedData.assignedToId, task);
    }

    res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    next(error);
  }
};


export const getAllTasks = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Validate query parameters
    const validatedQuery = taskQuerySchema.parse(req.query);

    // Get tasks
    const tasks = await taskService.getAllTasks(
      {
        status: validatedQuery.status,
        priority: validatedQuery.priority,
      },
      {
        sortBy: validatedQuery.sortBy,
        sortOrder: validatedQuery.sortOrder,
      }
    );

    res.status(200).json({ tasks });
  } catch (error) {
    next(error);
  }
};


export const getTaskById = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const taskId = req.params.id;
    const task = await taskService.getTaskById(taskId);
    res.status(200).json({ task });
  } catch (error) {
    next(error);
  }
};


export const updateTask = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const taskId = req.params.id;
    const userId = req.user!.userId;
    
    // Validate request body
    const validatedData = updateTaskSchema.parse(req.body);

    // Prepare updates
    const updates: any = {};
    if (validatedData.title) updates.title = validatedData.title;
    if (validatedData.description) updates.description = validatedData.description;
    if (validatedData.dueDate) updates.dueDate = new Date(validatedData.dueDate);
    if (validatedData.priority) updates.priority = validatedData.priority;
    if (validatedData.status) updates.status = validatedData.status;
    if (validatedData.assignedToId !== undefined) updates.assignedToId = validatedData.assignedToId;

    // Update task
    const result = await taskService.updateTask(taskId, userId, updates);

    // Emit socket event for real-time update
    if (Object.keys(result.changes).length > 0) {
      emitTaskUpdate(io, result.task, result.changes);
      
      // If assignedToId changed and task is now assigned to someone else
      if (result.changes.assignedToId && result.changes.assignedToId.new && result.changes.assignedToId.new !== userId) {
        emitTaskAssignment(io, result.changes.assignedToId.new, result.task);
      }
    }

    res.status(200).json({
      message: 'Task updated successfully',
      task: result.task,
      changes: result.changes,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const taskId = req.params.id;
    const userId = req.user!.userId;

    await taskService.deleteTask(taskId, userId);

    // Emit socket event for real-time update
    emitTaskDeleted(io, taskId);

    res.status(200).json({
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};


export const getMyAssignedTasks = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const tasks = await taskService.getTasksByAssignedTo(userId);
    res.status(200).json({ tasks });
  } catch (error) {
    next(error);
  }
};


export const getMyCreatedTasks = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const tasks = await taskService.getTasksByCreator(userId);
    res.status(200).json({ tasks });
  } catch (error) {
    next(error);
  }
};


export const getMyOverdueTasks = async (req: IAuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const tasks = await taskService.getOverdueTasks(userId);
    res.status(200).json({ tasks });
  } catch (error) {
    next(error);
  }
};
