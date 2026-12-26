import Highlight from '../../../components/Highlight/Highlight.jsx';
import s from './DeploymentRow.module.css';

export default function DeploymentRow({ project, rev, query, order, visible, onHover }) {
  return (
    <li className={`${s.item} ${visible ? s.visible : ''}`} style={{ '--i': Math.min(order, 10) }}>
      <a
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        className={s.row}
        onMouseEnter={onHover}
      >
        <span className={s.rev}>r{String(rev).padStart(2, '0')}</span>
        <span className={s.main}>
          <span className={s.name}>
            <Highlight text={project.name} query={query} />
          </span>
          <span className={s.summary}>{project.summary}</span>
        </span>
        <span className={s.stack}>
          <Highlight text={project.stack.join(' · ')} query={query} />
        </span>
        <span className={s.kind}>{project.kind}</span>
        <span className={s.arrow} aria-hidden="true">
          ↗
        </span>
      </a>
    </li>
  );
}
