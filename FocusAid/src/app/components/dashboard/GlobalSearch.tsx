import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  Search, X, ArrowRight, BookOpen, CheckSquare,
  Award, Zap, Clock, LayoutDashboard, Settings, Trophy, Hash,
  ChevronRight, Command
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';

// ─── Types ───────────────────────────────────────────────────────────────────

type ResultKind = 'course' | 'task' | 'badge' | 'action';

interface SearchResult {
  id: string;
  kind: ResultKind;
  title: string;
  subtitle?: string;
  meta?: string;
  color?: string;
  bgColor?: string;
  emoji?: string;
  action: () => void;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function highlight(text: string, query: string) {
  if (!query.trim()) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-[#dce8ff] text-[#335cff] rounded-[2px] px-[1px] not-italic font-semibold">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

const KIND_ORDER: ResultKind[] = ['action', 'course', 'task', 'badge'];

const KIND_LABELS: Record<ResultKind, string> = {
  action: 'Quick Actions',
  course: 'Courses',
  task: 'Tasks',
  badge: 'Badges',
};

const KIND_ICONS: Record<ResultKind, React.ReactNode> = {
  action: <Zap size={12} />,
  course: <BookOpen size={12} />,
  task: <CheckSquare size={12} />,
  badge: <Award size={12} />,
};

// ─── Main component ───────────────────────────────────────────────────────────

export function GlobalSearch() {
  const { courses, tasks, badges } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('focusaid_recent_searches') || '[]'); }
    catch { return []; }
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // ── Quick Actions ────────────────────────────────────────────────────────
  const quickActions: SearchResult[] = useMemo(() => [
    {
      id: 'qa-overview', kind: 'action', title: 'Go to Overview',
      subtitle: 'Focus time, tasks & Pomodoro timer',
      emoji: '⚡️',
      action: () => { navigate('/dashboard/overview'); close(); },
    },
    {
      id: 'qa-courses', kind: 'action', title: 'Go to Courses',
      subtitle: 'View all enrolled courses',
      emoji: '📚',
      action: () => { navigate('/dashboard/courses'); close(); },
    },
    {
      id: 'qa-rewards', kind: 'action', title: 'Go to Rewards',
      subtitle: 'XP, levels, badges & streaks',
      emoji: '🏆',
      action: () => { navigate('/dashboard/rewards'); close(); },
    },
    {
      id: 'qa-settings', kind: 'action', title: 'Go to Settings',
      subtitle: 'Profile, timer & notifications',
      emoji: '⚙️',
      action: () => { navigate('/dashboard/settings'); close(); },
    },
  ], [navigate]);

  // ── Build results from query ─────────────────────────────────────────────
  const results: SearchResult[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const out: SearchResult[] = [];

    // Quick actions
    quickActions.forEach(a => {
      if (
        a.title.toLowerCase().includes(q) ||
        (a.subtitle && a.subtitle.toLowerCase().includes(q))
      ) out.push(a);
    });

    // Courses
    courses.forEach(c => {
      if (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      ) {
        out.push({
          id: `course-${c.id}`,
          kind: 'course',
          title: c.title,
          subtitle: c.instructor,
          meta: c.code,
          color: c.color,
          bgColor: c.bgColor,
          action: () => { navigate('/dashboard/courses'); close(); },
        });
      }
    });

    // Tasks
    tasks.forEach(t => {
      if (
        t.title.toLowerCase().includes(q) ||
        t.courseTag.toLowerCase().includes(q)
      ) {
        out.push({
          id: `task-${t.id}`,
          kind: 'task',
          title: t.title,
          subtitle: t.courseTag,
          meta: t.completed ? 'Completed' : t.inFocus ? 'In Focus' : 'Pending',
          action: () => { navigate('/dashboard/overview'); close(); },
        });
      }
    });

    // Badges
    badges.forEach(b => {
      if (
        b.name.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.requirement.toLowerCase().includes(q)
      ) {
        out.push({
          id: `badge-${b.id}`,
          kind: 'badge',
          title: b.name,
          subtitle: b.description,
          meta: b.earned ? 'Earned' : `+${b.xpReward} XP`,
          emoji: b.icon,
          action: () => { navigate('/dashboard/rewards'); close(); },
        });
      }
    });

    return out;
  }, [query, courses, tasks, badges, quickActions, navigate]);

  // Group results by kind in defined order
  const grouped = useMemo(() => {
    const map: Partial<Record<ResultKind, SearchResult[]>> = {};
    results.forEach(r => {
      if (!map[r.kind]) map[r.kind] = [];
      map[r.kind]!.push(r);
    });
    return KIND_ORDER.filter(k => map[k] && map[k]!.length > 0).map(k => ({
      kind: k,
      items: map[k]!,
    }));
  }, [results]);

  // Flat list for keyboard nav
  const flatResults = useMemo(() => grouped.flatMap(g => g.items), [grouped]);

  // ── Handlers ────────────────────────────────────────────────────────────
  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIdx(-1);
    inputRef.current?.blur();
  }, []);

  const saveRecent = useCallback((q: string) => {
    if (!q.trim()) return;
    setRecentSearches(prev => {
      const updated = [q, ...prev.filter(s => s !== q)].slice(0, 5);
      localStorage.setItem('focusaid_recent_searches', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handleSelect = useCallback((result: SearchResult) => {
    saveRecent(query || result.title);
    result.action();
  }, [query, saveRecent]);

  const handleRecentSelect = useCallback((term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  }, []);

  const clearRecent = useCallback(() => {
    setRecentSearches([]);
    localStorage.removeItem('focusaid_recent_searches');
  }, []);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'Escape') { close(); return; }
    if (flatResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(prev => (prev + 1) % flatResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(prev => (prev - 1 + flatResults.length) % flatResults.length);
    } else if (e.key === 'Enter' && activeIdx >= 0) {
      e.preventDefault();
      handleSelect(flatResults[activeIdx]);
    }
  }, [open, flatResults, activeIdx, close, handleSelect]);

  // Scroll active item into view
  useEffect(() => {
    if (activeIdx >= 0 && itemRefs.current[activeIdx]) {
      itemRefs.current[activeIdx]!.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIdx]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        panelRef.current && !panelRef.current.contains(e.target as Node) &&
        inputRef.current && !inputRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setActiveIdx(-1);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Global keyboard shortcut Cmd/Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const showPanel = open;
  const showEmpty = open && !query.trim();
  const showResults = open && query.trim().length > 0;
  const noResults = showResults && results.length === 0;

  return (
    <div className="relative flex-1 max-w-[320px]">
      {/* Input */}
      <div
        className={`relative flex items-center transition-all ${
          open ? 'ring-2 ring-[#335cff]/20 rounded-full' : ''
        }`}
      >
        <Search
          size={14}
          className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors pointer-events-none ${
            open ? 'text-[#335cff]' : 'text-[#99a0ae]'
          }`}
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); setActiveIdx(-1); }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search courses, tasks, badges…"
          autoComplete="off"
          spellCheck={false}
          className={`w-full h-9 bg-[#f5f7fa] rounded-full border pl-9 pr-16 text-[13px] text-[#0e121b] placeholder-[#99a0ae] focus:outline-none transition-colors ${
            open
              ? 'border-[#335cff] bg-white'
              : 'border-[#e1e4ea] hover:border-[#c9cdd4]'
          }`}
        />
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {query && (
            <button
              onMouseDown={e => { e.preventDefault(); setQuery(''); setActiveIdx(-1); }}
              className="w-4 h-4 rounded-full bg-[#e1e4ea] flex items-center justify-center hover:bg-[#c9cdd4] transition-colors"
            >
              <X size={9} className="text-[#717784]" />
            </button>
          )}
          {!open && (
            <kbd className="hidden md:flex items-center gap-0.5 px-1 py-0.5 bg-[#e9eaec] border border-[#d5d7db] rounded text-[10px] text-[#717784] font-mono select-none">
              <Command size={8} />K
            </kbd>
          )}
        </div>
      </div>

      {/* Panel */}
      {showPanel && (
        <div
          ref={panelRef}
          className="absolute top-[calc(100%+8px)] left-0 w-[420px] max-h-[480px] bg-white rounded-[16px] border border-[#e1e4ea] shadow-xl shadow-black/8 z-50 flex flex-col overflow-hidden"
          style={{ minWidth: '100%' }}
        >
          {/* ── Empty state: recent + quick actions ── */}
          {showEmpty && (
            <div className="flex flex-col overflow-y-auto">
              {/* Recent searches */}
              {recentSearches.length > 0 && (
                <section className="px-3 pt-3 pb-1">
                  <div className="flex items-center justify-between px-1 mb-1">
                    <span className="text-[11px] font-semibold text-[#99a0ae] uppercase tracking-wide">
                      Recent
                    </span>
                    <button
                      onMouseDown={e => { e.preventDefault(); clearRecent(); }}
                      className="text-[11px] text-[#99a0ae] hover:text-[#335cff] transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  {recentSearches.map(term => (
                    <button
                      key={term}
                      onMouseDown={e => { e.preventDefault(); handleRecentSelect(term); }}
                      className="w-full flex items-center gap-2.5 px-2 py-2 rounded-[10px] hover:bg-[#f5f7fa] transition-colors text-left group"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#f5f7fa] flex items-center justify-center flex-shrink-0 group-hover:bg-[#e9eaec]">
                        <Clock size={11} className="text-[#99a0ae]" />
                      </span>
                      <span className="text-[13px] text-[#525866] flex-1 truncate">{term}</span>
                      <ArrowRight size={11} className="text-[#c9cdd4] group-hover:text-[#717784] transition-colors flex-shrink-0" />
                    </button>
                  ))}
                </section>
              )}

              {/* Quick actions */}
              <section className="px-3 pb-3 pt-2">
                <div className="px-1 mb-1">
                  <span className="text-[11px] font-semibold text-[#99a0ae] uppercase tracking-wide">
                    Quick Actions
                  </span>
                </div>
                {quickActions.map(a => (
                  <button
                    key={a.id}
                    onMouseDown={e => { e.preventDefault(); handleSelect(a); }}
                    className="w-full flex items-center gap-2.5 px-2 py-2 rounded-[10px] hover:bg-[#f5f7fa] transition-colors text-left group"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#f0f4ff] flex items-center justify-center flex-shrink-0 text-[14px]">
                      {a.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] text-[#0e121b] font-medium">{a.title}</p>
                      {a.subtitle && (
                        <p className="text-[11px] text-[#99a0ae] truncate">{a.subtitle}</p>
                      )}
                    </div>
                    <ChevronRight size={12} className="text-[#c9cdd4] group-hover:text-[#335cff] flex-shrink-0 transition-colors" />
                  </button>
                ))}
              </section>

              {/* Footer hint */}
              <div className="border-t border-[#f5f7fa] px-4 py-2.5 flex items-center gap-3">
                <span className="text-[11px] text-[#c9cdd4]">
                  Type to search across all your courses, tasks and badges
                </span>
              </div>
            </div>
          )}

          {/* ── No results ── */}
          {noResults && (
            <div className="flex flex-col items-center justify-center py-10 px-6 gap-3">
              <div className="w-10 h-10 rounded-full bg-[#f5f7fa] flex items-center justify-center">
                <Search size={18} className="text-[#c9cdd4]" />
              </div>
              <p className="text-[14px] font-medium text-[#525866] text-center">
                No results for "<span className="text-[#0e121b]">{query}</span>"
              </p>
              <p className="text-[12px] text-[#99a0ae] text-center">
                Try searching by course code, task name, or badge
              </p>
            </div>
          )}

          {/* ── Results ── */}
          {showResults && !noResults && (
            <>
              <div className="overflow-y-auto flex-1 px-3 py-3 flex flex-col gap-3">
                {grouped.map(group => {
                  const startIdx = flatResults.indexOf(group.items[0]);
                  return (
                    <section key={group.kind}>
                      {/* Section header */}
                      <div className="flex items-center gap-1.5 px-1 mb-1.5">
                        <span className="text-[#99a0ae]">{KIND_ICONS[group.kind]}</span>
                        <span className="text-[11px] font-semibold text-[#99a0ae] uppercase tracking-wide">
                          {KIND_LABELS[group.kind]}
                        </span>
                        <span className="ml-auto text-[11px] text-[#c9cdd4]">
                          {group.items.length}
                        </span>
                      </div>

                      {/* Items */}
                      {group.items.map((result, localIdx) => {
                        const globalIdx = startIdx + localIdx;
                        const isActive = activeIdx === globalIdx;

                        return (
                          <button
                            key={result.id}
                            ref={el => { itemRefs.current[globalIdx] = el; }}
                            onMouseDown={e => { e.preventDefault(); handleSelect(result); }}
                            onMouseEnter={() => setActiveIdx(globalIdx)}
                            className={`w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-[10px] transition-colors text-left ${
                              isActive ? 'bg-[#f0f4ff]' : 'hover:bg-[#f5f7fa]'
                            }`}
                          >
                            {/* Icon / Avatar */}
                            <ResultIcon result={result} />

                            {/* Text */}
                            <div className="flex-1 min-w-0">
                              <p className={`text-[13px] font-medium truncate ${isActive ? 'text-[#335cff]' : 'text-[#0e121b]'}`}>
                                {highlight(result.title, query)}
                              </p>
                              {result.subtitle && (
                                <p className="text-[11px] text-[#99a0ae] truncate">
                                  {highlight(result.subtitle, query)}
                                </p>
                              )}
                            </div>

                            {/* Meta badge */}
                            {result.meta && (
                              <MetaBadge kind={result.kind} meta={result.meta} />
                            )}

                            <ChevronRight
                              size={12}
                              className={`flex-shrink-0 transition-colors ${
                                isActive ? 'text-[#335cff]' : 'text-[#c9cdd4]'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </section>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="border-t border-[#f5f7fa] px-4 py-2.5 flex items-center gap-4">
                <span className="flex items-center gap-1 text-[11px] text-[#c9cdd4]">
                  <kbd className="px-1 py-0.5 bg-[#f5f7fa] border border-[#e1e4ea] rounded text-[10px] font-mono">↑↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1 text-[11px] text-[#c9cdd4]">
                  <kbd className="px-1 py-0.5 bg-[#f5f7fa] border border-[#e1e4ea] rounded text-[10px] font-mono">↵</kbd>
                  open
                </span>
                <span className="flex items-center gap-1 text-[11px] text-[#c9cdd4]">
                  <kbd className="px-1 py-0.5 bg-[#f5f7fa] border border-[#e1e4ea] rounded text-[10px] font-mono">Esc</kbd>
                  close
                </span>
                <span className="ml-auto text-[11px] text-[#99a0ae]">
                  {results.length} result{results.length !== 1 ? 's' : ''}
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ResultIcon({ result }: { result: SearchResult }) {
  if (result.kind === 'badge' && result.emoji) {
    return (
      <span className="w-8 h-8 rounded-[8px] bg-[#fef9ee] border border-[#fde68a] flex items-center justify-center text-[16px] flex-shrink-0">
        {result.emoji}
      </span>
    );
  }
  if (result.kind === 'action' && result.emoji) {
    return (
      <span className="w-8 h-8 rounded-[8px] bg-[#f0f4ff] flex items-center justify-center text-[15px] flex-shrink-0">
        {result.emoji}
      </span>
    );
  }
  if (result.kind === 'course' && result.color && result.bgColor && result.meta) {
    return (
      <span
        className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[11px] font-bold flex-shrink-0"
        style={{ backgroundColor: result.bgColor, color: result.color }}
      >
        {result.meta.split(' ')[0]}
      </span>
    );
  }
  if (result.kind === 'task') {
    return (
      <span className="w-8 h-8 rounded-[8px] bg-[#f5f7fa] border border-[#e1e4ea] flex items-center justify-center flex-shrink-0">
        <CheckSquare size={14} className="text-[#717784]" />
      </span>
    );
  }
  return (
    <span className="w-8 h-8 rounded-[8px] bg-[#f5f7fa] border border-[#e1e4ea] flex items-center justify-center flex-shrink-0">
      <Hash size={13} className="text-[#717784]" />
    </span>
  );
}

function MetaBadge({ kind, meta }: { kind: ResultKind; meta: string }) {
  const styles: Record<string, string> = {
    Completed: 'bg-[#dcfce7] text-[#16a34a]',
    'In Focus': 'bg-[#dce8ff] text-[#335cff]',
    Pending: 'bg-[#f5f7fa] text-[#717784]',
    Earned: 'bg-[#fef9c3] text-[#a16207]',
  };

  if (kind === 'task') {
    return (
      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full whitespace-nowrap ${styles[meta] ?? 'bg-[#f5f7fa] text-[#717784]'}`}>
        {meta}
      </span>
    );
  }
  if (kind === 'badge') {
    const isEarned = meta === 'Earned';
    return (
      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full whitespace-nowrap ${
        isEarned ? 'bg-[#fef9c3] text-[#a16207]' : 'bg-[#f0f4ff] text-[#335cff]'
      }`}>
        {meta}
      </span>
    );
  }
  if (kind === 'course') {
    return (
      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#f5f7fa] text-[#717784] whitespace-nowrap">
        {meta}
      </span>
    );
  }
  return null;
}
