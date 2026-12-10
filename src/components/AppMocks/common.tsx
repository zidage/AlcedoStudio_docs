import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

export type Text = readonly [zh: string, en: string];

export function useT() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const en = currentLocale.startsWith('en');
  return (text: Text) => text[en ? 1 : 0];
}

// Stroke paths in the style of the application's panel icons (Tabler Icons, MIT).
const ICONS = {
  inspect: ['M4 8V6a2 2 0 0 1 2-2h2M4 16v2a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v2M16 20h2a2 2 0 0 0 2-2v-2', 'M7 12c3.3-4 6.7-4 10 0-3.3 4-6.7 4-10 0', 'M12 12h.01'],
  history: ['M12 8v4l2 2', 'M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5'],
  versions: ['M5 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0', 'M7 8v8M9 18h6a2 2 0 0 0 2-2V8'],
  nodes: ['M3 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM15 15a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z', 'M9 6h3a3 3 0 0 1 3 3v6'],
  layers: ['M12 4 4 8l8 4 8-4-8-4', 'M4 12l8 4 8-4M4 16l8 4 8-4'],
  lut: ['M12 21a9 9 0 0 1 0-18c4.97 0 9 3.58 9 8 0 1.06-.47 2.08-1.32 2.83-.84.75-1.98 1.17-3.18 1.17H14a2 2 0 0 0-1 3.75A1.3 1.3 0 0 1 12 21', 'M7.5 10.5h.01M12 7.5h.01M16.5 10.5h.01'],
  tasks: ['M3.5 5.5 5 7l2.5-2.5M3.5 11.5 5 13l2.5-2.5M3.5 17.5 5 19l2.5-2.5', 'M11 6h9M11 12h9M11 18h9'],
  plus: ['M12 5v14M5 12h14'],
  x: ['M18 6 6 18M6 6l12 12'],
  chevron: ['m6 9 6 6 6-6'],
  grip: ['M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01'],
  star: ['M12 17.75 5.83 21l1.18-6.88-5-4.87 6.9-1L12 2l3.09 6.25 6.9 1-5 4.87L19.07 21z'],
  photo: ['M15 8h.01', 'M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z', 'm3 16 5-5c.93-.9 2.07-.9 3 0l5 5', 'm14 14 1-1c.93-.9 2.07-.9 3 0l3 3'],
  grid: ['M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
  folder: ['M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2'],
  mount: ['M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2', 'M10 13h5m-2-2 2 2-2 2'],
  disk: ['M3 13a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M5 11l2-6h10l2 6M17 15h.01'],
  library: ['M4 4h4v16H4zM10 4h4v16h-4z', 'm16 5 4 1-3 14-4-1'],
  search: ['M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0', 'm21 21-6-6'],
  eye: ['M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0', 'M21 12c-2.4 4-5.4 6-9 6s-6.6-2-9-6c2.4-4 5.4-6 9-6s6.6 2 9 6'],
  eyeOff: ['M10.6 10.6a2 2 0 0 0 2.8 2.8', 'M9.9 5.1A9 9 0 0 1 12 5c3.6 0 6.6 2 9 6-.7 1.2-1.5 2.2-2.3 3.1M6.6 6.6C5.1 7.6 3.9 9.1 3 11c2.4 4 5.4 6 9 6 1.6 0 3.1-.4 4.4-1.2', 'M3 3l18 18'],
  wand: ['M6 21 21 6l-3-3L3 18z', 'M15 6l3 3M9 3a2 2 0 0 0 2 2 2 2 0 0 0-2 2 2 2 0 0 0-2-2 2 2 0 0 0 2-2M19 13a2 2 0 0 0 2 2 2 2 0 0 0-2 2 2 2 0 0 0-2-2 2 2 0 0 0 2-2'],
  eyedropper: ['M11 7l6 6', 'M4 16 15.7 4.3a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4L8 20H4z'],
  warning: ['M12 9v4M12 17h.01', 'M10.24 3.96 2.4 18a2 2 0 0 0 1.76 3h15.68a2 2 0 0 0 1.76-3L13.76 3.96a2 2 0 0 0-3.52 0'],
  copy: ['M8 10a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2z', 'M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2'],
  refresh: ['M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4', 'M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4'],
  trash: ['M4 7h16M10 11v6M14 11v6', 'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3'],
  list: ['M9 6h11M9 12h11M9 18h11M5 6h.01M5 12h.01M5 18h.01'],
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({name, size = 16, fill = false}: {name: IconName; size?: number; fill?: boolean}): ReactNode {
  return (
    <svg className={styles.icon} width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name].map((d, i) => <path d={d} key={i} />)}
    </svg>
  );
}

export function KeyCap({children}: {children: ReactNode}): ReactNode {
  return <kbd className={styles.keycap}>{children}</kbd>;
}

// Every demo sits in the same frame: a title bar, the demo, and a caption.
export function Frame({title, hint, children, wide}: {title: Text; hint?: Text; children: ReactNode; wide?: boolean}): ReactNode {
  const t = useT();
  return (
    <figure className={`${styles.frame} ${wide ? styles.wide : ''}`} aria-label={t(title)}>
      <header className={styles.frameTitle}>
        <b>Alcedo Studio</b>
        <span>{t(title)}</span>
      </header>
      {children}
      <figcaption>
        {t(hint ?? ['界面示意：可以点击操作，数据为示例，布局依据 0.3.8 的 QML 源码', 'Interface demo: you can click it; the data are examples and the layout follows the 0.3.8 QML source'])}
      </figcaption>
    </figure>
  );
}

export function Slider({label, value, fill, onReset}: {label: string; value: string; fill: number; onReset?: () => void}): ReactNode {
  return (
    <div className={styles.slider} onDoubleClick={onReset}>
      <div className={styles.sliderHead}><span>{label}</span><span className={styles.num}>{value}</span></div>
      <div className={styles.sliderTrack}><i style={{width: `${Math.max(0, Math.min(100, fill))}%`}} /></div>
    </div>
  );
}
