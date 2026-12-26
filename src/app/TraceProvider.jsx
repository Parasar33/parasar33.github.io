import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const TraceContext = createContext(null);

export function TraceProvider({ hops, children }) {
  const [activeHop, setActiveHop] = useState(hops[0].id);
  const [positions, setPositions] = useState({});

  useEffect(() => {
    const els = hops.map((h) => document.getElementById(h.id)).filter(Boolean);

    // A zero-height line across the viewport centre decides which hop is "active".
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveHop(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));

    // Where each hop sits on the 0..1 scroll axis, so the rail can place its markers.
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = {};
      els.forEach((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const p = max > 0 ? (top - window.innerHeight / 2) / max : 0;
        next[el.id] = Math.min(1, Math.max(0, p));
      });
      setPositions(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, [hops]);

  const value = useMemo(
    () => ({
      hops,
      activeHop,
      activeIndex: hops.findIndex((h) => h.id === activeHop),
      positions,
    }),
    [hops, activeHop, positions],
  );

  return <TraceContext.Provider value={value}>{children}</TraceContext.Provider>;
}

export function useTrace() {
  const ctx = useContext(TraceContext);
  if (!ctx) throw new Error('useTrace must be used inside <TraceProvider>');
  return ctx;
}
