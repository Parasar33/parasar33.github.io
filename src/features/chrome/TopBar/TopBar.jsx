import { useTrace } from '../../../app/TraceProvider.jsx';
import { useTheme } from '../../../app/ThemeProvider.jsx';
import { useScrollProgress } from '../../../hooks/useScrollProgress.js';
import { PROFILE, TRACE_ID, TOTAL_MS } from '../../../data/profile.js';
import s from './TopBar.module.css';

export default function TopBar() {
  const { hops, activeHop } = useTrace();
  const { theme, toggleTheme } = useTheme();
  const progress = useScrollProgress();
  const hop = hops.find((h) => h.id === activeHop);
  const ms = String(Math.round(progress * TOTAL_MS)).padStart(4, '0');

  return (
    <header className={s.bar}>
      <a href="#client" className={s.brand}>
        rishav<span className={s.dot}>.</span>parasar
      </a>
      <span className={`${s.cell} ${s.optional}`}>
        <span className={s.k}>trace</span>
        {TRACE_ID}
      </span>
      <span className={`${s.cell} ${s.optionalSm}`}>
        <span className={s.k}>span</span>
        <span className={s.v}>{hop?.service}</span>
      </span>
      <span className={`${s.cell} ${s.optional}`}>
        <span className={s.k}>t</span>+{ms}ms
      </span>
      <span className={s.spacer} />
      <span className={`${s.cell} ${s.status}`}>
        <i className={s.led} /> 200 OK
      </span>
      <button
        type="button"
        className={`${s.cell} ${s.theme}`}
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        title="Toggle theme (t)"
      >
        <span className={s.k}>theme</span>
        <span className={s.switch} data-theme={theme}>
          <span>light</span>
          <span>dark</span>
        </span>
      </button>
      <a className={`${s.cell} ${s.blog}`} href={PROFILE.blog} target="_blank" rel="noopener noreferrer">
        blog ↗
      </a>
      <a className={s.resume} href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
        resume ↓
      </a>
      <span className={s.progress} style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
