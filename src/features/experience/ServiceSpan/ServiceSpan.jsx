import { formatDuration, formatYm, monthIndex, parseYm, spanMonths } from '../../../utils/time.js';
import s from './ServiceSpan.module.css';

export default function ServiceSpan({ span, axis, order, open, onToggle }) {
  const start = parseYm(span.start);
  const running = span.end === null;
  const end = running ? axis.now : parseYm(span.end);
  const months = spanMonths(start, end);
  const left = (monthIndex(start) - monthIndex(axis.start)) / axis.total;
  const width = months / axis.total;
  const hasDetail = Boolean(span.events?.length);

  return (
    <div className={`${s.span} ${span.depth ? s.child : ''} ${open ? s.open : ''}`}>
      <button
        type="button"
        className={s.row}
        onClick={hasDetail ? onToggle : undefined}
        aria-expanded={hasDetail ? open : undefined}
        disabled={!hasDetail}
      >
        <span className={s.name}>
          {span.depth > 0 && <span className={s.branch}>└─</span>}
          <span>
            <span className={s.service}>{span.service}</span>
            <span className={s.role}>{span.role}</span>
          </span>
        </span>

        <span className={s.track}>
          <span
            className={`${s.bar} ${running ? s.running : ''}`}
            style={{ left: `${left * 100}%`, width: `${width * 100}%`, transitionDelay: `${order * 90}ms` }}
          />
        </span>

        <span className={s.duration}>{formatDuration(months)}</span>
      </button>

      {hasDetail && (
        <div className={s.detail}>
          <div className={s.inner}>
            <dl className={s.attrs}>
              <dt>org</dt>
              <dd>"{span.org}"</dd>
              <dt>role</dt>
              <dd>"{span.role}"</dd>
              <dt>where</dt>
              <dd>"{span.location}"</dd>
              <dt>period</dt>
              <dd>
                "{formatYm(start)} → {running ? 'now' : formatYm(end)}"
              </dd>
            </dl>
            <ol className={s.events}>
              {span.events.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ol>
            <ul className={s.tags}>
              {span.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
