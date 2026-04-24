import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, BookOpen, Users, Star, PlayCircle, FileText,
  ChevronRight, CheckCircle2, Circle, Calendar, Award,
  Radio, Video,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COURSE_CONTENT } from '../../data/courseData';
import type { WeeklyClass, Assessment, LiveClass } from '../../data/courseData';

// ─── Tiny helpers ─────────────────────────────────────────────────────────────

function TypeBadge({ type }: { type: 'video' | 'pdf' }) {
  if (type === 'video') {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] bg-[#dbeafe] text-[#1d4ed8] text-[10px] font-bold tracking-wide uppercase select-none">
        <Video size={8} />
        Video
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] bg-[#fff7ed] text-[#c2410c] text-[10px] font-bold tracking-wide uppercase select-none">
      <FileText size={8} />
      PDF
    </span>
  );
}

// ─── Curriculum rows ──────────────────────────────────────────────────────────

function WeeklyClassRow({
  wc,
  courseColor,
  onClick,
  index,
}: {
  wc: WeeklyClass;
  courseColor: string;
  onClick: () => void;
  index: number;
}) {
  return (
    <motion.button
      onClick={onClick}
      className="w-full flex items-center gap-4 px-6 py-3.5 hover:bg-[#f9fafb] transition-colors text-left group border-b border-[#f5f7fa] last:border-0"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ x: 3 }}
    >
      {/* Completion indicator */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
          wc.completed ? 'bg-[#dcfce7]' : 'border-2 border-[#e1e4ea] bg-white'
        }`}
      >
        {wc.completed ? (
          <CheckCircle2 size={16} className="text-[#16a34a]" />
        ) : (
          <span className="text-[11px] text-[#99a0ae] font-semibold leading-none">
            {wc.week.toString().padStart(2, '0')}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[10px] font-semibold text-[#b0b7c3] uppercase tracking-wider">
            Week {wc.week.toString().padStart(2, '0')}
          </span>
          <TypeBadge type={wc.type} />
        </div>
        <p
          className={`text-[14px] font-medium leading-snug truncate ${
            wc.completed ? 'text-[#717784]' : 'text-[#0e121b]'
          }`}
        >
          {wc.title}
        </p>
        <p className="text-[12px] text-[#99a0ae] mt-0.5">
          {wc.type === 'video' ? (
            <span className="flex items-center gap-1">
              <PlayCircle size={11} /> {wc.duration}
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <FileText size={11} /> {wc.pages} pages
            </span>
          )}
        </p>
      </div>

      {/* Arrow */}
      <ChevronRight
        size={15}
        className="text-[#d1d5db] group-hover:text-[#335cff] transition-colors flex-shrink-0"
      />
    </motion.button>
  );
}

function AssessmentMilestoneRow({
  assessment,
  onClick,
}: {
  assessment: Assessment;
  onClick: () => void;
}) {
  const isEnd = assessment.type === 'end-of-semester';

  return (
    <div className={`px-6 py-4 ${isEnd ? 'bg-[#fffbeb]' : 'bg-[#f5f7ff]'} border-b border-[#f5f7fa] last:border-0`}>
      {/* Divider label */}
      <div className="flex items-center gap-3 mb-3">
        <div className="h-px flex-1 bg-[#e1e4ea]" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#99a0ae] whitespace-nowrap">
          {isEnd ? '🏆 End-of-Semester Assessment' : '🎯 Mid-Semester Assessment'}
        </span>
        <div className="h-px flex-1 bg-[#e1e4ea]" />
      </div>

      <motion.button
        onClick={onClick}
        className="w-full flex items-center gap-4 p-4 bg-white rounded-[12px] border border-[#e1e4ea] hover:border-[#335cff] hover:shadow-sm transition-all text-left group"
        whileHover={{ scale: 1.005 }}
        whileTap={{ scale: 0.997 }}
      >
        <div
          className={`w-11 h-11 rounded-[10px] flex items-center justify-center flex-shrink-0 text-xl ${
            isEnd ? 'bg-[#fef3c7]' : 'bg-[#ede9fe]'
          }`}
        >
          {isEnd ? '🏆' : '🎯'}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-semibold text-[#0e121b] leading-tight">
            {assessment.title}
          </p>
          <div className="flex items-center flex-wrap gap-x-3 gap-y-0.5 mt-1">
            <span className="text-[12px] text-[#717784]">📅 {assessment.dueDate}</span>
            <span className="text-[12px] text-[#717784]">⏱ {assessment.duration} min</span>
            {assessment.questions > 0 && (
              <span className="text-[12px] text-[#717784]">
                ❓ {assessment.questions} questions
              </span>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 flex flex-col items-end gap-1">
          {assessment.completed ? (
            <>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#16a34a] text-[11px] font-semibold">
                ✓ Completed
              </span>
              {assessment.score !== undefined && (
                <span className="text-[14px] font-bold text-[#0e121b]">
                  {assessment.score}%
                </span>
              )}
            </>
          ) : (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#335cff] text-white text-[12px] font-semibold group-hover:bg-[#2449e0] transition-colors">
              Start Test
            </span>
          )}
        </div>
      </motion.button>
    </div>
  );
}

// ─── Sidebar: live class card ─────────────────────────────────────────────────

function LiveClassCard({
  liveClass,
  courseColor,
}: {
  liveClass: LiveClass;
  courseColor: string;
}) {
  const styles = {
    upcoming: { bg: '#eff6ff', text: '#2563eb' },
    completed: { bg: '#f0fdf4', text: '#16a34a' },
    live: { bg: '#fef2f2', text: '#dc2626' },
  } as const;
  const s = styles[liveClass.status];

  return (
    <div className="flex flex-col gap-2 p-3 rounded-[10px] bg-[#f9fafb] border border-[#f0f2f5]">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] font-semibold text-[#0e121b] leading-tight">
          {liveClass.title}
        </p>
        <span
          className="flex items-center gap-1 px-2 py-0.5 rounded-full flex-shrink-0 text-[10px] font-semibold whitespace-nowrap"
          style={{ backgroundColor: s.bg, color: s.text }}
        >
          {liveClass.status === 'live' && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626] animate-pulse" />
          )}
          {liveClass.status === 'live'
            ? 'Live Now'
            : liveClass.status === 'upcoming'
            ? 'Upcoming'
            : 'Completed'}
        </span>
      </div>

      <p className="text-[11px] text-[#99a0ae]">
        {liveClass.date} · {liveClass.time} · {liveClass.duration} min
      </p>

      <p className="text-[11px] text-[#717784] leading-snug">{liveClass.topic}</p>

      {liveClass.status === 'upcoming' && (
        <motion.button
          className="w-full py-2 rounded-[8px] text-[12px] font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: courseColor }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          Join Session
        </motion.button>
      )}
      {liveClass.status === 'completed' && liveClass.recordingAvailable && (
        <button className="w-full py-2 rounded-[8px] text-[12px] font-semibold border border-[#e1e4ea] text-[#717784] hover:border-[#335cff] hover:text-[#335cff] transition-colors">
          Watch Recording
        </button>
      )}
      {liveClass.status === 'completed' && !liveClass.recordingAvailable && (
        <span className="text-[11px] text-[#99a0ae] text-center">No recording available</span>
      )}
    </div>
  );
}

// ─── Modals ───────────────────────────────────────────────────────────────────

function VideoPlayerMock({ color }: { color: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="mx-6 mt-4 rounded-[12px] overflow-hidden relative select-none"
      style={{
        height: 196,
        background: `linear-gradient(135deg, ${color}33 0%, ${color}66 100%)`,
      }}
    >
      <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20" style={{ backgroundColor: color }} />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-10" style={{ backgroundColor: color }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.button
          onClick={() => setPlaying(p => !p)}
          className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {playing ? (
              <motion.div
                key="pause"
                className="flex gap-1.5 items-center"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15 }}
              >
                <div className="w-1.5 h-6 bg-[#374151] rounded-sm" />
                <div className="w-1.5 h-6 bg-[#374151] rounded-sm" />
              </motion.div>
            ) : (
              <motion.div
                key="play"
                className="ml-1"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15 }}
                style={{
                  width: 0,
                  height: 0,
                  borderTop: '10px solid transparent',
                  borderBottom: '10px solid transparent',
                  borderLeft: '18px solid #374151',
                }}
              />
            )}
          </AnimatePresence>
        </motion.button>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 px-4 pb-3 pt-6"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 100%)' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-300"
              style={{ width: playing ? '18%' : '0%' }}
            />
          </div>
          <span className="text-white text-[11px] font-medium opacity-80">
            {playing ? '0:18' : '0:00'}
          </span>
        </div>
      </div>
    </div>
  );
}

function PDFViewerMock({ title, color }: { title: string; color: string }) {
  return (
    <div
      className="mx-6 mt-4 rounded-[12px] overflow-hidden border border-[#e1e4ea]"
      style={{ height: 196 }}
    >
      <div className="h-8 bg-[#f0f2f5] flex items-center px-3 gap-2 border-b border-[#e1e4ea]">
        <div className="flex gap-1.5">
          {['#ff5f56', '#ffbd2e', '#27c93f'].map(c => (
            <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
          ))}
        </div>
        <FileText size={12} className="text-[#99a0ae] ml-1" />
        <span className="text-[11px] text-[#717784] truncate">{title}.pdf</span>
      </div>
      <div className="p-4 bg-white flex flex-col gap-2.5">
        <div className="h-1.5 bg-[#e1e4ea] rounded-full w-3/4" />
        <div className="h-1.5 bg-[#e1e4ea] rounded-full" />
        <div className="h-1.5 bg-[#e1e4ea] rounded-full w-5/6" />
        <div className="h-6 rounded-[4px] mt-1 opacity-60" style={{ backgroundColor: color + '33' }} />
        <div className="h-1.5 bg-[#e1e4ea] rounded-full w-4/5" />
        <div className="h-1.5 bg-[#e1e4ea] rounded-full w-2/3" />
        <div className="h-1.5 bg-[#e1e4ea] rounded-full" />
      </div>
    </div>
  );
}

type ModalState =
  | { kind: 'class'; data: WeeklyClass }
  | { kind: 'assessment'; data: Assessment }
  | null;

function ContentModal({
  modal,
  courseColor,
  onClose,
}: {
  modal: NonNullable<ModalState>;
  courseColor: string;
  onClose: () => void;
}) {
  if (modal.kind === 'class') {
    const wc = modal.data;
    const isVideo = wc.type === 'video';

    return (
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-[20px] w-full max-w-lg overflow-hidden shadow-2xl"
          initial={{ opacity: 0, scale: 0.93, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 24 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#f5f7fa]">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#99a0ae]">
                Week {wc.week.toString().padStart(2, '0')}
              </span>
              <span className="text-[#e1e4ea]">·</span>
              <TypeBadge type={wc.type} />
            </div>
            <motion.button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#f5f7fa] flex items-center justify-center hover:bg-[#e1e4ea] transition-colors text-[#717784] text-lg leading-none"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              ×
            </motion.button>
          </div>

          {isVideo ? (
            <VideoPlayerMock color={courseColor} />
          ) : (
            <PDFViewerMock title={wc.title} color={courseColor} />
          )}

          <div className="px-6 pt-4 pb-6">
            <h2 className="text-[18px] font-bold text-[#0e121b] leading-snug">{wc.title}</h2>
            <p className="text-[13px] text-[#717784] leading-relaxed mt-2">{wc.description}</p>

            <div className="flex items-center gap-4 mt-4 text-[12px] text-[#99a0ae]">
              {isVideo ? (
                <span className="flex items-center gap-1.5">
                  <PlayCircle size={13} /> {wc.duration}
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <FileText size={13} /> {wc.pages} pages
                </span>
              )}
              {wc.completed ? (
                <span className="flex items-center gap-1.5 text-[#16a34a]">
                  <CheckCircle2 size={13} /> Completed
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Circle size={13} /> Not started
                </span>
              )}
            </div>

            <motion.button
              className="w-full mt-5 py-3 rounded-[12px] text-[14px] font-semibold text-white hover:opacity-90 transition-opacity"
              style={{ backgroundColor: courseColor }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              {isVideo ? '▶  Watch Video' : '📄  Open PDF'}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  // Assessment modal
  const a = modal.data;
  const isEnd = a.type === 'end-of-semester';

  return (
    <motion.div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-[20px] w-full max-w-lg overflow-hidden shadow-2xl"
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 24 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={e => e.stopPropagation()}
      >
        <div className="h-1.5" style={{ backgroundColor: isEnd ? '#D97706' : '#335cff' }} />
        <div className="p-6">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-[12px] flex items-center justify-center text-2xl flex-shrink-0 ${
                  isEnd ? 'bg-[#fef3c7]' : 'bg-[#ede9fe]'
                }`}
              >
                {isEnd ? '🏆' : '🎯'}
              </div>
              <div>
                <p
                  className={`text-[11px] font-bold uppercase tracking-wide mb-0.5 ${
                    isEnd ? 'text-[#D97706]' : 'text-[#335cff]'
                  }`}
                >
                  {isEnd ? 'End-of-Semester Assessment' : 'Mid-Semester Assessment'}
                </p>
                <h2 className="text-[17px] font-bold text-[#0e121b] leading-tight">{a.title}</h2>
              </div>
            </div>
            <motion.button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#f5f7fa] flex items-center justify-center hover:bg-[#e1e4ea] transition-colors text-[#717784] text-lg leading-none flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              ×
            </motion.button>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { icon: '📅', label: 'Due Date', value: a.dueDate },
              { icon: '⏱', label: 'Duration', value: `${a.duration} min` },
              { icon: '❓', label: 'Format', value: a.questions > 0 ? `${a.questions} Qs` : 'Viva' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                className="bg-[#f9fafb] rounded-[10px] p-3 text-center"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
              >
                <p className="text-xl mb-1">{s.icon}</p>
                <p className="text-[13px] font-semibold text-[#0e121b]">{s.value}</p>
                <p className="text-[10px] text-[#99a0ae]">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {a.completed && a.score !== undefined ? (
            <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-[12px] p-4 flex items-center justify-between mb-5">
              <div>
                <p className="text-[14px] font-semibold text-[#16a34a]">Assessment Completed</p>
                <p className="text-[12px] text-[#717784] mt-0.5">Submitted and graded</p>
              </div>
              <div className="text-right">
                <p className="text-[32px] font-bold text-[#16a34a] leading-tight">{a.score}%</p>
                <p className="text-[11px] text-[#717784]">Your score</p>
              </div>
            </div>
          ) : a.completed ? (
            <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-[12px] p-4 mb-5">
              <p className="text-[14px] font-semibold text-[#16a34a]">Assessment Submitted</p>
              <p className="text-[12px] text-[#717784] mt-0.5">Awaiting result from the faculty.</p>
            </div>
          ) : (
            <div className="bg-[#f9fafb] border border-[#e1e4ea] rounded-[12px] p-4 mb-5">
              <p className="text-[14px] font-semibold text-[#0e121b]">Not yet attempted</p>
              <p className="text-[12px] text-[#717784] mt-1 leading-relaxed">
                Ensure you have reviewed all weekly topics before starting this assessment. Once
                started, the timer cannot be paused.
              </p>
            </div>
          )}

          <motion.button
            className={`w-full py-3 rounded-[12px] text-[14px] font-semibold transition-opacity hover:opacity-90 ${
              a.completed ? 'bg-[#f5f7fa] text-[#717784]' : 'text-white'
            }`}
            style={a.completed ? {} : { backgroundColor: isEnd ? '#D97706' : '#335cff' }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            {a.completed ? 'View Results' : 'Start Assessment'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { courses } = useApp();
  const [modal, setModal] = useState<ModalState>(null);

  const course = courses.find(c => c.id === courseId);
  const content = COURSE_CONTENT[courseId ?? ''];
  const weeklyClasses = content?.weeklyClasses ?? [];
  const assessments = content?.assessments ?? [];
  const liveClasses = content?.liveClasses ?? [];

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="w-16 h-16 rounded-full bg-[#f5f7fa] flex items-center justify-center">
          <BookOpen size={28} className="text-[#99a0ae]" />
        </div>
        <h2 className="text-[20px] font-bold text-[#0e121b]">Course not found</h2>
        <p className="text-[14px] text-[#717784]">
          The course you're looking for doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate('/dashboard/courses')}
          className="flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#335cff] text-white text-[13px] font-semibold hover:bg-[#2449e0] transition-colors"
        >
          <ArrowLeft size={15} /> Back to Courses
        </button>
      </div>
    );
  }

  type CurriculumItem =
    | { type: 'class'; data: WeeklyClass }
    | { type: 'assessment'; data: Assessment };

  const curriculumItems: CurriculumItem[] = [];
  for (const wc of weeklyClasses) {
    curriculumItems.push({ type: 'class', data: wc });
    const milestone = assessments.find(a => a.afterWeek === wc.week);
    if (milestone) curriculumItems.push({ type: 'assessment', data: milestone });
  }

  const completedClasses = weeklyClasses.filter(w => w.completed).length;
  const completedAssessments = assessments.filter(a => a.completed).length;
  const upcomingLive = liveClasses.filter(l => l.status === 'upcoming').length;

  let classRowIndex = 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Back button */}
      <motion.button
        onClick={() => navigate('/dashboard/courses')}
        className="flex items-center gap-2 text-[#717784] hover:text-[#335cff] transition-colors w-fit text-[13px] font-medium"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ x: -3 }}
      >
        <ArrowLeft size={15} />
        Back to Courses
      </motion.button>

      {/* Hero card */}
      <motion.div
        className="bg-white rounded-[20px] border border-[#e1e4ea] overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          style={{ height: '6px', backgroundColor: course.color, transformOrigin: 'left' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-[14px] flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: course.bgColor }}
            >
              <span className="text-[20px] font-bold" style={{ color: course.color }}>
                {course.code.split(' ')[0]}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center flex-wrap gap-2 mb-1">
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                  style={{ backgroundColor: course.bgColor, color: course.color }}
                >
                  {course.code}
                </span>
                <span className="text-[#d1d5db]">·</span>
                <span className="text-[12px] text-[#99a0ae]">Semester 2 · 2025/2026</span>
              </div>
              <h1 className="text-[22px] font-bold text-[#0e121b] leading-snug">{course.title}</h1>
              <p className="text-[14px] text-[#717784] mt-2 leading-relaxed">{course.description}</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[13px] text-[#717784]">Course Progress</span>
              <span className="text-[13px] font-semibold" style={{ color: course.color }}>
                {course.progress}%
              </span>
            </div>
            <div className="h-2 bg-[#f5f7fa] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: course.color }}
                initial={{ width: 0 }}
                animate={{ width: `${course.progress}%` }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Meta chips */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 pt-4 border-t border-[#f5f7fa]">
            <span className="flex items-center gap-1.5 text-[13px] text-[#717784]">
              <BookOpen size={14} className="flex-shrink-0" />
              {course.instructor}
            </span>
            <span className="flex items-center gap-1.5 text-[13px] text-[#717784]">
              <Calendar size={14} className="flex-shrink-0" />
              {course.schedule}
            </span>
            <span className="flex items-center gap-1.5 text-[13px] text-[#717784]">
              <Users size={14} className="flex-shrink-0" />
              {course.enrolled} students enrolled
            </span>
            <span className="flex items-center gap-1.5 text-[13px] text-[#717784]">
              <Star size={14} className="flex-shrink-0" />
              {course.credits} credit units
            </span>
          </div>
        </div>
      </motion.div>

      {/* Stat pills */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
        }}
      >
        {[
          { icon: '📚', label: 'Topics', value: `${completedClasses} / ${weeklyClasses.length}`, sub: 'completed' },
          { icon: '🎯', label: 'Assessments', value: `${completedAssessments} / ${assessments.length}`, sub: 'done' },
          { icon: '📡', label: 'Live Sessions', value: String(liveClasses.length), sub: `${upcomingLive} upcoming` },
          { icon: '⚡', label: 'Overall', value: `${course.progress}%`, sub: 'complete' },
        ].map(s => (
          <motion.div
            key={s.label}
            className="bg-white rounded-[14px] border border-[#e1e4ea] p-4 flex items-center gap-3 hover:shadow-sm hover:border-[#c7d2fe] transition-all"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as number[] } },
            }}
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className="text-[18px] font-bold text-[#0e121b] leading-tight">{s.value}</p>
              <p className="text-[11px] text-[#99a0ae]">{s.sub}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Two-column main layout */}
      <div className="flex flex-col xl:flex-row gap-5 items-start">

        {/* LEFT — Curriculum */}
        <motion.div
          className="flex-1 min-w-0 bg-white rounded-[16px] border border-[#e1e4ea] overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="px-6 py-4 border-b border-[#f5f7fa] flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-[#0e121b]">Course Curriculum</h2>
            <span className="text-[12px] text-[#99a0ae]">
              {weeklyClasses.length} weeks · {assessments.length} assessments
            </span>
          </div>

          <div>
            {curriculumItems.map(item => {
              if (item.type === 'class') {
                const idx = classRowIndex++;
                return (
                  <WeeklyClassRow
                    key={`wc-${item.data.week}`}
                    wc={item.data}
                    courseColor={course.color}
                    onClick={() => setModal({ kind: 'class', data: item.data })}
                    index={idx}
                  />
                );
              }
              return (
                <AssessmentMilestoneRow
                  key={`assess-${item.data.id}`}
                  assessment={item.data}
                  onClick={() => setModal({ kind: 'assessment', data: item.data })}
                />
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT — Sidebar */}
        <motion.div
          className="w-full xl:w-72 flex-shrink-0 flex flex-col gap-4"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          {/* Instructor */}
          <div className="bg-white rounded-[16px] border border-[#e1e4ea] p-5">
            <h3 className="text-[12px] font-bold text-[#99a0ae] uppercase tracking-widest mb-3">
              Instructor
            </h3>
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                style={{ backgroundColor: course.bgColor }}
              >
                {course.instructor.toLowerCase().includes('dr.') ||
                course.instructor.toLowerCase().includes('prof.')
                  ? '👨‍🏫'
                  : '🏢'}
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#0e121b]">{course.instructor}</p>
                <p className="text-[12px] text-[#99a0ae]">Course Instructor</p>
              </div>
            </div>
          </div>

          {/* Live Sessions */}
          {liveClasses.length > 0 && (
            <div className="bg-white rounded-[16px] border border-[#e1e4ea] p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[12px] font-bold text-[#99a0ae] uppercase tracking-widest">
                  Live Sessions
                </h3>
                <span className="flex items-center gap-1 text-[11px] text-[#335cff] font-medium">
                  <Radio size={11} />
                  {liveClasses.length} total
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {liveClasses.map(lc => (
                  <LiveClassCard key={lc.id} liveClass={lc} courseColor={course.color} />
                ))}
              </div>
            </div>
          )}

          {/* Progress breakdown */}
          <div className="bg-white rounded-[16px] border border-[#e1e4ea] p-5">
            <h3 className="text-[12px] font-bold text-[#99a0ae] uppercase tracking-widest mb-4">
              Your Progress
            </h3>
            {[
              { label: 'Topics Completed', current: completedClasses, total: weeklyClasses.length, color: course.color },
              { label: 'Assessments Done', current: completedAssessments, total: assessments.length, color: '#335cff' },
            ].map((p, pi) => (
              <div key={p.label} className="mb-4 last:mb-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] text-[#717784]">{p.label}</span>
                  <span className="text-[12px] font-bold text-[#0e121b]">{p.current}/{p.total}</span>
                </div>
                <div className="h-1.5 bg-[#f5f7fa] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: p.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${p.total > 0 ? (p.current / p.total) * 100 : 0}%` }}
                    transition={{ duration: 0.8, delay: 0.35 + pi * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}

            <div
              className="mt-4 rounded-[10px] p-3 flex items-center gap-2"
              style={{ backgroundColor: course.bgColor }}
            >
              <Award size={16} style={{ color: course.color }} />
              <p className="text-[12px] font-medium" style={{ color: course.color }}>
                {course.progress >= 100 ? 'Course Complete!' : `${100 - course.progress}% left to finish`}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <ContentModal
            modal={modal}
            courseColor={course.color}
            onClose={() => setModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}