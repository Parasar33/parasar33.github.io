import { useEffect, useRef, useState } from 'react';
import { useTrace } from '../../../app/TraceProvider.jsx';
import { useTheme } from '../../../app/ThemeProvider.jsx';
import { PROJECT_SEARCH_ID } from '../../deployments/ProjectSearch/ProjectSearch.jsx';
import s from './Shortcuts.module.css';

const KEYS = [
  ['j', 'next hop'],
  ['k', 'previous hop'],
  ['0–4', 'jump to hop'],
  ['/', 'search projects'],
  ['t', 'toggle theme'],
  ['?', 'this help'],
  ['esc', 'close'],
];

const isTyping = (el) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

export default function Shortcuts() {
  const { hops, activeIndex } = useTrace();
  const { toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const indexRef = useRef(activeIndex);
  indexRef.current = activeIndex;

  useEffect(() => {
    // Track the target immediately so repeated presses during a smooth scroll keep advancing.
    const goTo = (i) => {
      const target = Math.max(0, Math.min(hops.length - 1, i));
      indexRef.current = target;
      document.getElementById(hops[target].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      const k = e.key;

      if (k === 'Escape') return setOpen(false);
      if (k === '?') {
        e.preventDefault();
        return setOpen((o) => !o);
      }
      if (k === 'j') return goTo(indexRef.current + 1);
      if (k === 'k') return goTo(indexRef.current - 1);
      if (/^[0-9]$/.test(k) && Number(k) < hops.length) return goTo(Number(k));
      if (k === 't') return toggleTheme();
      if (k === '/') {
        e.preventDefault();
        const input = document.getElementById(PROJECT_SEARCH_ID);
        input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input?.focus({ preventScroll: true });
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hops, toggleTheme]);

  if (!open) return null;

  return (
    <div className={s.backdrop} onClick={() => setOpen(false)}>
      <div className={s.panel} role="dialog" aria-modal="true" aria-label="Keyboard shortcuts" onClick={(e) => e.stopPropagation()}>
        <div className={s.head}>
          <span>
            <span className={s.prompt}>$</span> man rishav
          </span>
          <button type="button" className={s.close} onClick={() => setOpen(false)} autoFocus>
            esc
          </button>
        </div>
        <dl className={s.list}>
          {KEYS.map(([key, what]) => (
            <div key={key} className={s.row}>
              <dt>
                <kbd>{key}</kbd>
              </dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
