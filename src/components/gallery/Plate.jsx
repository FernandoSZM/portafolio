import { memo, useId, useState } from 'react';

// Decorative print studies, built once. The scroll transition transforms the
// whole plate, never the individual contours.
const folds = Array.from({ length: 58 }, (_, i) => {
  const t = i / 57;
  const x = 244 + t * 512;
  const y = 350 + 48 * Math.sin(t * Math.PI * 2);
  const turn = 62 - 132 * t;
  return <rect key={i} x="-120" y="-183" width="240" height="366" rx="42"
    transform={`translate(${x} ${y}) rotate(${turn}) skewY(-18)`} />;
});

function GlassStudy() {
  const id = useId();
  return (
    <svg className="glass-study" viewBox="0 0 1000 700" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#ecffb6" />
          <stop offset=".08" stopColor="#59eda0" />
          <stop offset=".26" stopColor="#128869" />
          <stop offset=".47" stopColor="#062b26" />
          <stop offset=".69" stopColor="#073e31" />
          <stop offset=".92" stopColor="#60edac" />
          <stop offset="1" stopColor="#e6ef68" />
        </linearGradient>
        <linearGradient id={id + '-body'} x1="0" x2=".95" y1="0" y2=".75">
          <stop stopColor="#b8fba2" stopOpacity=".35" />
          <stop offset=".32" stopColor="#157b5c" stopOpacity=".16" />
          <stop offset=".72" stopColor="#001612" stopOpacity=".45" />
          <stop offset="1" stopColor="#037d55" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <g transform="rotate(-25 500 350)" stroke={`url(#${id})`} strokeWidth="2.2" fill={`url(#${id}-body)`}>
        {folds}
      </g>
    </svg>
  );
}

const waves = Array.from({ length: 54 }, (_, i) => {
  const y = i * 13;
  return <path key={i} strokeWidth={2 + 8 * Math.sin(i * Math.PI / 54)}
    d={`M-30 ${y - 190} C340 ${y + 560} 620 ${y - 605} 1030 ${y + 150}`} />;
});

function DotStudy() {
  return (
    <svg className="dot-study" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeDasharray=".1 14">{waves}</g>
    </svg>
  );
}

const leaves = Array.from({ length: 48 }, (_, i) =>
  <ellipse key={i} rx="118" ry="252" cx="500" cy="185" transform={`rotate(${i * 137.5} 500 350)`} />,
);

function PaperStudy() {
  const id = useId();
  return (
    <svg className="paper-study" viewBox="0 0 1000 700" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1" y2=".5">
          <stop stopColor="#8c351d" />
          <stop offset=".6" stopColor="#f99944" />
          <stop offset="1" stopColor="#ffe397" />
        </linearGradient>
      </defs>
      <g transform="translate(125 87.5) scale(.75)" fill={`url(#${id})`} fillOpacity=".76" stroke="#ffebb1">
        {leaves}
      </g>
    </svg>
  );
}

const streaks = Array.from({ length: 70 }, (_, i) =>
  <path key={i} d={`M-50 ${115 + 11 * i} Q${600 + 5 * i} ${480 + 6 * i} 1060 ${-200 + 8 * i}`}
    strokeWidth={i % 9 ? 1.4 : 4} />,
);

function LightStudy() {
  const id = useId();
  return (
    <svg className="light-study" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#00263a" />
          <stop offset=".5" stopColor="#3b7890" />
          <stop offset=".78" stopColor="#dcfff8" />
          <stop offset="1" stopColor="#25687d" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} fill="none">{streaks}</g>
    </svg>
  );
}

const studies = { numora: GlassStudy, 'lottolab-cr': DotStudy, 'tcu-584': PaperStudy, 'motoradar-cr': LightStudy };

function Plate({ project, language, expanded = false }) {
  const [failed, setFailed] = useState(false);
  const { preview, slug } = project;
  const Study = studies[slug] ?? GlassStudy;
  const alt = preview?.alt?.[language];
  const real = preview?.src && alt && !failed;
  return (
    <div className="plate">
      {real ? (
        <img src={preview.src} srcSet={preview.srcSet} alt={alt} width={preview.width} height={preview.height}
          sizes={expanded ? '92vw' : 'auto, (max-width: 900px) 90vw, 54vw'}
          loading={expanded ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
      ) : (
        <>
          <Study />
          <span className="temporary">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="1.6" /><path d="M4 19l5-5 3 3 5-6 4 5" />
            </svg>
            {language === 'es' ? 'Imagen temporal' : 'Temporary image'}
          </span>
        </>
      )}
    </div>
  );
}

export default memo(Plate);
