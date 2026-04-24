import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import {
  Brain, Timer, Trophy, BookOpen, BarChart3, Bell, Target, Zap,
  Star, CheckCircle, ArrowRight, Menu, X, ChevronDown,
  Users, Building2, GraduationCap, Sparkles, Flame, Calendar,
  Play, Mail, MessageSquare, ExternalLink, Shield, HeartHandshake
} from 'lucide-react';
import { FocusLogo } from '../FocusLogo';

const EASE = [0.16, 1, 0.3, 1] as const;

// ─── Reusable fade-in wrapper ───────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// ─── Counter animation ───────────────────────────────────────────────────────
function AnimatedNumber({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const increment = to / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 20);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar({ onLogin }: { onLogin: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#e1e4ea]' : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <FocusLogo size="sm" showText={true} />

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Features', id: 'features' },
            { label: 'How It Works', id: 'how-it-works' },
            { label: 'Testimonials', id: 'testimonials' },
            { label: 'For Universities', id: 'universities' },
          ].map(link => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-[14px] text-[#525866] hover:text-[#335cff] font-medium transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollTo('universities')}
            className="text-[14px] text-[#525866] hover:text-[#335cff] font-medium px-4 py-2 rounded-[10px] border border-transparent hover:border-[#e1e4ea] transition-all"
          >
            Book a Demo
          </button>
          <motion.button
            onClick={onLogin}
            className="h-9 px-5 bg-[#335cff] hover:bg-[#2648e8] text-white text-[14px] font-semibold rounded-[10px] transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Login as a Student
          </motion.button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-[8px] hover:bg-[#f5f7fa] transition-colors"
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-[#e1e4ea] px-6 py-4 flex flex-col gap-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {['features', 'how-it-works', 'testimonials', 'universities'].map(id => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-[15px] text-[#525866] font-medium text-left capitalize"
              >
                {id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </button>
            ))}
            <div className="pt-2 border-t border-[#e1e4ea] flex flex-col gap-2">
              <button
                onClick={() => { setMenuOpen(false); scrollTo('universities'); }}
                className="w-full h-10 border border-[#e1e4ea] rounded-[10px] text-[14px] font-semibold text-[#335cff]"
              >
                Book a Demo
              </button>
              <button
                onClick={() => { setMenuOpen(false); onLogin(); }}
                className="w-full h-10 bg-[#335cff] text-white rounded-[10px] text-[14px] font-semibold"
              >
                Login as a Student
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero({ onLogin }: { onLogin: () => void }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -left-64 -top-64 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,155,134,0.25) 0%, transparent 70%)' }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-48 top-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(51,92,255,0.18) 0%, transparent 70%)' }}
          animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <motion.div
          className="absolute left-1/3 bottom-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,179,255,0.15) 0%, transparent 70%)' }}
          animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#335cff 1px, transparent 1px), linear-gradient(90deg, #335cff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto"
        style={{ y, opacity }}
      >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 bg-[#eef2ff] border border-[#c7d2fe] text-[#335cff] rounded-full px-4 py-1.5 text-[13px] font-semibold mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Sparkles size={13} />
          Designed for ADHD Learners
          <Sparkles size={13} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-[52px] md:text-[72px] text-[#0e121b] leading-[1.08] mb-6 tracking-tight"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          Your brain is{' '}
          <span className="relative inline-block">
            <span className="relative z-10 text-[#335cff]">wired differently.</span>
            <motion.span
              className="absolute bottom-1 left-0 right-0 h-3 bg-[#FF9B86]/30 -z-0 rounded"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
              style={{ transformOrigin: 'left' }}
            />
          </span>
          <br />
          So is Focus Aid.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-[18px] md:text-[22px] text-[#717784] max-w-2xl leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
        >
          The academic productivity platform built specifically for university students with ADHD.
          Focus smarter, track progress, and celebrate every win — no matter how small.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
        >
          <motion.button
            onClick={onLogin}
            className="flex items-center gap-2 h-14 px-8 bg-[#335cff] hover:bg-[#2648e8] text-white text-[16px] font-bold rounded-[14px] shadow-lg shadow-[#335cff]/25 transition-colors"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Login as a Student
            <ArrowRight size={18} />
          </motion.button>
          <motion.button
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 h-14 px-8 bg-white hover:bg-[#f5f7fa] text-[#0e121b] text-[16px] font-semibold rounded-[14px] border border-[#e1e4ea] transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Play size={16} className="text-[#335cff]" />
            See How It Works
          </motion.button>
        </motion.div>

        {/* Hero image */}
        <motion.div
          className="relative w-full max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
        >
          <div className="relative rounded-[24px] overflow-hidden shadow-2xl border border-[#e1e4ea] aspect-video bg-[#f0f2ff]">
            <img
              src="https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBsYXB0b3AlMjBmb2N1c2VkJTIwdW5pdmVyc2l0eXxlbnwxfHx8fDE3NzYxNzMzOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Student using Focus Aid"
              className="w-full h-full object-cover"
            />
            {/* Overlay dashboard preview cards */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e121b]/60 via-transparent to-transparent" />
            <motion.div
              className="absolute bottom-4 left-4 bg-white rounded-[14px] p-3 shadow-xl flex items-center gap-3"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.5, ease: EASE }}
            >
              <div className="w-10 h-10 rounded-[10px] bg-[#eef2ff] flex items-center justify-center">
                <Timer size={20} className="text-[#335cff]" />
              </div>
              <div>
                <p className="text-[11px] text-[#99a0ae] font-medium">Focus Session</p>
                <p className="text-[14px] font-bold text-[#0e121b]">25:00 Running</p>
              </div>
            </motion.div>
            <motion.div
              className="absolute top-4 right-4 bg-white rounded-[14px] p-3 shadow-xl flex items-center gap-3"
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.5, ease: EASE }}
            >
              <div className="w-10 h-10 rounded-[10px] bg-[#FFF3F0] flex items-center justify-center">
                <Flame size={20} className="text-[#FF9B86]" />
              </div>
              <div>
                <p className="text-[11px] text-[#99a0ae] font-medium">Current Streak</p>
                <p className="text-[14px] font-bold text-[#0e121b]">🔥 14 days</p>
              </div>
            </motion.div>
            <motion.div
              className="absolute bottom-4 right-4 bg-white rounded-[14px] p-3 shadow-xl flex items-center gap-3"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5, ease: EASE }}
            >
              <div className="w-10 h-10 rounded-[10px] bg-[#ecfdf5] flex items-center justify-center">
                <CheckCircle size={20} className="text-[#10b981]" />
              </div>
              <div>
                <p className="text-[11px] text-[#99a0ae] font-medium">Tasks Today</p>
                <p className="text-[14px] font-bold text-[#0e121b]">6/8 Done ✓</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#99a0ae]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-[12px] font-medium">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Stats Strip ───────────────────────────────────────────────────────────
function StatsStrip() {
  const stats = [
    { value: 2400, suffix: '+', label: 'Active Students' },
    { value: 94, suffix: '%', label: 'Report Better Focus' },
    { value: 12, suffix: '+', label: 'Partner Universities' },
    { value: 1200000, suffix: '+', label: 'Focus Minutes Logged' },
  ];

  return (
    <section className="py-16 bg-[#335cff] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <FadeIn key={s.label} delay={i * 0.1} className="text-center">
            <p className="text-[40px] md:text-[48px] font-black text-white">
              <AnimatedNumber to={s.value} suffix={s.suffix} />
            </p>
            <p className="text-[14px] text-[#c7d2fe] font-medium mt-1">{s.label}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── Features ────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: Timer,
    color: '#335cff',
    bg: '#eef2ff',
    title: 'ADHD-Friendly Pomodoro Timer',
    desc: 'Customisable focus and break intervals designed around how ADHD brains actually work — short bursts, intentional rest, and gentle nudges to stay on track.',
    bullets: ['Custom work/break intervals', 'Audio & visual cues', 'Session history tracking'],
  },
  {
    icon: BookOpen,
    color: '#8b5cf6',
    bg: '#f5f3ff',
    title: 'Course Progress Tracker',
    desc: 'See all your MIVA Open University courses in one place. Track attendance, assignments, and lecture completion so nothing falls through the cracks.',
    bullets: ['Live attendance tracking', 'Per-topic completion', 'Upcoming schedule view'],
  },
  {
    icon: Trophy,
    color: '#f59e0b',
    bg: '#fffbeb',
    title: 'XP Rewards & Gamification',
    desc: 'Every task completed, every focus session ended, every streak maintained — earns you XP. Level up, unlock badges, and make academics feel like progress.',
    bullets: ['XP & level system', 'Streak calendar', 'Achievement badges'],
  },
  {
    icon: Target,
    color: '#10b981',
    bg: '#ecfdf5',
    title: 'Daily Goals & Insights',
    desc: 'Set personalised daily study goals and track your momentum. Focus Aid adapts to your pace — celebrating wins without punishing setbacks.',
    bullets: ['Custom daily goals', 'Weekly progress charts', 'Focus time analytics'],
  },
  {
    icon: Bell,
    color: '#ef4444',
    bg: '#fff1f2',
    title: 'Smart Notifications',
    desc: 'Gentle, timely reminders for upcoming classes, task deadlines, and focus sessions — structured enough to keep you on track, quiet enough not to overwhelm.',
    bullets: ['Class reminders', 'Task deadline alerts', 'Focus nudges'],
  },
  {
    icon: BarChart3,
    color: '#FF9B86',
    bg: '#fff7f5',
    title: 'Performance Dashboard',
    desc: "A bird's-eye view of your academic week — how much you focused, what you completed, and where you can grow next. Data you can actually act on.",
    bullets: ['Weekly bar charts', 'Completion rates', 'Streak analytics'],
  },
];

function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-[#fafbff]">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="inline-block bg-[#eef2ff] text-[#335cff] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-4">
            Built for your brain
          </span>
          <h2 className="text-[40px] md:text-[52px] text-[#0e121b] mb-4">
            Everything you need<br />to thrive academically
          </h2>
          <p className="text-[18px] text-[#717784] max-w-xl mx-auto">
            Six tools woven into one intuitive dashboard — each designed with ADHD research in mind.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.07}>
              <motion.div
                className="bg-white rounded-[20px] border border-[#e1e4ea] p-7 h-full flex flex-col gap-5 group hover:shadow-xl hover:border-transparent hover:-translate-y-1 transition-all duration-300"
                whileHover={{ scale: 1.01 }}
              >
                <div
                  className="w-12 h-12 rounded-[14px] flex items-center justify-center"
                  style={{ backgroundColor: f.bg }}
                >
                  <f.icon size={24} style={{ color: f.color }} />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#0e121b] mb-2">{f.title}</h3>
                  <p className="text-[14px] text-[#717784] leading-relaxed">{f.desc}</p>
                </div>
                <ul className="flex flex-col gap-2 mt-auto">
                  {f.bullets.map(b => (
                    <li key={b} className="flex items-center gap-2 text-[13px] text-[#525866]">
                      <CheckCircle size={14} style={{ color: f.color }} className="flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks({ onLogin }: { onLogin: () => void }) {
  const steps = [
    {
      num: '01',
      icon: GraduationCap,
      color: '#335cff',
      bg: '#eef2ff',
      title: 'Login with your Student Account',
      desc: 'Use your MIVA Open University student credentials to log into Focus Aid. Your courses and schedule are automatically synced.',
    },
    {
      num: '02',
      icon: Timer,
      color: '#8b5cf6',
      bg: '#f5f3ff',
      title: 'Start a Pomodoro focus session',
      desc: 'Pick a task, set your timer, and dive in. Focus Aid\'s ADHD-tuned intervals help you stay engaged without burning out.',
    },
    {
      num: '03',
      icon: Zap,
      color: '#f59e0b',
      bg: '#fffbeb',
      title: 'Earn XP and level up',
      desc: 'Complete tasks and sessions to earn XP, maintain streaks, and unlock badges. Every small win becomes visible progress.',
    },
    {
      num: '04',
      icon: BarChart3,
      color: '#10b981',
      bg: '#ecfdf5',
      title: 'Review your weekly insights',
      desc: 'Your dashboard tracks focus time, completion rates, and attendance — giving you data to celebrate and patterns to improve.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="inline-block bg-[#f5f3ff] text-[#8b5cf6] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-4">
            Simple by design
          </span>
          <h2 className="text-[40px] md:text-[52px] text-[#0e121b] mb-4">How Focus Aid works</h2>
          <p className="text-[18px] text-[#717784] max-w-xl mx-auto">
            From login to level-up in four intuitive steps — no steep learning curve, just clarity.
          </p>
        </FadeIn>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#eef2ff] via-[#e1e4ea] to-[#eef2ff]" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <FadeIn key={s.num} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center gap-5">
                  <div className="relative">
                    <div
                      className="w-[120px] h-[120px] rounded-full flex items-center justify-center border-4 border-white shadow-lg"
                      style={{ backgroundColor: s.bg }}
                    >
                      <s.icon size={40} style={{ color: s.color }} />
                    </div>
                    <div
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-black text-white shadow"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.num}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-[#0e121b] mb-2">{s.title}</h3>
                    <p className="text-[14px] text-[#717784] leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <FadeIn className="text-center mt-14" delay={0.2}>
          <motion.button
            onClick={onLogin}
            className="inline-flex items-center gap-2 h-14 px-8 bg-[#335cff] hover:bg-[#2648e8] text-white text-[16px] font-bold rounded-[14px] shadow-lg shadow-[#335cff]/25 transition-colors"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Login as a Student
            <ArrowRight size={18} />
          </motion.button>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: 'Amara Osei',
    role: 'BSc Computer Science · MIVA Open University',
    avatar: 'https://images.unsplash.com/photo-1674049406435-8e52f0375a22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc3R1ZGVudCUyMHNtaWxpbmclMjBsYXB0b3AlMjBzdWNjZXNzfGVufDF8fHx8MTc3NjE3MzM5NHww&ixlib=rb-4.1.0&q=80&w=200',
    quote: 'I\'ve tried five different productivity apps. Focus Aid is the only one that actually accounts for how my brain works. The Pomodoro timer with short breaks changed everything for me.',
    rating: 5,
    tag: 'ADHD Student',
  },
  {
    name: 'Kofi Mensah',
    role: 'LLB Law · MIVA Open University',
    avatar: 'https://images.unsplash.com/photo-1686628257529-c2712236d37e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc3R1ZGVudCUyMG1hbiUyMGNlbGVicmF0aW5nJTIwYWNoaWV2ZW1lbnQlMjBkaXBsb21hfGVufDF8fHx8MTc3NjE3MzM5OXww&ixlib=rb-4.1.0&q=80&w=200',
    quote: 'The XP system sounds silly until you\'re at midnight staying up to finish one more task just to keep your streak. It genuinely gamifies studying in a way that keeps me going.',
    rating: 5,
    tag: 'Streak Champion',
  },
  {
    name: 'Ngozi Eze',
    role: 'BSc Business Admin · MIVA Open University',
    avatar: 'https://images.unsplash.com/photo-1758270705518-b61b40527e76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBncm91cCUyMGRpc2N1c3Npb24lMjBsZWFybmluZ3xlbnwxfHx8fDE3NzYxNzMzOTl8MA&ixlib=rb-4.1.0&q=80&w=200',
    quote: 'Virtual university is hard because there\'s no structure. Focus Aid gave me the structure I needed without feeling like a rigid planner. It meets me where I am.',
    rating: 5,
    tag: 'Virtual Learner',
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-[#fafbff]">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="inline-block bg-[#fffbeb] text-[#f59e0b] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-4">
            Student voices
          </span>
          <h2 className="text-[40px] md:text-[52px] text-[#0e121b] mb-4">Real students, real results</h2>
          <p className="text-[18px] text-[#717784] max-w-xl mx-auto">
            From MIVA Open University — students who found their flow with Focus Aid.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <motion.div
                className="bg-white rounded-[20px] border border-[#e1e4ea] p-7 flex flex-col gap-5 h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-[#f59e0b] fill-[#f59e0b]" />
                  ))}
                </div>
                <p className="text-[15px] text-[#525866] leading-relaxed flex-1 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-[#f5f7fa]">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-bold text-[#0e121b]">{t.name}</p>
                    <p className="text-[12px] text-[#99a0ae] truncate">{t.role}</p>
                  </div>
                  <span className="flex-shrink-0 bg-[#eef2ff] text-[#335cff] text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    {t.tag}
                  </span>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── University Section ───────────────────────────────────────────────────────
const UNI_BENEFITS = [
  { icon: Brain, title: 'Support Neurodiverse Students', desc: 'Give students with ADHD and learning differences the structured digital tools they need to succeed without stigma.' },
  { icon: BarChart3, title: 'Institutional Dashboards', desc: 'Access anonymised engagement metrics — focus time, attendance, completion rates — to identify at-risk students early.' },
  { icon: Shield, title: 'Data Privacy First', desc: 'Student data is encrypted, anonymised for institutional reporting, and never sold. Built to meet global education data standards.' },
  { icon: HeartHandshake, title: 'Dedicated Onboarding', desc: 'Our team handles the full rollout — from student account creation to staff training and ongoing support.' },
  { icon: Zap, title: 'Rapid Integration', desc: 'Focus Aid integrates with existing student portals and LMS platforms. Your students access it through their normal login flow.' },
  { icon: Users, title: 'Scalable to Your Cohort', desc: 'Whether you have 200 or 20,000 students, Focus Aid scales with your institution without sacrificing personalisation.' },
];

function DemoModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', institution: '', email: '', role: '', size: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-[#0e121b]/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 bg-white rounded-[24px] shadow-2xl w-full max-w-lg p-8"
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ ease: EASE, duration: 0.3 }}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#f5f7fa] text-[#99a0ae] hover:text-[#0e121b] transition-colors"
            >
              <X size={18} />
            </button>

            {submitted ? (
              <motion.div
                className="flex flex-col items-center text-center gap-4 py-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ease: EASE }}
              >
                <div className="w-16 h-16 rounded-full bg-[#ecfdf5] flex items-center justify-center">
                  <CheckCircle size={32} className="text-[#10b981]" />
                </div>
                <h3 className="text-[22px] font-bold text-[#0e121b]">You're on the list!</h3>
                <p className="text-[15px] text-[#717784] max-w-sm">
                  Our university partnerships team will reach out within 1–2 business days to schedule your personalised demo.
                </p>
                <motion.button
                  onClick={onClose}
                  className="mt-2 h-11 px-7 bg-[#335cff] text-white text-[14px] font-semibold rounded-[10px]"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Close
                </motion.button>
              </motion.div>
            ) : (
              <>
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-[14px] bg-[#eef2ff] flex items-center justify-center mb-4">
                    <Building2 size={24} className="text-[#335cff]" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#0e121b] mb-1">Book a Demo</h3>
                  <p className="text-[14px] text-[#717784]">
                    See how Focus Aid can transform your students' academic outcomes. We'll walk you through the full platform.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[12px] font-semibold text-[#525866] mb-1 block">Full Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="Dr. Aisha Bello"
                        value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                        className="w-full h-10 border border-[#e1e4ea] rounded-[8px] px-3 text-[13px] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-[#525866] mb-1 block">Your Role *</label>
                      <input
                        required
                        type="text"
                        placeholder="Dean of Students"
                        value={form.role}
                        onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
                        className="w-full h-10 border border-[#e1e4ea] rounded-[8px] px-3 text-[13px] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#525866] mb-1 block">Institution *</label>
                    <input
                      required
                      type="text"
                      placeholder="University of Lagos"
                      value={form.institution}
                      onChange={e => setForm(p => ({ ...p, institution: e.target.value }))}
                      className="w-full h-10 border border-[#e1e4ea] rounded-[8px] px-3 text-[13px] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#525866] mb-1 block">Institutional Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="a.bello@unilag.edu.ng"
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      className="w-full h-10 border border-[#e1e4ea] rounded-[8px] px-3 text-[13px] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#525866] mb-1 block">Approx. student count</label>
                    <select
                      value={form.size}
                      onChange={e => setForm(p => ({ ...p, size: e.target.value }))}
                      className="w-full h-10 border border-[#e1e4ea] rounded-[8px] px-3 text-[13px] text-[#525866] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all bg-white"
                    >
                      <option value="">Select range</option>
                      <option>Under 500</option>
                      <option>500 – 2,000</option>
                      <option>2,000 – 10,000</option>
                      <option>10,000+</option>
                    </select>
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full h-12 bg-[#335cff] hover:bg-[#2648e8] text-white text-[15px] font-bold rounded-[10px] transition-colors mt-2"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Request My Demo →
                  </motion.button>
                  <p className="text-[11px] text-[#99a0ae] text-center">
                    We'll respond within 1–2 business days. No spam, ever.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Universities({ onDemo }: { onDemo: () => void }) {
  return (
    <section id="universities" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <FadeIn>
            <span className="inline-block bg-[#ecfdf5] text-[#10b981] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-5">
              For Institutions
            </span>
            <h2 className="text-[40px] md:text-[52px] text-[#0e121b] mb-5 leading-tight">
              Give your students<br />
              <span className="text-[#335cff]">an unfair advantage</span>
            </h2>
            <p className="text-[17px] text-[#717784] leading-relaxed mb-8 max-w-lg">
              Virtual universities face a unique challenge: students are isolated, self-paced,
              and often undiagnosed. Focus Aid bridges the gap between academic potential and
              academic performance — especially for neurodiverse learners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                onClick={onDemo}
                className="flex items-center justify-center gap-2 h-14 px-8 bg-[#335cff] hover:bg-[#2648e8] text-white text-[16px] font-bold rounded-[14px] shadow-lg shadow-[#335cff]/25 transition-colors"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Calendar size={18} />
                Book a Free Demo
              </motion.button>
              <motion.a
                href="mailto:partnerships@focusaid.app"
                className="flex items-center justify-center gap-2 h-14 px-8 bg-white hover:bg-[#f5f7fa] text-[#0e121b] text-[16px] font-semibold rounded-[14px] border border-[#e1e4ea] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Mail size={16} className="text-[#335cff]" />
                Email Partnerships
              </motion.a>
            </div>
            <p className="text-[13px] text-[#99a0ae] mt-4 flex items-center gap-1.5">
              <CheckCircle size={13} className="text-[#10b981]" />
              Currently partnered with MIVA Open University and growing
            </p>
          </FadeIn>

          {/* Image */}
          <FadeIn delay={0.15} className="relative">
            <div className="relative rounded-[24px] overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1758270705172-07b53627dfcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwbW9kZXJuJTIwc3R1ZGVudHMlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NjE3MzM5M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="University students collaborating"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#335cff]/20 to-transparent" />
            </div>
            {/* Floating stat */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-[16px] p-4 shadow-xl border border-[#e1e4ea] flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, ease: EASE }}
            >
              <div className="w-12 h-12 rounded-[12px] bg-[#eef2ff] flex items-center justify-center">
                <Building2 size={22} className="text-[#335cff]" />
              </div>
              <div>
                <p className="text-[22px] font-black text-[#0e121b]">12+</p>
                <p className="text-[12px] text-[#99a0ae]">Partner universities</p>
              </div>
            </motion.div>
            <motion.div
              className="absolute -top-4 -right-4 bg-[#335cff] rounded-[16px] p-4 shadow-xl flex items-center gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, ease: EASE }}
            >
              <div className="w-12 h-12 rounded-[12px] bg-white/20 flex items-center justify-center">
                <Users size={22} className="text-white" />
              </div>
              <div>
                <p className="text-[22px] font-black text-white">94%</p>
                <p className="text-[12px] text-[#c7d2fe]">Retention improvement</p>
              </div>
            </motion.div>
          </FadeIn>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {UNI_BENEFITS.map((b, i) => (
            <FadeIn key={b.title} delay={i * 0.08}>
              <div className="bg-[#fafbff] rounded-[16px] border border-[#e1e4ea] p-6 flex gap-4">
                <div className="w-10 h-10 rounded-[10px] bg-[#eef2ff] flex items-center justify-center flex-shrink-0">
                  <b.icon size={20} className="text-[#335cff]" />
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#0e121b] mb-1">{b.title}</h4>
                  <p className="text-[13px] text-[#717784] leading-relaxed">{b.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Testimonial from admin */}
        <FadeIn className="mt-12" delay={0.1}>
          <div className="bg-gradient-to-br from-[#335cff] to-[#6366f1] rounded-[24px] p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
              <MessageSquare size={48} className="text-white/30 flex-shrink-0 hidden md:block" />
              <div className="flex-1">
                <p className="text-[18px] leading-relaxed mb-6 text-white/90 italic">
                  "After partnering with Focus Aid, we saw a 31% improvement in course completion rates among students who had previously flagged attention difficulties.
                  The institutional dashboard alone made the investment worthwhile."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-[18px] font-black">
                    AM
                  </div>
                  <div>
                    <p className="font-bold text-white">Dr. Adaeze Madu</p>
                    <p className="text-[13px] text-[#c7d2fe]">Director of Student Affairs, MIVA Open University</p>
                  </div>
                </div>
              </div>
              <motion.button
                onClick={onDemo}
                className="flex-shrink-0 flex items-center gap-2 h-12 px-6 bg-white text-[#335cff] text-[14px] font-bold rounded-[12px] transition-colors hover:bg-[#f5f7fa] whitespace-nowrap"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Book a Demo
                <ExternalLink size={14} />
              </motion.button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTA({ onLogin }: { onLogin: () => void }) {
  return (
    <section className="py-24 px-6 bg-[#0e121b] overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-0 w-96 h-96 rounded-full bg-[#335cff]/20 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 w-96 h-96 rounded-full bg-[#FF9B86]/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <FadeIn>
          <div className="w-16 h-16 rounded-[18px] bg-[#335cff] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#335cff]/40">
            <Brain size={32} className="text-white" />
          </div>
          <h2 className="text-[40px] md:text-[56px] text-white mb-5 leading-tight">
            Ready to focus<br />like never before?
          </h2>
          <p className="text-[18px] text-[#717784] mb-10 max-w-lg mx-auto">
            Join thousands of students who have discovered that the right tools make all the difference — especially for ADHD minds.
          </p>
          <motion.button
            onClick={onLogin}
            className="inline-flex items-center gap-3 h-16 px-10 bg-[#335cff] hover:bg-[#2648e8] text-white text-[18px] font-bold rounded-[16px] shadow-2xl shadow-[#335cff]/40 transition-colors"
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            Login as a Student
            <ArrowRight size={20} />
          </motion.button>
          <p className="text-[13px] text-[#525866] mt-5 flex items-center justify-center gap-2">
            <CheckCircle size={13} className="text-[#10b981]" />
            Free for MIVA Open University students · No credit card required
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ onLogin, onDemo }: { onLogin: () => void; onDemo: () => void }) {
  return (
    <footer className="bg-[#0e121b] border-t border-white/5 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <FocusLogo size="sm" showText={true} />
            <p className="text-[14px] text-[#525866] mt-3 max-w-sm leading-relaxed">
              The academic productivity platform built for students who think differently.
              Designed with ADHD research, built for virtual university success.
            </p>
          </div>
          <div>
            <h4 className="text-[13px] font-semibold text-[#717784] uppercase tracking-wider mb-4">Product</h4>
            <ul className="flex flex-col gap-3">
              {['Features', 'How It Works', 'Rewards System', 'Course Tracking'].map(l => (
                <li key={l}><a href="#" className="text-[14px] text-[#525866] hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[13px] font-semibold text-[#717784] uppercase tracking-wider mb-4">Universities</h4>
            <ul className="flex flex-col gap-3">
              <li><button onClick={onDemo} className="text-[14px] text-[#525866] hover:text-white transition-colors">Book a Demo</button></li>
              <li><a href="mailto:partnerships@focusaid.app" className="text-[14px] text-[#525866] hover:text-white transition-colors">Partnerships</a></li>
              <li><button onClick={onLogin} className="text-[14px] text-[#335cff] hover:text-[#6b8fff] transition-colors font-medium">Login as a Student →</button></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-[#525866]">© {new Date().getFullYear()} Focus Aid. Built for MIVA Open University students.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map(l => (
              <a key={l} href="#" className="text-[13px] text-[#525866] hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export function LandingPage() {
  const navigate = useNavigate();
  const [demoOpen, setDemoOpen] = useState(false);

  const goToLogin = () => navigate('/login');

  return (
    <div className="min-h-screen bg-white text-[#0e121b] overflow-x-hidden">
      <Navbar onLogin={goToLogin} />
      <Hero onLogin={goToLogin} />
      <StatsStrip />
      <Features />
      <HowItWorks onLogin={goToLogin} />
      <Testimonials />
      <Universities onDemo={() => setDemoOpen(true)} />
      <FinalCTA onLogin={goToLogin} />
      <Footer onLogin={goToLogin} onDemo={() => setDemoOpen(true)} />
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}