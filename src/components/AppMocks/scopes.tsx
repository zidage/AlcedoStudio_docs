import {useEffect, useRef, type ReactNode} from 'react';
import {SCENE_H, SCENE_W, paintScene, scenePixels, type Rgb} from './scene';

export type ScopeKind = 'navigator' | 'histogram' | 'waveform' | 'parade' | 'vectorscope';

export type Marker = {rgb: Rgb; u: number; label?: string};

const CH = ['#e0605a', '#62c46a', '#5f8fe6'];

function luma(r: number, g: number, b: number) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function drawHistogram(ctx: CanvasRenderingContext2D, w: number, h: number, px: Uint8ClampedArray) {
  const bins = [new Float32Array(64), new Float32Array(64), new Float32Array(64)];
  for (let i = 0; i < px.length; i += 4) for (let c = 0; c < 3; c++) bins[c][px[i + c] >> 2] += 1;
  // Square-root scale keeps one tall peak from flattening the rest.
  let peak = 0;
  for (const b of bins) for (const v of b) peak = Math.max(peak, Math.sqrt(v));
  ctx.globalCompositeOperation = 'lighter';
  bins.forEach((b, c) => {
    ctx.fillStyle = CH[c] + '88';
    ctx.beginPath();
    ctx.moveTo(0, h);
    b.forEach((v, i) => ctx.lineTo((i / 63) * w, h - (Math.sqrt(v) / peak) * (h - 4)));
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  });
  ctx.globalCompositeOperation = 'source-over';
}

function drawColumns(ctx: CanvasRenderingContext2D, x0: number, w: number, h: number, px: Uint8ClampedArray, channel: number | 'rgb') {
  ctx.globalCompositeOperation = 'lighter';
  for (let y = 0; y < SCENE_H; y += 1) {
    for (let x = 0; x < SCENE_W; x += 1) {
      const i = (y * SCENE_W + x) * 4;
      const sx = x0 + (x / SCENE_W) * w;
      if (channel === 'rgb') {
        for (let c = 0; c < 3; c++) {
          ctx.fillStyle = CH[c] + '12';
          ctx.fillRect(sx, h - (px[i + c] / 255) * (h - 2) - 1, 1.2, 1.2);
        }
      } else {
        ctx.fillStyle = CH[channel] + '1c';
        ctx.fillRect(sx, h - (px[i + channel] / 255) * (h - 2) - 1, 1.2, 1.2);
      }
    }
  }
  ctx.globalCompositeOperation = 'source-over';
}

function drawGuides(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.strokeStyle = 'rgba(200,200,200,0.12)';
  ctx.lineWidth = 1;
  for (const f of [0.25, 0.5, 0.75]) {
    ctx.beginPath();
    ctx.moveTo(0, Math.round(h * f) + 0.5);
    ctx.lineTo(w, Math.round(h * f) + 0.5);
    ctx.stroke();
  }
}

function drawVectorscope(ctx: CanvasRenderingContext2D, s: number, px: Uint8ClampedArray, gain: number) {
  const c = s / 2;
  ctx.strokeStyle = 'rgba(200,200,200,0.14)';
  ctx.beginPath();
  ctx.arc(c, c, c - 3, 0, Math.PI * 2);
  ctx.moveTo(c, 4); ctx.lineTo(c, s - 4);
  ctx.moveTo(4, c); ctx.lineTo(s - 4, c);
  ctx.stroke();
  // Skin-tone line, as on most vectorscopes.
  ctx.strokeStyle = 'rgba(224,160,120,0.25)';
  ctx.beginPath();
  ctx.moveTo(c, c);
  ctx.lineTo(c - (c - 6) * Math.cos(Math.PI * 0.68), c - (c - 6) * Math.sin(Math.PI * 0.68));
  ctx.stroke();
  for (let i = 0; i < px.length; i += 8) {
    const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
    const y = luma(r, g, b);
    const cb = (b - y) / 1.8556, cr = (r - y) / 1.5748;
    ctx.fillStyle = `rgba(${px[i]},${px[i + 1]},${px[i + 2]},0.55)`;
    ctx.fillRect(c + cb * (c - 4) * 2 * gain, c - cr * (c - 4) * 2 * gain, 1.4, 1.4);
  }
}

function markerXY(kind: ScopeKind, m: Marker, w: number, h: number, gain: number): Array<[number, number, string]> {
  const [r, g, b] = m.rgb;
  if (kind === 'waveform') return [0, 1, 2].map((c) => [m.u * w, h - (m.rgb[c] / 255) * (h - 2) - 1, CH[c]]);
  if (kind === 'parade') return [0, 1, 2].map((c) => [(c + m.u) * (w / 3), h - (m.rgb[c] / 255) * (h - 2) - 1, CH[c]]);
  if (kind === 'histogram') return [0, 1, 2].map((c) => [(m.rgb[c] / 255) * w, h - 6, CH[c]]);
  if (kind === 'vectorscope') {
    const y = luma(r / 255, g / 255, b / 255);
    const c = w / 2;
    return [[c + ((b / 255 - y) / 1.8556) * (c - 4) * 2 * gain, c - ((r / 255 - y) / 1.5748) * (c - 4) * 2 * gain, '#e8e8e8']];
  }
  return [];
}

export function ScopeCanvas({kind, version = 'A', markers = [], gain = 1, view, className}: {
  kind: ScopeKind; version?: 'A' | 'B'; markers?: Marker[]; gain?: number;
  view?: {x: number; y: number; w: number; h: number}; className?: string;
}): ReactNode {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (kind === 'navigator') {
      paintScene(canvas, version);
      if (view) {
        const ctx = canvas.getContext('2d')!;
        ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.lineWidth = 3;
        ctx.strokeRect(view.x * SCENE_W, view.y * SCENE_H, view.w * SCENE_W, view.h * SCENE_H);
        ctx.strokeStyle = 'rgba(240,240,240,0.95)';
        ctx.lineWidth = 1;
        ctx.strokeRect(view.x * SCENE_W, view.y * SCENE_H, view.w * SCENE_W, view.h * SCENE_H);
      }
      return;
    }
    const w = kind === 'vectorscope' ? 220 : 300;
    const h = kind === 'vectorscope' ? 220 : 110;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#0f0f0f';
    ctx.fillRect(0, 0, w, h);
    const px = scenePixels(version);
    if (kind === 'histogram') drawHistogram(ctx, w, h, px);
    if (kind === 'waveform') { drawGuides(ctx, w, h); drawColumns(ctx, 0, w, h, px, 'rgb'); }
    if (kind === 'parade') {
      drawGuides(ctx, w, h);
      for (let c = 0; c < 3; c++) drawColumns(ctx, (c * w) / 3 + 1, w / 3 - 2, h, px, c);
    }
    if (kind === 'vectorscope') drawVectorscope(ctx, w, px, gain);
    markers.forEach((m) => {
      markerXY(kind, m, w, h, gain).forEach(([x, y, color]) => {
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = color;
        ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.stroke();
        if (m.label) {
          ctx.fillStyle = '#e8e8e8';
          ctx.font = '10px sans-serif';
          ctx.fillText(m.label, x + 6, y - 5);
        }
      });
    });
  }, [kind, version, markers, gain, view]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
