import { useEffect, useMemo, useRef, useState } from 'react';
import Hop from '../../components/Hop/Hop.jsx';
import DeploymentRow from './DeploymentRow/DeploymentRow.jsx';
import ProjectSearch from './ProjectSearch/ProjectSearch.jsx';
import { useInView } from '../../hooks/useInView.js';
import { KINDS, PROJECTS } from '../../data/projects.js';
import s from './Deployments.module.css';

const matches = (p, q) =>
  !q || [p.name, p.summary, p.kind, ...p.stack].some((field) => field.toLowerCase().includes(q));

export default function Deployments() {
  const [kind, setKind] = useState('all');
  const [query, setQuery] = useState('');
  const [hovered, setHovered] = useState(null);
  const [listRef, listInView] = useInView(0.05);
  const previewRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  const q = query.trim().toLowerCase();
  const searched = useMemo(() => PROJECTS.filter((p) => matches(p, q)), [q]);
  const list = kind === 'all' ? searched : searched.filter((p) => p.kind === kind);
  const count = (k) => (k === 'all' ? searched.length : searched.filter((p) => p.kind === k).length);

  // Preview card trails the cursor with a little lag.
  useEffect(() => {
    if (!hovered) return;
    let raf = 0;
    const pos = { ...mouse.current };
    const tick = () => {
      pos.x += (mouse.current.x - pos.x) * 0.18;
      pos.y += (mouse.current.y - pos.y) * 0.18;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${pos.x + 28}px, ${pos.y - 110}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hovered]);

  const onMove = (e) => {
    mouse.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <Hop
      id="deployments"
      index={3}
      kicker={`deploy.ctl · ${PROJECTS.length} revisions shipped`}
      title={
        <>
          Things I’ve <em>shipped.</em>
        </>
      }
    >
      <div className={s.controls}>
        <ProjectSearch value={query} onChange={setQuery} resultCount={list.length} />

        <div className={s.filters} role="group" aria-label="Filter projects by kind">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              className={kind === k ? s.on : ''}
              onClick={() => setKind(k)}
            >
              {k}
              <sup>{count(k)}</sup>
            </button>
          ))}
        </div>
      </div>

      <ol
        ref={listRef}
        className={s.list}
        onMouseMove={onMove}
        onMouseLeave={() => setHovered(null)}
      >
        {list.map((p, i) => (
          <DeploymentRow
            key={p.slug}
            project={p}
            query={q}
            order={i}
            visible={listInView}
            rev={PROJECTS.length - PROJECTS.indexOf(p)}
            onHover={() => setHovered(p)}
          />
        ))}
        {list.length === 0 && (
          <li className={s.empty}>
            <span className={s.emptyCode}>404</span> no revision matches “{query.trim()}”
            {kind !== 'all' && <> in {kind}</>}.{' '}
            <button
              type="button"
              className={s.reset}
              onClick={() => {
                setQuery('');
                setKind('all');
              }}
            >
              reset filters
            </button>
          </li>
        )}
      </ol>

      <div ref={previewRef} className={`${s.preview} ${hovered ? s.show : ''}`} aria-hidden="true">
        {hovered && (
          <>
            <img src={hovered.image} alt="" />
            <span className={s.caption}>{hovered.slug}.png</span>
          </>
        )}
      </div>
    </Hop>
  );
}
