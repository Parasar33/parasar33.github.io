import { useEffect, useRef, useState } from 'react';
import { useTrace } from '../../../app/TraceProvider.jsx';
import { formatClock } from '../../../utils/time.js';
import s from './TraceConsole.module.css';

const MAX_LINES = 8;

// Collapsed: a one-line ticker of the latest log. Expanded: the full recent trace.
export default function TraceConsole() {
  const { hops, activeHop } = useTrace();
  const [lines, setLines] = useState([]);
  const [open, setOpen] = useState(false);
  const start = useRef(performance.now());
  const seq = useRef(0);

  useEffect(() => {
    const hop = hops.find((h) => h.id === activeHop);
    if (!hop) return;
    const timers = hop.logs.map((text, i) =>
      setTimeout(() => {
        seq.current += 1;
        const line = { id: seq.current, t: performance.now() - start.current, svc: hop.service, text };
        setLines((prev) => [...prev, line].slice(-MAX_LINES));
      }, i * 240),
    );
    return () => timers.forEach(clearTimeout);
  }, [activeHop, hops]);

  const last = lines[lines.length - 1];

  return (
    <div className={[s.console, open && s.open, (activeHop === 'client' || activeHop === 'response') && s.hidden].filter(Boolean).join(' ')}>
      <button type="button" className={s.head} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className={s.live}>●</span>
        <span className={s.title}>trace.log</span>
        {!open && last && (
          <span key={last.id} className={s.latest}>
            <span className={s.svc}>{last.svc}</span> {last.text}
          </span>
        )}
        <span className={s.toggle}>{open ? '−' : '+'}</span>
      </button>

      {open && (
        <ol className={s.lines}>
          {lines.map((l) => (
            <li key={l.id} className={s.line}>
              <span className={s.t}>{formatClock(l.t)}</span>
              <span className={s.svc}>{l.svc}</span>
              <span className={s.text}>{l.text}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
