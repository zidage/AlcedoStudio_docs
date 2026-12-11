// A small procedural "photo" for the interface demos: a sunset over hills.
// The scopes, the navigator and the color probe all read the same function, so
// every number a demo shows comes from the pixels it draws.

export type Rgb = readonly [number, number, number];

export const SCENE_W = 192;
export const SCENE_H = 128;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: Rgb, b: Rgb, t: number): Rgb =>
  [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

// Linear-ish values in 0..1 before the display encoding below.
function sceneLinear(u: number, v: number): Rgb {
  const skyTop: Rgb = [0.05, 0.09, 0.26];
  const skyMid: Rgb = [0.42, 0.25, 0.42];
  const skyLow: Rgb = [1.0, 0.52, 0.2];
  let sky = v < 0.32 ? mix3(skyTop, skyMid, smooth(0, 0.32, v)) : mix3(skyMid, skyLow, smooth(0.32, 0.6, v));
  // Sun and its glow.
  const dx = (u - 0.68) * 1.5;
  const dy = v - 0.5;
  const d = Math.sqrt(dx * dx + dy * dy);
  const glow = Math.exp(-d * 7) * 0.9;
  sky = [sky[0] + glow, sky[1] + glow * 0.75, sky[2] + glow * 0.35];
  if (d < 0.055) sky = [1.6, 1.45, 1.05];

  const far = 0.56 + 0.035 * Math.sin(u * 7.0 + 0.4) + 0.02 * Math.sin(u * 17.0);
  const near = 0.7 + 0.06 * Math.sin(u * 3.2 + 2.1) + 0.015 * Math.sin(u * 23.0);
  if (v > near) {
    const t = smooth(near, 1, v);
    const rim = Math.exp(-(v - near) * 40) * 0.25;
    return [mix(0.16, 0.05, t) + rim, mix(0.13, 0.06, t) + rim * 0.6, mix(0.06, 0.03, t)];
  }
  if (v > far) {
    const haze = 1 - smooth(far, near, v);
    return mix3([0.2, 0.12, 0.22], [0.55, 0.32, 0.36], haze * 0.55);
  }
  return sky;
}

// Version B of the comparison, in display-encoded values: warmer, with an S curve.
function gradeB(c: Rgb): Rgb {
  const s = (x: number) => {
    const y = clamp(x);
    return y < 0.5 ? 2 * y * y * 0.85 + y * 0.15 : 1 - 2 * (1 - y) * (1 - y) * 0.85 - (1 - y) * 0.15;
  };
  return [s(c[0] * 1.06), s(c[1]), s(c[2] * 0.88)];
}

export function sceneColor(u: number, v: number, version: 'A' | 'B' = 'A'): Rgb {
  const lin = sceneLinear(clamp(u), clamp(v));
  const enc: Rgb = [Math.pow(clamp(lin[0]), 1 / 2.2), Math.pow(clamp(lin[1]), 1 / 2.2), Math.pow(clamp(lin[2]), 1 / 2.2)];
  const out = version === 'B' ? gradeB(enc) : enc;
  return [Math.round(255 * clamp(out[0])), Math.round(255 * clamp(out[1])), Math.round(255 * clamp(out[2]))];
}

let cache: Record<'A' | 'B', Uint8ClampedArray | null> = {A: null, B: null};

export function scenePixels(version: 'A' | 'B' = 'A'): Uint8ClampedArray {
  const hit = cache[version];
  if (hit) return hit;
  const data = new Uint8ClampedArray(SCENE_W * SCENE_H * 4);
  for (let y = 0; y < SCENE_H; y++) {
    for (let x = 0; x < SCENE_W; x++) {
      const [r, g, b] = sceneColor((x + 0.5) / SCENE_W, (y + 0.5) / SCENE_H, version);
      const i = (y * SCENE_W + x) * 4;
      data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
    }
  }
  cache = {...cache, [version]: data};
  return data;
}

export function paintScene(canvas: HTMLCanvasElement, version: 'A' | 'B' = 'A'): void {
  canvas.width = SCENE_W;
  canvas.height = SCENE_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const img = ctx.createImageData(SCENE_W, SCENE_H);
  img.data.set(scenePixels(version));
  ctx.putImageData(img, 0, 0);
}
