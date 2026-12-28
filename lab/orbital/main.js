import { drawOrbit } from './orbital.js';

const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
const play = document.querySelector('#play');
const status = document.querySelector('#status');
const speeds = document.querySelectorAll('[data-speed]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let playing = !reducedMotion.matches;
let visible = false;
let speed = 1;
let time = 0;
let size = 0;
let frame;
let previous;

function render() {
  drawOrbit(context, size, time);
}

function animate(now) {
  if (previous !== undefined) time += Math.min(now - previous, 100) * speed / 1000;
  previous = now;
  render();
  frame = requestAnimationFrame(animate);
}

function syncPlayback() {
  cancelAnimationFrame(frame);
  previous = undefined;
  if (playing && visible && !document.hidden) frame = requestAnimationFrame(animate);
  document.body.classList.toggle('running', playing);
  play.title = playing ? 'Pausar' : 'Reproducir';
  play.setAttribute('aria-label', play.title);
  status.textContent = playing ? 'En movimiento' : 'En pausa';
}

play.addEventListener('click', () => {
  playing = !playing;
  syncPlayback();
});

document.querySelector('#reset').addEventListener('click', () => {
  time = 0;
  previous = undefined;
  render();
});

for (const button of speeds) {
  button.addEventListener('click', () => {
    speed = Number(button.dataset.speed);
    for (const option of speeds) option.setAttribute('aria-pressed', String(option === button));
  });
}

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    playing = false;
    syncPlayback();
  }
});

new ResizeObserver(([entry]) => {
  size = entry.contentRect.width;
  if (!size) return;
  const pixels = Math.round(size * Math.min(window.devicePixelRatio, 2));
  canvas.width = canvas.height = pixels;
  context.setTransform(pixels / size, 0, 0, pixels / size, 0, 0);
  render();
}).observe(canvas);

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncPlayback();
}).observe(canvas);

document.addEventListener('visibilitychange', syncPlayback);
syncPlayback();
