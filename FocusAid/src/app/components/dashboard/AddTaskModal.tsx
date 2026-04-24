import { useState } from 'react';
import { CheckSquare, X, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { getTagColors } from './TagBadge';

const COURSE_TAGS = ['CSC 401', 'CSC 420', 'CSC 450', 'CSC 403', 'CSC 419', 'Final Year Project', 'Internship'];

interface AddTaskModalProps {
  onClose: () => void;
}

export function AddTaskModal({ onClose }: AddTaskModalProps) {
  const { addTask } = useApp();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('12:00');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = 'Task title is required.';
    if (!date) errs.date = 'Due date is required.';
    if (!selectedTag) errs.tag = 'Please select a course tag.';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    addTask({
      title: title.trim(),
      courseTag: selectedTag!,
      tagColor: 'custom',
      dueDate: date,
      dueTime: time,
      completed: false,
      inFocus: false,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="relative bg-white rounded-[20px] w-full max-w-[400px] shadow-2xl"
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 w-8 h-8 bg-[#f5f7fa] rounded-lg border border-[#e1e4ea] flex items-center justify-center flex-shrink-0">
              <CheckSquare size={16} className="text-[#525866]" />
            </div>
            <div>
              <h2 className="text-[17px] font-semibold text-[#0e121b]">Add new task</h2>
              <p className="text-[#99a0ae] text-[13px] mt-0.5">Add a detail tasked to help you track your learning.</p>
            </div>
          </div>
          <motion.button
            onClick={onClose}
            className="text-[#99a0ae] hover:text-[#525866] transition-colors mt-0.5"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <X size={20} />
          </motion.button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6 flex flex-col gap-5">
          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#0e121b]">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={e => { setTitle(e.target.value); setErrors(p => ({ ...p, title: '' })); }}
              placeholder="What do you want to achieve?"
              className="w-full h-[44px] bg-white rounded-[10px] border border-[#e1e4ea] px-4 text-[14px] text-[#0e121b] placeholder-[#99a0ae] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
            />
            {errors.title && <p className="text-red-500 text-[11px]">{errors.title}</p>}
          </div>

          {/* Date */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#0e121b]">
              Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99a0ae]" />
              <input
                type="date"
                value={date}
                onChange={e => { setDate(e.target.value); setErrors(p => ({ ...p, date: '' })); }}
                className="w-full h-[44px] bg-white rounded-[10px] border border-[#e1e4ea] pl-10 pr-4 text-[14px] text-[#0e121b] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
              />
            </div>
            {errors.date && <p className="text-red-500 text-[11px]">{errors.date}</p>}
          </div>

          {/* Time */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#0e121b]">Time</label>
            <div className="relative">
              <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99a0ae]" />
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full h-[44px] bg-white rounded-[10px] border border-[#e1e4ea] pl-10 pr-4 text-[14px] text-[#0e121b] focus:outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/10 transition-all"
              />
            </div>
          </div>

          {/* Course Tag */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-[#0e121b]">
              Course Tag <span className="text-[#99a0ae] font-normal">* Select a course tag(s)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {COURSE_TAGS.map(tag => {
                const colors = getTagColors(tag);
                const isSelected = selectedTag === tag;
                return (
                  <motion.button
                    key={tag}
                    type="button"
                    onClick={() => { setSelectedTag(isSelected ? null : tag); setErrors(p => ({ ...p, tag: '' })); }}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-medium transition-all border-2"
                    style={{
                      backgroundColor: colors.bg,
                      color: colors.text,
                      borderColor: isSelected ? colors.dot : 'transparent',
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isSelected && <X size={10} />}
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.dot }} />
                    {tag}
                  </motion.button>
                );
              })}
            </div>
            {errors.tag && <p className="text-red-500 text-[11px]">{errors.tag}</p>}
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-1">
            <motion.button
              type="button"
              onClick={onClose}
              className="flex-1 h-[44px] bg-white border border-[#e1e4ea] rounded-[10px] text-[14px] font-medium text-[#525866] hover:bg-[#f5f7fa] transition-colors"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              className="flex-1 h-[44px] bg-[#335cff] rounded-[10px] text-[14px] font-medium text-white hover:bg-[#2648e8] transition-colors"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              Continue
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}