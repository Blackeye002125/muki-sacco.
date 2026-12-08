/** Thin progress bar used for share capital + loan repayment progress. */
export default function Progress({ value = 0, tone = 'brand', height = 'h-2', label }) {
  const tones = {
    brand: 'bg-brand',
    navy: 'bg-navy',
    success: 'bg-success',
    pending: 'bg-pending',
    danger: 'bg-danger',
  };
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-ink/60">
          <span>{label}</span>
          <span>{pct.toFixed(0)}%</span>
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-navy-50 ${height}`}>
        <div
          className={`${height} rounded-full ${tones[tone]} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
