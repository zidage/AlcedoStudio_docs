import {useEffect, useMemo, useRef, useState, type DragEvent, type MouseEvent, type PointerEvent, type ReactNode} from 'react';
import {Frame, Icon, useT, type Text} from './common';
import {SceneCanvas} from './editor';
import {SCENE_H, SCENE_W, sceneColor, scenePixels} from './scene';
import styles from './styles.module.css';

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// A range input that looks like AlcedoSlider (handle inside the rail) and resets on double-click.
function RangeRow({label, min, max, step, value, def, onChange, format}: {
  label: string; min: number; max: number; step: number; value: number; def: number;
  onChange: (v: number) => void; format?: (v: number) => string;
}): ReactNode {
  return <div className={styles.slider} onDoubleClick={() => onChange(def)}>
    <div className={styles.sliderHead}><span>{label}</span><span className={styles.num}>{format ? format(value) : value}</span></div>
    <input className={styles.rangeInput} type="range" min={min} max={max} step={step} value={value}
      onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
  </div>;
}

function Toggle({label, on, onChange, disabled}: {label: string; on: boolean; onChange: (v: boolean) => void; disabled?: boolean}): ReactNode {
  return <label className={styles.row} style={{opacity: disabled ? 0.45 : 1}}>
    <span>{label}</span>
    <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
  </label>;
}

// ---------------------------------------------------------------------------
// RAW Decode (EditorRawDecodePanel.qml) with the white balance eyedropper

export function RawDecodePanelMock(): ReactNode {
  const t = useT();
  const [denoise, setDenoise] = useState(false);
  const [method, setMethod] = useState<'auto' | 'neural' | 'lmmse'>('auto');
  const [highlights, setHighlights] = useState(true);
  const [lens, setLens] = useState(true);
  const [armed, setArmed] = useState(false);
  const [wb, setWb] = useState<{mode: 'shot' | 'custom'; temp: number; tint: number}>({mode: 'shot', temp: 5450, tint: 4});

  const pick = (e: MouseEvent<HTMLDivElement>) => {
    if (!armed) return;
    const box = e.currentTarget.getBoundingClientRect();
    const [r, g, b] = sceneColor((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    // Illustration only: a warm sample asks for a lower temperature, a green one for magenta tint.
    const temp = Math.round(clamp(5450 * Math.pow((b + 8) / (r + 8), 0.8), 2000, 15000) / 50) * 50;
    const tint = Math.round(clamp(((r + b) / 2 - g) / 2, -150, 150));
    setWb({mode: 'custom', temp, tint});
    setArmed(false);
  };

  return <Frame title={['RAW 解码面板', 'RAW Decode panel']}
    hint={['界面示意：点“白平衡吸管”再点照片，模式会切到“自定义”。示例里的色温由这张合成图的颜色估算，只用于演示', 'Interface demo: click White Balance Eyedropper, then the photo, and the mode switches to Custom. The temperature here is estimated from the colors of this synthetic image, for illustration only']}>
    <div className={styles.panelDemo}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>{t(['RAW 解码', 'RAW Decode'])}</div>
        <div className={styles.section}>
          <div className={styles.sectionTitle}>{t(['相机配置文件', 'Camera Profile'])}</div>
          <select className={styles.select} style={{width: '100%'}} defaultValue="b"><option value="b">{t(['内置', 'Built-in'])}</option><option>Nikon Z 6III Camera Standard</option></select>
        </div>
        <div className={styles.section}>
          <div className={styles.sectionTitle}>{t(['白平衡', 'White Balance'])}
            <button type="button" className={`${styles.iconButton} ${armed ? styles.buttonOn : ''}`} aria-pressed={armed}
              title={t(['白平衡吸管', 'White Balance Eyedropper'])} onClick={() => setArmed(!armed)}><Icon name="eyedropper" /></button>
          </div>
          <span className={styles.chips}>
            <button type="button" className={styles.chip} aria-pressed={wb.mode === 'shot'} onClick={() => setWb({mode: 'shot', temp: 5450, tint: 4})}>{t(['按拍摄参数', 'As Shot'])}</button>
            <button type="button" className={styles.chip} aria-pressed={wb.mode === 'custom'} onClick={() => setWb({...wb, mode: 'custom'})}>{t(['自定义', 'Custom'])}</button>
          </span>
          <RangeRow label={t(['色温', 'Temperature'])} min={2000} max={15000} step={50} value={wb.temp} def={5450} format={(v) => `${v} K`}
            onChange={(v) => setWb({...wb, mode: 'custom', temp: v})} />
          <RangeRow label={t(['色调', 'Tint'])} min={-150} max={150} step={1} value={wb.tint} def={4}
            onChange={(v) => setWb({...wb, mode: 'custom', tint: v})} />
        </div>
        <div className={styles.section}>
          <div className={styles.sectionTitle}>{t(['镜头校正', 'Lens Calibration'])}</div>
          <Toggle label={t(['启用镜头校正', 'Enable Lens Calibration'])} on={lens} onChange={setLens} />
          <div className={styles.row}><span className={styles.muted}>{t(['自动识别镜头', 'Auto-detect lens'])}</span><span>NIKKOR Z 24-70mm f/4 S</span></div>
        </div>
        <div className={styles.section}>
          <div className={styles.sectionTitle}>{t(['RAW 解码', 'RAW Decode'])}</div>
          <Toggle label={t(['AI 降噪', 'AI Denoise'])} on={denoise} onChange={setDenoise} />
          <div className={styles.row}><span>{t(['方法', 'Method'])}</span>
            {denoise ? <span className={styles.segmented}><button type="button" aria-pressed disabled>{t(['AI 降噪', 'AI Denoise'])}</button></span>
              : <span className={styles.segmented}>
                {([['auto', ['自动', 'Auto']], ['neural', ['神经网络', 'Neural']], ['lmmse', ['LMMSE', 'LMMSE']]] as Array<[typeof method, Text]>)
                  .map(([id, label]) => <button type="button" key={id} aria-pressed={method === id} onClick={() => setMethod(id)}>{t(label)}</button>)}
              </span>}
          </div>
          <Toggle label={t(['启用高光重建', 'Enable Highlight Reconstruction'])} on={highlights} onChange={setHighlights} />
        </div>
      </div>
      <div className={styles.side}>
        <div onClick={pick} style={{cursor: armed ? 'crosshair' : 'default', position: 'relative'}}>
          <SceneCanvas />
        </div>
        <p className={styles.muted} style={{margin: 0}}>
          {armed ? t(['吸管已就绪：点击照片中本该是中性灰的地方。', 'The eyedropper is armed: click a spot that should be neutral grey.'])
            : t(['自动：Bayer 用 LMMSE，X-Trans 用神经网络。“旧版”只在 X-Trans 照片上出现。', 'Auto: LMMSE for Bayer, Neural for X-Trans. Legacy shows only for X-Trans photos.'])}
        </p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Display Transform with ALDRT (EditorDisplayTransformPanel.qml, aldrt_params.hpp)

const ALDRT: Array<{id: string; label: Text; min: number; max: number; def: number; step: number}> = [
  {id: 'contrast', label: ['对比度', 'Contrast'], min: 0.8, max: 1.8, def: 1.2, step: 0.01},
  {id: 'mid', label: ['中灰', 'Mid Grey'], min: 0.06, max: 0.18, def: 0.1, step: 0.001},
  {id: 'purity', label: ['纯度', 'Purity'], min: 0.5, max: 2, def: 1.28, step: 0.01},
  {id: 'rolloff', label: ['高光滚降', 'Highlight Roll-off'], min: 0.5, max: 3, def: 1.28, step: 0.01},
  {id: 'dye', label: ['染料耦合', 'Dye Coupling'], min: 0.8, max: 1, def: 1, step: 0.01},
  {id: 'hue', label: ['色相流', 'Hue Flow'], min: 0, max: 2, def: 0.8, step: 0.01},
  {id: 'gamut', label: ['色域色相流', 'Gamut Hue Flow'], min: 0, max: 2, def: 0.7, step: 0.01},
];
const EOTFS: Text[] = [['sRGB', 'sRGB'], ['伽马 2.2', 'Gamma 2.2'], ['BT.1886', 'BT.1886'], ['伽马 2.6', 'Gamma 2.6'], ['伽马 1.8', 'Gamma 1.8'], ['ST 2084 (PQ)', 'ST 2084 (PQ)'], ['HLG', 'HLG'], ['线性', 'Linear']];

// The tone scale plotted here is a generic filmic curve driven by the sliders, not ALDRT itself.
function toneScale(x: number, contrast: number, mid: number, rolloff: number) {
  const y = Math.pow(x / 0.18, contrast) * mid;
  return y / (1 + y / Math.max(0.2, rolloff));
}

export function AldrtPanelMock(): ReactNode {
  const t = useT();
  const [method, setMethod] = useState<'aldrt' | 'aces' | 'film'>('aldrt');
  const [vals, setVals] = useState<Record<string, number>>(Object.fromEntries(ALDRT.map((s) => [s.id, s.def])));
  const [space, setSpace] = useState('Rec.709');
  const [eotf, setEotf] = useState(1);
  const [peak, setPeak] = useState(100);
  const hdr = eotf >= 5;

  const path = useMemo(() => {
    const pts: string[] = [];
    const top = toneScale(64, vals.contrast, vals.mid, vals.rolloff);
    for (let i = 0; i <= 80; i++) {
      const stops = -8 + (i / 80) * 16;
      const y = toneScale(0.18 * Math.pow(2, stops), vals.contrast, vals.mid, vals.rolloff) / top;
      pts.push(`${(i / 80) * 300},${110 - y * 100}`);
    }
    return 'M' + pts.join(' L');
  }, [vals]);

  return <Frame title={['显示变换：ALDRT', 'Display Transform: ALDRT']}
    hint={['界面示意：滑块范围和默认值来自 aldrt_params.hpp，双击滑块恢复默认。右侧曲线只是帮你感受“对比度、中灰、高光滚降”的方向，并非 ALDRT 的真实曲线', 'Interface demo: slider ranges and defaults come from aldrt_params.hpp; double-click a slider to reset it. The curve on the right only shows the direction of Contrast, Mid Grey and Highlight Roll-off; it is not the real ALDRT curve']}>
    <div className={styles.panelDemo}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>{t(['显示变换', 'Display Transform'])}</div>
        <div className={styles.section}>
          <div className={styles.row}><span>{t(['方法', 'Method'])}</span>
            <span className={styles.segmented}>
              {([['aldrt', ['ALDRT', 'ALDRT']], ['aces', ['ACES 2.0', 'ACES 2.0']], ['film', ['胶片印片', 'Film Print']]] as Array<[typeof method, Text]>)
                .map(([id, label]) => <button type="button" key={id} aria-pressed={method === id} onClick={() => setMethod(id)}>{t(label)}</button>)}
            </span>
          </div>
        </div>
        {method === 'aldrt' && <div className={styles.section}>
          <div className={styles.sectionTitle}>ALDRT</div>
          {ALDRT.map((s) => <RangeRow key={s.id} label={t(s.label)} min={s.min} max={s.max} step={s.step} def={s.def} value={vals[s.id]}
            format={(v) => v.toFixed(s.step < 0.01 ? 3 : 2)} onChange={(v) => setVals({...vals, [s.id]: v})} />)}
        </div>}
        {method === 'aces' && <div className={styles.section}>
          <div className={styles.row}><span>{t(['限制色域', 'Limiting Space'])}</span><select className={styles.select}><option>Rec.709</option><option>Rec.2020</option><option>P3-D65</option></select></div>
        </div>}
        {method === 'film' && <div className={styles.section}><p className={styles.muted} style={{margin: 0}}>
          {t(['胶片印片的控件见“胶片模拟”一页。', 'The Film Print controls are on the Film Simulation page.'])}</p></div>}
        {method !== 'film' && <div className={styles.section}>
          <div className={styles.sectionTitle}>{t(['颜色与编码', 'Color & Encoding'])}</div>
          <div className={styles.row}><span>{t(['编码色域', 'Encoding Space'])}</span>
            <select className={styles.select} value={space} onChange={(e) => setSpace(e.target.value)}>{['Rec.709', 'P3-D65', 'Rec.2020'].map((s) => <option key={s}>{s}</option>)}</select></div>
          <div className={styles.row}><span>{t(['编码 EOTF', 'Encoding EOTF'])}</span>
            <select className={styles.select} value={eotf} onChange={(e) => setEotf(Number(e.target.value))}>{EOTFS.map((s, i) => <option key={i} value={i}>{t(s)}</option>)}</select></div>
          <div style={{opacity: hdr ? 1 : 0.45}}>
            <RangeRow label={t(['峰值亮度', 'Peak Luminance'])} min={100} max={1000} step={10} def={100} value={peak}
              format={(v) => `${v} nits`} onChange={(v) => hdr && setPeak(v)} />
          </div>
        </div>}
      </div>
      <div className={styles.side}>
        <svg viewBox="0 0 300 120" role="img" aria-label={t(['影调曲线示意', 'Tone scale sketch'])}>
          {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2="300" y1={110 - f * 100} y2={110 - f * 100} stroke="#2a2a2a" />)}
          <line x1="150" x2="150" y1="0" y2="120" stroke="#333" strokeDasharray="3 3" />
          <path d={path} fill="none" stroke="#e6e6e6" strokeWidth="1.6" />
          <text x="154" y="116" fill="#777" fontSize="9">18%</text>
        </svg>
        <p className={styles.muted} style={{margin: 0}}>{t([`当前输出：${space} + ${EOTFS[eotf][0]}${hdr ? `，峰值 ${peak} nits` : ''}`, `Output: ${space} + ${EOTFS[eotf][1]}${hdr ? `, peak ${peak} nits` : ''}`])}</p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Tone Curve (EditorToneCurveSection.qml)

type Pt = [number, number];
const PRESETS: Array<{id: string; label: Text; pts: Pt[]}> = [
  {id: 'linear', label: ['线性', 'Linear'], pts: [[0, 0], [1, 1]]},
  {id: 'soft', label: ['柔和对比度', 'Soft Contrast'], pts: [[0, 0], [0.25, 0.22], [0.75, 0.78], [1, 1]]},
  {id: 'medium', label: ['中等对比度', 'Medium Contrast'], pts: [[0, 0], [0.25, 0.19], [0.75, 0.81], [1, 1]]},
  {id: 'strong', label: ['强对比度', 'Strong Contrast'], pts: [[0, 0], [0.25, 0.15], [0.75, 0.86], [1, 1]]},
  {id: 'cldigit', label: ['经典数码', 'Cl. Digit'], pts: [[0, 0], [0.18, 0.2], [0.5, 0.62], [1, 1]]},
  {id: '2383', label: ['Kodak 2383', 'Kodak 2383'], pts: [[0, 0.02], [0.3, 0.22], [0.7, 0.8], [1, 0.96]]},
  {id: 'velvia', label: ['Velvia 50', 'Velvia 50'], pts: [[0, 0], [0.3, 0.2], [0.65, 0.78], [1, 1]]},
  {id: 'e100', label: ['Ektachrome E100', 'Ektachrome E100'], pts: [[0, 0], [0.3, 0.25], [0.7, 0.77], [1, 0.98]]},
];

// Monotone cubic (Fritsch-Carlson), so the drawn curve has no overshoot.
function curvePath(pts: Pt[], w: number, h: number): string {
  const p = [...pts].sort((a, b) => a[0] - b[0]);
  const n = p.length;
  if (n < 2) return '';
  const d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / Math.max(1e-6, q[0] - p[i][0]));
  const m = p.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2));
  const out: string[] = [];
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = p[i];
    const [x1, y1] = p[i + 1];
    const dx = x1 - x0;
    for (let k = 0; k <= 12; k++) {
      const s = k / 12;
      const h00 = 2 * s ** 3 - 3 * s ** 2 + 1, h10 = s ** 3 - 2 * s ** 2 + s, h01 = -2 * s ** 3 + 3 * s ** 2, h11 = s ** 3 - s ** 2;
      const y = h00 * y0 + h10 * dx * m[i] + h01 * y1 + h11 * dx * m[i + 1];
      out.push(`${(x0 + s * dx) * w},${(1 - clamp(y)) * h}`);
    }
  }
  return 'M' + out.join(' L');
}

export function ToneCurveMock(): ReactNode {
  const t = useT();
  const [channel, setChannel] = useState<'RGB' | 'R' | 'G' | 'B'>('RGB');
  const [curves, setCurves] = useState<Record<string, Pt[]>>({RGB: PRESETS[4].pts, R: PRESETS[0].pts, G: PRESETS[0].pts, B: PRESETS[0].pts});
  const [menu, setMenu] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const W = 300, H = 240;
  const pts = curves[channel];
  const preset = PRESETS.find((p) => JSON.stringify(p.pts) === JSON.stringify(curves.RGB));
  const colors: Record<string, string> = {RGB: '#e6e6e6', R: '#ef7b74', G: '#7fd187', B: '#7ea6ef'};

  const hist = useMemo(() => {
    const px = scenePixels('A');
    const bins = new Float32Array(60);
    for (let i = 0; i < px.length; i += 4) bins[Math.min(59, Math.floor(((px[i] + px[i + 1] + px[i + 2]) / 765) * 60))] += 1;
    const peak = Math.max(...Array.from(bins).map(Math.sqrt));
    return 'M0,' + H + ' ' + Array.from(bins).map((v, i) => `L${(i / 59) * W},${H - (Math.sqrt(v) / peak) * H * 0.8}`).join(' ') + ` L${W},${H} Z`;
  }, []);

  const local = (e: PointerEvent | MouseEvent): Pt => {
    const box = svg.current!.getBoundingClientRect();
    return [clamp((e.clientX - box.left) / box.width), clamp(1 - (e.clientY - box.top) / box.height)];
  };
  const setPts = (next: Pt[]) => setCurves({...curves, [channel]: next});
  const down = (e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    const [x, y] = local(e);
    const hit = pts.findIndex(([px, py]) => Math.hypot((px - x) * W, (py - y) * H) < 9);
    if (hit >= 0) { setDrag(hit); return; }
    const next = [...pts, [x, y] as Pt].sort((a, b) => a[0] - b[0]);
    setPts(next);
    setDrag(next.findIndex((p) => p[0] === x && p[1] === y));
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (drag === null) return;
    const [x, y] = local(e);
    const lo = drag === 0 ? 0 : pts[drag - 1][0] + 0.01;
    const hi = drag === pts.length - 1 ? 1 : pts[drag + 1][0] - 0.01;
    const fixedX = drag === 0 || drag === pts.length - 1;
    setPts(pts.map((p, i) => (i === drag ? [fixedX ? p[0] : clamp(x, lo, hi), y] as Pt : p)));
  };
  const remove = (e: MouseEvent<SVGSVGElement>) => {
    e.preventDefault();
    const [x, y] = local(e);
    const hit = pts.findIndex(([px, py], i) => i > 0 && i < pts.length - 1 && Math.hypot((px - x) * W, (py - y) * H) < 9);
    if (hit >= 0) setPts(pts.filter((_, i) => i !== hit));
  };

  return <Frame title={['色调：色调曲线', 'Tone: Tone Curve']}
    hint={['界面示意：点击空白处加点，拖动移动，右键或双击删除中间的点。预设的形状为示意，用来说明它们彼此的差别', 'Interface demo: click to add a point, drag to move it, right-click or double-click to delete an interior point. The preset shapes are sketches that show how the presets differ']}>
    <div className={styles.panelDemo}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>{t(['色调曲线', 'Tone Curve'])}
          <span style={{position: 'relative'}}>
            <button type="button" className={styles.button} onClick={() => setMenu(!menu)}>{preset ? t(preset.label) : t(['自定义', 'Custom'])}<Icon name="chevron" size={12} /></button>
            {menu && <div className={styles.menu} style={{left: 'auto', right: 0}} role="menu">
              {PRESETS.map((p, i) => <div key={p.id}>
                {(i === 1 || i === 4 || i === 5) && <hr style={{margin: '3px 0', borderColor: '#383838'}} />}
                <button type="button" onClick={() => { setCurves({...curves, RGB: p.pts}); setChannel('RGB'); setMenu(false); }}>{t(p.label)}</button>
              </div>)}
            </div>}
          </span>
        </div>
        <div className={styles.section}>
          <span className={styles.segmented}>{(['RGB', 'R', 'G', 'B'] as const).map((c) => <button type="button" key={c} aria-pressed={channel === c} onClick={() => setChannel(c)}>{c}</button>)}</span>
        </div>
        <div className={styles.section}>
          <svg ref={svg} className={styles.curveSvg} viewBox={`0 0 ${W} ${H}`} onPointerDown={down} onPointerMove={move}
            onPointerUp={() => setDrag(null)} onPointerLeave={() => setDrag(null)} onContextMenu={remove} onDoubleClick={remove}>
            <path d={hist} fill="#ffffff10" />
            {[0.25, 0.5, 0.75].map((f) => <g key={f}><line x1={f * W} x2={f * W} y1="0" y2={H} stroke="#262626" /><line x1="0" x2={W} y1={f * H} y2={f * H} stroke="#262626" /></g>)}
            <line x1="0" y1={H} x2={W} y2="0" stroke="#3a3a3a" strokeDasharray="4 4" />
            {(['R', 'G', 'B', 'RGB'] as const).filter((c) => c !== channel && curves[c].length > 2).map((c) =>
              <path key={c} d={curvePath(curves[c], W, H)} fill="none" stroke={colors[c]} strokeOpacity="0.3" />)}
            <path d={curvePath(pts, W, H)} fill="none" stroke={colors[channel]} strokeWidth="1.8" />
            {pts.map(([x, y], i) => <circle key={i} cx={x * W} cy={(1 - y) * H} r="4.5" fill="#151515" stroke={colors[channel]} strokeWidth="1.5" />)}
          </svg>
        </div>
      </div>
      <div className={styles.side}>
        <p style={{margin: 0}}>{t(['横轴是曲线的输入，背后的灰色是这张照片输入端的直方图。0.3.6 起，新导入的 RAW 照片默认用“经典数码”。', 'The horizontal axis is the curve input; the grey shape behind is the histogram of the photo at that input. Since 0.3.6, newly imported RAW photos start with Cl. Digit.'])}</p>
        <p className={styles.muted} style={{margin: 0}}>{t(['在真实面板里，网格线从 18% 灰起每 2 挡一条，指针处还会显示“输入”和“输出”的 EV 值。', 'In the real panel, the grid lines sit every 2 stops from 18% grey, and the pointer shows In and Out values in EV.'])}</p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Selective Color with eight named bands (EditorLookPanel.qml)

const BANDS: Array<{label: Text; hue: number; smooth: number}> = [
  {label: ['红色', 'Red'], hue: 0, smooth: 30}, {label: ['橙色', 'Orange'], hue: 30, smooth: 21},
  {label: ['黄色', 'Yellow'], hue: 58, smooth: 21}, {label: ['绿色', 'Green'], hue: 120, smooth: 34},
  {label: ['浅绿色', 'Aqua'], hue: 180, smooth: 45}, {label: ['蓝色', 'Blue'], hue: 225, smooth: 22},
  {label: ['紫色', 'Purple'], hue: 275, smooth: 22}, {label: ['洋红色', 'Magenta'], hue: 315, smooth: 22},
];
type Band = {hue: number; light: number; chroma: number; smooth: number};

function hsl(h: number, s: number, l: number) {
  return `hsl(${((h % 360) + 360) % 360} ${s}% ${l}%)`;
}

export function SelectiveColorMock(): ReactNode {
  const t = useT();
  const [active, setActive] = useState(1);
  const [bands, setBands] = useState<Band[]>(BANDS.map((b) => ({hue: 0, light: 0, chroma: 0, smooth: b.smooth})));
  const b = bands[active];
  const base = BANDS[active].hue;
  const set = (patch: Partial<Band>) => setBands(bands.map((x, i) => (i === active ? {...x, ...patch} : x)));
  const adjusted = (i: number) => hsl(BANDS[i].hue + bands[i].hue, clamp(70 + bands[i].chroma * 0.3, 0, 100) * 1, clamp(52 + bands[i].light * 0.25, 5, 95));

  return <Frame title={['外观：选择性色彩', 'Look: Selective Color']}
    hint={['界面示意：色带名称、顺序、范围和默认色相平滑度来自源码；色块的颜色变化是近似的', 'Interface demo: band names, order, ranges and default hue smoothness follow the source; the color change of the swatches is approximate']}>
    <div className={styles.panelDemo}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>{t(['选择性色彩', 'Selective Color'])}
          <span className={styles.iconButton} title={t(['HSL 吸管', 'HSL Eyedropper'])}><Icon name="eyedropper" /></span></div>
        <div className={styles.section}>
          <div style={{fontSize: '1rem', fontWeight: 600, marginBottom: 6}}>{t(BANDS[active].label)}</div>
          <div className={styles.bandSwatches}>
            {BANDS.map((band, i) => <button type="button" key={i} aria-pressed={i === active} aria-label={t(band.label)} onClick={() => setActive(i)}>
              <i style={{background: hsl(band.hue, 70, 52)}} /><i style={{background: adjusted(i)}} />
            </button>)}
          </div>
        </div>
        <div className={styles.section}>
          <RangeRow label={t(['色相偏移', 'Hue Shift'])} min={-30} max={30} step={1} def={0} value={b.hue} format={(v) => `${v}°`} onChange={(v) => set({hue: v})} />
          <div className={styles.gradRail} style={{background: `linear-gradient(90deg, ${hsl(base - 30, 70, 52)}, ${hsl(base, 70, 52)}, ${hsl(base + 30, 70, 52)})`}} />
          <RangeRow label={t(['明度', 'Lightness'])} min={-100} max={100} step={1} def={0} value={b.light} onChange={(v) => set({light: v})} />
          <div className={styles.gradRail} style={{background: `linear-gradient(90deg, ${hsl(base, 70, 15)}, ${hsl(base, 70, 52)}, ${hsl(base, 70, 85)})`}} />
          <RangeRow label={t(['彩度', 'Chroma'])} min={-100} max={100} step={1} def={0} value={b.chroma} onChange={(v) => set({chroma: v})} />
          <div className={styles.gradRail} style={{background: `linear-gradient(90deg, ${hsl(base, 0, 52)}, ${hsl(base, 70, 52)}, ${hsl(base, 100, 52)})`}} />
          <RangeRow label={t(['色相平滑度', 'Hue Smoothness'])} min={1} max={180} step={1} def={BANDS[active].smooth} value={b.smooth} format={(v) => `${v}°`} onChange={(v) => set({smooth: v})} />
        </div>
      </div>
      <div className={styles.side}>
        <p style={{margin: 0}}>{t(['每个色块上半是原来的颜色，下半是调整后的颜色。橙色从 0.3.8 起是独立的一条色带，调肤色时不再牵动红色和黄色。', 'Each swatch shows the original color on top and the adjusted color below. Since 0.3.8 Orange is a band of its own, so skin tones move without dragging red and yellow along.'])}</p>
        <p className={styles.muted} style={{margin: 0}}>{t(['点 HSL 吸管再点照片，面板会选中被点颜色所在的色带，这一步不会写入任何调整。', 'Click the HSL Eyedropper and then the photo: the panel selects the band of that color and writes no edit.'])}</p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Overlay canvas used by the AI mask and range demos

function MaskOverlay({weight, feather = 0}: {weight: (u: number, v: number, rgb: [number, number, number]) => number; feather?: number}): ReactNode {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.width = SCENE_W;
    c.height = SCENE_H;
    const ctx = c.getContext('2d')!;
    const img = ctx.createImageData(SCENE_W, SCENE_H);
    const px = scenePixels('A');
    for (let y = 0; y < SCENE_H; y++) for (let x = 0; x < SCENE_W; x++) {
      const i = (y * SCENE_W + x) * 4;
      const w = clamp(weight((x + 0.5) / SCENE_W, (y + 0.5) / SCENE_H, [px[i], px[i + 1], px[i + 2]]));
      img.data[i] = 235; img.data[i + 1] = 40; img.data[i + 2] = 40; img.data[i + 3] = Math.round(w * 140);
    }
    ctx.putImageData(img, 0, 0);
  }, [weight]);
  return <canvas ref={ref} aria-hidden="true" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', background: 'transparent', filter: feather ? `blur(${feather / 6}px)` : undefined}} />;
}

type Region = 'sky' | 'sun' | 'far' | 'near';
function regionAt(u: number, v: number): Region {
  const far = 0.56 + 0.035 * Math.sin(u * 7.0 + 0.4) + 0.02 * Math.sin(u * 17.0);
  const near = 0.7 + 0.06 * Math.sin(u * 3.2 + 2.1) + 0.015 * Math.sin(u * 23.0);
  if (v > near) return 'near';
  if (v > far) return 'far';
  const dx = (u - 0.68) * 1.5, dy = v - 0.5;
  return Math.sqrt(dx * dx + dy * dy) < 0.09 ? 'sun' : 'sky';
}

// ---------------------------------------------------------------------------
// AI Mask (EditorAiMaskPanel.qml)

export function AiMaskMock(): ReactNode {
  const t = useT();
  const [sel, setSel] = useState<Set<Region>>(new Set());
  const [history, setHistory] = useState<Set<Region>[]>([]);
  const [future, setFuture] = useState<Set<Region>[]>([]);
  const [tool, setTool] = useState<'point' | 'box' | 'path'>('point');
  const [mode, setMode] = useState<'add' | 'sub'>('add');
  const [feather, setFeather] = useState(0);
  const [expand, setExpand] = useState(0);
  const [saved, setSaved] = useState(false);
  const commit = (next: Set<Region>) => { setHistory([...history, sel]); setFuture([]); setSel(next); setSaved(false); };
  const kinds: Array<[Text, Region[]]> = [
    [['选择主体', 'Select Subject'], ['sun']], [['选择背景', 'Select Background'], ['sky', 'far', 'near']],
    [['选择天空', 'Select Sky'], ['sky', 'sun']], [['选择人物', 'Select People'], []],
  ];
  const click = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const r = regionAt((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    const next = new Set(sel);
    if (mode === 'add') next.add(r); else next.delete(r);
    commit(next);
  };
  const weight = useMemo(() => (u: number, v: number) => (sel.has(regionAt(u, v)) ? 1 : 0), [sel]);

  return <Frame title={['蒙版：新建 AI 蒙版', 'Mask: New AI Mask']}
    hint={['界面示意：模型在这里换成了按区域划分的示例图。点上方四个按钮，或在照片上点选，红色叠层显示当前选区', 'Interface demo: the model is replaced by an example image split into regions. Use the four buttons or click the photo; the red overlay shows the current selection']}>
    <div className={styles.panelDemo}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>{t(['新建 AI 蒙版', 'New AI Mask'])}<span className={styles.iconButton} title={t(['关闭且不保存', 'Close without saving'])}><Icon name="x" size={14} /></span></div>
        <div className={styles.section} style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4}}>
          {kinds.map(([label, regions]) => <button type="button" key={label[1]} className={styles.button} onClick={() => commit(new Set(regions))}>{t(label)}</button>)}
        </div>
        <div className={styles.section}>
          <div className={styles.row}><span className={styles.segmented}>
            {([['point', ['点选', 'Point']], ['box', ['框选', 'Box']], ['path', ['路径', 'Path']]] as Array<[typeof tool, Text]>)
              .map(([id, label]) => <button type="button" key={id} aria-pressed={tool === id} onClick={() => setTool(id)}>{t(label)}</button>)}
          </span></div>
          <div className={styles.row}><span className={styles.segmented}>
            <button type="button" aria-pressed={mode === 'add'} onClick={() => setMode('add')}>{t(['添加到蒙版', 'Add to the Mask'])}</button>
            <button type="button" aria-pressed={mode === 'sub'} onClick={() => setMode('sub')}>{t(['从蒙版中减去', 'Subtract from the Mask'])}</button>
          </span></div>
          <RangeRow label={t(['羽化', 'Feather'])} min={0} max={50} step={0.5} def={0} value={feather} format={(v) => t([`${v} 像素`, `${v} px`])} onChange={setFeather} />
          <RangeRow label={t(['扩展', 'Expand'])} min={-50} max={50} step={1} def={0} value={expand} format={(v) => t([`${v} 像素`, `${v} px`])} onChange={setExpand} />
          <div className={styles.actions} style={{marginTop: 6}}>
            <button type="button" className={styles.button} disabled={!history.length} onClick={() => { setFuture([sel, ...future]); setSel(history[history.length - 1]); setHistory(history.slice(0, -1)); }}>{t(['撤销', 'Undo'])}</button>
            <button type="button" className={styles.button} disabled={!future.length} onClick={() => { setHistory([...history, sel]); setSel(future[0]); setFuture(future.slice(1)); }}>{t(['重做', 'Redo'])}</button>
          </div>
          <button type="button" className={`${styles.button} ${styles.primary}`} style={{width: '100%', justifyContent: 'center', marginTop: 8}} disabled={!sel.size} onClick={() => setSaved(true)}>{t(['确认', 'Confirm'])}</button>
        </div>
      </div>
      <div className={styles.side}>
        <div style={{position: 'relative', cursor: 'crosshair'}} onClick={click}>
          <SceneCanvas />
          <MaskOverlay weight={weight} feather={feather} />
        </div>
        <p className={styles.muted} style={{margin: 0}}>{saved
          ? t(['已确认：蒙版作为一条历史记录保存进项目，之后渲染不再运行模型。', 'Confirmed: the mask is saved in the project as one history entry; later renders do not run the model.'])
          : t(['工具里的撤销和重做只管 AI 蒙版自己的步骤，点“确认”之前都不会进入编辑历史。', 'Undo and Redo here cover the steps of the AI mask only; nothing reaches the edit history before Confirm.'])}</p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Luminance / Hue range (EditorMaskRangeSection.qml)

function DualRange({lo, hi, onChange, background}: {lo: number; hi: number; onChange: (lo: number, hi: number) => void; background: string}): ReactNode {
  const bar = useRef<HTMLDivElement>(null);
  const [which, setWhich] = useState<'lo' | 'hi' | null>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!which || !bar.current) return;
    const box = bar.current.getBoundingClientRect();
    const v = Math.round(clamp((e.clientX - box.left) / box.width) * 100);
    if (which === 'lo') onChange(Math.min(v, hi), hi); else onChange(lo, Math.max(v, lo));
  };
  return <div ref={bar} className={styles.rangeBar} style={{background}} onPointerMove={move}
    onPointerUp={() => setWhich(null)} onPointerLeave={() => setWhich(null)}>
    <div style={{position: 'absolute', top: 0, bottom: 0, left: `${lo}%`, width: `${hi - lo}%`, border: '1px solid #f0f0f0', borderRadius: 4}} />
    <span className={styles.rangeHandle} style={{left: `${lo}%`}} onPointerDown={(e) => { e.preventDefault(); setWhich('lo'); }} />
    <span className={styles.rangeHandle} style={{left: `${hi}%`}} onPointerDown={(e) => { e.preventDefault(); setWhich('hi'); }} />
  </div>;
}

export function MaskRangeMock(): ReactNode {
  const t = useT();
  const [lo, setLo] = useState(55);
  const [hi, setHi] = useState(100);
  const [soft, setSoft] = useState(5);
  const [show, setShow] = useState(true);
  const weight = useMemo(() => (_u: number, _v: number, [r, g, b]: [number, number, number]) => {
    const l = ((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255) * 100;
    const a = clamp((l - (lo - soft)) / (2 * soft));
    const z = clamp(((hi + soft) - l) / (2 * soft));
    return Math.min(a, z);
  }, [lo, hi, soft]);

  return <Frame title={['蒙版：明度/色相范围', 'Mask: Luminance/Hue Range']}
    hint={['界面示意：拖动范围条两端的手柄。这里只演示明度范围；色相范围的用法相同，还多一个饱和度门槛', 'Interface demo: drag the handles at both ends of the bar. Only the luminance range is shown; the hue range works the same way and adds a saturation threshold']}>
    <div className={styles.panelDemo}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>{t(['明度/色相范围', 'Luminance/Hue Range'])}</div>
        <div className={styles.section}>
          <div className={styles.row}><span>{t(['明度范围', 'Luminance Range'])}</span><span className={styles.num}>{lo} – {hi}</span></div>
          <DualRange lo={lo} hi={hi} onChange={(a, b) => { setLo(a); setHi(b); }} background="linear-gradient(90deg, #000, #fff)" />
          <RangeRow label={t(['柔和度', 'Softness'])} min={0.5} max={50} step={0.5} def={5} value={soft} onChange={setSoft} />
          <label className={styles.check} style={{marginTop: 6}}><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />{t(['显示选区', 'Show selection'])}</label>
        </div>
      </div>
      <div className={styles.side}>
        <div style={{position: 'relative'}}><SceneCanvas />{show && <MaskOverlay weight={weight} />}</div>
        <p className={styles.muted} style={{margin: 0}}>{t(['把下限拖到 55 附近，只有天空亮部和太阳还在选区里。柔和度越大，边缘越渐变。', 'With the lower end near 55, only the bright sky and the sun stay in the selection. A larger softness gives a more gradual edge.'])}</p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Versions and Presets (EditorVersionsPanel.qml, EditorPresetsSection.qml)

type Look = {name: string; filter: string};

function LookThumb({filter}: {filter: string}): ReactNode {
  return <div style={{filter, borderRadius: 5, overflow: 'hidden'}}><SceneCanvas /></div>;
}

export function PresetsMock(): ReactNode {
  const t = useT();
  const [presets, setPresets] = useState<Look[]>([
    {name: 'Soft Film', filter: 'saturate(0.8) contrast(0.9) brightness(1.05)'},
    {name: 'Mono', filter: 'grayscale(1) contrast(1.15)'},
    {name: 'Cool Dusk', filter: 'hue-rotate(-15deg) saturate(0.9)'},
  ]);
  const [versions, setVersions] = useState<Look[]>([
    {name: t(['版本 1', 'Version 1']), filter: 'none'},
    {name: t(['暖调', 'Warm']), filter: 'sepia(0.25) saturate(1.2)'},
  ]);
  const [active, setActive] = useState(1);
  const [grid, setGrid] = useState(true);
  const [query, setQuery] = useState('');
  const [hot, setHot] = useState<'presets' | 'versions' | null>(null);
  const [dragging, setDragging] = useState<{from: 'presets' | 'versions'; i: number} | null>(null);

  const drop = (to: 'presets' | 'versions') => (e: DragEvent) => {
    e.preventDefault();
    setHot(null);
    if (!dragging || dragging.from === to) return;
    if (to === 'presets') {
      const v = versions[dragging.i];
      setPresets([...presets, {name: v.name, filter: v.filter}]);
    } else {
      const p = presets[dragging.i];
      setVersions([...versions, {name: p.name, filter: p.filter}]);
      setActive(versions.length);
    }
    setDragging(null);
  };
  const over = (zone: 'presets' | 'versions') => (e: DragEvent) => {
    if (dragging && dragging.from !== zone) { e.preventDefault(); setHot(zone); }
  };
  const shown = presets.map((p, i) => [p, i] as const).filter(([p]) => query.split(/\s+/).every((w) => p.name.toLowerCase().includes(w.toLowerCase())));

  return <Frame title={['版本面板：预设与版本', 'Versions panel: Presets and Versions']}
    hint={['界面示意：把下面的版本卡片拖到“预设”区可以存成预设；把预设拖到“版本”区会用它新建一个版本', 'Interface demo: drag a Version card onto the Presets part to save it as a preset; drag a preset onto the Versions part to make a new Version from it']}>
    <div style={{padding: '0.75rem', display: 'grid', gap: '0.6rem', maxWidth: 520}}>
      <div className={styles.panel} onDragOver={over('presets')} onDragLeave={() => setHot(null)} onDrop={drop('presets')}>
        <div className={styles.panelHead}>{t(['预设', 'Presets'])}
          <span style={{display: 'flex', gap: 4}}>
            <span className={styles.iconButton} title={t(['添加预设...', 'Add Preset...'])}><Icon name="plus" size={14} /></span>
            <button type="button" className={styles.iconButton} title={t(grid ? ['列表视图', 'List view'] : ['网格视图', 'Grid view'])} onClick={() => setGrid(!grid)}><Icon name={grid ? 'list' : 'grid'} size={14} /></button>
          </span>
        </div>
        <div className={styles.section}>
          <input className={styles.select} style={{width: '100%', marginBottom: 8}} placeholder={t(['搜索预设', 'Search Presets'])} value={query} onChange={(e) => setQuery(e.target.value)} />
          {dragging?.from === 'versions'
            ? <div className={`${styles.dropZone} ${hot === 'presets' ? styles.dropZoneHot : ''}`}>{t(hot === 'presets' ? ['松开即存储为预设', 'Release to save as a preset'] : ['拖到这里，存储为预设', 'Drag here to save as a preset'])}</div>
            : shown.length === 0 ? <div className={styles.muted}>{t(['没有匹配的预设', 'No presets match'])}</div>
            : <div className={grid ? styles.presetGrid : ''} style={grid ? undefined : {display: 'grid', gap: 4}}>
              {shown.map(([p, i]) => <button type="button" key={i} className={styles.presetTile} draggable
                onDragStart={() => setDragging({from: 'presets', i})} onDragEnd={() => { setDragging(null); setHot(null); }}
                style={grid ? undefined : {gridTemplateColumns: '56px 1fr', alignItems: 'center', gap: 8}}>
                <LookThumb filter={p.filter} /><span>{p.name}</span>
              </button>)}
            </div>}
        </div>
      </div>
      <div className={styles.panel} onDragOver={over('versions')} onDragLeave={() => setHot(null)} onDrop={drop('versions')}>
        <div className={styles.panelHead}>{t(['版本', 'Versions'])}<span className={styles.muted} style={{fontWeight: 400}}>{t(['对比', 'Compare'])}</span></div>
        <div className={styles.section} style={{display: 'grid', gap: 5}}>
          {dragging?.from === 'presets' && <div className={`${styles.dropZone} ${hot === 'versions' ? styles.dropZoneHot : ''}`}>{t(hot === 'versions' ? ['松开即使用该预设', 'Release to apply this preset'] : ['拖到这里，使用该预设', 'Drag here to apply this preset'])}</div>}
          {versions.map((v, i) => <div key={i} className={`${styles.versionCard} ${i === active ? styles.versionCardOn : ''}`} draggable
            onClick={() => setActive(i)} onDragStart={() => setDragging({from: 'versions', i})} onDragEnd={() => { setDragging(null); setHot(null); }}>
            <div style={{width: 48}}><LookThumb filter={v.filter} /></div><span>{v.name}</span>
            {i === active && <span className={styles.muted} style={{marginLeft: 'auto'}}>{t(['当前', 'Current'])}</span>}
          </div>)}
        </div>
      </div>
    </div>
  </Frame>;
}
