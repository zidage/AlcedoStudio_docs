// Copyright 2026 Yurun Zi
// SPDX-License-Identifier: Apache-2.0

import {useState} from 'react';
import {useT, type Text} from '../AppMocks/common';
import {colors, ram, recipes, revision, sizes, tables, vram, type Status} from './data';
import styles from './styles.module.css';

type Recipe = typeof recipes[number];
const edits: Record<Recipe, Text> = {
  Basic: ['基础调色', 'Basic grade'],
  Basic1536: ['基础调色 + AI 降噪', 'Basic grade + AI Denoise'],
  Serial: ['串行 8 个曝光节点', '8 exposure nodes in series'],
  SerialSharp: ['串行 8 节点 + 锐化', '8 serial nodes + sharpening'],
  SerialSharp1536: ['串行 8 节点 + 锐化 + AI 降噪', '8 serial nodes + sharpening + AI Denoise'],
  Film: ['胶片印片', 'Film Print'],
  FilmSharp: ['胶片印片 + 锐化', 'Film Print + sharpening'],
  Film1536: ['胶片印片 + AI 降噪', 'Film Print + AI Denoise'],
  Parallel: ['并行 2 个曝光分支', '2 parallel exposure branches'],
  Mixer: ['嵌套混合 + 蒙版', 'Nested Mixers + mask'],
  FilmMixer: ['嵌套混合 + 蒙版 + 胶片 + 锐化', 'Nested Mixers + mask + film + sharpening'],
  FilmMixer1536: ['嵌套混合 + 胶片 + AI 1536', 'Nested Mixers + film + AI 1536'],
  FilmMixer1024: ['嵌套混合 + 胶片 + AI 1024', 'Nested Mixers + film + AI 1024'],
  FilmMixer768: ['嵌套混合 + 胶片 + AI 768', 'Nested Mixers + film + AI 768'],
};
const profiles = {Rec709: 'Rec. 709', P3: 'Display P3', 'Rec2020-PQ': 'Rec. 2020 PQ'};
const states: Record<Status, {mark: string; label: Text}> = {
  Fits: {mark: '✓', label: ['直接通过', 'Fits']},
  UsesSwap: {mark: '⇄', label: ['需换出', 'Uses swap']},
  SwapLimit: {mark: '↑', label: ['换出额度不足', 'Swap limit']},
  DeviceLimit: {mark: 'V', label: ['显存不足', 'VRAM limit']},
  HostLimit: {mark: 'R', label: ['内存不足', 'RAM limit']},
};
const stages: Record<string, Text> = {
  GradeAdjust: ['分支调色', 'Branch adjustment'], GradeMix: ['调色混合', 'Grade mix'],
  PrimaryColorGrade: ['调色', 'Color grade'], 'Sensor upload': ['上传原片', 'Sensor upload'],
  Sharpen: ['输出锐化', 'Sharpening'], Display: ['显示输出', 'Display'],
  'AI Denoise': ['AI 降噪', 'AI Denoise'], Download: ['读回', 'Readback'],
  CameraToAp1: ['相机色彩转换', 'Camera color conversion'],
  'Highlight reconstruction': ['高光重建', 'Highlight reconstruction'],
  FP2: ['胶片扩散 FP2', 'Film spread FP2'], FP6: ['胶片印片 FP6', 'Film Print FP6'],
};

export default function ExportMemory() {
  const t = useT();
  const [recipe, setRecipe] = useState<Recipe>('SerialSharp1536');
  const [size, setSize] = useState<string>(sizes[2]);
  const [profile, setProfile] = useState<string>('Rec709');
  const [selected, setSelected] = useState(vram.indexOf(8) * ram.length + ram.indexOf(32));
  const film = recipe.startsWith('Film');
  const color = film ? 'Rec709' : profile;
  const cells = tables[[recipe, color, size].join('/')];
  const [normal, status, stage, session, ...numbers] = cells[selected];
  const gpu = vram[Math.floor(selected / ram.length)], host = ram[selected % ram.length];
  const stageName = stages[stage] ? t(stages[stage]) : stage;
  const unit = (value: number) => value + ' MiB';

  return <section className={styles.tool} aria-label={t(['导出内存查询', 'Export memory lookup'])}>
    <div className={styles.controls}>
      <label>{t(['调色方案', 'Edit'])}
        <select value={recipe} onChange={e => setRecipe(e.target.value as Recipe)}>
          {recipes.map(id => <option key={id} value={id}>{t(edits[id])}</option>)}
        </select>
      </label>
      <label>{t(['原片分辨率', 'Source resolution'])}
        <select value={size} onChange={e => setSize(e.target.value)}>
          {sizes.map(id => {
            const [w, h] = id.split('x').map(Number);
            return <option key={id} value={id}>{Math.round(w * h / 1e6)} MP ({w} × {h})</option>;
          })}
        </select>
      </label>
      <label>{t(['输出色彩', 'Output color'])}
        <select value={color} disabled={film} onChange={e => setProfile(e.target.value)}>
          {colors.map(id => <option key={id} value={id}>{profiles[id]}</option>)}
        </select>
      </label>
    </div>
    {film && <small>{t(['胶片印片仅支持 Rec. 709。', 'Film Print requires Rec. 709.'])}</small>}
    <table className={styles.matrix}>
      <caption>{t(['显存 ↓　系统内存 →　单位 GiB', 'VRAM ↓　System RAM →　GiB'])}</caption>
      <thead><tr><th scope="col">VRAM</th>
        {ram.map(h => <th key={h} scope="col">{h}</th>)}
      </tr></thead>
      <tbody>{vram.map((g, i) => <tr key={g}>
        <th scope="row">{g}</th>
        {ram.map((h, j) => {
          const index = i * ram.length + j;
          const result = cells[index][1];
          const label = g + ' GiB VRAM, ' + h + ' GiB RAM, ' + t(states[result].label);
          return <td key={h}><button type="button" className={styles[result]}
            aria-pressed={selected === index} aria-label={label}
            onClick={() => setSelected(index)}>{states[result].mark}</button></td>;
        })}
      </tr>)}</tbody>
    </table>
    <div className={styles.key}>
      {Object.entries(states).map(([id, item]) => <span key={id}>
        <b className={styles[id]} aria-hidden="true">{item.mark}</b>{t(item.label)}
      </span>)}
    </div>
    <div className={styles.detail} aria-live="polite" aria-atomic="true">
      <strong>{gpu} GiB VRAM + {host} GiB RAM　{t(states[status].label)}</strong>
      {normal !== status && <div>{t(['常规预算下为', 'With the standard budget, '])}{t(states[normal].label)}</div>}
      {session && <div>{session === 'released'
        ? t(['推理后释放降噪模型', 'Denoise model released after inference'])
        : t(['保留降噪模型', 'Denoise model retained'])}</div>}
      {numbers.length === 1
        ? <div>{t(['首次受阻阶段', 'First blocked stage'])}　{stageName}　{t(['当时缺少 ', 'Short by '])}{unit(numbers[0])}</div>
        : <>
          {numbers[3] > 0 && <div>{t(['通过模拟的换出上限 ', 'Tested swap cap '])}{unit(numbers[3])}　
            {t(['换出峰值 ', 'Peak swap '])}{unit(numbers[2])}</div>}
          <div>{t(['显存峰值 ', 'Peak VRAM '])}{unit(numbers[0])} ({stageName})　
            {t(['内存峰值含换出 ', 'Peak RAM including swap '])}{unit(numbers[1])}</div>
        </>}
    </div>
    <small><a href={'https://github.com/zidage/AltRaw/blob/' + revision + '/docs/dev/export_memory_simulation.md'}>
      {t(['模拟方法与数据版本', 'Simulation method and revision'])} {revision.slice(0, 9)}
    </a></small>
  </section>;
}
