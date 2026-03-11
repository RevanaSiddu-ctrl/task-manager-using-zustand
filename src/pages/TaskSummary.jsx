import useTaskStore from '../store/useTaskStore';
import { CheckCircle2, CircleDashed, LayoutList } from 'lucide-react';

const TaskSummary = () => {
  const { tasks, toggleTaskStatus } = useTaskStore();

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const pending = total - completed;
  
  const completionPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const StatCard = ({ title, value, icon: Icon, colorClass, bgClass }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4">
      <div className={`p-3 rounded-lg ${bgClass}`}>
        <Icon className={`h-6 w-6 ${colorClass}`} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto mt-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Workspace Summary</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard 
          title="Total Tasks" 
          value={total} 
          icon={LayoutList} 
          colorClass="text-indigo-600" 
          bgClass="bg-indigo-50" 
        />
        <StatCard 
          title="Pending Tasks" 
          value={pending} 
          icon={CircleDashed} 
          colorClass="text-amber-500" 
          bgClass="bg-amber-50" 
        />
        <StatCard 
          title="Completed Tasks" 
          value={completed} 
          icon={CheckCircle2} 
          colorClass="text-green-600" 
          bgClass="bg-green-50" 
        />
      </div>

      {total > 0 && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-10">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-medium text-gray-900">Completion Progress</h2>
            <span className="text-sm font-medium text-indigo-600">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5">
            <div 
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-1000 ease-in-out" 
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <CircleDashed className="h-5 w-5 mr-2 text-amber-500" />
            Needs Attention ({pending})
          </h3>
          <div className="space-y-3">
            {tasks.filter(t => t.status === 'pending').map(task => (
              <div key={task.id} className="p-4 bg-white border border-gray-200 rounded-lg flex justify-between items-center hover:border-amber-200 transition-colors">
                <span className="font-medium text-gray-900 truncate pr-4">{task.title}</span>
                <button 
                  onClick={() => toggleTaskStatus(task.id)}
                  className="text-xs font-medium bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full hover:bg-amber-100"
                >
                  Mark Done
                </button>
              </div>
            ))}
            {pending === 0 && (
              <p className="text-gray-500 text-sm py-4 italic">No pending tasks. Great job!</p>
            )}
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <CheckCircle2 className="h-5 w-5 mr-2 text-green-500" />
            Recently Completed ({completed})
          </h3>
          <div className="space-y-3">
            {tasks.filter(t => t.status === 'completed').slice(-5).reverse().map(task => (
              <div key={task.id} className="p-4 bg-gray-50 border border-gray-100 rounded-lg flex justify-between items-center">
                <span className="font-medium text-gray-500 line-through truncate pr-4">{task.title}</span>
              </div>
            ))}
            {completed === 0 && (
              <p className="text-gray-500 text-sm py-4 italic">No tasks completed yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskSummary;
