import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router';
import { useApp, type Course } from '../../context/AppContext';
import { COURSE_CONTENT } from '../../data/courseData';
import { Search, BookOpen, Calendar, Users, ChevronRight, PlayCircle, FileText } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.07,
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as number[],
    },
  }),
};

function CourseCard({ course, index }: { course: Course; index: number }) {
  const navigate = useNavigate();

  const content = COURSE_CONTENT[course.id];
  const weeklyClasses = content?.weeklyClasses ?? [];
  const nextTopic = weeklyClasses.find(w => !w.completed);
  const completedCount = weeklyClasses.filter(w => w.completed).length;

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="show"
      onClick={() => navigate(`/dashboard/courses/${course.id}`)}
      className="bg-white rounded-[16px] border border-[#e1e4ea] p-6 flex flex-col gap-4 hover:shadow-lg hover:border-[#c7d2fe] hover:-translate-y-0.5 transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: course.bgColor }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-[18px] font-bold" style={{ color: course.color }}>
              {course.code.split(' ')[0]}
            </span>
          </motion.div>
          <div>
            <div
              className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold mb-1"
              style={{ backgroundColor: course.bgColor, color: course.color }}
            >
              {course.code}
            </div>
            <h3 className="text-[15px] font-semibold text-[#0e121b] leading-tight">
              {course.title}
            </h3>
          </div>
        </div>
        <ChevronRight
          size={16}
          className="text-[#99a0ae] group-hover:text-[#335cff] group-hover:translate-x-0.5 transition-all flex-shrink-0"
        />
      </div>

      {/* Description */}
      <p className="text-[13px] text-[#717784] leading-relaxed line-clamp-2">
        {course.description}
      </p>

      {/* Meta */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-[12px] text-[#717784]">
          <BookOpen size={12} className="flex-shrink-0" />
          <span>{course.instructor}</span>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-[#717784]">
          <Calendar size={12} className="flex-shrink-0" />
          <span>{course.schedule}</span>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-[#717784]">
          <Users size={12} className="flex-shrink-0" />
          <span>{course.enrolled} students enrolled</span>
          <span className="text-[#99a0ae]">·</span>
          <span>{course.credits} credits</span>
        </div>
      </div>

      {/* Progress */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[12px] text-[#717784]">
            {completedCount > 0
              ? `${completedCount} / ${weeklyClasses.length} topics done`
              : 'Course Progress'}
          </span>
          <span className="text-[12px] font-semibold" style={{ color: course.color }}>
            {course.progress}%
          </span>
        </div>
        <div className="h-1.5 bg-[#f5f7fa] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: course.color }}
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.07 + 0.2 }}
          />
        </div>
      </div>

      {/* Continue Learning row */}
      <div
        className="rounded-[10px] px-3 py-2.5 flex items-center gap-2.5"
        style={{ backgroundColor: course.bgColor + 'aa' }}
      >
        {nextTopic ? (
          <>
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: course.color + '22' }}
            >
              {nextTopic.type === 'video' ? (
                <PlayCircle size={12} style={{ color: course.color }} />
              ) : (
                <FileText size={12} style={{ color: course.color }} />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-wide font-semibold text-[#99a0ae]">
                Up Next · Week {nextTopic.week.toString().padStart(2, '0')}
              </p>
              <p
                className="text-[12px] font-semibold truncate leading-tight mt-0.5"
                style={{ color: course.color }}
              >
                {nextTopic.title}
              </p>
            </div>
            <ChevronRight size={12} style={{ color: course.color }} className="flex-shrink-0" />
          </>
        ) : (
          <p className="text-[12px] font-semibold" style={{ color: course.color }}>
            ✓ All topics completed
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function CoursesTab() {
  const { courses } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const filtered = courses.filter(c => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all' ||
      (filter === 'completed' && c.progress === 100) ||
      (filter === 'in-progress' && c.progress < 100);
    return matchSearch && matchFilter;
  });

  const avgProgress = Math.round(
    courses.reduce((s, c) => s + c.progress, 0) / courses.length
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-start justify-between gap-3"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <h1 className="text-[24px] font-bold text-[#0e121b]">My Courses</h1>
          <p className="text-[14px] text-[#717784] mt-1">
            {courses.length} courses this semester · {avgProgress}% avg. progress
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99a0ae]" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full sm:w-52 h-9 bg-white rounded-[10px] border border-[#e1e4ea] pl-9 pr-4 text-[13px] text-[#0e121b] placeholder-[#99a0ae] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
            />
          </div>
        </div>
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        className="flex gap-2"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
      >
        {(['all', 'in-progress', 'completed'] as const).map(f => (
          <motion.button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${
              filter === f
                ? 'text-white'
                : 'bg-white border border-[#e1e4ea] text-[#717784] hover:border-[#335cff] hover:text-[#335cff]'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {filter === f && (
              <motion.span
                layoutId="course-filter-pill"
                className="absolute inset-0 bg-[#335cff] rounded-full"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">
              {f === 'all' ? 'All Courses' : f === 'in-progress' ? 'In Progress' : 'Completed'}
            </span>
          </motion.button>
        ))}
      </motion.div>

      {/* Overall Progress Bar */}
      <motion.div
        className="bg-white rounded-[16px] border border-[#e1e4ea] p-5"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">📊</span>
            <h3 className="text-[15px] font-semibold text-[#0e121b]">Semester Overview</h3>
          </div>
          <span className="text-[13px] font-semibold text-[#335cff]">{avgProgress}% overall</span>
        </div>
        <div className="flex gap-2 h-3">
          {courses.map((c, i) => (
            <div
              key={c.id}
              className="flex-1 rounded-full overflow-hidden bg-[#f5f7fa]"
              title={`${c.code}: ${c.progress}%`}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: c.color }}
                initial={{ width: 0 }}
                animate={{ width: `${c.progress}%` }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 + 0.2 }}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-2 flex-wrap">
          {courses.map(c => (
            <div key={c.id} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
              <span className="text-[10px] text-[#99a0ae]">{c.code}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Course Grid */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            className="text-center py-16 text-[#99a0ae]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <BookOpen size={40} className="mx-auto mb-3 opacity-50" />
            <p className="text-[15px]">No courses found matching your search.</p>
          </motion.div>
        ) : (
          <div key="grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}