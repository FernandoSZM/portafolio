import { useEffect, useRef, useState } from 'react';
import { drawOrbit } from '../orbital/orbital.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const speed = 2;

// The original renderer blends two fixed endpoints. Its red channel gives
// the blend factor (red - 33) / (212 - 33). Remap just the bright endpoint
// in sRGB for both the canvas and the still, preserving the original alpha.
function OrbitTint() {
  const matrix = useRef(null);
  useEffect(() => {
    const accent = getComputedStyle(matrix.current).getPropertyValue('--lime').trim();
    const rows = [212, 244, 91].map((original, channel) => {
      const target = parseInt(accent.slice(1 + 2 * channel, 3 + 2 * channel), 16);
      const delta = (target - original) / (212 - 33);
      const row = [delta, 0, 0, 0, -delta * 33 / 255];
      row[channel] += 1;
      return row.join(' ');
    });
    matrix.current.setAttribute('values', [...rows, '0 0 0 1 0'].join(' '));
  }, []);
  return (
    <svg className="tint" aria-hidden="true">
      <filter id="orbit-tint" colorInterpolationFilters="sRGB">
        <feColorMatrix ref={matrix} type="matrix" />
      </filter>
    </svg>
  );
}

function Orbit({ es, paused, onToggle }) {
  const canvas = useRef(null);
  const motion = useRef({ time: 0, x: 0, y: 0 });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (fallback) return;
    const surface = canvas.current;
    const context = surface.getContext('2d');
    if (!context || !window.Path2D || !window.ResizeObserver || !window.IntersectionObserver) {
      setFallback(true);
      return;
    }

    let size = 0;
    let visible = false;
    let frame, previous;
    const position = motion.current;
    let targetX = 0, targetY = 0;

    function render() {
      drawOrbit(context, size, position.time);
    }

    function animate(now) {
      const delta = Math.min(100, now - (previous ?? now));
      previous = now;
      position.time += delta * speed / 1000;
      const ease = 1 - Math.exp(-delta / 240);
      position.x += (targetX - position.x) * ease;
      position.y += (targetY - position.y) * ease;
      surface.style.transform = `translate(${position.x}px, ${position.y}px)`;
      render();
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = undefined;
      if (visible && !paused && !document.hidden) frame = requestAnimationFrame(animate);
    }

    function follow(event) {
      if (paused || event.pointerType !== 'mouse' || reducedMotion.matches) return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 20;
      targetY = (event.clientY / window.innerHeight - 0.5) * 16;
    }

    function center() {
      targetX = targetY = 0;
    }

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      if (!size) return;
      const pixels = Math.round(size * Math.min(window.devicePixelRatio, 2));
      surface.width = surface.height = pixels;
      context.setTransform(pixels / size, 0, 0, pixels / size, 0, 0);
      render();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    resize.observe(surface);
    observer.observe(surface);
    window.addEventListener('pointermove', follow);
    document.documentElement.addEventListener('pointerleave', center);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', center);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [paused, fallback]);

  const label = paused
    ? (es ? 'Reproducir animaciones' : 'Play animations')
    : (es ? 'Pausar animaciones' : 'Pause animations');

  return (
    <div className="orbit">
      <OrbitTint />
      {fallback ? <img src="./orbit.webp" alt="" /> : <canvas ref={canvas} aria-hidden="true" />}
      {(!fallback || !reducedMotion.matches) && (
        <button aria-label={label} title={label} onClick={onToggle}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {paused ? <path d="M7 5l11 7-11 7Z" /> : <path d="M9 6v12m6-12v12" />}
          </svg>
        </button>
      )}
    </div>
  );
}

export default Orbit;
