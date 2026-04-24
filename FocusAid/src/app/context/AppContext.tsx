import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface Course {
  id: string;
  code: string;
  title: string;
  instructor: string;
  schedule: string;
  progress: number;
  color: string;
  bgColor: string;
  description: string;
  credits: number;
  enrolled: number;
  nextClass: string;
}

export interface Task {
  id: string;
  title: string;
  courseTag: string;
  tagColor: string;
  dueDate: string;
  dueTime: string;
  completed: boolean;
  inFocus: boolean;
  completedAt?: string;
  xpAwarded?: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
  xpReward: number;
  requirement: string;
}

export interface User {
  name: string;
  firstName: string;
  email: string;
  studentId: string;
  university: string;
  program: string;
  year: number;
  avatar?: string;
}

export interface AppSettings {
  pomodoroMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  notifications: boolean;
  soundEnabled: boolean;
  autoStartBreaks: boolean;
  focusMusicEnabled: boolean;
  language: string;
  showMotivationalQuotes: boolean;
  dailyGoalMinutes: number;
}

interface AppContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;

  xp: number;
  addXP: (amount: number, reason?: string) => void;
  level: number;
  xpForNextLevel: number;
  xpForCurrentLevel: number;

  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'xpAwarded'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  setTaskFocus: (id: string) => void;

  streak: number;
  focusTimeToday: number;
  addFocusTime: (minutes: number) => void;

  courses: Course[];
  badges: Badge[];
  checkBadges: () => void;

  weeklyFocusData: number[];
  xpHistory: { date: string; amount: number; reason: string }[];

  settings: AppSettings;
  updateSettings: (key: keyof AppSettings, value: AppSettings[keyof AppSettings]) => void;

  totalTasksCompleted: number;
  totalFocusMinutes: number;
  pomodoroSessionsCompleted: number;
  addPomodoroSession: () => void;
}

const DEFAULT_SETTINGS: AppSettings = {
  pomodoroMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  notifications: true,
  soundEnabled: true,
  autoStartBreaks: false,
  focusMusicEnabled: false,
  language: 'English',
  showMotivationalQuotes: true,
  dailyGoalMinutes: 120,
};

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Read Week 3 - Data Structure',
    courseTag: 'CSC 401',
    tagColor: 'purple',
    dueDate: '2026-03-18',
    dueTime: '11:59 PM',
    completed: true,
    inFocus: false,
    completedAt: '9:12am',
    xpAwarded: true,
  },
  {
    id: '2',
    title: 'Write Research Methodology draft',
    courseTag: 'FYP',
    tagColor: 'pink',
    dueDate: '2026-03-18',
    dueTime: '11:59 PM',
    completed: false,
    inFocus: true,
    xpAwarded: false,
  },
  {
    id: '3',
    title: 'Attempt End of Semester Assessment',
    courseTag: 'CSC 420',
    tagColor: 'orange',
    dueDate: '2026-03-18',
    dueTime: '11:59 PM',
    completed: false,
    inFocus: false,
    xpAwarded: false,
  },
  {
    id: '4',
    title: 'Read Week 4 - Algorithm',
    courseTag: 'CSC 450',
    tagColor: 'yellow',
    dueDate: '2026-03-18',
    dueTime: '11:59 PM',
    completed: false,
    inFocus: false,
    xpAwarded: false,
  },
];

const INITIAL_COURSES: Course[] = [
  {
    id: 'csc401',
    code: 'CSC 401',
    title: 'Data Structures & Algorithms',
    instructor: 'Dr. James Okafor',
    schedule: 'Mon, Wed · 10:00 AM',
    progress: 65,
    color: '#7C3AED',
    bgColor: '#EDE9FE',
    description: 'Study of fundamental data structures and algorithm design techniques including trees, graphs, sorting, and searching.',
    credits: 3,
    enrolled: 87,
    nextClass: 'Mon, Mar 23 · 10:00 AM',
  },
  {
    id: 'csc420',
    code: 'CSC 420',
    title: 'Computer Architecture',
    instructor: 'Prof. Amaka Obi',
    schedule: 'Tue, Thu · 12:00 PM',
    progress: 45,
    color: '#EA580C',
    bgColor: '#FED7AA',
    description: 'Covers computer organization, processor design, memory hierarchy, and I/O systems.',
    credits: 3,
    enrolled: 62,
    nextClass: 'Tue, Mar 19 · 12:00 PM',
  },
  {
    id: 'csc450',
    code: 'CSC 450',
    title: 'Algorithm Design & Analysis',
    instructor: 'Dr. Emeka Eze',
    schedule: 'Mon, Fri · 2:00 PM',
    progress: 55,
    color: '#D97706',
    bgColor: '#FEF3C7',
    description: 'Advanced algorithm design paradigms including dynamic programming, greedy algorithms, and complexity analysis.',
    credits: 3,
    enrolled: 74,
    nextClass: 'Fri, Mar 20 · 2:00 PM',
  },
  {
    id: 'csc403',
    code: 'CSC 403',
    title: 'Operating Systems',
    instructor: 'Prof. Ngozi Adeyemi',
    schedule: 'Wed · 9:00 AM',
    progress: 30,
    color: '#2563EB',
    bgColor: '#DBEAFE',
    description: 'Process management, memory management, file systems, and concurrent programming.',
    credits: 3,
    enrolled: 91,
    nextClass: 'Wed, Mar 25 · 9:00 AM',
  },
  {
    id: 'csc419',
    code: 'CSC 419',
    title: 'Software Engineering',
    instructor: 'Dr. Tunde Bakare',
    schedule: 'Tue, Thu · 3:00 PM',
    progress: 70,
    color: '#0D9488',
    bgColor: '#CCFBF1',
    description: 'Software development lifecycle, agile methodologies, design patterns, and project management.',
    credits: 3,
    enrolled: 58,
    nextClass: 'Thu, Mar 19 · 3:00 PM',
  },
  {
    id: 'fyp',
    code: 'FYP',
    title: 'Final Year Project',
    instructor: 'Dr. Sarah Williams',
    schedule: 'Fri · 11:00 AM',
    progress: 40,
    color: '#BE185D',
    bgColor: '#FCE7F3',
    description: 'Independent research project culminating in a written thesis and technical implementation.',
    credits: 6,
    enrolled: 24,
    nextClass: 'Fri, Mar 20 · 11:00 AM',
  },
  {
    id: 'internship',
    code: 'IT',
    title: 'Industry Internship Program',
    instructor: 'Industry Mentor',
    schedule: 'Flexible',
    progress: 75,
    color: '#16A34A',
    bgColor: '#DCFCE7',
    description: 'Hands-on industry experience at a partner organization with weekly check-ins and deliverables.',
    credits: 4,
    enrolled: 18,
    nextClass: 'Ongoing',
  },
];

const INITIAL_BADGES: Badge[] = [
  {
    id: 'first-task',
    name: 'First Step',
    description: 'Complete your first task',
    icon: '🎯',
    earned: true,
    earnedDate: '2026-03-04',
    xpReward: 50,
    requirement: 'Complete 1 task',
  },
  {
    id: 'streak-3',
    name: 'On a Roll',
    description: 'Maintain a 3-day focus streak',
    icon: '🔥',
    earned: true,
    earnedDate: '2026-03-07',
    xpReward: 75,
    requirement: '3-day streak',
  },
  {
    id: 'streak-7',
    name: 'Week Warrior',
    description: 'Maintain a 7-day focus streak',
    icon: '⚡',
    earned: true,
    earnedDate: '2026-03-11',
    xpReward: 100,
    requirement: '7-day streak',
  },
  {
    id: 'streak-14',
    name: 'Fortnight Focus',
    description: 'Maintain a 14-day focus streak',
    icon: '🏅',
    earned: true,
    earnedDate: '2026-03-18',
    xpReward: 200,
    requirement: '14-day streak',
  },
  {
    id: 'pomodoro-10',
    name: 'Focus Master',
    description: 'Complete 10 Pomodoro sessions',
    icon: '🍅',
    earned: true,
    earnedDate: '2026-03-15',
    xpReward: 150,
    requirement: '10 Pomodoro sessions',
  },
  {
    id: 'pomodoro-25',
    name: 'Time Lord',
    description: 'Complete 25 Pomodoro sessions',
    icon: '⏳',
    earned: false,
    xpReward: 250,
    requirement: '25 Pomodoro sessions',
  },
  {
    id: 'tasks-10',
    name: 'Task Slayer',
    description: 'Complete 10 tasks',
    icon: '✅',
    earned: true,
    earnedDate: '2026-03-14',
    xpReward: 100,
    requirement: '10 tasks completed',
  },
  {
    id: 'tasks-50',
    name: 'Productivity Legend',
    description: 'Complete 50 tasks',
    icon: '🏆',
    earned: false,
    xpReward: 500,
    requirement: '50 tasks completed',
  },
  {
    id: 'perfect-day',
    name: 'Perfect Day',
    description: 'Complete all tasks in a single day',
    icon: '⭐',
    earned: false,
    xpReward: 150,
    requirement: 'All tasks in one day',
  },
  {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Start studying before 8 AM',
    icon: '🌅',
    earned: false,
    xpReward: 75,
    requirement: 'Start session before 8 AM',
  },
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Complete a focus session after 10 PM',
    icon: '🦉',
    earned: false,
    xpReward: 75,
    requirement: 'Focus session after 10 PM',
  },
  {
    id: 'focus-2h',
    name: 'Deep Focus',
    description: 'Focus for 2 hours in a single day',
    icon: '🧠',
    earned: true,
    earnedDate: '2026-03-16',
    xpReward: 100,
    requirement: '2 hours focus in one day',
  },
];

function getLevelInfo(xp: number) {
  const levels = [0, 100, 250, 500, 850, 1300, 1850, 2500, 3250, 4100, 5000];
  let level = 1;
  for (let i = 0; i < levels.length - 1; i++) {
    if (xp >= levels[i]) level = i + 1;
    else break;
  }
  const currentLevelXP = levels[Math.min(level - 1, levels.length - 1)];
  const nextLevelXP = levels[Math.min(level, levels.length - 1)];
  return { level, xpForCurrentLevel: currentLevelXP, xpForNextLevel: nextLevelXP };
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('focusaid_logged_in') === 'true';
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('focusaid_user');
    if (saved) return JSON.parse(saved);
    return null;
  });

  const [xp, setXP] = useState(() => {
    return parseInt(localStorage.getItem('focusaid_xp') || '600', 10);
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('focusaid_tasks');
    if (saved) return JSON.parse(saved);
    return INITIAL_TASKS;
  });

  const [streak] = useState(14);
  const [focusTimeToday, setFocusTimeToday] = useState(154); // 2h 34m in minutes
  const [totalTasksCompleted, setTotalTasksCompleted] = useState(23);
  const [totalFocusMinutes, setTotalFocusMinutes] = useState(1840);
  const [pomodoroSessionsCompleted, setPomodoroSessionsCompleted] = useState(12);
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [courses] = useState<Course[]>(INITIAL_COURSES);
  const [xpHistory, setXpHistory] = useState<{ date: string; amount: number; reason: string }[]>([
    { date: '2026-03-18', amount: 50, reason: 'Completed: Read Week 3 - Data Structure' },
    { date: '2026-03-18', amount: 25, reason: 'Pomodoro session completed' },
    { date: '2026-03-17', amount: 75, reason: 'Completed 3 tasks' },
    { date: '2026-03-17', amount: 25, reason: 'Pomodoro session completed' },
    { date: '2026-03-16', amount: 100, reason: 'Deep Focus badge earned' },
    { date: '2026-03-15', amount: 150, reason: 'Focus Master badge earned' },
    { date: '2026-03-14', amount: 100, reason: 'Task Slayer badge earned' },
  ]);

  const [weeklyFocusData] = useState([30, 45, 60, 75, 20, 15, 154]);

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('focusaid_settings');
    if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem('focusaid_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('focusaid_xp', String(xp));
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('focusaid_settings', JSON.stringify(settings));
  }, [settings]);

  const login = useCallback((email: string, _password: string) => {
    const emailName = email.split('@')[0];
    const nameParts = emailName.split('.');
    const firstName = nameParts[0].charAt(0).toUpperCase() + nameParts[0].slice(1);
    const lastName = nameParts[1] ? nameParts[1].charAt(0).toUpperCase() + nameParts[1].slice(1) : 'Pepple';
    
    const newUser: User = {
      name: `${firstName} ${lastName}`,
      firstName,
      email,
      studentId: 'MOU/2022/0847',
      university: 'MIVA Open University',
      program: 'BSc. Computer Science',
      year: 4,
    };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('focusaid_logged_in', 'true');
    localStorage.setItem('focusaid_user', JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('focusaid_logged_in');
    localStorage.removeItem('focusaid_user');
  }, []);

  const addXP = useCallback((amount: number, reason?: string) => {
    setXP(prev => prev + amount);
    if (reason) {
      const today = new Date().toISOString().split('T')[0];
      setXpHistory(prev => [{ date: today, amount, reason }, ...prev.slice(0, 19)]);
    }
  }, []);

  const addTask = useCallback((task: Omit<Task, 'id' | 'xpAwarded'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      xpAwarded: false,
    };
    setTasks(prev => [...prev, newTask]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();
        if (!t.completed && !t.xpAwarded) {
          addXP(50, `Completed: ${t.title}`);
          setTotalTasksCompleted(c => c + 1);
        }
        return {
          ...t,
          completed: !t.completed,
          completedAt: !t.completed ? timeStr : undefined,
          xpAwarded: !t.completed ? true : t.xpAwarded,
          inFocus: t.completed ? false : t.inFocus,
        };
      })
    );
  }, [addXP]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const setTaskFocus = useCallback((id: string) => {
    setTasks(prev =>
      prev.map(t => ({
        ...t,
        inFocus: t.id === id ? !t.inFocus : false,
      }))
    );
  }, []);

  const addFocusTime = useCallback((minutes: number) => {
    setFocusTimeToday(prev => prev + minutes);
    setTotalFocusMinutes(prev => prev + minutes);
  }, []);

  const addPomodoroSession = useCallback(() => {
    setPomodoroSessionsCompleted(prev => prev + 1);
    addXP(25, 'Pomodoro session completed');
    addFocusTime(settings.pomodoroMinutes);
  }, [addXP, addFocusTime, settings.pomodoroMinutes]);

  const checkBadges = useCallback(() => {
    setBadges(prev =>
      prev.map(badge => {
        if (badge.earned) return badge;
        let shouldEarn = false;
        const today = new Date().toISOString().split('T')[0];
        if (badge.id === 'pomodoro-25' && pomodoroSessionsCompleted >= 25) shouldEarn = true;
        if (badge.id === 'tasks-50' && totalTasksCompleted >= 50) shouldEarn = true;
        if (shouldEarn) {
          addXP(badge.xpReward, `Badge earned: ${badge.name}`);
          return { ...badge, earned: true, earnedDate: today };
        }
        return badge;
      })
    );
  }, [pomodoroSessionsCompleted, totalTasksCompleted, addXP]);

  const updateSettings = useCallback((key: keyof AppSettings, value: AppSettings[keyof AppSettings]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const { level, xpForCurrentLevel, xpForNextLevel } = getLevelInfo(xp);

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        user,
        login,
        logout,
        xp,
        addXP,
        level,
        xpForCurrentLevel,
        xpForNextLevel,
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        setTaskFocus,
        streak,
        focusTimeToday,
        addFocusTime,
        courses,
        badges,
        checkBadges,
        weeklyFocusData,
        xpHistory,
        settings,
        updateSettings,
        totalTasksCompleted,
        totalFocusMinutes,
        pomodoroSessionsCompleted,
        addPomodoroSession,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}