import { useMemo, useState } from 'react';
import Hop from '../../components/Hop/Hop.jsx';
import ServiceSpan from './ServiceSpan/ServiceSpan.jsx';
import { useInView } from '../../hooks/useInView.js';
import { AXIS_START, EXPERIENCE } from '../../data/experience.js';
import { monthIndex, parseYm, spanMonths } from '../../utils/time.js';
import s from './Experience.module.css';

// Flatten parent spans and their child spans into waterfall rows.
function toRows(spans, depth = 0) {
  return spans.flatMap((span) => [{ ...span, depth }, ...toRows(span.children ?? [], depth + 1)]);
}

export default function Experience() {
  const [ref, inView] = useInView(0.15);
  const [openId, setOpenId] = useState('cdk-ase');

  const axis = useMemo(() => {
    const start = parseYm(AXIS_START);
    const now = new Date();
    const total = spanMonths(start, now);
    const ticks = [];
    for (let y = start.getFullYear() + 1; y <= now.getFullYear(); y += 1) {
      ticks.push({ label: String(y), at: (monthIndex(new Date(y, 0, 1)) - monthIndex(start)) / total });
    }
    return { start, now, total, ticks };
  }, []);

  const rows = useMemo(() => toRows(EXPERIENCE), []);

  return (
    <Hop
      id="services"
      index={1}
      kicker="career.svc · fan-out to 4 upstream services"
      title={
        <>
          Where I’ve <em>run in production.</em>
        </>
      }
    >
      <div ref={ref} className={`${s.waterfall} ${inView ? s.in : ''}`}>
        <div className={s.header}>
          <span>service</span>
          <span className={s.axis}>
            {axis.ticks.map((t) => (
              <span key={t.label} className={s.tick} style={{ left: `${t.at * 100}%` }}>
                {t.label}
              </span>
            ))}
            <span className={s.nowTick}>now</span>
          </span>
          <span className={s.right}>duration</span>
        </div>

        {rows.map((row, i) => (
          <ServiceSpan
            key={row.id}
            span={row}
            axis={axis}
            order={i}
            open={openId === row.id}
            onToggle={() => setOpenId((cur) => (cur === row.id ? null : row.id))}
          />
        ))}
      </div>

      <p className={s.note}>Click a span to inspect it. Orange spans are still running.</p>
    </Hop>
  );
}
