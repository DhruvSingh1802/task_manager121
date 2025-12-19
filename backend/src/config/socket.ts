import { Server as HTTPServer } from 'http';
import { Server, Socket } from 'socket.io';
import { AuthService } from '../services/authService';

const authService = new AuthService();

// Store user socket mappings
const userSockets = new Map<string, Set<string>>();

/**
 * Initialize Socket.io server
 */
export const initializeSocket = (httpServer: HTTPServer): Server => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CORS_ORIGINS?.split(',') || '*',
      credentials: true,
    },
  });

  // Authentication middleware for socket connections
  io.use((socket: Socket, next) => {
    try {
      const token =
        socket.handshake.auth.token ||
        socket.handshake.headers.authorization?.replace('Bearer ', '');

      if (!token) {
        return next(new Error('Authentication required'));
      }

      // Verify token
      const payload = authService.verifyToken(token);

      // Attach user info to socket
      socket.data.userId = payload.userId;
      socket.data.email = payload.email;

      next();
    } catch (error) {
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const userId = socket.data.userId as string;
    console.log(`✅ User connected: ${userId} (socket: ${socket.id})`);

    // Add socket to user's set of connections
    if (!userSockets.has(userId)) {
      userSockets.set(userId, new Set());
    }
    userSockets.get(userId)!.add(socket.id);

    // Join user's personal room
    socket.join(`user:${userId}`);
    socket.join('tasks'); // Global task updates room

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${userId} (socket: ${socket.id})`);

      // Remove socket from user's set
      const userSocketSet = userSockets.get(userId);
      if (userSocketSet) {
        userSocketSet.delete(socket.id);
        if (userSocketSet.size === 0) {
          userSockets.delete(userId);
        }
      }
    });

    // Handle joining specific task rooms
    socket.on('join:task', (taskId: string) => {
      socket.join(`task:${taskId}`);
      console.log(`User ${userId} joined task room: ${taskId}`);
    });

    // Handle leaving specific task rooms
    socket.on('leave:task', (taskId: string) => {
      socket.leave(`task:${taskId}`);
      console.log(`User ${userId} left task room: ${taskId}`);
    });
  });

  return io;
};

/**
 * Emit task update event to all connected clients
 */
export const emitTaskUpdate = (io: Server, task: any, changes: any): void => {
  io.to('tasks').emit('task:updated', {
    task,
    changes,
    timestamp: new Date(),
  });
};

/**
 * Emit task creation event to all connected clients
 */
export const emitTaskCreated = (io: Server, task: any): void => {
  io.to('tasks').emit('task:created', {
    task,
    timestamp: new Date(),
  });
};

/**
 * Emit task deletion event to all connected clients
 */
export const emitTaskDeleted = (io: Server, taskId: string): void => {
  io.to('tasks').emit('task:deleted', {
    taskId,
    timestamp: new Date(),
  });
};

/**
 * Emit notification to a specific user
 */
export const emitNotification = (
  io: Server,
  userId: string,
  notification: any
): void => {
  io.to(`user:${userId}`).emit('notification', {
    ...notification,
    timestamp: new Date(),
  });
};

/**
 * Emit task assignment notification
 */
export const emitTaskAssignment = (
  io: Server,
  assignedToId: string,
  task: any
): void => {
  const notification = {
    type: 'task_assigned',
    message: `You have been assigned to task: ${task.title}`,
    task,
  };

  emitNotification(io, assignedToId, notification);
};
export {}; 
