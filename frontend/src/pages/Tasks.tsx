// import React, { useState } from 'react';
// import { Layout } from '../components/Layout';
// import { TaskCard } from '../components/TaskCard';
// import { TaskForm } from '../components/TaskForm';
// import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
// import { useSocket } from '../context/SocketContext';
// import { Task, TaskPriority, TaskStatus } from '../types';
// import { PlusCircle, Filter } from 'lucide-react';
// import { useQueryClient } from '@tanstack/react-query';

// export const Tasks: React.FC = () => {
//   const [filters, setFilters] = useState<{
//     status?: TaskStatus;
//     priority?: TaskPriority;
//     sortBy?: string;
//   }>({});
//   const [showForm, setShowForm] = useState(false);
//   const [editingTask, setEditingTask] = useState<Task | null>(null);
//   const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

//   const { data: tasks, isLoading } = useTasks(filters);
//   const createTask = useCreateTask();
//   const updateTask = useUpdateTask();
//   const deleteTask = useDeleteTask();
//   const { socket } = useSocket();
//   const queryClient = useQueryClient();

//   // Listen for real-time updates
//   React.useEffect(() => {
//     if (socket) {
//       socket.on('taskUpdated', () => {
//         queryClient.invalidateQueries({ queryKey: ['tasks'] });
//       });

//       socket.on('taskDeleted', () => {
//         queryClient.invalidateQueries({ queryKey: ['tasks'] });
//       });

//       return () => {
//         socket.off('taskUpdated');
//         socket.off('taskDeleted');
//       };
//     }
//   }, [socket, queryClient]);

//   const handleCreateTask = async (data: any) => {
//     await createTask.mutateAsync(data);
//     setShowForm(false);
//   };

//   const handleUpdateTask = async (data: any) => {
//     if (editingTask) {
//       await updateTask.mutateAsync({ id: editingTask._id, data });
//       setEditingTask(null);
//       setShowForm(false);
//     }
//   };

//   const handleDeleteTask = async (taskId: string) => {
//     await deleteTask.mutateAsync(taskId);
//     setShowDeleteConfirm(null);
//   };

//   const handleEdit = (task: Task) => {
//     setEditingTask(task);
//     setShowForm(true);
//   };

//   const handleDelete = (taskId: string) => {
//     setShowDeleteConfirm(taskId);
//   };

//   const handleFilterChange = (key: string, value: string) => {
//     setFilters((prev) => ({
//       ...prev,
//       [key]: value || undefined,
//     }));
//   };

//   const clearFilters = () => {
//     setFilters({});
//   };

//   return (
//     <Layout>
//       <div className="space-y-6">
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900" data-testid="tasks-title">
//               All Tasks
//             </h1>
//             <p className="text-gray-600 mt-1">Manage and organize your tasks</p>
//           </div>
//           <button
//             onClick={() => {
//               setEditingTask(null);
//               setShowForm(true);
//             }}
//             className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
//             data-testid="create-task-button"
//           >
//             <PlusCircle className="w-5 h-5 mr-2" />
//             Create Task
//           </button>
//         </div>

//         {/* Filters */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
//           <div className="flex items-center mb-3">
//             <Filter className="w-5 h-5 text-gray-600 mr-2" />
//             <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Status
//               </label>
//               <select
//                 value={filters.status || ''}
//                 onChange={(e) => handleFilterChange('status', e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 data-testid="status-filter"
//               >
//                 <option value="">All Statuses</option>
//                 {Object.values(TaskStatus).map((status) => (
//                   <option key={status} value={status}>
//                     {status}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Priority
//               </label>
//               <select
//                 value={filters.priority || ''}
//                 onChange={(e) => handleFilterChange('priority', e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 data-testid="priority-filter"
//               >
//                 <option value="">All Priorities</option>
//                 {Object.values(TaskPriority).map((priority) => (
//                   <option key={priority} value={priority}>
//                     {priority}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Sort By
//               </label>
//               <select
//                 value={filters.sortBy || ''}
//                 onChange={(e) => handleFilterChange('sortBy', e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 data-testid="sort-filter"
//               >
//                 <option value="">Default</option>
//                 <option value="dueDate">Due Date</option>
//                 <option value="priority">Priority</option>
//                 <option value="status">Status</option>
//               </select>
//             </div>
//           </div>
//           {(filters.status || filters.priority || filters.sortBy) && (
//             <button
//               onClick={clearFilters}
//               className="mt-3 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
//               data-testid="clear-filters-button"
//             >
//               Clear all filters
//             </button>
//           )}
//         </div>

//         {/* Tasks List */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//           {isLoading ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {[1, 2, 3, 4, 5, 6].map((i) => (
//                 <div key={i} className="animate-pulse">
//                   <div className="h-40 bg-gray-200 rounded-lg"></div>
//                 </div>
//               ))}
//             </div>
//           ) : tasks && tasks.length > 0 ? (
//             <div
//               className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
//               data-testid="tasks-grid"
//             >
//               {tasks.map((task: Task) => (
//                 <TaskCard
//                   key={task._id}
//                   task={task}
//                   onEdit={handleEdit}
//                   onDelete={handleDelete}
//                 />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-12" data-testid="no-tasks-message">
//               <CheckSquare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
//               <p className="text-gray-500 mb-4">
//                 {filters.status || filters.priority
//                   ? 'Try adjusting your filters'
//                   : 'Get started by creating your first task'}
//               </p>
//               <button
//                 onClick={() => setShowForm(true)}
//                 className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
//               >
//                 <PlusCircle className="w-5 h-5 mr-2" />
//                 Create Task
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Task Form Modal */}
//       {showForm && (
//         <TaskForm
//           task={editingTask}
//           onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
//           onCancel={() => {
//             setShowForm(false);
//             setEditingTask(null);
//           }}
//           loading={createTask.isPending || updateTask.isPending}
//         />
//       )}

//       {/* Delete Confirmation Modal */}
//       {showDeleteConfirm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
//             <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Task</h3>
//             <p className="text-gray-600 mb-6">Are you sure you want to delete this task? This action cannot be undone.</p>
//             <div className="flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowDeleteConfirm(null)}
//                 className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 data-testid="cancel-delete-button"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={() => handleDeleteTask(showDeleteConfirm)}
//                 disabled={deleteTask.isPending}
//                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
//                 data-testid="confirm-delete-button"
//               >
//                 {deleteTask.isPending ? 'Deleting...' : 'Delete'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </Layout>
//   );
// };

// import { CheckSquare } from 'lucide-react';
import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { TaskCard } from '../components/TaskCard';
import { TaskForm } from '../components/TaskForm';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import { useSocket } from '../context/SocketContext';
import { Task, TaskPriority, TaskStatus } from '../types';
import { PlusCircle, Filter, CheckSquare } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';

export const Tasks: React.FC = () => {
  const [filters, setFilters] = useState<{
    status?: TaskStatus;
    priority?: TaskPriority;
    sortBy?: string;
  }>({});
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const { data: tasks, isLoading } = useTasks(filters);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  React.useEffect(() => {
    if (socket) {
      socket.on('taskUpdated', () => {
        queryClient.invalidateQueries({ queryKey: ['tasks'] });
      });

      socket.on('taskDeleted', () => {
        queryClient.invalidateQueries({ queryKey: ['tasks'] });
      });

      return () => {
        socket.off('taskUpdated');
        socket.off('taskDeleted');
      };
    }
  }, [socket, queryClient]);

  const handleCreateTask = async (data: any) => {
    await createTask.mutateAsync(data);
    setShowForm(false);
  };

  const handleUpdateTask = async (data: any) => {
    if (editingTask) {
      await updateTask.mutateAsync({ id: editingTask._id, data });
      setEditingTask(null);
      setShowForm(false);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    await deleteTask.mutateAsync(taskId);
    setShowDeleteConfirm(null);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDelete = (taskId: string) => {
    setShowDeleteConfirm(taskId);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  return (
    <Layout>
      {/* Dark page wrapper */}
      <div className="min-h-screen bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
          {/* Header card */}
          <div className="bg-blue-700 text-white rounded-xl shadow-lg p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-3xl font-bold" data-testid="tasks-title">
                All Tasks
              </h1>
              <p className="text-blue-100 mt-1">Manage and organize your tasks</p>
            </div>
            <button
              onClick={() => {
                setEditingTask(null);
                setShowForm(true);
              }}
              className="inline-flex items-center px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors"
              data-testid="create-task-button"
            >
              <PlusCircle className="w-5 h-5 mr-2" />
              Create Task
            </button>
          </div>

          {/* Filters card */}
          <div className="bg-blue-800 text-white rounded-xl shadow-lg p-4">
            <div className="flex items-center mb-3">
              <Filter className="w-5 h-5 text-blue-200 mr-2" />
              <h2 className="text-lg font-semibold">Filters</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Status
                </label>
                <select
                  value={filters.status || ''}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black text-white border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  data-testid="status-filter"
                >
                  <option value="">All Statuses</option>
                  {Object.values(TaskStatus).map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Priority
                </label>
                <select
                  value={filters.priority || ''}
                  onChange={(e) => handleFilterChange('priority', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black text-white border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  data-testid="priority-filter"
                >
                  <option value="">All Priorities</option>
                  {Object.values(TaskPriority).map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Sort By
                </label>
                <select
                  value={filters.sortBy || ''}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black text-white border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  data-testid="sort-filter"
                >
                  <option value="">Default</option>
                  <option value="dueDate">Due Date</option>
                  <option value="priority">Priority</option>
                  <option value="status">Status</option>
                </select>
              </div>
            </div>

            {(filters.status || filters.priority || filters.sortBy) && (
              <button
                onClick={clearFilters}
                className="mt-3 text-sm text-blue-200 hover:text-white font-medium"
                data-testid="clear-filters-button"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Tasks list card */}
          <div className="bg-blue-900 text-white rounded-xl shadow-lg p-6">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-40 bg-blue-700 rounded-lg" />
                  </div>
                ))}
              </div>
            ) : tasks && tasks.length > 0 ? (
              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                data-testid="tasks-grid"
              >
                {tasks.map((task: Task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12" data-testid="no-tasks-message">
                <CheckSquare className="w-16 h-16 mx-auto mb-4 text-blue-200" />
                <h3 className="text-lg font-medium mb-2">No tasks found</h3>
                <p className="text-blue-200 mb-4">
                  {filters.status || filters.priority
                    ? 'Try adjusting your filters'
                    : 'Get started by creating your first task'}
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  <PlusCircle className="w-5 h-5 mr-2" />
                  Create Task
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
          loading={createTask.isPending || updateTask.isPending}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 text-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-2">Delete Task</h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete this task? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 border border-gray-500 rounded-lg text-gray-200 hover:bg-gray-800 transition-colors"
                data-testid="cancel-delete-button"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteTask(showDeleteConfirm)}
                disabled={deleteTask.isPending}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                data-testid="confirm-delete-button"
              >
                {deleteTask.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
