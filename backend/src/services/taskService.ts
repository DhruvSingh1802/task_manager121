import { TaskRepository, TaskFilters, TaskSortOptions } from '../repositories/taskRepository';
import { ITaskDocument } from '../models/Task';
import { TaskPriority, TaskStatus } from '../types';

export class TaskService {
  private taskRepository: TaskRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
  }

  async createTask(
    title: string,
    description: string,
    dueDate: Date,
    priority: TaskPriority,
    status: TaskStatus,
    creatorId: string,
    assignedToId?: string
  ): Promise<ITaskDocument> {
    if (dueDate < new Date()) {
      throw new Error('Due date cannot be in the past');
    }

    return await this.taskRepository.create({
      title,
      description,
      dueDate,
      priority,
      status,
      creatorId,
      assignedToId,
    });
  }

  async getTaskById(taskId: string): Promise<ITaskDocument> {
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      throw new Error('Task not found');
    }
    return task;
  }

  async getAllTasks(filters: TaskFilters = {}, sortOptions: TaskSortOptions = {}): Promise<ITaskDocument[]> {
    return await this.taskRepository.findAll(filters, sortOptions);
  }

  async updateTask(
    taskId: string,
    userId: string,
    updates: Partial<{
      title: string;
      description: string;
      dueDate: Date;
      priority: TaskPriority;
      status: TaskStatus;
      assignedToId: string | null;
    }>
  ): Promise<{ task: ITaskDocument; changes: any }> {
    const existingTask = await this.taskRepository.findById(taskId);
    if (!existingTask) {
      throw new Error('Task not found');
    }

    if (existingTask.creatorId.toString() !== userId) {
      throw new Error('Not authorized to update this task');
    }

    if (updates.dueDate && updates.dueDate < new Date()) {
      throw new Error('Due date cannot be in the past');
    }

    const changes: any = {};
    if (updates.status && updates.status !== existingTask.status) {
      changes.status = { old: existingTask.status, new: updates.status };
    }
    if (updates.priority && updates.priority !== existingTask.priority) {
      changes.priority = { old: existingTask.priority, new: updates.priority };
    }
    if (updates.assignedToId !== undefined && updates.assignedToId !== existingTask.assignedToId) {
      changes.assignedToId = { old: existingTask.assignedToId, new: updates.assignedToId };
    }

    const task = await this.taskRepository.update(taskId, updates);
    if (!task) {
      throw new Error('Failed to update task');
    }

    return { task, changes };
  }

  async deleteTask(taskId: string, userId: string): Promise<void> {
    const existingTask = await this.taskRepository.findById(taskId);
    if (!existingTask) {
      throw new Error('Task not found');
    }

    if (existingTask.creatorId.toString() !== userId) {
      throw new Error('Not authorized to delete this task');
    }

    await this.taskRepository.delete(taskId);
  }

  async getTasksByAssignedTo(userId: string): Promise<ITaskDocument[]> {
    return await this.taskRepository.findByAssignedTo(userId);
  }

  async getTasksByCreator(userId: string): Promise<ITaskDocument[]> {
    return await this.taskRepository.findByCreator(userId);
  }

  async getOverdueTasks(userId: string): Promise<ITaskDocument[]> {
    return await this.taskRepository.findOverdue(userId);
  }
}
