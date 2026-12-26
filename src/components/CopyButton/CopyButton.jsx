import { useEffect, useRef, useState } from 'react';
import s from './CopyButton.module.css';

export default function CopyButton({ text, label = 'copy', tone = 'page', className = '' }) {
  const [state, setState] = useState('idle');
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
    } catch {
      setState('fail');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 1600);
  };

  const shown = state === 'done' ? 'copied ✓' : state === 'fail' ? 'blocked' : label;

  return (
    <button
      type="button"
      onClick={copy}
      className={`${s.copy} ${s[tone]} ${state !== 'idle' ? s[state] : ''} ${className}`}
      aria-label={`Copy ${text}`}
    >
      <span aria-live="polite">{shown}</span>
    </button>
  );
}
