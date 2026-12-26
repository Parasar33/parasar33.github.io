const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function parseYm(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1);
}

export function monthIndex(date) {
  return date.getFullYear() * 12 + date.getMonth();
}

// Inclusive month count: Mar → May is 3 months.
export function spanMonths(start, end) {
  return monthIndex(end) - monthIndex(start) + 1;
}

export function formatDuration(months) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (!y) return `${m}m`;
  return m ? `${y}y ${m}m` : `${y}y`;
}

export function formatYm(date) {
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatClock(ms) {
  const total = Math.max(0, Math.round(ms));
  const s = Math.floor(total / 1000);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  const mmm = String(total % 1000).padStart(3, '0');
  return `${mm}:${ss}.${mmm}`;
}
