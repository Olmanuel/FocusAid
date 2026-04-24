import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import { LogOut, Bell, Volume2, Clock, User, ChevronRight, Moon, Globe, Target, Zap, Shield, HelpCircle, MessageSquare } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import imgAvatar from 'figma:asset/993e5945bb4faf2b8903d412a9e92731b17f30dd.png';

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-[#335cff]' : 'bg-[#d1d5db]'}`}
    >
      <motion.div
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow"
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

function SettingRow({
  icon,
  label,
  description,
  children,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  description?: string;
  children?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <div
      className={`flex items-center justify-between py-4 border-b border-[#f5f7fa] last:border-0 ${onClick ? 'cursor-pointer hover:bg-[#fafafa] -mx-6 px-6 rounded-[10px] transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-[8px] bg-[#f5f7fa] flex items-center justify-center text-[#717784] flex-shrink-0">
          {icon}
        </div>
        <div>
          <p className="text-[14px] font-medium text-[#0e121b]">{label}</p>
          {description && <p className="text-[12px] text-[#99a0ae] mt-0.5">{description}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {children}
        {onClick && <ChevronRight size={16} className="text-[#99a0ae]" />}
      </div>
    </div>
  );
}

function SectionCard({ title, children, delay = 0 }: { title: string; children: ReactNode; delay?: number }) {
  return (
    <motion.div
      className="bg-white rounded-[16px] border border-[#e1e4ea] px-6 py-2"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3 className="text-[12px] font-semibold text-[#99a0ae] uppercase tracking-wider py-3 border-b border-[#f5f7fa]">
        {title}
      </h3>
      {children}
    </motion.div>
  );
}

export function SettingsTab() {
  const { user, settings, updateSettings, logout } = useApp();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <h1 className="text-[24px] font-bold text-[#0e121b]">Settings</h1>
          <p className="text-[14px] text-[#717784] mt-1">Customize your Focus Aid experience</p>
        </div>
        <motion.button
          onClick={handleSave}
          className={`px-5 py-2 rounded-[10px] text-[14px] font-semibold transition-all ${
            saved
              ? 'bg-[#DCFCE7] text-[#16A34A]'
              : 'bg-[#335cff] text-white hover:bg-[#2648e8]'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          animate={saved ? { scale: [1, 1.08, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          {saved ? '✓ Saved!' : 'Save Changes'}
        </motion.button>
      </motion.div>

      {/* Profile */}
      <motion.div
        className="bg-white rounded-[16px] border border-[#e1e4ea] p-6"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Profile row */}
        <div className="flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <img
              src={imgAvatar}
              alt={user?.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#335cff]/20"
            />
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#16A34A] rounded-full border-2 border-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[17px] font-bold text-[#0e121b]">{user?.name}</h2>
            <p className="text-[13px] text-[#717784] mt-0.5">{user?.email}</p>
            <div className="flex items-center flex-wrap gap-2 mt-2">
              <span className="text-[11px] bg-[#f0f4ff] text-[#335cff] font-medium px-2 py-0.5 rounded-full">
                {user?.studentId}
              </span>
              <span className="text-[11px] bg-[#f5f7fa] text-[#717784] px-2 py-0.5 rounded-full">
                {user?.program}
              </span>
              <span className="text-[11px] bg-[#f5f7fa] text-[#717784] px-2 py-0.5 rounded-full">
                Year {user?.year}
              </span>
            </div>
            {/* Edit Profile visible on mobile only */}
            <button className="mt-3 sm:hidden px-4 py-1.5 border border-[#e1e4ea] rounded-[10px] text-[13px] font-medium text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors">
              Edit Profile
            </button>
          </div>
          {/* Edit Profile visible on sm+ only */}
          <button className="hidden sm:block flex-shrink-0 px-4 py-2 border border-[#e1e4ea] rounded-[10px] text-[13px] font-medium text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors">
            Edit Profile
          </button>
        </div>
        <div className="mt-5 pt-4 border-t border-[#f5f7fa] grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            { label: 'University', value: user?.university ?? '' },
            { label: 'Program', value: user?.program ?? '' },
            { label: 'Student ID', value: user?.studentId ?? '' },
          ].map(item => (
            <div key={item.label}>
              <p className="text-[11px] text-[#99a0ae] uppercase tracking-wide">{item.label}</p>
              <p className="text-[13px] font-semibold text-[#0e121b] mt-0.5 truncate">{item.value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Focus Timer Settings */}
      <SectionCard title="Focus Timer" delay={0.1}>
        <SettingRow icon={<Clock size={16} />} label="Pomodoro Duration" description="Work session length">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateSettings('pomodoroMinutes', Math.max(5, settings.pomodoroMinutes - 5))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              −
            </button>
            <span className="text-[14px] font-semibold text-[#0e121b] w-16 text-center">
              {settings.pomodoroMinutes} min
            </span>
            <button
              onClick={() => updateSettings('pomodoroMinutes', Math.min(60, settings.pomodoroMinutes + 5))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              +
            </button>
          </div>
        </SettingRow>

        <SettingRow icon={<Clock size={16} />} label="Short Break Duration" description="Short break length">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateSettings('shortBreakMinutes', Math.max(1, settings.shortBreakMinutes - 1))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              −
            </button>
            <span className="text-[14px] font-semibold text-[#0e121b] w-16 text-center">
              {settings.shortBreakMinutes} min
            </span>
            <button
              onClick={() => updateSettings('shortBreakMinutes', Math.min(30, settings.shortBreakMinutes + 1))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              +
            </button>
          </div>
        </SettingRow>

        <SettingRow icon={<Clock size={16} />} label="Long Break Duration" description="Long break length">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateSettings('longBreakMinutes', Math.max(5, settings.longBreakMinutes - 5))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              −
            </button>
            <span className="text-[14px] font-semibold text-[#0e121b] w-16 text-center">
              {settings.longBreakMinutes} min
            </span>
            <button
              onClick={() => updateSettings('longBreakMinutes', Math.min(60, settings.longBreakMinutes + 5))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              +
            </button>
          </div>
        </SettingRow>

        <SettingRow icon={<Zap size={16} />} label="Auto-start Breaks" description="Automatically start break timer after session">
          <Toggle checked={settings.autoStartBreaks} onChange={v => updateSettings('autoStartBreaks', v)} />
        </SettingRow>
      </SectionCard>

      {/* Daily Goals */}
      <SectionCard title="Daily Goals" delay={0.15}>
        <SettingRow icon={<Target size={16} />} label="Daily Focus Goal" description="Target focus minutes per day">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateSettings('dailyGoalMinutes', Math.max(30, settings.dailyGoalMinutes - 30))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              −
            </button>
            <span className="text-[14px] font-semibold text-[#0e121b] w-20 text-center">
              {Math.floor(settings.dailyGoalMinutes / 60)}h {settings.dailyGoalMinutes % 60}m
            </span>
            <button
              onClick={() => updateSettings('dailyGoalMinutes', Math.min(480, settings.dailyGoalMinutes + 30))}
              className="w-7 h-7 rounded-full border border-[#e1e4ea] flex items-center justify-center text-[#525866] hover:border-[#335cff] hover:text-[#335cff] transition-colors text-[16px] leading-none"
            >
              +
            </button>
          </div>
        </SettingRow>

        <SettingRow icon={<MessageSquare size={16} />} label="Motivational Quotes" description="Show motivational quotes during breaks">
          <Toggle checked={settings.showMotivationalQuotes} onChange={v => updateSettings('showMotivationalQuotes', v)} />
        </SettingRow>
      </SectionCard>

      {/* Notifications */}
      <SectionCard title="Notifications & Sound" delay={0.2}>
        <SettingRow icon={<Bell size={16} />} label="Push Notifications" description="Session start, completion, and reminders">
          <Toggle checked={settings.notifications} onChange={v => updateSettings('notifications', v)} />
        </SettingRow>

        <SettingRow icon={<Volume2 size={16} />} label="Timer Sound" description="Play sound when timer completes">
          <Toggle checked={settings.soundEnabled} onChange={v => updateSettings('soundEnabled', v)} />
        </SettingRow>

        <SettingRow icon={<Volume2 size={16} />} label="Focus Music" description="Play ambient music during focus sessions">
          <Toggle checked={settings.focusMusicEnabled} onChange={v => updateSettings('focusMusicEnabled', v)} />
        </SettingRow>
      </SectionCard>

      {/* Appearance */}
      <SectionCard title="Appearance" delay={0.25}>
        <SettingRow icon={<Moon size={16} />} label="Language" description="Select your preferred language">
          <select
            value={settings.language}
            onChange={e => updateSettings('language', e.target.value)}
            className="text-[13px] text-[#525866] border border-[#e1e4ea] rounded-[8px] px-3 py-1.5 focus:outline-none focus:border-[#335cff] bg-white"
          >
            {['English', 'French', 'Spanish', 'Arabic', 'Yoruba', 'Igbo', 'Hausa'].map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </SettingRow>

        <SettingRow icon={<Globe size={16} />} label="Time Zone" description="Africa/Lagos (WAT)">
          <span className="text-[13px] text-[#525866] bg-[#f5f7fa] px-2 py-1 rounded">UTC+1</span>
        </SettingRow>
      </SectionCard>

      {/* Support */}
      <SectionCard title="Support & Legal" delay={0.3}>
        <SettingRow icon={<HelpCircle size={16} />} label="Help Center" description="FAQs and support articles" onClick={() => {}} />
        <SettingRow icon={<MessageSquare size={16} />} label="Send Feedback" description="Help us improve Focus Aid" onClick={() => {}} />
        <SettingRow icon={<Shield size={16} />} label="Privacy Policy" description="How we handle your data" onClick={() => {}} />
        <SettingRow icon={<User size={16} />} label="Terms of Service" description="Usage terms and conditions" onClick={() => {}} />
      </SectionCard>

      {/* Account */}
      <SectionCard title="Account" delay={0.35}>
        <div className="py-4">
          {!showLogoutConfirm ? (
            <motion.button
              onClick={() => setShowLogoutConfirm(true)}
              className="flex items-center gap-2 text-red-500 hover:text-red-600 text-[14px] font-medium transition-colors"
              whileHover={{ x: 2 }}
            >
              <LogOut size={16} />
              Log Out
            </motion.button>
          ) : (
            <motion.div
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-[13px] text-[#717784]">Are you sure you want to log out?</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleLogout}
                  className="px-4 py-1.5 bg-red-500 text-white rounded-[8px] text-[13px] font-medium hover:bg-red-600 transition-colors"
                >
                  Yes, Log Out
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="px-4 py-1.5 border border-[#e1e4ea] rounded-[8px] text-[13px] font-medium text-[#525866] hover:bg-[#f5f7fa] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </SectionCard>

      {/* App Version */}
      <p className="text-center text-[12px] text-[#99a0ae] pb-6">
        Focus Aid v1.0.0 · Built by Susan Pepple · MIVA Open University
      </p>
    </div>
  );
}