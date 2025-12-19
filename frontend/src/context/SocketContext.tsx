import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';
import { Task, Notification } from '../types';
import { toast } from 'sonner';

const SOCKET_URL =import.meta.env.VITE_BACKEND_URL || 'http://localhost:8001';

interface SocketContextType {
  socket: Socket | null;
  notifications: Notification[];
  markNotificationAsRead: (id: string) => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
      return;
    }

    const newSocket = io(SOCKET_URL, {
      auth: {
        userId: user._id,
      },
    });

    newSocket.on('connect', () => {
      console.log('Socket connected');
    });

    newSocket.on('taskAssigned', (data: { task: Task }) => {
      const notification: Notification = {
        id: Date.now().toString(),
        message: `You have been assigned to task: ${data.task.title}`,
        taskId: data.task._id,
        timestamp: new Date(),
        read: false,
      };
      setNotifications((prev) => [notification, ...prev]);
      toast.info(notification.message);
    });

    newSocket.on('taskUpdated', () => {
      // Task updated event - triggers React Query to refetch
    });

    newSocket.on('taskDeleted', () => {
      // Task deleted event
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [user]);

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <SocketContext.Provider value={{ socket, notifications, markNotificationAsRead }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
