import s from './Highlight.module.css';

// Wraps every case-insensitive occurrence of `query` in <mark>.
export default function Highlight({ text, query }) {
  const q = query.trim().toLowerCase();
  if (!q) return text;

  const parts = [];
  const lower = text.toLowerCase();
  let from = 0;
  let at = lower.indexOf(q);
  while (at !== -1) {
    if (at > from) parts.push(text.slice(from, at));
    parts.push(
      <mark key={at} className={s.mark}>
        {text.slice(at, at + q.length)}
      </mark>,
    );
    from = at + q.length;
    at = lower.indexOf(q, from);
  }
  if (from < text.length) parts.push(text.slice(from));
  return parts;
}
