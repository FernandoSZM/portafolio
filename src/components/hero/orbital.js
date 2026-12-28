const TAU = Math.PI * 2;
const samples = 240;

// Mix #21765A with #E6EF68 only at the lit ends of the scale.
const palette = Array.from({ length: 64 }, (_, i) => {
  const blend = Math.max(0, (i - 28) / 35);
  const opacity = Math.min(1, 0.23 + i / 36);
  return `rgba(${33 + 197 * blend}, ${118 + 121 * blend}, ${90 + 14 * blend}, ${opacity})`;
});

// Bend each loop out of its plane. Nearby strands fan apart and cross again.
function strand(radius, phase, offset) {
  const points = new Float32Array(samples * 3);
  for (let i = 0; i < samples; i++) {
    const angle = TAU * i / samples;
    const wave = 2 * angle + phase;
    const r = radius + 0.055 * Math.cos(wave) + offset * 0.06;
    points[i * 3] = r * Math.cos(angle);
    points[i * 3 + 1] = r * Math.sin(angle);
    points[i * 3 + 2] = 0.17 * Math.sin(wave) + 0.13 * offset * Math.cos(angle + phase);
  }
  return points;
}

function family(count, radius, tilt, roll, phase, accent) {
  return Array.from({ length: count }, (_, i) => {
    const offset = (i / (count - 1) - 0.5) * 2;
    return {
      points: strand(radius, phase, offset),
      tilt: tilt + offset * 0.16,
      roll: roll + offset * 0.11,
      phase: phase + offset * 0.24,
      accent: accent && i === count - 1,
    };
  });
}

const curves = [
  ...family(10, 0.93, 0.94, -0.57, 0.6, true),
  ...family(8, 0.87, 1.02, 0.79, 2.4, false),
  ...family(7, 0.84, 0.86, 1.89, 4.2, false),
  ...family(3, 1, 0.42, -0.28, 1.6, true),
];

function drawGlint(context, x, y, depth) {
  const radius = context.lineWidth * (1.6 + depth);
  context.globalAlpha = 0.45 + depth * 0.55;
  context.fillStyle = '#E6EF68';
  context.shadowColor = '#E6EF68';
  context.shadowBlur = 7;
  context.beginPath();
  context.arc(x, y, radius, 0, TAU);
  context.fill();
  context.shadowBlur = 0;
  context.globalAlpha = 1;
}

export function drawOrbit(context, size, time) {
  const scale = size * 0.395;
  const layers = palette.map(() => new Path2D());
  const glints = [];
  context.clearRect(0, 0, size, size);
  context.lineCap = 'round';
  context.lineWidth = Math.min(1.25, 0.73 + size * 0.0006);

  for (const curve of curves) {
    const { points, phase, accent } = curve;
    const tilt = curve.tilt + 0.19 * Math.sin(time * 0.13 + phase);
    const roll = curve.roll + time * 0.074 + 0.18 * Math.sin(time * 0.1 + phase);
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const highlight = (phase + time * 0.19) % TAU * samples / TAU;
    let layer;
    let lastX, lastY;

    // Rotate in 3D, then project from a camera six radii away.
    for (let i = 0; i <= samples; i++) {
      const index = (i % samples) * 3;
      const x = points[index];
      const y = points[index + 1] * ct - points[index + 2] * st;
      const z = points[index + 1] * st + points[index + 2] * ct;
      const perspective = scale / (1 - z / 6);
      const px = size / 2 + (x * cr - y * sr) * perspective;
      const py = size / 2 + (x * sr + y * cr) * perspective;

      if (i > 0) {
        const depth = Math.max(0, Math.min(1, (z + 1) / 2));
        const light = accent ? Math.max(0, Math.cos(TAU * (i - highlight) / samples)) ** 10 : 0;
        const tone = Math.round(38 * depth + light * (46 - 21 * depth));
        if (accent && i - 1 <= highlight && highlight < i) {
          // Interpolate along the segment so slow motion never snaps between samples.
          const f = highlight - (i - 1);
          glints.push([lastX + f * (px - lastX), lastY + f * (py - lastY), depth]);
        }
        if (layers[tone] !== layer) {
          layer = layers[tone];
          layer.moveTo(lastX, lastY);
        }
        layer.lineTo(px, py);
      }
      lastX = px;
      lastY = py;
    }
  }

  // Batch fragments by tone, drawing the brighter foreground last.
  layers.forEach((path, i) => {
    context.strokeStyle = palette[i];
    context.stroke(path);
  });
  for (const glint of glints) drawGlint(context, ...glint);
}
