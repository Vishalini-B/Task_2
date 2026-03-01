import { useState } from "react";
import { 
  PlusCircle, 
  Trash2, 
  CheckCircle2,
  Circle,
  Sparkles,
  Calendar,
  Clock,
  ChevronDown
} from "lucide-react";

function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [completedTasks, setCompletedTasks] = useState([]);

  const addTask = () => {
    if (!taskInput.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: taskInput, completed: false }]);
    setTaskInput("");
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const getFilteredTasks = () => {
    switch(filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-indigo-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content */}
      <div className="relative max-w-3xl mx-auto px-4 py-8">
        {/* Header with gradient */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-lg rounded-2xl mb-4 border border-white/20">
            <Sparkles className="w-8 h-8 text-yellow-300" />
          </div>
          <h1 className="text-5xl font-bold mb-2 bg-linear-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            TaskNova
          </h1>
          <p className="text-purple-200/80 text-lg">Stay organized, stay productive</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-purple-200/70 text-sm">Total</span>
              <span className="text-2xl font-bold text-white">{stats.total}</span>
            </div>
            <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-purple-200/70 text-sm">Active</span>
              <span className="text-2xl font-bold text-white">{stats.active}</span>
            </div>
            <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${stats.total ? (stats.active/stats.total)*100 : 0}%` }}></div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-purple-200/70 text-sm">Completed</span>
              <span className="text-2xl font-bold text-white">{stats.completed}</span>
            </div>
            <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: `${stats.total ? (stats.completed/stats.total)*100 : 0}%` }}></div>
            </div>
          </div>
        </div>

        {/* Main Task Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
          {/* Card Header with date */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-purple-300" />
                </div>
                <h2 className="text-xl font-semibold text-white">Today's Tasks</h2>
              </div>
              <div className="flex items-center gap-3 text-purple-200/60 text-sm">
                <Calendar className="w-4 h-4" />
                <span>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>

          {/* Add Task Section */}
          <div className="p-6">
            <div className="flex gap-3">
              <div className="flex-1 relative group">
                <input
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-purple-200/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Write your task... (Press Enter to add)"
                />
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity">
                  <span className="text-xs text-purple-300/40">⏎ Enter</span>
                </div>
              </div>
              <button
                onClick={addTask}
                className="px-6 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all flex items-center gap-2 font-medium"
              >
                <PlusCircle className="w-5 h-5" />
                Add
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="px-6 pb-2">
            <div className="flex gap-2 border-b border-white/10">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                  filter === 'all' 
                    ? 'text-purple-300' 
                    : 'text-purple-200/60 hover:text-purple-200'
                }`}
              >
                All
                {filter === 'all' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-purple-500 to-pink-500"></span>
                )}
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                  filter === 'active' 
                    ? 'text-purple-300' 
                    : 'text-purple-200/60 hover:text-purple-200'
                }`}
              >
                Active
                {filter === 'active' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-purple-500 to-pink-500"></span>
                )}
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                  filter === 'completed' 
                    ? 'text-purple-300' 
                    : 'text-purple-200/60 hover:text-purple-200'
                }`}
              >
                Completed
                {filter === 'completed' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-purple-500 to-pink-500"></span>
                )}
              </button>
            </div>
          </div>

          {/* Task List */}
          <div className="p-6 pt-2">
            {getFilteredTasks().length === 0 ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 rounded-full mb-4">
                  <CheckCircle2 className="w-8 h-8 text-purple-300/30" />
                </div>
                <p className="text-purple-200/40 text-sm">
                  {filter === 'all' ? "No tasks yet. Add your first task!" : 
                   filter === 'active' ? "No active tasks. Great job!" : 
                   "No completed tasks yet."}
                </p>
              </div>
            ) : (
              <ul className="space-y-3 max-h-100 overflow-y-auto pr-2 custom-scrollbar">
                {getFilteredTasks().map((task) => (
                  <li
                    key={task.id}
                    className="group flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className="focus:outline-none"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-purple-300/40 group-hover:text-purple-300/60" />
                        )}
                      </button>
                      <span className={`text-white transition-all ${
                        task.completed ? 'line-through text-purple-200/40' : ''
                      }`}>
                        {task.text}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-2 text-red-300 hover:text-red-200 hover:bg-red-500/20 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Task Summary */}
            {tasks.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-sm">
                <span className="text-purple-200/40">
                  {stats.active} tasks remaining
                </span>
                {stats.completed > 0 && (
                  <button
                    onClick={() => setTasks(tasks.filter(t => !t.completed))}
                    className="text-purple-300/60 hover:text-purple-300 transition-colors"
                  >
                    Clear completed
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="mt-6 text-center">
          <p className="text-purple-200/40 text-sm italic">
            "The secret of getting ahead is getting started."
          </p>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default TaskPage;