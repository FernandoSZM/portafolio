import { useId, useState } from 'react';
import frcho from './frcho.webp';
import frchoSmall from './frcho-small.webp';

// Lab-only capture from the demo linked in the catalog. A catalog preview takes precedence.
const captures = {
  'frcho-clothing-store': {
    src: frcho,
    srcSet: `${frchoSmall} 798w, ${frcho} 1425w`,
    width: 1425,
    height: 900,
    alt: {
      es: 'Portada de FRCHO con el lema “Own your everyday” sobre una fotografía de una esquina de San José.',
      en: 'FRCHO homepage with “Own your everyday” over a photograph of a San José street corner.',
    },
  },
};

// Abstract printing patterns for the temporary covers, independent of product data.
const slices = Array.from({ length: 144 }, (_, i) => {
  const angle = i * Math.PI / 72;
  const x = 400 + 209 * Math.cos(angle);
  const y = 270 + 106 * Math.sin(angle);
  const tilt = 54 * Math.cos(angle) + 30 * Math.sin(2 * angle);
  return {
    x, y, tilt,
    depth: Math.sin(angle),
    radius: 59 + 32 * Math.cos(2 * angle + 1),
  };
}).sort((a, b) => a.depth - b.depth);

function Fold() {
  const id = useId();
  return (
    <svg className="study-fold" aria-hidden="true" viewBox="0 0 800 540">
      <defs>
        <linearGradient id={id} x1="0" x2="0.8" y1="0" y2="1">
          <stop stopColor="#d9ffaf" />
          <stop offset="0.16" stopColor="#55df9f" />
          <stop offset="0.41" stopColor="#074438" />
          <stop offset="0.6" stopColor="#082e2a" />
          <stop offset="0.88" stopColor="#21926b" />
          <stop offset="1" stopColor="#c6ed7f" />
        </linearGradient>
      </defs>
      <g transform="translate(60 54) scale(.87) rotate(-22 400 270)" stroke={`url(#${id})`} strokeWidth="1.6" fill="#041e19" fillOpacity=".22">
        {slices.map(({ x, y, tilt, radius }, i) => (
          <ellipse key={i} rx={radius} ry="135" transform={`translate(${x} ${y}) rotate(${tilt})`} />
        ))}
      </g>
    </svg>
  );
}

const rows = Array.from({ length: 42 }, (_, i) => {
  const y = i * 7;
  return <path key={i} d={`M-40 ${y - 110} C170 ${y + 228} 275 ${y - 295} 584 ${y + 68}`}
    strokeWidth={1 + 4.8 * Math.sin(i * Math.PI / 42)} />;
});

function Halftone() {
  return (
    <svg className="study-dots" aria-hidden="true" viewBox="0 0 540 260" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeDasharray="0.1 8">{rows}</g>
    </svg>
  );
}

export default function Preview({ project, language, expanded = false }) {
  const [failed, setFailed] = useState(false);
  const preview = project.preview ?? captures[project.slug];
  const alt = preview?.alt?.[language];
  if (preview?.src && alt && !failed) {
    return (
      <span className="work-preview">
        <img src={preview.src} srcSet={preview.srcSet} alt={alt}
          sizes={expanded ? '(max-width: 960px) 92vw, 880px' : 'auto, (max-width: 960px) 90vw, 56vw'}
          width={preview.width} height={preview.height}
          loading={expanded ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
      </span>
    );
  }

  return (
    <span className="work-preview">
      {project.slug === 'numora' ? <Fold /> : <Halftone />}
      <span className="work-temporary">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="1.6" />
          <path d="M4 19l5-5 3 3 5-6 4 5" />
        </svg>
        {language === 'es' ? 'Imagen temporal' : 'Temporary image'}
      </span>
    </span>
  );
}
