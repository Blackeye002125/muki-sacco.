/** Status pill. tone: success | pending | danger | brand | navy | neutral */
export default function Badge({ children, tone = 'neutral', className = '' }) {
  const tones = {
    success: 'bg-success/10 text-success',
    pending: 'bg-pending/10 text-[#B45309]',
    danger: 'bg-danger/10 text-danger',
    brand: 'bg-brand-50 text-brand-700',
    navy: 'bg-navy-50 text-navy',
    neutral: 'bg-ink/5 text-ink/70',
  };
  return <span className={`m-chip ${tones[tone]} ${className}`}>{children}</span>;
}

/** Maps a transaction/loan status string to a badge tone. */
export const statusTone = (status) =>
  ({
    completed: 'success',
    approved: 'success',
    active: 'brand',
    pending: 'pending',
    processing: 'pending',
    overdue: 'danger',
    rejected: 'danger',
    failed: 'danger',
  }[status] || 'neutral');
