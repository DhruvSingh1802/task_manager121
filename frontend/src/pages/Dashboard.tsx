

import React from 'react';
import { Layout } from '../components/Layout';
import { useMyAssignedTasks, useMyCreatedTasks, useMyOverdueTasks } from '../hooks/useTasks';
import { TaskCard } from '../components/TaskCard';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Clock, PlusCircle, AlertCircle } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data: assignedTasks, isLoading: loadingAssigned } = useMyAssignedTasks();
  const { data: createdTasks, isLoading: loadingCreated } = useMyCreatedTasks();
  const { data: overdueTasks, isLoading: loadingOverdue } = useMyOverdueTasks();

  const TaskSection = ({
    title,
    tasks,
    loading,
    icon: Icon,
    emptyMessage,
    testId,
  }: {
    title: string;
    tasks: any[];
    loading: boolean;
    icon: any;
    emptyMessage: string;
    testId: string;
  }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6" data-testid={testId}>
      <div className="flex items-center mb-4">
        <Icon className="w-5 h-5 text-indigo-600 mr-2" />
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        <span className="ml-2 px-2 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">
          {tasks?.length || 0}
        </span>
      </div>
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-24 bg-gray-200 rounded-lg"></div>
            </div>
          ))}
        </div>
      ) : tasks && tasks.length > 0 ? (
        <div className="space-y-3">
          {tasks.slice(0, 3).map((task) => (
            <div
              key={task._id}
              onClick={() => navigate('/tasks')}
              className="cursor-pointer"
            >
              <TaskCard
                task={task}
                onEdit={() => navigate('/tasks')}
                onDelete={() => {}}
              />
            </div>
          ))}
          {tasks.length > 3 && (
            <button
              onClick={() => navigate('/tasks')}
              className="w-full text-center py-2 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            >
              View all {tasks.length} tasks →
            </button>
          )}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <Icon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
          <p>{emptyMessage}</p>
        </div>
      )}
    </div>
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900" data-testid="dashboard-title">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's an overview of your tasks.</p>
          </div>
          <button
            onClick={() => navigate('/tasks')}
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            data-testid="create-task-button"
          >
            <PlusCircle className="w-5 h-5 mr-2" />
            Create Task
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Assigned to Me</p>
                <p className="text-3xl font-bold text-blue-900 mt-2">{assignedTasks?.length || 0}</p>
              </div>
              <CheckSquare className="w-12 h-12 text-blue-400" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Created by Me</p>
                <p className="text-3xl font-bold text-green-900 mt-2">{createdTasks?.length || 0}</p>
              </div>
              <PlusCircle className="w-12 h-12 text-green-400" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 text-sm font-medium">Overdue Tasks</p>
                <p className="text-3xl font-bold text-red-900 mt-2">{overdueTasks?.length || 0}</p>
              </div>
              <AlertCircle className="w-12 h-12 text-red-400" />
            </div>
          </div>
        </div>

        {/* Task Sections */}
        <div className="grid grid-cols-1 gap-6">
          <TaskSection
            title="Tasks Assigned to Me"
            tasks={assignedTasks || []}
            loading={loadingAssigned}
            icon={CheckSquare}
            emptyMessage="No tasks assigned to you yet"
            testId="assigned-tasks-section"
          />
          <TaskSection
            title="Tasks Created by Me"
            tasks={createdTasks || []}
            loading={loadingCreated}
            icon={PlusCircle}
            emptyMessage="You haven't created any tasks yet"
            testId="created-tasks-section"
          />
          <TaskSection
            title="Overdue Tasks"
            tasks={overdueTasks || []}
            loading={loadingOverdue}
            icon={Clock}
            emptyMessage="No overdue tasks"
            testId="overdue-tasks-section"
          />
        </div>
      </div>
    </Layout>
  );
};
