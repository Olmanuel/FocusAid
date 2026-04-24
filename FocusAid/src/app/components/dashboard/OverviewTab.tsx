import { useState } from 'react';
import { ArrowUpRight, Plus, Target, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { TagBadge } from './TagBadge';
import { FocusTimer } from './FocusTimer';
import { AddTaskModal } from './AddTaskModal';
import { TaskManagerDrawer } from './TaskManagerDrawer';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatDate() {
  return new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatFocusTime(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return { hours: h, mins: m };
}

// Stagger container/item variants
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as number[] } },
};
const taskVariants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as number[] } },
};

export function OverviewTab() {
  const { user, xp, xpForNextLevel, xpForCurrentLevel, level, tasks, toggleTask, deleteTask, focusTimeToday, streak } = useApp();
  const [showAddTask, setShowAddTask] = useState(false);
  const [showTaskManager, setShowTaskManager] = useState(false);

  const todayTasks = tasks;
  const completedToday = todayTasks.filter(t => t.completed).length;
  const totalToday = todayTasks.length;

  const { hours, mins } = formatFocusTime(focusTimeToday);

  const xpInCurrentLevel = xp - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  const xpPercent = Math.min((xpInCurrentLevel / xpNeeded) * 100, 100);

  return (
    <div className="flex flex-col gap-6">
      {/* Date + Greeting + XP */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-start justify-between gap-3"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <p className="text-[13px] text-[#717784]">{formatDate()}</p>
          <h1 className="text-[26px] font-bold text-[#0e121b] mt-0.5">
            {getGreeting()},{' '}
            <span className="text-[#335cff]">{user?.firstName ?? 'Student'}</span>{' '}
            <span>👋</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[#D97706] text-lg">⭐</span>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[13px] text-[#717784]">Rewards</span>
                <span className="text-[13px] font-semibold text-[#0e121b]">
                  {xp}/{xpForNextLevel} XP
                </span>
              </div>
              <div className="w-32 h-2 bg-[#e1e4ea] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#335cff] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercent}%` }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                />
              </div>
            </div>
          </div>
          <span className="bg-[#335cff]/10 text-[#335cff] text-[11px] font-semibold px-2 py-0.5 rounded-full">
            Lv. {level}
          </span>
        </div>
      </motion.div>

      {/* Stats Cards — staggered */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Focus Time */}
        <motion.div
          variants={cardVariants}
          className="bg-white rounded-[16px] border border-[#e1e4ea] p-6 hover:shadow-md hover:border-[#c7d2fe] transition-all"
        >
          <div className="w-11 h-11 bg-[#f5f7fa] border border-[#e1e4ea] rounded-[8px] flex items-center justify-center text-2xl mb-4">
            ⏱
          </div>
          <p className="text-[14px] font-medium text-[#0e121b] mb-3">Focus Time Today</p>
          <div className="mb-2">
            {/* Fixed: unit text was #e1e4ea (invisible). Now #b4bac6 for readable contrast */}
            <span className="text-[36px] font-bold text-[#b4bac6]">
              <span className="text-[#335cff]">{hours}</span>
              <span>h </span>
              <span className="text-[#335cff]">{mins}</span>
              <span>m</span>
            </span>
          </div>
          <div className="flex items-center gap-1">
            <ArrowUpRight size={14} className="text-[#1daf61]" />
            <span className="text-[#1daf61] text-[12px]">22% vs yesterday</span>
          </div>
        </motion.div>

        {/* Tasks Completed */}
        <motion.div
          variants={cardVariants}
          className="bg-white rounded-[16px] border border-[#e1e4ea] p-6 hover:shadow-md hover:border-[#c7d2fe] transition-all"
        >
          <div className="w-11 h-11 bg-[#f5f7fa] border border-[#e1e4ea] rounded-[8px] flex items-center justify-center text-2xl mb-4">
            ✅
          </div>
          <p className="text-[14px] font-medium text-[#0e121b] mb-3">Task Completed</p>
          <div className="mb-2">
            <span className="text-[36px] font-bold text-[#b4bac6]">
              <span className="text-[#335cff]">{completedToday}</span>
              <span>/{totalToday}</span>
            </span>
          </div>
          <div className="flex items-center gap-1">
            <ArrowUpRight size={14} className="text-[#1daf61]" />
            <span className="text-[#1daf61] text-[12px]">4 more than last Monday</span>
          </div>
        </motion.div>

        {/* Current Streak */}
        <motion.div
          variants={cardVariants}
          className="bg-white rounded-[16px] border border-[#e1e4ea] p-6 hover:shadow-md hover:border-[#c7d2fe] transition-all"
        >
          <div className="w-11 h-11 bg-[#f5f7fa] border border-[#e1e4ea] rounded-[8px] flex items-center justify-center text-2xl mb-4">
            🔥
          </div>
          <p className="text-[14px] font-medium text-[#0e121b] mb-3">Current Streak</p>
          <div className="mb-2">
            <span className="text-[36px] font-bold text-[#b4bac6]">
              <span className="text-[#335cff]">{streak}</span>
              <span> days</span>
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[#1daf61] text-[12px]">Personal best! 🎉</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content: Task List + Focus Timer */}
      <motion.div
        className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Task List */}
        <motion.div variants={cardVariants} className="bg-white rounded-[16px] border border-[#e1e4ea] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[17px] font-bold text-[#0e121b]">Today's Task</h2>
            <button
              onClick={() => setShowTaskManager(true)}
              className="text-[14px] font-medium text-[#335cff] hover:underline underline-offset-2"
            >
              View All
            </button>
          </div>

          {/* Add new task */}
          <motion.button
            onClick={() => setShowAddTask(true)}
            className="w-full flex items-center gap-3 px-4 py-4 rounded-[10px] border border-dashed border-[#e1e4ea] text-[#717784] text-[14px] font-medium hover:border-[#335cff] hover:text-[#335cff] hover:bg-[#f0f4ff] transition-all mb-3"
            whileHover={{ scale: 1.005 }}
            whileTap={{ scale: 0.995 }}
          >
            <div className="w-5 h-5 bg-[#f5f7fa] border border-[#e1e4ea] rounded-[4px] flex items-center justify-center flex-shrink-0">
              <Plus size={12} className="text-[#717784]" />
            </div>
            Add a new task
          </motion.button>

          {/* Task Items */}
          <motion.div
            className="flex flex-col gap-2"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {todayTasks.length === 0 && (
              <motion.div
                className="text-center py-8 text-[#99a0ae] text-[14px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Target size={32} className="mx-auto mb-2 opacity-50" />
                No tasks yet. Add your first task!
              </motion.div>
            )}
            <AnimatePresence initial={false}>
              {todayTasks.map(task => (
                <motion.div
                  key={task.id}
                  variants={taskVariants}
                  layout
                  exit={{ opacity: 0, x: -12, transition: { duration: 0.2 } }}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-[10px] border transition-all group ${
                    task.completed
                      ? 'bg-[#f9fafb] border-[#e1e4ea]'
                      : task.inFocus
                      ? 'bg-[#f0f4ff] border-[#335cff]/30'
                      : 'bg-white border-[#e1e4ea] hover:border-[#335cff]/30 hover:shadow-sm'
                  }`}
                >
                  {/* Checkbox */}
                  <motion.button
                    onClick={() => toggleTask(task.id)}
                    className={`w-5 h-5 rounded-[4px] border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                      task.completed
                        ? 'bg-[#335cff] border-[#335cff]'
                        : 'border-[#d1d5db] hover:border-[#335cff]'
                    }`}
                    whileTap={{ scale: 0.85 }}
                  >
                    <AnimatePresence>
                      {task.completed && (
                        <motion.svg
                          width="10"
                          height="8"
                          viewBox="0 0 10 8"
                          fill="none"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                        >
                          <path d="M9 1L3.5 6.5L1 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </motion.svg>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-[14px] font-medium truncate ${
                        task.completed ? 'line-through text-[#99a0ae]' : 'text-[#0e121b]'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-[12px] text-[#99a0ae] mt-0.5">
                      {task.courseTag}
                      {task.completed && task.completedAt
                        ? ` · Completed ${task.completedAt}`
                        : task.inFocus
                        ? ' · In focus now'
                        : ` · Due today ${task.dueTime}`}
                    </p>
                  </div>

                  {/* Tag + Delete */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <TagBadge tag={task.courseTag} />
                    <motion.button
                      onClick={() => deleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 text-[#99a0ae] hover:text-red-500 transition-all"
                      whileTap={{ scale: 0.85 }}
                    >
                      <Trash2 size={14} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Focus Timer */}
        <motion.div variants={cardVariants}>
          <FocusTimer />
        </motion.div>
      </motion.div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {showAddTask && <AddTaskModal onClose={() => setShowAddTask(false)} />}
      </AnimatePresence>
      {showTaskManager && (
        <TaskManagerDrawer
          onClose={() => setShowTaskManager(false)}
          onAddTask={() => { setShowTaskManager(false); setShowAddTask(true); }}
        />
      )}
    </div>
  );
}