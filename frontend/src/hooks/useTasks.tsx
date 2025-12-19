import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { taskService, CreateTaskData, UpdateTaskData } from '../services/task';
import { TaskPriority, TaskStatus } from '../types';
import { toast } from 'sonner';

export const useTasks = (filters?: { status?: TaskStatus; priority?: TaskPriority; sortBy?: string }) => {
  return useQuery({
    queryKey: ['tasks', filters],
    queryFn: () => taskService.getAllTasks(filters),
  });
};

export const useTask = (id: string) => {
  return useQuery({
    queryKey: ['task', id],
    queryFn: () => taskService.getTaskById(id),
    enabled: !!id,
  });
};

export const useMyAssignedTasks = () => {
  return useQuery({
    queryKey: ['tasks', 'assigned'],
    queryFn: () => taskService.getMyAssignedTasks(),
  });
};

export const useMyCreatedTasks = () => {
  return useQuery({
    queryKey: ['tasks', 'created'],
    queryFn: () => taskService.getMyCreatedTasks(),
  });
};

export const useMyOverdueTasks = () => {
  return useQuery({
    queryKey: ['tasks', 'overdue'],
    queryFn: () => taskService.getMyOverdueTasks(),
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateTaskData) => taskService.createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task created successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create task');
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskData }) =>
      taskService.updateTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task updated successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update task');
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete task');
    },
  });
};
