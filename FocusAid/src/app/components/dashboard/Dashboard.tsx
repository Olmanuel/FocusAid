import { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router';
import { Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { FocusLogo } from '../FocusLogo';
import { GlobalSearch } from './GlobalSearch';
import imgMiva from 'figma:asset/d3679511b6b9a89d8a576fd6e8b6ab98a70f5b3e.png';
import imgAvatar from 'figma:asset/993e5945bb4faf2b8903d412a9e92731b17f30dd.png';

const NAV_ITEMS = [
  { path: 'overview', label: '⚡️ Overview', mobileLabel: 'Overview', mobileIcon: '⚡️' },
  { path: 'courses', label: '📚 Courses', mobileLabel: 'Courses', mobileIcon: '📚' },
  { path: 'rewards', label: '🏆 Rewards', mobileLabel: 'Rewards', mobileIcon: '🏆' },
  { path: 'settings', label: '⚙️ Settings', mobileLabel: 'Settings', mobileIcon: '⚙️' },
];

export function Dashboard() {
  const { user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const pathParts = location.pathname.split('/');
  const currentTab = pathParts[2] ?? 'overview';

  const notifications = [
    { id: 1, text: 'Pomodoro session completed! +25 XP', time: '2m ago', unread: true },
    { id: 2, text: 'CSC 420 class starts in 1 hour', time: '1h ago', unread: true },
    { id: 3, text: 'You earned the "Fortnight Focus" badge!', time: '3h ago', unread: false },
    { id: 4, text: 'Daily streak extended to 14 days 🔥', time: '1d ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
      {/* Top Nav */}
      <header className="bg-white border-b border-[#e1e4ea] sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-[58px] flex items-center gap-3 md:gap-6">

          {/* Left: Logo + Desktop Nav */}
          <div className="flex items-center gap-3 md:gap-6 flex-1 min-w-0">
            <FocusLogo size="sm" showText={false} />

            {/* Desktop nav — hidden on mobile */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(item => {
                const isActive =
                  location.pathname === `/dashboard/${item.path}` ||
                  location.pathname.startsWith(`/dashboard/${item.path}/`);
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(`/dashboard/${item.path}`)}
                    className={`relative px-3 py-1.5 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap ${
                      isActive ? 'text-[#335cff]' : 'text-[#a3a3a3] hover:text-[#525866]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 bg-[#eef1ff] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Search — hidden on mobile */}
            <div className="hidden md:block flex-1 min-w-0 max-w-xs">
              <GlobalSearch />
            </div>
          </div>

          {/* Right: MIVA + Notifications + Avatar */}
          <div className="flex items-center gap-3 md:gap-5 flex-shrink-0">
            {/* MIVA logo — hidden on small screens */}
            <img src={imgMiva} alt="MIVA Open University" className="hidden sm:block h-5 object-contain" />

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative w-8 h-8 bg-white rounded-full border border-[#e1e4ea] flex items-center justify-center hover:border-[#335cff] hover:bg-[#f5f7ff] transition-all"
              >
                <Bell size={15} className="text-[#717784]" />
                {unreadCount > 0 && (
                  <motion.span
                    className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#FA7319] rounded-full border border-white flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25, delay: 0.3 }}
                  >
                    <span className="text-[8px] text-white font-bold">{unreadCount}</span>
                  </motion.span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
                    <motion.div
                      className="absolute right-0 top-10 w-72 bg-white rounded-[14px] border border-[#e1e4ea] shadow-xl z-20 overflow-hidden"
                      initial={{ opacity: 0, scale: 0.95, y: -8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -8 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: 'top right' }}
                    >
                      <div className="px-4 py-3 border-b border-[#f5f7fa] flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-[#0e121b]">Notifications</span>
                        {unreadCount > 0 && (
                          <span className="text-[11px] text-[#335cff] font-medium">{unreadCount} new</span>
                        )}
                      </div>
                      {notifications.map((n, i) => (
                        <motion.div
                          key={n.id}
                          className={`px-4 py-3 border-b border-[#f9fafb] last:border-0 hover:bg-[#fafafa] transition-colors cursor-pointer ${n.unread ? 'bg-[#f0f4ff]/40' : ''}`}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.2 }}
                        >
                          <p className={`text-[12px] ${n.unread ? 'text-[#0e121b] font-medium' : 'text-[#717784]'}`}>
                            {n.text}
                          </p>
                          <p className="text-[11px] text-[#99a0ae] mt-0.5">{n.time}</p>
                        </motion.div>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Avatar */}
            <motion.button
              onClick={() => navigate('/dashboard/settings')}
              className="w-7 h-7 rounded-full overflow-hidden border-2 border-[#e1e4ea] hover:border-[#335cff] transition-colors"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.15 }}
            >
              <img src={imgAvatar} alt={user?.name} className="w-full h-full object-cover" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-6 py-4 md:py-6 pb-24 md:pb-6">
        <motion.div
          key={currentTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Mobile bottom tab bar — hidden on md+ */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#e1e4ea] flex items-stretch">
        {NAV_ITEMS.map(item => {
          const isActive =
            location.pathname === `/dashboard/${item.path}` ||
            location.pathname.startsWith(`/dashboard/${item.path}/`);
          return (
            <button
              key={item.path}
              onClick={() => navigate(`/dashboard/${item.path}`)}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors ${
                isActive ? 'text-[#335cff]' : 'text-[#99a0ae]'
              }`}
            >
              <span className="text-[18px] leading-none">{item.mobileIcon}</span>
              <span className={`text-[10px] font-medium ${isActive ? 'text-[#335cff]' : 'text-[#99a0ae]'}`}>
                {item.mobileLabel}
              </span>
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-dot"
                  className="absolute bottom-0 w-8 h-0.5 bg-[#335cff] rounded-t-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}