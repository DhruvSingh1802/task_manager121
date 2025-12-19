import React from 'react';
import { Task, TaskPriority, TaskStatus } from '../types';
import { Calendar, User as UserIcon, Edit, Trash2 } from 'lucide-react';
import { format, isPast } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors = {
  [TaskPriority.LOW]: 'bg-green-100 text-green-800',
  [TaskPriority.MEDIUM]: 'bg-yellow-100 text-yellow-800',
  [TaskPriority.HIGH]: 'bg-orange-100 text-orange-800',
  [TaskPriority.URGENT]: 'bg-red-100 text-red-800',
};

const statusColors = {
  [TaskStatus.TODO]: 'bg-gray-100 text-gray-800',
  [TaskStatus.IN_PROGRESS]: 'bg-blue-100 text-blue-800',
  [TaskStatus.REVIEW]: 'bg-purple-100 text-purple-800',
  [TaskStatus.COMPLETED]: 'bg-green-100 text-green-800',
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  const dueDate = new Date(task.dueDate);
  const isOverdue = isPast(dueDate) && task.status !== TaskStatus.COMPLETED;

  const assignedUser = typeof task.assignedToId === 'object' ? task.assignedToId : null;
  const creatorUser = typeof task.creatorId === 'object' ? task.creatorId : null;

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow ${
        isOverdue ? 'border-red-300' : 'border-gray-200'
      }`}
      data-testid="task-card"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex-1" data-testid="task-title">
          {task.title}
        </h3>
        <div className="flex space-x-2 ml-2">
          <button
            onClick={() => onEdit(task)}
            className="p-1 text-gray-400 hover:text-indigo-600 transition-colors"
            data-testid="edit-task-button"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
            data-testid="delete-task-button"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-3 line-clamp-2" data-testid="task-description">
        {task.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            priorityColors[task.priority]
          }`}
          data-testid="task-priority"
        >
          {task.priority}
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            statusColors[task.status]
          }`}
          data-testid="task-status"
        >
          {task.status}
        </span>
        {isOverdue && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            Overdue
          </span>
        )}
      </div>

      <div className="space-y-2 text-sm text-gray-500">
        <div className="flex items-center" data-testid="task-due-date">
          <Calendar className="w-4 h-4 mr-2" />
          <span>Due: {format(dueDate, 'MMM dd, yyyy')}</span>
        </div>
        {assignedUser && (
          <div className="flex items-center" data-testid="task-assignee">
            <UserIcon className="w-4 h-4 mr-2" />
            <span>Assigned to: {assignedUser.name}</span>
          </div>
        )}
        {creatorUser && (
          <div className="flex items-center text-xs">
            <span>Created by: {creatorUser.name}</span>
          </div>
        )}
      </div>
    </div>
  );
};
