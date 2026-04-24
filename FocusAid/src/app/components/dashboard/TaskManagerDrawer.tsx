import { X, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TagBadge } from './TagBadge';

interface TaskManagerDrawerProps {
  onClose: () => void;
  onAddTask: () => void;
}

export function TaskManagerDrawer({ onClose, onAddTask }: TaskManagerDrawerProps) {
  const { tasks, toggleTask } = useApp();

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-[20px] w-full max-w-[380px] shadow-2xl max-h-[90vh] flex flex-col mt-16 mr-4">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 flex-shrink-0">
          <div>
            <h2 className="text-[17px] font-semibold text-[#0e121b]">Task Manager</h2>
            <p className="text-[#99a0ae] text-[13px] mt-0.5">Manage your task productivity.</p>
          </div>
          <button onClick={onClose} className="text-[#99a0ae] hover:text-[#525866] transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-y-auto px-6 pb-4 flex flex-col gap-2">
          {tasks.map(task => (
            <div
              key={task.id}
              className="flex items-center gap-3 py-3 border-b border-[#f5f7fa] last:border-0"
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`w-5 h-5 rounded-[4px] border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                  task.completed ? 'bg-[#335cff] border-[#335cff]' : 'border-[#d1d5db] hover:border-[#335cff]'
                }`}
              >
                {task.completed && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M9 1L3.5 6.5L1 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>

              <div className="flex-1 min-w-0">
                <p className={`text-[13px] font-medium truncate ${task.completed ? 'line-through text-[#99a0ae]' : 'text-[#0e121b]'}`}>
                  {task.title}
                </p>
                <p className="text-[11px] text-[#99a0ae] mt-0.5">
                  {task.courseTag}
                  {task.completed && task.completedAt
                    ? ` · Completed ${task.completedAt}`
                    : task.inFocus
                    ? ' · In focus now'
                    : ` · Due today ${task.dueTime}`}
                </p>
              </div>

              <TagBadge tag={task.courseTag} />
            </div>
          ))}

          {tasks.length === 0 && (
            <div className="text-center py-8 text-[#99a0ae] text-[13px]">No tasks yet.</div>
          )}
        </div>

        {/* Add Task Button */}
        <div className="p-4 flex-shrink-0 border-t border-[#f5f7fa]">
          <button
            onClick={onAddTask}
            className="w-full h-[48px] bg-[#335cff] hover:bg-[#2648e8] text-white rounded-[12px] font-semibold text-[14px] flex items-center justify-center gap-2 transition-colors"
          >
            <Plus size={16} />
            Add new task
          </button>
        </div>
      </div>
    </div>
  );
}
