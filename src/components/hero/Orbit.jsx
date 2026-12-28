import { useEffect, useRef, useState } from 'react';
import { drawOrbit } from './orbital.js';
import fallbackImage from '../../assets/orbit.webp';

const speed = 2;

function Orbit({ es, paused, visible, onToggle }) {
  const canvas = useRef(null);
  const motion = useRef({ time: 0, x: 0, y: 0 });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (fallback) return;
    const surface = canvas.current;
    const context = surface.getContext?.('2d');
    if (!context || !window.Path2D || !window.ResizeObserver || !window.IntersectionObserver) {
      setFallback(true);
      return;
    }

    let size = 0;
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

    function follow(event) {
      if (event.pointerType !== 'mouse') return;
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
    resize.observe(surface);
    if (visible && !paused) {
      frame = requestAnimationFrame(animate);
      window.addEventListener('pointermove', follow);
      document.documentElement.addEventListener('pointerleave', center);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', center);
    };
  }, [paused, visible, fallback]);

  const label = paused
    ? (es ? 'Reproducir animaciones' : 'Play animations')
    : (es ? 'Pausar animaciones' : 'Pause animations');

  return (
    <div className="orbit">
      {fallback ? <img src={fallbackImage} alt="" /> : <canvas ref={canvas} aria-hidden="true" />}
      {onToggle && (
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
