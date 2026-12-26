import { PROFILE, TRACE_ID } from '../../../data/profile.js';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={s.footer}>
      <span>connection: close</span>
      <span>trace {TRACE_ID} · 0 errors · 0 warnings</span>
      <span className={s.links}>
        <a href={PROFILE.blog} target="_blank" rel="noopener noreferrer">
          blog ↗
        </a>
        <span className={s.hint}>
          press <kbd>?</kbd> for shortcuts
        </span>
        <span>© {new Date().getFullYear()} Rishav Parasar</span>
      </span>
    </footer>
  );
}
