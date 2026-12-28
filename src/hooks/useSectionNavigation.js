import { useLayoutEffect, useRef, useState } from 'react';

export default function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const destination = useRef(null);
  const scrollTimer = useRef(null);

  // Let native links handle focus, history and scrolling. During a long smooth
  // scroll keep the indicator on the requested link, skipping intermediate ones.
  function onAnchorClick(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target?.matches('main > section')) return;

    destination.current = target;
    setActiveSection(target.id);
    clearTimeout(scrollTimer.current);
    // Clicking a link that's already in position won't fire a scroll event.
    scrollTimer.current = setTimeout(() => { destination.current = null; }, 180);
  }

  useLayoutEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    const header = document.querySelector('.header');
    let frame;

    function measure() {
      frame = undefined;
      if (destination.current) return;
      const top = header.getBoundingClientRect().bottom;
      const marker = top + Math.min(180, (window.innerHeight - top) * 0.25);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? sections.at(-1) :
        sections.findLast(section => section.getBoundingClientRect().top <= marker);
      setActiveSection(current?.id ?? 'hero');
    }

    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(measure);
    }

    function release() {
      clearTimeout(scrollTimer.current);
      destination.current = null;
      schedule();
    }

    function onScroll() {
      if (!destination.current) return schedule();
      clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(release, 140);
    }

    // The browser may resolve a deep link before React has mounted its target.
    const initial = sections.find(section => location.hash === '#' + section.id);
    if (initial && window.scrollY === 0) initial.scrollIntoView({ behavior: 'instant' });
    measure();
    const observer = window.ResizeObserver && new ResizeObserver(schedule);
    sections.forEach(section => observer?.observe(section));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('keydown', release);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(scrollTimer.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('keydown', release);
    };
  }, []);

  return { activeSection, onAnchorClick };
}
