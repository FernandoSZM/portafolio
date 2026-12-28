import { useLayoutEffect, useState } from 'react';

// Measure only after layout changes. Scrolling needs a single scrollY read,
// and crossing a section boundary is the only thing that updates React.
export default function useReadingPosition(rail) {
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const entries = [...rail.current.children];
    const header = document.querySelector('.archive-bar');
    let starts, end, frame, current;

    function update() {
      frame = undefined;
      const y = window.scrollY;
      const index = y >= end - 1 ? entries.length - 1 :
        Math.max(0, starts.findLastIndex(start => y >= start));
      if (current !== index) {
        current = index;
        setActive(index);
      }
    }

    function measure() {
      const top = header.offsetHeight;
      const marker = top + (window.innerHeight - top) / 2;
      const y = window.scrollY;
      starts = entries.map(entry => entry.getBoundingClientRect().top + y - marker);
      end = document.documentElement.scrollHeight - window.innerHeight;
      cancelAnimationFrame(frame);
      update();
    }

    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(update);
    }

    const initial = entries.find(entry => location.hash === '#' + entry.id);
    if (initial && !window.scrollY) initial.scrollIntoView({ behavior: 'instant' });
    measure();
    const observer = window.ResizeObserver && new ResizeObserver(measure);
    [header, ...entries, document.body].forEach(node => observer?.observe(node));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
    };
  }, [rail]);

  return active;
}
