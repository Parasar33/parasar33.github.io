import s from './ProjectSearch.module.css';

export const PROJECT_SEARCH_ID = 'project-search';

export default function ProjectSearch({ value, onChange, resultCount }) {
  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (value) onChange('');
      else e.currentTarget.blur();
    }
  };

  return (
    <label className={s.search}>
      <span className={s.prompt}>$ grep -i</span>
      <input
        id={PROJECT_SEARCH_ID}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="name, stack or kind…"
        autoComplete="off"
        spellCheck="false"
        aria-label="Search projects"
      />
      <span className={s.meta} aria-live="polite">
        {value.trim() ? `${resultCount} match${resultCount === 1 ? '' : 'es'}` : <kbd>/</kbd>}
      </span>
      {value && (
        <button type="button" className={s.clear} onClick={() => onChange('')} aria-label="Clear search">
          ×
        </button>
      )}
    </label>
  );
}
