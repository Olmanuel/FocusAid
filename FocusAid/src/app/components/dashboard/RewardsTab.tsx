import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { Trophy, Flame, Clock, CheckCircle, Zap, Star } from 'lucide-react';

const LEVEL_NAMES = [
  '', 'Beginner', 'Learner', 'Student', 'Scholar', 'Academic',
  'Expert', 'Master', 'Champion', 'Legend', 'Grandmaster',
];

const LEVEL_COLORS = [
  '', '#9CA3AF', '#60A5FA', '#34D399', '#FBBF24', '#F87171',
  '#A78BFA', '#FB923C', '#38BDF8', '#E879F9', '#F59E0B',
];

interface BadgeCardProps {
  badge: { id: string; name: string; description: string; icon: string; earned: boolean; earnedDate?: string; xpReward: number; requirement: string };
  index: number;
}

function BadgeCard({ badge, index }: BadgeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: index * 0.06,
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
        opacity: { duration: 0.25 },
      }}
      whileHover={badge.earned ? { y: -3, scale: 1.04 } : {}}
      className={`flex flex-col items-center text-center gap-2 p-4 rounded-[14px] border transition-all ${
        badge.earned
          ? 'bg-white border-[#eef1f5] hover:border-[#c7d2fe] hover:shadow-md cursor-pointer'
          : 'bg-[#f9fafb] border-[#eef1f5] opacity-55'
      }`}
    >
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl ${
          badge.earned ? 'bg-gradient-to-br from-[#f0f4ff] to-[#e0e9ff]' : 'bg-[#f5f7fa]'
        }`}
      >
        {badge.icon}
      </div>
      <div>
        <p className={`text-[13px] font-semibold ${badge.earned ? 'text-[#0e121b]' : 'text-[#717784]'}`}>
          {badge.name}
        </p>
        <p className="text-[11px] text-[#99a0ae] mt-0.5 leading-tight">{badge.description}</p>
      </div>
      {badge.earned ? (
        <div className="flex items-center gap-1 bg-[#f0f4ff] rounded-full px-2 py-0.5">
          <Star size={10} className="text-[#335cff]" />
          <span className="text-[11px] text-[#335cff] font-semibold">+{badge.xpReward} XP</span>
        </div>
      ) : (
        <span className="text-[10px] text-[#99a0ae] bg-[#f5f7fa] rounded-full px-2 py-0.5">{badge.requirement}</span>
      )}
      {badge.earned && badge.earnedDate && (
        <span className="text-[10px] text-[#99a0ae]">
          {new Date(badge.earnedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
        </span>
      )}
      {!badge.earned && (
        <div className="w-8 h-8 rounded-full border-2 border-dashed border-[#d1d5db] flex items-center justify-center">
          <span className="text-[16px] opacity-30">🔒</span>
        </div>
      )}
    </motion.div>
  );
}

// Pure CSS/div bar chart
function WeeklyBarChart({ data }: { data: { day: string; minutes: number; isToday: boolean }[] }) {
  const [tooltip, setTooltip] = useState<{ idx: number } | null>(null);
  const maxMinutes = Math.max(...data.map(d => d.minutes), 60);
  const maxRounded = Math.ceil(maxMinutes / 60) * 60;

  const numTicks = 4;
  const ticks = Array.from({ length: numTicks + 1 }, (_, i) => ({
    value: Math.round((i / numTicks) * maxRounded),
    pct: (i / numTicks) * 100,
  }));

  const totalMinutes = data.reduce((s, d) => s + d.minutes, 0);
  const avgMinutes = totalMinutes / data.length;

  const fmtTime = (m: number) => {
    if (m === 0) return '0';
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    const min = m % 60;
    return min > 0 ? `${h}h ${min}m` : `${h}h`;
  };

  return (
    <div className="h-full flex gap-3">
      {/* Y-axis */}
      <div className="relative w-7 flex-shrink-0">
        {ticks.map(tick => (
          <span
            key={tick.pct}
            className="absolute right-0 text-[10px] text-[#b4bac6] leading-none -translate-y-1/2"
            style={{ bottom: `${tick.pct}%` }}
          >
            {tick.value >= 60 ? `${tick.value / 60}h` : tick.value === 0 ? '0' : `${tick.value}m`}
          </span>
        ))}
      </div>

      {/* Chart area */}
      <div className="flex-1 flex flex-col">
        <div className="relative flex-1">
          {ticks.map(tick => (
            <div
              key={tick.pct}
              className="absolute left-0 right-0 border-t border-dashed border-[#eef1f5]"
              style={{ bottom: `${tick.pct}%` }}
            />
          ))}

          {avgMinutes > 0 && (
            <div
              className="absolute left-0 right-0 z-10 pointer-events-none"
              style={{ bottom: `${(avgMinutes / maxRounded) * 100}%` }}
            >
              <div className="relative w-full">
                <div className="border-t border-dashed border-[#335cff]/30 w-full" />
                <span className="absolute right-0 -top-3.5 text-[9px] text-[#335cff]/60 font-medium">avg</span>
              </div>
            </div>
          )}

          {/* Bars */}
          <div className="absolute inset-0 flex items-end gap-1.5">
            {data.map((entry, i) => {
              const pct = (entry.minutes / maxRounded) * 100;
              const showLabel = entry.minutes > 0;
              return (
                <div
                  key={entry.day}
                  className="flex-1 flex flex-col items-center justify-end h-full relative"
                  onMouseEnter={() => setTooltip({ idx: i })}
                  onMouseLeave={() => setTooltip(null)}
                >
                  {tooltip?.idx === i && (
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-20 bg-[#0e121b] rounded-[8px] px-2.5 py-1.5 shadow-xl whitespace-nowrap pointer-events-none">
                      <p className="text-[11px] font-semibold text-white">
                        {entry.minutes > 0 ? fmtTime(entry.minutes) : 'No data'}
                      </p>
                      <p className="text-[9px] text-white/50 mt-0.5">{entry.day}</p>
                    </div>
                  )}

                  {showLabel && (
                    <span
                      className="absolute text-[9px] font-semibold text-[#717784] leading-none mb-1"
                      style={{ bottom: `${Math.max(pct, 3)}%` }}
                    >
                      {fmtTime(entry.minutes)}
                    </span>
                  )}

                  {/* Animated bar */}
                  <motion.div
                    className="w-full rounded-t-[5px] cursor-default"
                    style={{
                      background: entry.isToday
                        ? 'linear-gradient(180deg, #5a7fff 0%, #335cff 100%)'
                        : entry.minutes > 0
                        ? 'linear-gradient(180deg, #c7d2fe 0%, #a5b4fc 100%)'
                        : '#f0f2f5',
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(pct, entry.minutes > 0 ? 3 : 1.5)}%` }}
                    transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* X-axis */}
        <div className="flex gap-1.5 mt-2 flex-shrink-0">
          {data.map(entry => (
            <div
              key={entry.day}
              className={`flex-1 text-center text-[11px] ${
                entry.isToday ? 'text-[#335cff] font-semibold' : 'text-[#99a0ae]'
              }`}
            >
              {entry.day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const WEEKLY_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Shared animation containers
const sectionVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as number[] } },
};

export function RewardsTab() {
  const {
    xp, level, xpForCurrentLevel, xpForNextLevel, streak, badges,
    totalTasksCompleted, totalFocusMinutes, pomodoroSessionsCompleted,
    weeklyFocusData, xpHistory,
  } = useApp();

  const xpInLevel = xp - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  const xpPercent = Math.min((xpInLevel / xpNeeded) * 100, 100);

  const earnedBadges = badges.filter(b => b.earned);
  const lockedBadges = badges.filter(b => !b.earned);

  const todayIndex = new Date().getDay();
  const todayChartIndex = todayIndex === 0 ? 6 : todayIndex - 1;

  const chartData = WEEKLY_DAYS.map((day, i) => ({
    day,
    minutes: weeklyFocusData[i],
    isToday: i === todayChartIndex,
  }));

  const totalWeeklyMinutes = weeklyFocusData.reduce((a, b) => a + b, 0);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-[24px] font-bold text-[#0e121b]">Rewards & Achievements</h1>
        <p className="text-[14px] text-[#717784] mt-1">
          Earn XP by completing tasks and focus sessions. Level up to unlock new rewards!
        </p>
      </motion.div>

      {/* Level Card — shimmer + entrance */}
      <motion.div
        className="shimmer-card bg-gradient-to-br from-[#335cff] to-[#6088ff] rounded-[20px] p-5 sm:p-6 text-white"
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                style={{ backgroundColor: LEVEL_COLORS[Math.min(level, LEVEL_COLORS.length - 1)] }}
              >
                <Trophy size={20} className="text-white" />
              </div>
              <div>
                <p className="text-white/70 text-[12px] uppercase tracking-wide">Current Level</p>
                <p className="text-[18px] sm:text-[22px] font-bold leading-tight">
                  Level {level} · {LEVEL_NAMES[Math.min(level, LEVEL_NAMES.length - 1)]}
                </p>
              </div>
            </div>
          </div>
          <motion.div
            className="sm:text-right"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-white/70 text-[12px]">Total XP</p>
            <p className="text-[24px] sm:text-[28px] font-bold">{xp.toLocaleString()}</p>
          </motion.div>
        </div>

        <div className="mb-2 flex items-center justify-between text-[12px]">
          <span className="text-white/70">Progress to Level {level + 1}</span>
          <span className="font-semibold">{xpInLevel} / {xpNeeded} XP</span>
        </div>
        <div className="h-3 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpPercent}%` }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <p className="text-white/60 text-[11px] mt-1.5">
          {xpNeeded - xpInLevel} XP to reach Level {level + 1} ({LEVEL_NAMES[Math.min(level + 1, LEVEL_NAMES.length - 1)]})
        </p>
      </motion.div>

      {/* Stats Row — stagger */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        variants={sectionVariants}
        initial="hidden"
        animate="show"
      >
        {[
          { icon: <Flame size={20} className="text-[#EA580C]" />, label: 'Day Streak', value: streak, bg: '#FED7AA' },
          { icon: <CheckCircle size={20} className="text-[#16A34A]" />, label: 'Tasks Completed', value: totalTasksCompleted, bg: '#DCFCE7' },
          { icon: <Clock size={20} className="text-[#2563EB]" />, label: 'Total Focus Time', value: Math.floor(totalFocusMinutes / 60), bg: '#DBEAFE', suffix: 'h' },
          { icon: <Zap size={20} className="text-[#7C3AED]" />, label: 'Pomodoros Done', value: pomodoroSessionsCompleted, bg: '#EDE9FE' },
        ].map(stat => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{ y: -2, boxShadow: '0 4px 16px rgba(0,0,0,0.07)' }}
            className="bg-white rounded-[14px] border border-[#e1e4ea] p-4 flex flex-col gap-2 cursor-default transition-shadow"
          >
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center" style={{ backgroundColor: stat.bg }}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[22px] font-bold text-[#0e121b]">
                {stat.value.toLocaleString()}{'suffix' in stat ? stat.suffix : ''}
              </p>
              <p className="text-[12px] text-[#717784]">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* XP How to Earn */}
      <motion.div
        className="bg-white rounded-[16px] border border-[#e1e4ea] p-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.15 }}
      >
        <h2 className="text-[16px] font-bold text-[#0e121b] mb-4">How to Earn XP</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: '✅', action: 'Complete a Task', xp: '+50 XP', color: '#DCFCE7', textColor: '#16A34A' },
            { icon: '🍅', action: 'Pomodoro Session', xp: '+25 XP', color: '#FEF3C7', textColor: '#D97706' },
            { icon: '🔥', action: 'Daily Streak', xp: '+10 XP/day', color: '#FED7AA', textColor: '#EA580C' },
            { icon: '🏅', action: 'Earn a Badge', xp: '+50–500 XP', color: '#EDE9FE', textColor: '#7C3AED' },
          ].map((item, i) => (
            <motion.div
              key={item.action}
              className="flex flex-col items-center text-center gap-2 p-4 rounded-[12px]"
              style={{ backgroundColor: item.color }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.06, duration: 0.3 }}
              whileHover={{ scale: 1.03 }}
            >
              <span className="text-2xl">{item.icon}</span>
              <p className="text-[12px] font-medium text-[#0e121b]">{item.action}</p>
              <span
                className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white"
                style={{ color: item.textColor }}
              >
                {item.xp}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Focus + XP History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <motion.div
          className="bg-white rounded-[16px] border border-[#e1e4ea] p-6 flex flex-col"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.38, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <h2 className="text-[16px] font-bold text-[#0e121b]">Weekly Focus</h2>
            <span className="text-[13px] font-semibold text-[#335cff]">
              {Math.floor(totalWeeklyMinutes / 60)}h {totalWeeklyMinutes % 60}m
            </span>
          </div>
          <div className="flex-1 min-h-[180px]">
            <WeeklyBarChart data={chartData} />
          </div>
        </motion.div>

        <motion.div
          className="bg-white rounded-[16px] border border-[#e1e4ea] p-6"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.38, delay: 0.2 }}
        >
          <h2 className="text-[16px] font-bold text-[#0e121b] mb-4">Recent XP Earned</h2>
          <div className="flex flex-col gap-3">
            {xpHistory.slice(0, 7).map((entry, i) => (
              <motion.div
                key={`xp-${i}-${entry.date}`}
                className="flex items-center justify-between"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.05, duration: 0.25 }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-[#f0f4ff] flex items-center justify-center flex-shrink-0">
                    <Star size={12} className="text-[#335cff]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#0e121b] truncate">{entry.reason}</p>
                    <p className="text-[10px] text-[#99a0ae]">
                      {new Date(entry.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                </div>
                <span className="text-[13px] font-bold text-[#16A34A] flex-shrink-0 ml-2">+{entry.amount}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Badges */}
      <motion.div
        className="bg-white rounded-[16px] border border-[#e1e4ea] p-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.25 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-[16px] font-bold text-[#0e121b]">Badge Collection</h2>
            <p className="text-[13px] text-[#717784] mt-0.5">
              {earnedBadges.length} of {badges.length} badges earned
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-[#f0f4ff] rounded-full px-3 py-1.5">
            <Trophy size={14} className="text-[#335cff]" />
            <span className="text-[12px] font-semibold text-[#335cff]">
              {earnedBadges.length}/{badges.length}
            </span>
          </div>
        </div>

        {earnedBadges.length > 0 && (
          <div className="mb-6">
            <h3 className="text-[13px] font-semibold text-[#717784] uppercase tracking-wide mb-3">Earned</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
              {earnedBadges.map((badge, i) => (
                <BadgeCard key={badge.id} badge={badge} index={i} />
              ))}
            </div>
          </div>
        )}

        {lockedBadges.length > 0 && (
          <div>
            <h3 className="text-[13px] font-semibold text-[#717784] uppercase tracking-wide mb-3">Locked</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
              {lockedBadges.map((badge, i) => (
                <BadgeCard key={badge.id} badge={badge} index={earnedBadges.length + i} />
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Streak Calendar */}
      <motion.div
        className="bg-white rounded-[16px] border border-[#e1e4ea] p-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[16px] font-bold text-[#0e121b]">Focus Streak</h2>
          <div className="flex items-center gap-1.5">
            <motion.span
              className="text-xl"
              animate={{ rotate: [0, -10, 10, -8, 8, 0] }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              🔥
            </motion.span>
            <span className="text-[20px] font-bold text-[#EA580C]">{streak} days</span>
          </div>
        </div>

        {/* Day-of-week headers */}
        <div className="grid grid-cols-7 gap-1.5 mb-1.5">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
            <div key={d} className="text-center text-[10px] font-medium text-[#b4bac6]">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar cells — wave animation */}
        {(() => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const todayDow = today.getDay();
          const daysFromMonday = todayDow === 0 ? 6 : todayDow - 1;
          const gridStart = new Date(today);
          gridStart.setDate(today.getDate() - daysFromMonday - 28);

          return (
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 35 }, (_, i) => {
                const d = new Date(gridStart);
                d.setDate(gridStart.getDate() + i);
                const diffDays = Math.round((today.getTime() - d.getTime()) / 86400000);
                const isToday = diffDays === 0;
                const isActive = diffDays >= 0 && diffDays < streak;
                const isFuture = diffDays < 0;
                const dateNum = d.getDate();

                // Stagger wave delay based on column (mod 7) + row
                const col = i % 7;
                const row = Math.floor(i / 7);
                const waveDelay = 0.35 + col * 0.04 + row * 0.02;

                return (
                  <motion.div
                    key={`streak-cell-${i}`}
                    title={
                      isToday
                        ? 'Today'
                        : isFuture
                        ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
                        : isActive
                        ? `Active · ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                        : `Missed · ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                    }
                    className={`h-7 sm:h-9 rounded-[7px] flex items-center justify-center select-none ${
                      isToday
                        ? 'bg-[#335cff] shadow-sm'
                        : isActive
                        ? 'bg-[#335cff]/30'
                        : isFuture
                        ? 'bg-[#f9fafb] border border-[#f0f2f5]'
                        : 'bg-[#f5f7fa]'
                    }`}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: waveDelay,
                      duration: 0.28,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={isActive || isToday ? { scale: 1.15 } : { scale: 1.05 }}
                  >
                    <span
                      className={`text-[11px] leading-none font-medium ${
                        isToday
                          ? 'text-white font-bold'
                          : isActive
                          ? 'text-[#335cff]'
                          : isFuture
                          ? 'text-[#d1d5db]'
                          : 'text-[#c4c9d4]'
                      }`}
                    >
                      {dateNum}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          );
        })()}

        <div className="flex items-center gap-3 mt-3 justify-end">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-[#335cff]" />
            <span className="text-[11px] text-[#99a0ae]">Active</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-[#f5f7fa] border border-[#e5e7eb]" />
            <span className="text-[11px] text-[#99a0ae]">Missed</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}