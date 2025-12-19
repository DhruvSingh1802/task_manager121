
export interface IUser {
  _id: string;
  email: string;
  password: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserResponse {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

// Task Types
export enum TaskPriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  URGENT = 'Urgent',
}

export enum TaskStatus {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  REVIEW = 'Review',
  COMPLETED = 'Completed',
}

export interface ITask {
  _id: string;
  title: string;
  description: string;
  dueDate: Date;
  priority: TaskPriority;
  status: TaskStatus;
  creatorId: string;
  assignedToId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITaskPopulated extends Omit<ITask, 'creatorId' | 'assignedToId'> {
  creatorId: IUserResponse;
  assignedToId?: IUserResponse;
}



import type { Request } from 'express';

// Auth Types
export type IAuthRequest = Request & {
  user?: {
    userId: string;
    email: string;
  };
};

export interface IJwtPayload {
  userId: string;
  email: string;
}

// Socket Types
export interface ISocketUser {
  userId: string;
  socketId: string;
}

export {};