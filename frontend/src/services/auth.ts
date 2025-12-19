// import axios from 'axios';
// import { User, AuthResponse } from '../types';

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

// export const authService = {
//   login: async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
//     const response = await api.post<AuthResponse>('/auth/login', credentials);
//     if (response.data.token) {
//       localStorage.setItem('token', response.data.token);
//     }
//     return response.data;
//   },

//   register: async (data: {
//     name: string;
//     email: string;
//     password: string;
//   }): Promise<AuthResponse> => {
//     const response = await api.post<AuthResponse>('/auth/register', data);
//     if (response.data.token) {
//       localStorage.setItem('token', response.data.token);
//     }
//     return response.data;
//   },

//   logout: async (): Promise<void> => {
//     localStorage.removeItem('token');
//   },

//   getCurrentUser: (): User | null => {
//     const userStr = localStorage.getItem('user');
//     if (!userStr) return null;
//     try {
//       return JSON.parse(userStr);
//     } catch {
//       return null;
//     }
//   },

//   setCurrentUser: (user: User): void => {
//     localStorage.setItem('user', JSON.stringify(user));
//   },

//   updateProfile: async (data: { name: string; email: string }): Promise<User> => {
//     const response = await api.put<User>('/auth/profile', data);
//     authService.setCurrentUser(response.data);
//     return response.data;
//   },
// };
import axios from 'axios';
import { User, AuthResponse } from '../types';

// Use Vite env variable
const API_URL =
  import.meta.env.VITE_BACKEND_URL || 'http://localhost:8001';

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

export const authService = {
  login: async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  register: async (data: {
    name: string;
    email: string;
    password: string;
  }): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem('token');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  setCurrentUser: (user: User): void => {
    localStorage.setItem('user', JSON.stringify(user));
  },

  updateProfile: async (data: { name: string; email: string }): Promise<User> => {
    const response = await api.put<User>('/auth/profile', data);
    authService.setCurrentUser(response.data);
    return response.data;
  },
};
