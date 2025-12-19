// import axios from 'axios';
// import { Task, CreateTaskData, UpdateTaskData, TaskFilters } from '../types';

// const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

// const api = axios.create({
//   baseURL: `${API_URL}/api`,
// });

// // Add token to requests
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export const taskService = {
//   getAllTasks: async (filters?: TaskFilters): Promise<Task[]> => {
//     const params = new URLSearchParams();
//     if (filters?.status) params.append('status', filters.status);
//     if (filters?.priority) params.append('priority', filters.priority);
//     if (filters?.sortBy) params.append('sortBy', filters.sortBy);

//     const response = await api.get<Task[]>(`/tasks${params.toString() ? '?' + params.toString() : ''}`);
//     return response.data;
//   },

//   getTaskById: async (id: string): Promise<Task> => {
//     const response = await api.get<Task>(`/tasks/${id}`);
//     return response.data;
//   },

//   getMyAssignedTasks: async (): Promise<Task[]> => {
//     const response = await api.get<Task[]>('/tasks/assigned/me');
//     return response.data;
//   },

//   getMyCreatedTasks: async (): Promise<Task[]> => {
//     const response = await api.get<Task[]>('/tasks/created/me');
//     return response.data;
//   },

//   getMyOverdueTasks: async (): Promise<Task[]> => {
//     const response = await api.get<Task[]>('/tasks/overdue/me');
//     return response.data;
//   },

//   createTask: async (data: CreateTaskData): Promise<Task> => {
//     const response = await api.post<Task>('/tasks', data);
//     return response.data;
//   },

//   updateTask: async (id: string, data: UpdateTaskData): Promise<Task> => {
//     const response = await api.put<Task>(`/tasks/${id}`, data);
//     return response.data;
//   },

//   deleteTask: async (id: string): Promise<void> => {
//     await api.delete(`/tasks/${id}`);
//   },
// };

// export type { CreateTaskData, UpdateTaskData };
import axios from 'axios';
import { Task, CreateTaskData, UpdateTaskData, TaskFilters } from '../types';

const API_URL =import.meta.env.VITE_BACKEND_URL || 'http://localhost:8001';

const api = axios.create({
  baseURL: `${API_URL}/api`,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const taskService = {
  getAllTasks: async (filters?: TaskFilters): Promise<Task[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.sortBy) params.append('sortBy', filters.sortBy);

    const response = await api.get<Task[]>(
      `/tasks${params.toString() ? '?' + params.toString() : ''}`
    );
    return response.data;
  },

  getTaskById: async (id: string): Promise<Task> => {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  getMyAssignedTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>('/tasks/assigned/me');
    return response.data;
  },

  getMyCreatedTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>('/tasks/created/me');
    return response.data;
  },

  getMyOverdueTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>('/tasks/overdue/me');
    return response.data;
  },

  createTask: async (data: CreateTaskData): Promise<Task> => {
    const response = await api.post<Task>('/tasks', data);
    return response.data;
  },

  updateTask: async (id: string, data: UpdateTaskData): Promise<Task> => {
    const response = await api.put<Task>(`/tasks/${id}`, data);
    return response.data;
  },

  deleteTask: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};

export type { CreateTaskData, UpdateTaskData };
