import { useState } from 'react';
import useTaskStore from '../store/useTaskStore';
import { Trash2, CheckCircle, Circle, Clock } from 'lucide-react';

const TaskList = () => {
  const { tasks, toggleTaskStatus, deleteTask } = useTaskStore();
  const [filter, setFilter] = useState('all'); // all, pending, completed

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  if (tasks.length === 0) {
    return (
      <div className="mt-16 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          <Clock className="h-8 w-8 text-gray-400" />
        </div>
        <h2 className="text-xl font-medium text-gray-900">No tasks yet</h2>
        <p className="mt-2 text-gray-500">Get started by creating a new task.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <div className="flex sm:flex-row flex-col sm:items-center justify-between mb-8 gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Your Tasks</h1>
        <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
          {['all', 'pending', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize transition-colors ${
                filter === f
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No tasks found for this filter.</p>
        ) : (
          filteredTasks.map((task) => (
            <div 
              key={task.id} 
              className={`group flex items-start sm:items-center justify-between p-4 sm:p-5 rounded-xl border transition-all duration-200 ${
                task.status === 'completed' 
                  ? 'bg-gray-50 border-gray-100 opacity-75' 
                  : 'bg-white border-gray-200 hover:border-indigo-200 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start sm:items-center space-x-4 flex-1">
                <button 
                  onClick={() => toggleTaskStatus(task.id)}
                  className="flex-shrink-0 mt-0.5 sm:mt-0 transition-transform hover:scale-110 focus:outline-none"
                >
                  {task.status === 'completed' ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <Circle className="h-6 w-6 text-gray-300 hover:text-indigo-400" />
                  )}
                </button>
                <div className="min-w-0 flex-1 pr-4">
                  <p className={`text-base font-medium truncate ${task.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                    {task.title}
                  </p>
                  {task.description && (
                    <p className={`mt-1 text-sm ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-500'}`}>
                      {task.description}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="flex-shrink-0 ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                title="Delete task"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
