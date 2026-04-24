interface TagBadgeProps {
  tag: string;
  size?: 'sm' | 'md';
}

export function getTagColors(tag: string): { bg: string; text: string; dot: string } {
  const map: Record<string, { bg: string; text: string; dot: string }> = {
    'CSC 401': { bg: '#EDE9FE', text: '#6D28D9', dot: '#7C3AED' },
    'CSC 420': { bg: '#FED7AA', text: '#C2410C', dot: '#EA580C' },
    'CSC 450': { bg: '#FEF3C7', text: '#92400E', dot: '#D97706' },
    'CSC 403': { bg: '#DBEAFE', text: '#1D4ED8', dot: '#2563EB' },
    'CSC 419': { bg: '#CCFBF1', text: '#0F766E', dot: '#0D9488' },
    'FYP': { bg: '#FCE7F3', text: '#9D174D', dot: '#BE185D' },
    'Final Year Project': { bg: '#FCE7F3', text: '#9D174D', dot: '#BE185D' },
    'Internship': { bg: '#DCFCE7', text: '#166534', dot: '#16A34A' },
  };
  return map[tag] || { bg: '#F3F4F6', text: '#374151', dot: '#6B7280' };
}

export function TagBadge({ tag, size = 'sm' }: TagBadgeProps) {
  const colors = getTagColors(tag);
  const padding = size === 'sm' ? 'px-2 py-0.5' : 'px-3 py-1';
  const textSize = size === 'sm' ? 'text-[11px]' : 'text-[13px]';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${padding} ${textSize} whitespace-nowrap`}
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.dot }} />
      {tag}
    </span>
  );
}
