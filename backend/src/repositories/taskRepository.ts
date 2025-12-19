import { Task, ITaskDocument } from '../models/Task';
import { TaskPriority, TaskStatus } from '../types';

export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  creatorId?: string;
  assignedToId?: string;
  overdue?: boolean;
}

export interface TaskSortOptions {
  sortBy?: 'dueDate' | 'createdAt' | 'priority' | 'status';
  sortOrder?: 'asc' | 'desc';
}

export class TaskRepository {
  async create(taskData: {
    title: string;
    description: string;
    dueDate: Date;
    priority: TaskPriority;
    status: TaskStatus;
    creatorId: string;
    assignedToId?: string;
  }): Promise<ITaskDocument> {
    const task = new Task(taskData);
    return await task.save();
  }

  async findById(taskId: string): Promise<ITaskDocument | null> {
    return await Task.findById(taskId)
      .populate('creatorId', 'name email')
      .populate('assignedToId', 'name email');
  }

  async findAll(filters: TaskFilters = {}, sortOptions: TaskSortOptions = {}): Promise<ITaskDocument[]> {
    const query: any = {};

    if (filters.status) query.status = filters.status;
    if (filters.priority) query.priority = filters.priority;
    if (filters.creatorId) query.creatorId = filters.creatorId;
    if (filters.assignedToId !== undefined) query.assignedToId = filters.assignedToId;
    if (filters.overdue) {
      query.dueDate = { $lt: new Date() };
      query.status = { $ne: TaskStatus.COMPLETED };
    }

    const sortBy = sortOptions.sortBy || 'createdAt';
    const sortOrder = sortOptions.sortOrder === 'asc' ? 1 : -1;
    const sort: any = { [sortBy]: sortOrder };

    return await Task.find(query)
      .populate('creatorId', 'name email')
      .populate('assignedToId', 'name email')
      .sort(sort);
  }

  async update(
    taskId: string,
    updates: Partial<{
      title: string;
      description: string;
      dueDate: Date;
      priority: TaskPriority;
      status: TaskStatus;
      assignedToId: string | null;
    }>
  ): Promise<ITaskDocument | null> {
    return await Task.findByIdAndUpdate(taskId, updates, { new: true })
      .populate('creatorId', 'name email')
      .populate('assignedToId', 'name email');
  }

  async delete(taskId: string): Promise<ITaskDocument | null> {
    return await Task.findByIdAndDelete(taskId);
  }

  async findByAssignedTo(userId: string): Promise<ITaskDocument[]> {
    return await Task.find({ assignedToId: userId })
      .populate('creatorId', 'name email')
      .populate('assignedToId', 'name email')
      .sort({ dueDate: 1 });
  }

  async findByCreator(userId: string): Promise<ITaskDocument[]> {
    return await Task.find({ creatorId: userId })
      .populate('creatorId', 'name email')
      .populate('assignedToId', 'name email')
      .sort({ createdAt: -1 });
  }

  async findOverdue(userId: string): Promise<ITaskDocument[]> {
    return await Task.find({
      $or: [{ creatorId: userId }, { assignedToId: userId }],
      dueDate: { $lt: new Date() },
      status: { $ne: TaskStatus.COMPLETED },
    })
      .populate('creatorId', 'name email')
      .populate('assignedToId', 'name email')
      .sort({ dueDate: 1 });
  }
}
