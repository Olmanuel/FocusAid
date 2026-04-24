import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, ResponsiveContainer, Cell } from 'recharts';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function FocusTimer() {
  const { settings, addPomodoroSession, weeklyFocusData } = useApp();
  const [timerMode, setTimerMode] = useState<'pomodoro' | 'short-break' | 'long-break'>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(settings.pomodoroMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const [justCompleted, setJustCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSeconds =
    timerMode === 'pomodoro'
      ? settings.pomodoroMinutes * 60
      : timerMode === 'short-break'
      ? settings.shortBreakMinutes * 60
      : settings.longBreakMinutes * 60;

  const switchMode = useCallback(
    (mode: typeof timerMode) => {
      setTimerMode(mode);
      setIsRunning(false);
      const secs =
        mode === 'pomodoro'
          ? settings.pomodoroMinutes * 60
          : mode === 'short-break'
          ? settings.shortBreakMinutes * 60
          : settings.longBreakMinutes * 60;
      setTimeLeft(secs);
    },
    [settings]
  );

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            if (timerMode === 'pomodoro') {
              addPomodoroSession();
              setSessionCount(c => c + 1);
              setJustCompleted(true);
              setTimeout(() => setJustCompleted(false), 1000);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, timerMode, addPomodoroSession]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(totalSeconds);
  };

  const todayIndex = new Date().getDay();
  const todayChartIndex = todayIndex === 0 ? 6 : todayIndex - 1;

  const chartData = DAYS.map((day, i) => ({
    day,
    value: weeklyFocusData[i],
    isToday: i === todayChartIndex,
  }));

  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  return (
    <div className="bg-white rounded-[16px] border border-[#e1e4ea] p-6 flex flex-col gap-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-[16px] font-semibold text-[#0e121b]">Focus Timer</h3>
        <div className="flex items-center gap-1.5 bg-[#f5f7fa] rounded-full px-3 py-1 border border-[#e1e4ea]">
          <span className="text-[11px] font-medium text-[#525866]">
            {timerMode === 'pomodoro' ? '🍅 Pomodoro' : timerMode === 'short-break' ? '☕ Short Break' : '🌿 Long Break'}
          </span>
          <span className="text-[11px] text-[#99a0ae]">
            · {timerMode === 'pomodoro' ? settings.pomodoroMinutes : timerMode === 'short-break' ? settings.shortBreakMinutes : settings.longBreakMinutes}mins
          </span>
        </div>
      </div>

      {/* Mode Tabs — with animated sliding indicator */}
      <div className="relative flex gap-1 bg-[#f5f7fa] rounded-full p-1">
        {(['pomodoro', 'short-break', 'long-break'] as const).map(mode => (
          <button
            key={mode}
            onClick={() => switchMode(mode)}
            className={`relative flex-1 py-1.5 rounded-full text-[11px] font-medium transition-colors z-10 ${
              timerMode === mode ? 'text-[#335cff]' : 'text-[#717784] hover:text-[#525866]'
            }`}
          >
            {timerMode === mode && (
              <motion.span
                layoutId="timer-mode-pill"
                className="absolute inset-0 bg-white rounded-full shadow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">
              {mode === 'pomodoro' ? 'Focus' : mode === 'short-break' ? 'Short Break' : 'Long Break'}
            </span>
          </button>
        ))}
      </div>

      {/* Timer Display */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-[10px] font-medium tracking-widest text-[#99a0ae] uppercase">Session</p>
        <div className="relative flex items-center justify-center">
          {/* Pulse ring when running */}
          {isRunning && (
            <div
              className="absolute timer-ring-pulse"
              style={{ width: 160, height: 160 }}
            />
          )}

          {/* Progress ring */}
          <svg className="absolute" width="160" height="160" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="72" fill="none" stroke="#f5f7fa" strokeWidth="6" />
            <motion.circle
              cx="80"
              cy="80"
              r="72"
              fill="none"
              stroke={isRunning ? '#335cff' : timeLeft === totalSeconds ? '#335cff' : '#335cff'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 72}`}
              strokeDashoffset={`${2 * Math.PI * 72 * (1 - progress / 100)}`}
              transform="rotate(-90 80 80)"
              style={{ transition: 'stroke-dashoffset 1s linear' }}
              animate={{ stroke: isRunning ? '#335cff' : '#94a3b8' }}
              transition={{ duration: 0.4 }}
            />
          </svg>

          <motion.span
            className="text-[42px] font-bold text-[#0e121b] tracking-tight tabular-nums"
            animate={justCompleted ? { scale: [1, 1.15, 1] } : { scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {formatTime(timeLeft)}
          </motion.span>
        </div>

        {/* Session dots */}
        <div className="flex gap-2">
          {[0, 1, 2, 3].map(i => (
            <motion.div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < sessionCount % 4 ? 'bg-[#335cff]' : 'bg-[#e1e4ea]'
              }`}
              animate={i === (sessionCount % 4) - 1 && justCompleted ? { scale: [1, 1.6, 1] } : {}}
              transition={{ duration: 0.4 }}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <motion.button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#335cff] hover:text-[#2648e8] transition-colors"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isRunning ? 'pause' : 'play'}
                initial={{ opacity: 0, rotate: -20, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 20, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {isRunning ? <Pause size={14} /> : <Play size={14} />}
              </motion.span>
            </AnimatePresence>
            {isRunning ? 'Pause Timer' : 'Start Timer'}
          </motion.button>
          <div className="w-px h-4 bg-[#e1e4ea]" />
          <motion.button
            onClick={reset}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#717784] hover:text-[#525866] transition-colors"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
          >
            <RotateCcw size={14} />
            Reset
          </motion.button>
        </div>
      </div>

      {/* Weekly Chart */}
      <div>
        <p className="text-[10px] font-medium tracking-widest text-[#99a0ae] uppercase mb-3">Session this week</p>
        <div className="h-20">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barSize={24} barCategoryGap="30%">
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.isToday ? '#335cff' : '#E8EAED'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between mt-1">
          {DAYS.map((day, i) => (
            <span
              key={day}
              className={`text-[10px] flex-1 text-center ${
                i === todayChartIndex ? 'font-semibold text-[#335cff]' : 'text-[#99a0ae]'
              }`}
            >
              {day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}