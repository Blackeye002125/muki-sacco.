/**
 * Currency + date formatting helpers.
 * Kenyan Shilling (KES) is the only currency used by Muki Sacco.
 */

export const formatKsh = (value, { decimals = 2, compact = false } = {}) => {
  const n = Number(value || 0);
  if (compact && Math.abs(n) >= 1_000_000) {
    return `Ksh ${(n / 1_000_000).toFixed(2)}M`;
  }
  if (compact && Math.abs(n) >= 10_000) {
    return `Ksh ${(n / 1_000).toFixed(1)}K`;
  }
  return `Ksh ${n.toLocaleString('en-KE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

export const formatNumber = (value) => Number(value || 0).toLocaleString('en-KE');

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export const formatDateTime = (iso) =>
  new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

/** Normalise a Kenyan phone number to +2547XXXXXXXX */
export const normalisePhone = (raw = '') => {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('254')) return `+${digits}`;
  if (digits.startsWith('0')) return `+254${digits.slice(1)}`;
  if (digits.startsWith('7') || digits.startsWith('1')) return `+254${digits}`;
  return raw;
};

/** Simple amortised monthly instalment (flat-rate, as used by most Kenyan SACCOs) */
export const monthlyInstalment = (principal, annualRate, months) => {
  const interest = principal * (annualRate / 100) * (months / 12);
  return (principal + interest) / months;
};
