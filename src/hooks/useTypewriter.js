import { useEffect, useState } from 'react';

export function useTypewriter(text, speed = 40, delay = 0) {
  const [out, setOut] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text);
      return;
    }
    let i = 0;
    let timer = setTimeout(function step() {
      i += 1;
      setOut(text.slice(0, i));
      if (i < text.length) timer = setTimeout(step, speed + Math.random() * speed);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, speed, delay]);

  return out;
}
