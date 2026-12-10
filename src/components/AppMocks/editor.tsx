import {useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode} from 'react';
import {Frame, Icon, KeyCap, Slider, useT, type IconName, type Text} from './common';
import {paintScene, sceneColor, type Rgb} from './scene';
import {ScopeCanvas, type Marker, type ScopeKind} from './scopes';
import styles from './styles.module.css';

// ---------------------------------------------------------------------------
// Shared bits

export function SceneCanvas({version = 'A', className}: {version?: 'A' | 'B'; className?: string}): ReactNode {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { if (ref.current) paintScene(ref.current, version); }, [version]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

function Rgb3({rgb}: {rgb: Rgb}): ReactNode {
  return <>
    <span className={styles.r}>{rgb[0]}</span>{' '}
    <span className={styles.g}>{rgb[1]}</span>{' '}
    <span className={styles.b}>{rgb[2]}</span>
  </>;
}

const swatch = (rgb: Rgb) => ({background: `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`});

// EditorInspectPhotoStrip.qml: name stem bold, extension muted, camera right; then EXIF and lens.
function PhotoStrip(): ReactNode {
  return <div className={styles.photoStrip}>
    <div><b>DSC_0042<span className={styles.muted}>.NEF</span></b><span>Nikon Z 6III</span></div>
    <div><span className={styles.exif}><span>35 mm</span><span>f/2.8</span><span>1/250 s</span><span>ISO 400</span></span><span className={styles.muted}>24-70mm f/4</span></div>
  </div>;
}

// ---------------------------------------------------------------------------
// Inspect cards (EditorInspectCards.qml, EditorInspectCard.qml)

const CARD_KINDS: Array<[ScopeKind, Text]> = [
  ['navigator', ['导航器', 'Navigator']],
  ['histogram', ['直方图', 'Histogram']],
  ['waveform', ['波形图', 'Waveform']],
  ['parade', ['RGB 分量图', 'RGB Parade']],
  ['vectorscope', ['矢量示波器', 'Vectorscope']],
];
const kindLabel = (k: ScopeKind) => CARD_KINDS.find(([id]) => id === k)![1];

type CardState = {kind: ScopeKind; collapsed: boolean; side: 'A' | 'B'; gain: number};

function InspectCards({compare, markers = [], initial}: {compare: boolean; markers?: Marker[]; initial?: ScopeKind[]}): ReactNode {
  const t = useT();
  const [cards, setCards] = useState<CardState[]>(
    (initial ?? ['navigator', 'histogram']).map((kind) => ({kind, collapsed: false, side: 'B', gain: 1})));
  const [menu, setMenu] = useState<number | 'add' | null>(null);
  const used = new Set(cards.map((c) => c.kind));
  const update = (i: number, patch: Partial<CardState>) => setCards(cards.map((c, j) => (j === i ? {...c, ...patch} : c)));

  return <div className={styles.cards}>
    {cards.map((card, i) => {
      const scope = card.kind !== 'navigator';
      return <div className={styles.card} key={card.kind}>
        <div className={styles.cardHead}>
          <span className={styles.muted} title={t(['移动卡片', 'Move Card'])}><Icon name="grip" size={14} /></span>
          <div className={styles.cardType}>
            <button type="button" aria-label={t(['卡片类型', 'Card Type'])} onClick={() => setMenu(menu === i ? null : i)}>
              {t(kindLabel(card.kind))}<Icon name="chevron" size={12} />
            </button>
            {menu === i && <div className={styles.menu} role="menu">
              {CARD_KINDS.map(([k, label]) => <button type="button" key={k} disabled={used.has(k) && k !== card.kind}
                onClick={() => { update(i, {kind: k}); setMenu(null); }}>{t(label)}{k === card.kind ? ' ✓' : ''}</button>)}
            </div>}
          </div>
          {scope && compare && <span className={styles.abSwitch} role="group" aria-label={t(['对比侧', 'Comparison Side'])}>
            {(['A', 'B'] as const).map((s) => <button type="button" key={s} aria-pressed={card.side === s} onClick={() => update(i, {side: s})}>{s}</button>)}
          </span>}
          <span className={styles.cardValue}>
            {card.kind === 'navigator' && t(['适合', 'FIT'])}
            {card.kind === 'vectorscope' && <button type="button" className={styles.iconButton} style={{width: 'auto', padding: '0 4px'}}
              aria-label={t(['增益', 'Gain'])} onClick={() => update(i, {gain: card.gain === 1 ? 2 : 1})}>{card.gain}×</button>}
          </span>
          <button type="button" className={styles.iconButton} aria-label={t(card.collapsed ? ['展开卡片', 'Expand Card'] : ['折叠卡片', 'Collapse Card'])}
            onClick={() => update(i, {collapsed: !card.collapsed})}><span style={{display: 'inline-block', transform: card.collapsed ? 'rotate(-90deg)' : 'none'}}><Icon name="chevron" size={14} /></span></button>
          <button type="button" className={styles.iconButton} aria-label={t(['关闭卡片', 'Close Card'])}
            onClick={() => setCards(cards.filter((_, j) => j !== i))}><Icon name="x" size={14} /></button>
        </div>
        {!card.collapsed && <ScopeCanvas kind={card.kind} version={scope && compare ? card.side : 'A'} gain={card.gain}
          markers={scope ? markers : []} view={card.kind === 'navigator' ? {x: 0.38, y: 0.2, w: 0.4, h: 0.4} : undefined}
          className={card.kind === 'navigator' ? styles.cardWellPhoto : card.kind === 'vectorscope' ? styles.cardWellSquare : styles.cardWell} />}
      </div>;
    })}
    {cards.length < 3 && <div style={{position: 'relative'}}>
      <button type="button" className={styles.addCard} aria-label={t(['添加卡片', 'Add Card'])} onClick={() => setMenu(menu === 'add' ? null : 'add')}>
        <Icon name="plus" size={14} />{t(['添加', 'Add'])}
      </button>
      {menu === 'add' && <div className={styles.menu} role="menu">
        {CARD_KINDS.map(([k, label]) => <button type="button" key={k} disabled={used.has(k)}
          onClick={() => { setCards([...cards, {kind: k, collapsed: false, side: 'B', gain: 1}]); setMenu(null); }}>{t(label)}</button>)}
      </div>}
    </div>}
  </div>;
}

export function InspectCardsMock(): ReactNode {
  const t = useT();
  const [compare, setCompare] = useState(false);
  return <Frame title={['编辑器：检视卡片', 'Editor: Inspect cards']}>
    <div className={styles.cardsDemo}>
      <div className={styles.panel}>
        <PhotoStrip />
        <InspectCards compare={compare} />
      </div>
      <div className={styles.demoNote}>
        <p style={{margin: 0}}>{t(['点卡片标题可以换类型，已经打开的类型会变灰。“添加”在卡片少于三张时出现。', 'Click a card title to change its type; types already open are grayed out. Add shows while there are fewer than three cards.'])}</p>
        <label className={styles.check}><input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />
          {t(['模拟对比打开时：示波器卡片出现 A / B 切换', 'Pretend a comparison is open: scope cards get an A / B switch'])}</label>
        <p style={{margin: 0}} className={styles.muted}>{t(['矢量示波器标题右侧的 1× 可以切到 2×。导航器的框是视口当前显示的区域。', 'The 1× at the right of the Vectorscope title switches to 2×. The box on the Navigator is the region the viewport shows.'])}</p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Editor shell (EditorWorkspace.qml)

type RailPage = 'history' | 'versions' | 'nodes' | 'layers' | 'luts';
const RAIL: Array<[RailPage, IconName, Text]> = [
  ['history', 'history', ['历史', 'History']],
  ['versions', 'versions', ['版本', 'Versions']],
  ['nodes', 'nodes', ['节点', 'Nodes']],
  ['layers', 'layers', ['图层', 'Mask Groups']],
  ['luts', 'lut', ['LUT', 'LUTs']],
];

type StackPage = 'raw' | 'geometry' | 'tone' | 'look' | 'lut' | 'display' | 'post' | 'masks' | 'compare';
const STACK: Array<[StackPage, Text]> = [
  ['raw', ['RAW 解码', 'RAW Decode']], ['geometry', ['几何', 'Geometry']], ['tone', ['色调', 'Tone']],
  ['look', ['外观', 'Look']], ['lut', ['LUT', 'LUT']], ['display', ['显示变换', 'Display Transform']],
  ['post', ['后期处理', 'Post Processing']], ['masks', ['蒙版', 'Mask']], ['compare', ['对比', 'Compare']],
];

const PAGE_ROWS: Record<RailPage, Text[]> = {
  history: [['曝光 +0.30', 'Exposure +0.30'], ['色调曲线：经典数码', 'Tone Curve: Cl. Digit'], ['初始状态', 'Initial state']],
  versions: [['预设', 'Presets'], ['版本 1', 'Version 1'], ['暖调', 'Warm']],
  nodes: [['Develop', 'Develop'], ['Color Grade 1', 'Color Grade 1'], ['Display Transform', 'Display Transform']],
  layers: [['Develop', 'Develop'], ['天空', 'Sky'], ['主体', 'Subject']],
  luts: [['Kodak Portra 400', 'Kodak Portra 400'], ['Fujifilm Velvia 50', 'Fujifilm Velvia 50']],
};

function StackContent({page}: {page: StackPage}): ReactNode {
  const t = useT();
  if (page === 'tone') return <div>
    {([['曝光', 'Exposure', '0.00'], ['对比度', 'Contrast', '0'], ['高光', 'Highlights', '0'], ['阴影', 'Shadows', '0'], ['白色色阶', 'Whites', '0'], ['黑色色阶', 'Blacks', '0']] as const)
      .map(([zh, en, v]) => <Slider key={en} label={t([zh, en])} value={v} fill={50} />)}
    <div className={styles.sectionTitle} style={{marginTop: '0.5rem'}}>{t(['色调曲线', 'Tone Curve'])}</div>
  </div>;
  if (page === 'display') return <div>
    <div className={styles.row}><span>{t(['方法', 'Method'])}</span><b>ALDRT</b></div>
    {([['对比度', 'Contrast', '1.20', 40], ['中灰', 'Mid Grey', '0.100', 33], ['纯度', 'Purity', '1.28', 52]] as const)
      .map(([zh, en, v, f]) => <Slider key={en} label={t([zh, en])} value={v} fill={f} />)}
  </div>;
  if (page === 'compare') return <div>
    <div className={styles.row}><span>A</span><span>{t(['未调整', 'Unadjusted'])}</span></div>
    <div className={styles.row}><span>B</span><span>{t(['当前工作状态', 'Current working state'])}</span></div>
    <div className={styles.row}><span>{t(['分割线', 'Divider'])}</span><span>{t(['左右', 'Left/right'])}</span></div>
  </div>;
  return <div className={styles.pagePlaceholder}><i /><i /><i /><i /></div>;
}

export function EditorShellMock(): ReactNode {
  const t = useT();
  const [inspect, setInspect] = useState(true);
  const [page, setPage] = useState<RailPage | null>(null);
  const [stack, setStack] = useState<StackPage>('tone');
  const [compare, setCompare] = useState(false);
  const [rating, setRating] = useState(3);
  const [live, setLive] = useState<{u: number; v: number} | null>({u: 0.62, v: 0.42});
  const leftOpen = inspect || page !== null;

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setLive({u: (e.clientX - box.left) / box.width, v: (e.clientY - box.top) / box.height});
  };
  const liveRgb = live ? sceneColor(live.u, live.v, compare && live.u > 0.5 ? 'B' : 'A') : null;

  return <Frame wide title={['编辑器工作区', 'Editor workspace']}
    hint={['界面示意：可以点击左侧工具轨、右侧页面标签和视口左上角的“对比”；数据为示例，布局依据 0.3.8 的 EditorWorkspace.qml', 'Interface demo: click the rail on the left, the page tabs on the right, and Compare at the top left of the viewport. The data are examples; the layout follows EditorWorkspace.qml of 0.3.8']}>
    <div className={styles.shell}>
      <div className={styles.toolbar}>
        <Icon name="list" />
        <span className={styles.capsule}><span title={t(['图库', 'Library'])}><Icon name="grid" size={14} /></span><span className={styles.capsuleOn} title={t(['编辑', 'Editor'])}><Icon name="photo" size={14} /></span></span>
        <span>{t(['文件', 'File'])}</span><span>{t(['设置', 'Settings'])}</span>
        <span style={{marginLeft: 'auto', width: 8, height: 8, borderRadius: 4, background: '#7a7a7a'}} title={t(['后台任务', 'Background Tasks'])} />
      </div>
      <div className={styles.shellBody}>
        <nav className={styles.rail} aria-label={t(['工具轨', 'Tool rail'])}>
          <button type="button" className={styles.railButton} aria-pressed={inspect} onClick={() => setInspect(!inspect)}
            title={t(inspect ? ['隐藏检视卡片', 'Hide Inspect Cards'] : ['显示检视卡片', 'Show Inspect Cards'])}><Icon name="inspect" />{t(['检视', 'Inspect'])}</button>
          <div className={styles.railDivider} />
          {RAIL.map(([id, icon, label]) => <button type="button" key={id} className={styles.railButton} aria-pressed={page === id}
            onClick={() => setPage(page === id ? null : id)}><Icon name={icon} />{t(label)}</button>)}
          <div className={styles.railDivider} />
          <button type="button" className={styles.railButton}><Icon name="tasks" />{t(['后台任务', 'Tasks'])}</button>
        </nav>
        {leftOpen && <aside className={styles.leftPanel}>
          <PhotoStrip />
          <div className={styles.leftScroll}>
            {inspect && <InspectCards compare={compare} markers={liveRgb && live ? [{rgb: liveRgb, u: live.u}] : []} />}
            {page && <div className={styles.section}>
              <div className={styles.sectionTitle}>{t(RAIL.find(([id]) => id === page)![2])}</div>
              {PAGE_ROWS[page].map((row, i) => <div className={styles.row} key={i}><span>{t(row)}</span></div>)}
            </div>}
          </div>
        </aside>}
        {leftOpen && <div className={styles.resizeEdge} title={t(['拖动调整宽度，拖过最小宽度即可折叠', 'Drag to resize; drag past the minimum width to fold'])} />}
        <div className={styles.center}>
          <div className={styles.viewport} onPointerMove={move} onPointerLeave={() => setLive(null)}>
            {compare ? <div className={styles.viewportCanvas} style={{display: 'flex'}}>
              <div style={{position: 'relative', flex: 1, overflow: 'hidden'}}>
                <SceneCanvas className={styles.compareLayer} />
                <div style={{position: 'absolute', inset: '0 0 0 50%', overflow: 'hidden'}}>
                  <div style={{position: 'absolute', inset: 0, left: '-100%'}}><SceneCanvas version="B" className={styles.compareLayer} /></div>
                </div>
                <div className={styles.compareLine} style={{top: 0, bottom: 0, left: '50%', width: 1}} />
              </div>
            </div> : <SceneCanvas className={styles.viewportCanvas} />}
            <div className={styles.overlayTopLeft}>
              {!compare && <button type="button" className={styles.button} aria-label={t(['对比前后', 'Compare before and after'])}
                onClick={() => { setCompare(true); setStack('compare'); }}>{t(['对比', 'Compare'])}</button>}
              {compare && <button type="button" className={styles.button} onClick={() => { setCompare(false); setStack('tone'); }}>{t(['关闭', 'Close'])} <KeyCap>Esc</KeyCap></button>}
            </div>
            <div className={styles.overlayBottomRight}>{t(['适合', 'FIT'])}</div>
          </div>
          <div className={styles.probeRow}>
            {liveRgb ? <span className={styles.probeChip}><i className={styles.liveBadge} /><i className={styles.swatch} style={swatch(liveRgb)} /><Rgb3 rgb={liveRgb} /></span>
              : <span className={styles.muted}>{t(['把指针移到照片上', 'Move the pointer over the photo'])}</span>}
            <span className={styles.probeLegend}><KeyCap>P</KeyCap>{t(['固定', 'Pin'])} <KeyCap>Alt+P</KeyCap>{t(['关闭取色', 'Turn off'])}</span>
          </div>
          <div className={styles.filmstrip}>
            <div className={styles.filmHeader}>
              <Icon name="chevron" size={14} /><span>DSC_0042.NEF</span>
              <span className={styles.stars} role="group" aria-label={t(['星级', 'Rating'])}>
                {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={n <= rating ? styles.starOn : ''}
                  title={t([`${n} 星`, `${n} star${n > 1 ? 's' : ''}`])} onClick={() => setRating(n === rating ? 0 : n)}><Icon name="star" size={13} fill={n <= rating} /></button>)}
              </span>
            </div>
            <div className={styles.thumbs}>{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={i === 2 ? styles.thumbOn : ''} />)}</div>
          </div>
        </div>
        <div className={styles.resizeEdge} />
        <aside className={styles.rightStack}>
          <div className={styles.stackHeader}>Develop</div>
          <div className={styles.stackNav} role="tablist">
            {STACK.map(([id, label]) => <button type="button" key={id} aria-pressed={stack === id}
              disabled={id === 'masks' || (id === 'compare' && !compare)} onClick={() => setStack(id)}>{t(label)}</button>)}
          </div>
          <div className={styles.stackPage}><StackContent page={stack} /></div>
        </aside>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Color probe (EditorColorProbeReadout.qml, EditorColorProbeMarkers.qml)

type Pin = {n: number; u: number; v: number; age: number};

export function ColorProbeMock(): ReactNode {
  const t = useT();
  const [enabled, setEnabled] = useState(true);
  const [live, setLive] = useState<{u: number; v: number} | null>(null);
  const [pins, setPins] = useState<Pin[]>([]);
  const [clock, setClock] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  const pin = useCallback(() => {
    if (!enabled || !live) return;
    setClock(clock + 1);
    if (pins.length < 4) {
      const used = new Set(pins.map((p) => p.n));
      const n = [1, 2, 3, 4].find((k) => !used.has(k))!;
      setPins([...pins, {n, ...live, age: clock}]);
    } else {
      // A fifth pin replaces the oldest one, which keeps its number.
      const oldest = pins.reduce((a, b) => (a.age <= b.age ? a : b));
      setPins(pins.map((p) => (p === oldest ? {n: p.n, ...live, age: clock} : p)));
    }
  }, [enabled, live, pins, clock]);

  const key = (e: KeyboardEvent) => {
    if (e.key.toLowerCase() !== 'p') return;
    e.preventDefault();
    if (e.altKey) setEnabled(!enabled);
    else if (e.shiftKey) setPins([]);
    else pin();
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setLive({u: (e.clientX - box.left) / box.width, v: (e.clientY - box.top) / box.height});
  };

  const liveRgb = live ? sceneColor(live.u, live.v) : null;
  const sorted = [...pins].sort((a, b) => a.n - b.n);
  const markers: Marker[] = enabled ? [
    ...sorted.map((p) => ({rgb: sceneColor(p.u, p.v), u: p.u, label: String(p.n)})),
    ...(liveRgb && live ? [{rgb: liveRgb, u: live.u}] : []),
  ] : [];

  return <Frame title={['编辑器：取色', 'Editor: Color probe']}
    hint={['界面示意：先点一下照片让它获得焦点，再移动指针，按 P、Shift+P、Alt+P。数值是这张示例图的显示编码 RGB（0 到 255）', 'Interface demo: click the photo once to focus it, move the pointer, then press P, Shift+P or Alt+P. The values are display-encoded RGB (0 to 255) of this example image']}>
    <div ref={stage} className={styles.probeStage} tabIndex={0} onKeyDown={key} onPointerMove={move}
      onPointerLeave={() => setLive(null)} onPointerDown={() => stage.current?.focus()}
      onContextMenu={(e) => e.preventDefault()} aria-label={t(['示例照片', 'Example photo'])}>
      <SceneCanvas />
      {enabled && sorted.map((p) => <span key={p.n} className={styles.pin} style={{left: `${p.u * 100}%`, top: `${p.v * 100}%`}}
        onPointerDown={(e) => { if (e.button === 2) { e.stopPropagation(); setPins(pins.filter((q) => q !== p)); } }}>{p.n}</span>)}
      {enabled && live && liveRgb && <>
        <span className={styles.ring} style={{left: `${live.u * 100}%`, top: `${live.v * 100}%`}} />
        <span className={styles.ringChip} style={{left: `${Math.min(live.u, 0.78) * 100}%`, top: `${live.v * 100}%`}}>
          <i className={styles.swatch} style={swatch(liveRgb)} /><Rgb3 rgb={liveRgb} />
        </span>
      </>}
    </div>
    <div className={styles.probeScopes}>
      <ScopeCanvas kind="waveform" markers={markers} />
      <ScopeCanvas kind="parade" markers={markers} />
    </div>
    <div className={styles.probeRow} style={{maxWidth: 560, margin: '0 auto 0.75rem', borderRadius: 6}}>
      {enabled && sorted.map((p) => {
        const rgb = sceneColor(p.u, p.v);
        return <span key={p.n} className={styles.probeChip} aria-label={t([`取色点 ${p.n}`, `Color sample ${p.n}`])}>
          <i className={styles.pinBadge}>{p.n}</i><i className={styles.swatch} style={swatch(rgb)} /><Rgb3 rgb={rgb} />
          <button type="button" aria-label={t([`移除取色点 ${p.n}`, `Remove Color Sample ${p.n}`])} onClick={() => setPins(pins.filter((q) => q !== p))}><Icon name="x" size={11} /></button>
        </span>;
      })}
      {enabled && liveRgb && <span className={styles.probeChip}><i className={styles.liveBadge} /><i className={styles.swatch} style={swatch(liveRgb)} /><Rgb3 rgb={liveRgb} /></span>}
      <span className={styles.probeLegend}>
        {enabled ? <>
          <KeyCap>P</KeyCap>{t(['固定', 'Pin'])}
          <span style={{opacity: pins.length ? 1 : 0.38}}><KeyCap>Shift+P</KeyCap> {t(['清除固定点', 'Clear pins'])}</span>
          <KeyCap>Alt+P</KeyCap>{t(['关闭取色', 'Turn off'])}
        </> : <><KeyCap>Alt+P</KeyCap>{t(['开启取色', 'Turn on'])}</>}
      </span>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Comparison (EditorComparisonPanel.qml, EditorComparisonView.qml)

export function ComparisonMock(): ReactNode {
  const t = useT();
  const [mode, setMode] = useState<'divider' | 'complete'>('divider');
  const [vertical, setVertical] = useState(false); // false = left/right
  const [swap, setSwap] = useState(false);
  const [pos, setPos] = useState(0.5);
  const [open, setOpen] = useState(true);
  const split = useRef<HTMLDivElement>(null);
  const first = swap ? 'B' : 'A';
  const second = swap ? 'A' : 'B';
  const label = (side: 'A' | 'B') => t(side === 'A' ? ['未调整', 'Unadjusted'] : ['当前工作状态', 'Current working state']);

  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (!(e.buttons & 1) || !split.current) return;
    const box = split.current.getBoundingClientRect();
    const f = vertical ? (e.clientY - box.top) / box.height : (e.clientX - box.left) / box.width;
    setPos(Math.min(1, Math.max(0, f)));
  };
  const keys = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.01;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') setPos(Math.max(0, pos - step));
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') setPos(Math.min(1, pos + step));
    else if (e.key === 'Home') setPos(0);
    else if (e.key === 'End') setPos(1);
    else return;
    e.preventDefault();
  };

  return <Frame title={['编辑器：A/B 对比', 'Editor: A/B comparison']}>
    <div className={styles.compareWrap}>
      <div className={styles.compareStage}>
        {!open ? <div style={{margin: 'auto'}}><button type="button" className={styles.button} onClick={() => setOpen(true)}>{t(['对比', 'Compare'])}</button></div>
          : mode === 'divider' ? <div ref={split} className={styles.compareSplit} onPointerMove={drag} onPointerDown={drag}>
            <div className={styles.compareLayer}><SceneCanvas version={first} /></div>
            <div className={styles.compareLayer} style={vertical ? {clipPath: `inset(${pos * 100}% 0 0 0)`} : {clipPath: `inset(0 0 0 ${pos * 100}%)`}}>
              <SceneCanvas version={second} />
            </div>
            <div className={styles.compareLine} tabIndex={0} role="slider" aria-valuenow={Math.round(pos * 100)} onKeyDown={keys}
              aria-label={t(['对比分割线', 'Comparison divider'])}
              style={vertical ? {left: 0, right: 0, top: `${pos * 100}%`, height: 1, cursor: 'ns-resize'} : {top: 0, bottom: 0, left: `${pos * 100}%`, width: 1}}>
              <span>{vertical ? '⇕' : '⇔'}</span>
            </div>
            <span className={styles.compareCaption} style={{left: 6, top: 6}}><span className={styles.muted}>{first}</span> {label(first)}</span>
            <span className={styles.compareCaption} style={vertical ? {left: 6, bottom: 6} : {right: 6, top: 6}}><span className={styles.muted}>{second}</span> {label(second)}</span>
          </div>
          : <div className={styles.compareBoth} style={{gridTemplateColumns: vertical ? '1fr' : '1fr 1fr'}}>
            {[first, second].map((s) => <div key={s}><SceneCanvas version={s as 'A' | 'B'} className={styles.compareLayer} />
              <span className={styles.compareCaption} style={{left: 6, top: 6}}><span className={styles.muted}>{s}</span> {label(s as 'A' | 'B')}</span></div>)}
          </div>}
      </div>
      <div className={styles.comparePanel}>
        <b>{t(['对比', 'Compare'])}</b>
        <div className={styles.row}><span>A</span><select className={styles.select} defaultValue="u"><option value="u">{t(['未调整', 'Unadjusted'])}</option><option>{t(['暖调（工作状态）', 'Warm (working state)'])}</option></select></div>
        <div className={styles.row}><span>B</span><select className={styles.select} defaultValue="c"><option value="c">{t(['当前工作状态', 'Current working state'])}</option><option>{t(['暖调（工作状态）', 'Warm (working state)'])}</option></select></div>
        <span className={styles.segmented}>
          <button type="button" aria-pressed={mode === 'complete'} onClick={() => setMode('complete')}>{t(['完整图像', 'Complete images'])}</button>
          <button type="button" aria-pressed={mode === 'divider'} onClick={() => setMode('divider')}>{t(['分割线', 'Divider'])}</button>
        </span>
        <span className={styles.segmented}>
          <button type="button" aria-pressed={!vertical} onClick={() => setVertical(false)}>{t(['左右', 'Left/right'])}</button>
          <button type="button" aria-pressed={vertical} onClick={() => setVertical(true)}>{t(['上下', 'Top/bottom'])}</button>
        </span>
        <div className={styles.actions}>
          <button type="button" className={styles.button} onClick={() => setSwap(!swap)} disabled={!open}>{t(['交换 A 和 B', 'Swap A and B'])}</button>
          <button type="button" className={styles.button} onClick={() => setOpen(false)} disabled={!open}>{t(['关闭', 'Close'])}</button>
        </div>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// First render with AI Denoise (EditorRenderProgress.qml) and its error card (EditorAiDenoiseErrorCard.qml)

const STEPS: Text[] = [['读取 RAW', 'Reading RAW'], ['AI 降噪', 'AI Denoise'], ['显影', 'Developing']];
const ERRORS: Array<{title: Text; body: Text; manage?: boolean}> = [
  {title: ['未安装 AI 降噪模型', 'AI Denoise model not installed'], body: ['AI 模型文件夹中没有该模型文件。', 'The model file is not in the AI model folder.'], manage: true},
  {title: ['此 GPU 运行 AI 降噪太慢', 'This GPU is too slow for AI Denoise'], body: ['此照片在此 GPU 上耗时过长。', 'This photo would take too long on this GPU.']},
  {title: ['AI 降噪不支持此传感器', 'AI Denoise does not support this sensor'], body: ['AI 降噪仅支持 Bayer RAW 照片。', 'AI Denoise supports Bayer RAW photos only.']},
];

export function RenderProgressMock(): ReactNode {
  const t = useT();
  const [tick, setTick] = useState(0);
  const [error, setError] = useState<number | null>(null);
  useEffect(() => {
    if (error !== null) return undefined;
    const id = window.setInterval(() => setTick((x) => (x + 1) % 64), 140);
    return () => window.clearInterval(id);
  }, [error]);
  const tiles = 48;
  const step = tick < 6 ? 0 : tick < 6 + tiles ? 1 : 2;
  const done = Math.min(tiles, Math.max(0, tick - 6));
  const fill = (i: number) => (i < step ? 100 : i > step ? 0 : i === 1 ? (done / tiles) * 100 : ((tick % 8) / 8) * 100);

  return <Frame title={['编辑器：首帧渲染与 AI 降噪', 'Editor: First render with AI Denoise']}
    hint={['界面示意：进度为模拟，块数为示例。下方按钮可以切换三种 AI 降噪错误卡片', 'Interface demo: the progress is simulated and the tile count is an example. The buttons below switch between three AI Denoise error cards']}>
    <div className={`${styles.progressStage} ${error !== null ? styles.blur : ''}`}>
      <SceneCanvas />
      {error === null ? <>
        <div className={styles.overlayBottomLeft}>
          <span className={styles.progressPill}>
            <span className={styles.stepDots}>{STEPS.map((_, i) => <i key={i} className={i < step ? styles.dotDone : i === step ? styles.dotNow : ''} />)}</span>
            {t(STEPS[step])}
            {step === 1 && <span className={styles.muted}>{t([`${done} / ${tiles} 块`, `${done} / ${tiles} tiles`])}</span>}
          </span>
        </div>
        <div className={styles.segBar}>{STEPS.map((_, i) => <i key={i}><b style={{width: `${fill(i)}%`}} /></i>)}</div>
      </> : <div className={styles.alertCard} role="alert">
        <strong><Icon name="warning" />{t(ERRORS[error].title)}</strong>
        <span className={styles.muted}>{t(ERRORS[error].body)}</span>
        <div className={styles.actions}>
          {ERRORS[error].manage && <button type="button" className={styles.button}>{t(['管理', 'Manage'])}</button>}
          <button type="button" className={`${styles.button} ${styles.primary}`} onClick={() => setError(null)}>{t(['关闭 AI 降噪', 'Turn Off AI Denoise'])}</button>
        </div>
      </div>}
    </div>
    <div className={styles.actions} style={{padding: '0.6rem 0.75rem'}}>
      {ERRORS.map((e, i) => <button type="button" key={i} className={styles.button} aria-pressed={error === i} onClick={() => setError(i)}>{t(e.title)}</button>)}
    </div>
  </Frame>;
}

export {InspectCards};
