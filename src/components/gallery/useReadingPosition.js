import { useLayoutEffect, useState } from 'react';

export default function useReadingPosition(rail) {
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const entries = [...rail.current.children];
    const header = document.querySelector('.archive-bar');
    const archive = document.getElementById('archive');
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    let starts, end, frame, current, timer;
    let navigating = false;

    function onAnchorClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) return;
      const link = event.target.closest('.gallery a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      navigating = true;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
      schedule();
    }

    function update() {
      frame = undefined;
      const y = window.scrollY;
      const index = y >= end - 1 ? entries.length - 1 :
        Math.max(0, starts.findLastIndex(start => y >= start));
      if (current !== index) {
        current = index;
        setActive(index);
      }
      // Passive reading replaces only the current entry. During a smooth
      // jump keep the requested hash intact while passing other chapters.
      if (navigating) return;
      const hash = y <= 1 && index === 0 ? '' : '#' + entries[index].id;
      if (location.hash !== hash) {
        history.replaceState(history.state, '', location.pathname + location.search + hash);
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
      if (!navigating) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        navigating = false;
        schedule();
      }, 160);
    }

    function restore() {
      clearTimeout(timer);
      navigating = false;
      const target = entries.find(entry => location.hash === '#' + entry.id) ?? archive;
      document.querySelector('.gallery dialog[open]')?.close();
      target.scrollIntoView({ behavior: 'instant' });
      measure();
    }

    restore();
    const observer = window.ResizeObserver && new ResizeObserver(measure);
    [header, ...entries, document.body].forEach(node => observer?.observe(node));
    document.addEventListener('click', onAnchorClick);
    window.addEventListener('popstate', restore);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      history.scrollRestoration = previousRestoration;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('popstate', restore);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
    };
  }, [rail]);

  return active;
}
