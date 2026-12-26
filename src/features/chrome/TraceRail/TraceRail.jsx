import { useEffect, useRef } from 'react';
import { useTrace } from '../../../app/TraceProvider.jsx';
import { readScrollProgress } from '../../../hooks/useScrollProgress.js';
import s from './TraceRail.module.css';

// The request packet. It chases the scroll position with a spring-ish lerp and
// stretches with velocity, so fast scrolling visibly "fires" the request.
export default function TraceRail() {
  const { hops, activeHop, activeIndex, positions } = useTrace();
  const trackRef = useRef(null);
  const packetRef = useRef(null);
  const cubeRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let y = 0;
    let raf = 0;

    const tick = () => {
      const h = trackRef.current?.clientHeight ?? 0;
      const target = readScrollProgress() * h;
      const prev = y;
      y = reduced ? target : y + (target - y) * 0.14;
      const v = y - prev;
      const stretch = 1 + Math.min(Math.abs(v) / 10, 2.2);

      if (packetRef.current) packetRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
      if (cubeRef.current) {
        cubeRef.current.style.transform = `scale(${1 / Math.sqrt(stretch)}, ${stretch}) rotate(${y * 0.6}deg)`;
      }
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${h ? y / h : 0})`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <aside className={s.rail} aria-label="Request path">
      <div className={s.track} ref={trackRef}>
        <span className={s.line} />
        <span className={s.fill} ref={fillRef} />

        {hops.map((hop, i) => (
          <button
            key={hop.id}
            type="button"
            onClick={() => go(hop.id)}
            className={[s.marker, i <= activeIndex && s.passed, hop.id === activeHop && s.active]
              .filter(Boolean)
              .join(' ')}
            style={{ top: `${(positions[hop.id] ?? i / (hops.length - 1)) * 100}%` }}
          >
            <span className={s.dot} />
            <span className={s.label}>
              <span className={s.num}>{String(i).padStart(2, '0')}</span>
              {hop.label}
            </span>
          </button>
        ))}

        <div className={s.packet} ref={packetRef} aria-hidden="true">
          <span className={s.cube} ref={cubeRef} />
        </div>
      </div>
      <p className={s.hint}>
        <kbd>j</kbd>
        <kbd>k</kbd> hop · <kbd>?</kbd> keys
      </p>
    </aside>
  );
}
