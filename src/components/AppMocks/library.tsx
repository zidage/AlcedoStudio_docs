import {useState, type ReactNode} from 'react';
import {Frame, Icon, useT, type IconName, type Text} from './common';
import {SceneCanvas} from './editor';
import styles from './styles.module.css';

// ---------------------------------------------------------------------------
// Collections sidebar with the Disk section (CollectionsPanel.qml)

type Row = {id: string; icon: IconName; name: Text; count?: number; depth: number; offline?: boolean; mountRoot?: boolean; mounted?: boolean; missing?: number};

const LIBRARY_ROWS: Row[] = [
  {id: 'lib', icon: 'library', name: ['资料库', 'Library'], count: 412, depth: 0},
  {id: 'trip', icon: 'folder', name: ['2026 冰岛', 'Iceland 2026'], count: 268, depth: 1},
  {id: 'picks', icon: 'folder', name: ['精选', 'Picks'], count: 37, depth: 2},
  {id: 'client', icon: 'folder', name: ['客户样片', 'Client proofs'], count: 144, depth: 1},
];

const VOLUMES: Array<{id: string; name: string; point: string; offline?: boolean; rows: Row[]}> = [
  {id: 'd', name: 'Data', point: 'D:', rows: [
    {id: 'm1', icon: 'mount', name: ['Photos 2026', 'Photos 2026'], count: 1932, depth: 0, mountRoot: true, missing: 3},
    {id: 'm1a', icon: 'folder', name: ['2026-11 Lisbon', '2026-11 Lisbon'], count: 611, depth: 1, mounted: true},
    {id: 'm1b', icon: 'folder', name: ['2026-12 Snow', '2026-12 Snow'], count: 1321, depth: 1, mounted: true},
  ]},
  {id: 'ssd', name: 'T7 Shield', point: 'E:', offline: true, rows: [
    {id: 'm2', icon: 'mount', name: ['Archive', 'Archive'], depth: 0, mountRoot: true, offline: true},
  ]},
];

export function LibrarySidebarMock(): ReactNode {
  const t = useT();
  const [selected, setSelected] = useState('m1');
  const [menu, setMenu] = useState<string | null>(null);
  const [card, setCard] = useState(true);

  const rowButton = (r: Row) => <div key={r.id} style={{position: 'relative'}}>
    <button type="button" className={`${styles.treeRow} ${selected === r.id ? styles.treeRowOn : ''} ${r.offline ? styles.offline : ''}`}
      style={{paddingLeft: `${0.45 + r.depth * 0.9}rem`, width: '100%'}} onClick={() => setSelected(r.id)}
      onContextMenu={(e) => { e.preventDefault(); setMenu(r.id); }}>
      <Icon name={r.icon} size={15} /><span>{t(r.name)}</span>
      <span className={styles.treeCount}>{r.offline ? t(['离线', 'Offline']) : r.count?.toLocaleString()}</span>
    </button>
    {menu === r.id && r.mountRoot && <div className={styles.menu} style={{left: '40%'}} role="menu" onMouseLeave={() => setMenu(null)}>
      <button type="button" disabled={r.offline}>{t(['同步', 'Synchronize'])}</button>
      <button type="button" disabled={!r.offline}>{t(['定位文件夹...', 'Locate Folder...'])}</button>
      <button type="button" disabled={r.offline}>{t(['在文件管理器中显示', 'Show in File Manager'])}</button>
      <hr style={{margin: '3px 0', borderColor: '#383838'}} />
      <button type="button" disabled={!r.missing}>{t(['移除丢失的照片', 'Remove Missing Photos'])}</button>
      <hr style={{margin: '3px 0', borderColor: '#383838'}} />
      <button type="button">{t(['取消挂载', 'Unmount'])}</button>
    </div>}
    {menu === r.id && !r.mountRoot && <div className={styles.menu} style={{left: '40%'}} role="menu" onMouseLeave={() => setMenu(null)}>
      {r.mounted
        ? <button type="button">{t(['在文件管理器中显示', 'Show in File Manager'])}</button>
        : <>
          <button type="button">{t(r.id === 'lib' ? ['新建影集', 'New collection'] : ['新建子影集', 'New Collection Inside'])}</button>
          <button type="button" disabled={r.id === 'lib'}>{t(['重命名', 'Rename'])}</button>
          <hr style={{margin: '3px 0', borderColor: '#383838'}} />
          <button type="button" disabled={r.id === 'lib'}>{t(['删除影集', 'Delete collection'])}</button>
        </>}
    </div>}
  </div>;

  const folderTiles = selected === 'm1' ? VOLUMES[0].rows.slice(1) : [];

  return <Frame title={['图库：影集侧栏', 'Library: Collections sidebar']}
    hint={['界面示意：右键点击行可以看到各自的菜单。离线磁盘变暗，计数的位置显示“离线”', 'Interface demo: right-click a row to see its menu. An offline disk is dimmed and shows Offline in place of the count']}>
    <div className={styles.panelDemo} style={{gridTemplateColumns: 'minmax(0, 250px) minmax(0, 1fr)'}}>
      <div className={styles.panel}>
        <div className={styles.tree}>
          <button type="button" className={styles.treeRow}><Icon name="search" size={15} />{t(['搜索', 'Search'])}</button>
          <button type="button" className={styles.treeRow}><Icon name="tasks" size={15} />{t(['后台任务', 'Background Tasks'])}</button>
          <button type="button" className={styles.treeRow}><Icon name="disk" size={15} />{t(['项目维护', 'Project Maintenance'])}</button>
          <button type="button" className={`${styles.treeRow} ${selected === 'all' ? styles.treeRowOn : ''}`} onClick={() => setSelected('all')}>
            <Icon name="photo" size={15} />{t(['全部图片', 'All Photos'])}<span className={styles.treeCount}>2,344</span></button>
          <div className={styles.treeHeader}>{t(['影集', 'Collections'])}<span style={{marginLeft: 'auto'}} title={t(['新建影集', 'New collection'])}><Icon name="plus" size={13} /></span></div>
          {LIBRARY_ROWS.map(rowButton)}
          <div className={styles.treeHeader}>{t(['磁盘', 'Disk'])}<span style={{marginLeft: 'auto'}} title={t(['挂载文件夹', 'Mount Folder'])}><Icon name="plus" size={13} /></span></div>
          {card && <div style={{margin: '0.2rem 0.35rem', padding: '0.45rem', border: '1px solid #3a3e43', borderRadius: 7, background: '#212121', display: 'grid', gap: 4}}>
            <div className={styles.row} style={{padding: 0}}><span><Icon name="disk" size={14} /> NIKON Z 6III <span className={styles.muted}>F:</span></span>
              <button type="button" className={styles.iconButton} aria-label={t(['关闭', 'Close'])} onClick={() => setCard(false)}><Icon name="x" size={12} /></button></div>
            <span className={styles.chips}><span className={styles.chip}>DCIM</span></span>
            <div className={styles.actions}><button type="button" className={styles.button}>{t(['导入...', 'Import...'])}</button><button type="button" className={styles.button}>{t(['挂载...', 'Mount...'])}</button></div>
          </div>}
          {VOLUMES.map((v) => <div key={v.id}>
            <div className={`${styles.treeRow} ${v.offline ? styles.offline : ''}`} style={{cursor: 'default'}}>
              <Icon name="disk" size={15} /><span>{v.name}</span><span className={styles.treeCount}>{v.offline ? t(['离线', 'Offline']) : v.point}</span>
            </div>
            {v.rows.map((r) => rowButton({...r, depth: r.depth + 1}))}
          </div>)}
        </div>
        <div style={{borderTop: '1px solid #2a2d31', padding: '0.45rem'}}>
          <button type="button" className={`${styles.button} ${styles.primary}`} style={{width: '100%', justifyContent: 'center'}}>{t(['导入', 'Import'])} ⌃</button>
        </div>
      </div>
      <div className={styles.side}>
        <div className={styles.muted}>{selected === 'm1' ? 'Data › Photos 2026' : selected === 'all' ? t(['全部图片', 'All Photos']) : t(['资料库', 'Library'])}</div>
        {folderTiles.length > 0 && <>
          <div className={styles.row}><b>{t(['文件夹', 'Folders'])}</b><span className={styles.muted}>{folderTiles.length}</span></div>
          <div className={styles.tiles}>{folderTiles.map((r) => <div key={r.id} className={`${styles.tile} ${styles.folderTile}`}><span><Icon name="folder" size={13} /> {t(r.name)}<br /><span className={styles.muted}>{r.count?.toLocaleString()}</span></span></div>)}</div>
        </>}
        <div className={styles.tiles}>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} className={styles.tile} />)}
          {selected === 'm1' && <div className={`${styles.tile} ${styles.missingTile}`} title={t(['定位照片...', 'Locate Photo...'])}><Icon name="photo" size={22} /></div>}
        </div>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Import Folder dialog (ImportFolderDialog.qml, ImportFolderChoiceCard.qml)

export function ImportFolderMock(): ReactNode {
  const t = useT();
  const [choice, setChoice] = useState<'import' | 'mount'>('import');
  const [types, setTypes] = useState(new Set(['RAW']));
  const [remember, setRemember] = useState(false);
  const counts: Record<string, number> = {RAW: 412, JPEG: 412, TIFF: 3, PNG: 0, OpenEXR: 0};
  const n = choice === 'mount' ? 827 : [...types].reduce((s, k) => s + counts[k], 0);
  const mark = (ok: boolean) => <span style={{color: ok ? '#d8d8d8' : '#777'}}>{ok ? '✓' : '✕'}</span>;

  return <Frame title={['导入文件夹', 'Import Folder']}
    hint={['界面示意：切换两张卡片，看底部按钮和“导入到/挂载到”如何变化。文件数为示例', 'Interface demo: switch between the two cards and watch the button and the Import to / Mount to row change. The counts are examples']}>
    <div className={styles.dialog}>
      <div className={styles.row}><div><h4>2026-12 Snow</h4><span className={styles.muted}>D:\Photos 2026\2026-12 Snow</span></div><span className={styles.iconButton}><Icon name="x" size={14} /></span></div>
      <div className={styles.row} style={{justifyContent: 'flex-start', flexWrap: 'wrap'}}>
        <b className={styles.num}>{n.toLocaleString()}</b>{t(['张', 'photos'])}
        {choice === 'import' && <span className={styles.chips}>{Object.keys(counts).filter((k) => counts[k] > 0).map((k) => <button type="button" key={k} className={styles.chip}
          aria-pressed={types.has(k)} onClick={() => { const s = new Set(types); if (s.has(k)) s.delete(k); else s.add(k); setTypes(s); }}>{k} {counts[k]}</button>)}</span>}
        <span className={styles.muted}>{t(['2 个子文件夹', '2 subfolders'])}</span>
      </div>
      <div className={styles.choiceCards}>
        <button type="button" className={styles.choiceCard} aria-pressed={choice === 'import'} onClick={() => setChoice('import')}>
          <b>{t(['导入到影集', 'Import into Collection'])}</b>
          <span className={styles.muted}>{t(['磁盘', 'Disk'])} → {t(['影集', 'Collection'])}</span>
          <span>{mark(true)} {t(['自由整理', 'Arrange freely'])}</span><span>{mark(false)} {t(['同步文件夹结构', 'Sync folder structure'])}</span>
        </button>
        <button type="button" className={styles.choiceCard} aria-pressed={choice === 'mount'} onClick={() => setChoice('mount')}>
          <b>{t(['挂载文件夹', 'Mount Folder'])}</b>
          <span className={styles.muted}>{t(['磁盘', 'Disk'])} → {t(['资料库', 'Library'])}</span>
          <span>{mark(false)} {t(['自由整理', 'Arrange freely'])}</span><span>{mark(true)} {t(['同步文件夹结构', 'Sync folder structure'])}</span>
        </button>
      </div>
      <div className={styles.row}><span>{t(choice === 'import' ? ['导入到', 'Import to'] : ['挂载到', 'Mount to'])}</span>
        {choice === 'import' ? <select className={styles.select}><option>{t(['2026 冰岛', 'Iceland 2026'])}</option><option>{t(['资料库', 'Library'])}</option></select>
          : <span className={styles.muted}><Icon name="disk" size={14} /> {t(['磁盘', 'Disk'])} (D:)</span>}
      </div>
      <div className={styles.row}>
        <label className={styles.check}><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />{t(['记住我的选项', 'Remember my choice'])}</label>
        <span className={styles.actions}><button type="button" className={styles.button}>{t(['取消', 'Cancel'])}</button>
          <button type="button" className={`${styles.button} ${styles.primary}`} disabled={n === 0}>{t(choice === 'import' ? [`导入 ${n} 张`, `Import ${n} photos`] : [`挂载 ${n} 张`, `Mount ${n} photos`])}</button></span>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Project Maintenance (ProjectMaintenanceDialog.qml)

type Finding = {id: number; kind: 'dup' | 'missing' | 'changed'; path: string; rating: number; edited: boolean};
const FINDINGS: Finding[] = [
  {id: 1043, kind: 'dup', path: 'D:\\Import\\2026-11\\DSC_1180.NEF', rating: 0, edited: false},
  {id: 1044, kind: 'dup', path: 'D:\\Import\\2026-11\\DSC_1181.NEF', rating: 4, edited: false},
  {id: 2210, kind: 'missing', path: 'E:\\Old Card\\DSC_0007.NEF', rating: 0, edited: false},
  {id: 2211, kind: 'missing', path: 'E:\\Old Card\\DSC_0008.NEF', rating: 0, edited: true},
  {id: 3301, kind: 'changed', path: 'D:\\Exports\\cover.tif', rating: 0, edited: false},
];
const KIND: Record<Finding['kind'], Text> = {dup: ['重复条目', 'Duplicates'], missing: ['源文件丢失', 'Missing sources'], changed: ['已更改的源文件', 'Changed sources']};

export function ProjectMaintenanceMock(): ReactNode {
  const t = useT();
  const [filter, setFilter] = useState<'all' | Finding['kind']>('all');
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [backup, setBackup] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const protectedRow = (f: Finding) => f.rating > 0 || f.edited;
  const removable = (f: Finding) => f.kind !== 'changed' && !protectedRow(f);
  const rows = FINDINGS.filter((f) => filter === 'all' || f.kind === filter);
  const select = (kind: Finding['kind']) => setPicked(new Set([...picked, ...FINDINGS.filter((f) => f.kind === kind && removable(f)).map((f) => f.id)]));
  const dup = FINDINGS.filter((f) => picked.has(f.id) && f.kind === 'dup').length;
  const miss = FINDINGS.filter((f) => picked.has(f.id) && f.kind === 'missing').length;

  return <Frame title={['项目维护', 'Project Maintenance']}
    hint={['界面示意：评过分或修过图的条目受保护，“选择可移除的…”会跳过它们。移除之前必须有一份已验证的备份', 'Interface demo: rated or edited entries are protected, and the Select removable buttons skip them. A verified backup is required before removal']}>
    <div style={{padding: '0.75rem', display: 'grid', gap: '0.55rem'}}>
      <div className={styles.row} style={{justifyContent: 'flex-start', flexWrap: 'wrap'}}>
        <button type="button" className={styles.button}>{t(['扫描项目', 'Scan project'])}</button>
        <select className={styles.select} value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)} aria-label={t(['结果筛选', 'Finding filter'])}>
          <option value="all">{t(['全部结果', 'All findings'])}</option>
          {(Object.keys(KIND) as Finding['kind'][]).map((k) => <option key={k} value={k}>{t(KIND[k])}</option>)}
        </select>
        <span className={styles.muted}>{t([`${FINDINGS.length} 个发现项`, `${FINDINGS.length} findings`])}</span>
      </div>
      <table className={styles.table}><tbody>
        {rows.map((f) => <tr key={f.id} style={{opacity: removable(f) ? 1 : 0.6}}>
          <td><input type="checkbox" disabled={!removable(f)} checked={picked.has(f.id)} aria-label={t([`选择条目 ${f.id}`, `Select entry ${f.id}`])}
            onChange={() => { const s = new Set(picked); if (s.has(f.id)) s.delete(f.id); else s.add(f.id); setPicked(s); }} /></td>
          <td><div>{f.path}</div><div className={styles.muted}>{t(KIND[f.kind])}  {t([`条目 ID：${f.id}`, `Entry ID: ${f.id}`])}{f.rating ? `  ${t([`评分：${f.rating}`, `Rating: ${f.rating}`])}` : ''}{f.edited ? `  ${t(['已编辑', 'Edited'])}` : ''}</div></td>
        </tr>)}
      </tbody></table>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => select('dup')}>{t(['选择可移除的重复条目', 'Select removable duplicates'])}</button>
        <button type="button" className={styles.button} onClick={() => select('missing')}>{t(['选择可移除的丢失条目', 'Select removable missing entries'])}</button>
        <button type="button" className={styles.button} onClick={() => { setPicked(new Set()); setConfirm(false); }}>{t(['清除选择', 'Clear selection'])}</button>
      </div>
      <div className={styles.row}>
        <span className={styles.muted}>{backup ? t(['已验证的备份：Iceland 2026.backup.alcd', 'Verified backup: Iceland 2026.backup.alcd']) : t(['备份文件夹：项目所在文件夹', 'Backup folder: project folder'])}</span>
        <button type="button" className={styles.button} onClick={() => setBackup(true)}>{t(['选择备份文件夹', 'Choose backup folder'])}</button>
      </div>
      {confirm && <p style={{margin: 0}}>{t([`移除 ${dup} 个重复条目和 ${miss} 个丢失条目？原始图像文件保持不变。已评分和已编辑的条目受到保护。必须先创建并验证备份。`, `Remove ${dup} duplicate entries and ${miss} missing entries? Original image files stay untouched. Rated and edited entries are protected. A verified backup is required.`])}</p>}
      <div className={styles.actions}>
        <button type="button" className={`${styles.button} ${confirm ? styles.primary : ''}`} disabled={!picked.size || (confirm && !backup)} onClick={() => setConfirm(true)}>
          {t(confirm ? ['确认移除', 'Confirm removal'] : ['移除所选条目', 'Remove selected'])}</button>
        {confirm && <button type="button" className={styles.button} onClick={() => setConfirm(false)}>{t(['取消', 'Cancel'])}</button>}
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Justified-row tile with its marks (JustifiedThumbnailTile.qml and the Thumbnail* marks)

const LABEL_COLORS = ['#d9534f', '#e8893a', '#e3c443', '#5cb85c', '#4a8fd9', '#9b6ad6', '#8c8c8c'];
const LABEL_NAMES: Text[] = [['红色', 'Red'], ['橙色', 'Orange'], ['黄色', 'Yellow'], ['绿色', 'Green'], ['蓝色', 'Blue'], ['紫色', 'Purple'], ['灰色', 'Gray']];

export function ThumbnailMarksMock(): ReactNode {
  const t = useT();
  const [rating, setRating] = useState(4);
  const [labels, setLabels] = useState(new Set([0, 4]));
  const [del, setDel] = useState(false);
  const [hover, setHover] = useState(true);

  return <Frame title={['图库：照片卡片上的标记', 'Library: Marks on a photo tile']}
    hint={['界面示意：用右侧控件改评分、颜色标签和待删除标记，卡片会同步变化', 'Interface demo: change the rating, color labels and Delete mark on the right, and the tile follows']}>
    <div className={styles.panelDemo} style={{gridTemplateColumns: 'minmax(0, 320px) minmax(0, 1fr)'}}>
      <div>
        <div style={{position: 'relative', borderRadius: 6, overflow: 'hidden'}} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div style={{filter: del ? 'grayscale(1)' : undefined}}><SceneCanvas /></div>
          <span title={t(['刚刚编辑', 'Edited just now'])} style={{position: 'absolute', top: 6, right: 6, padding: '2px 5px', borderRadius: 6, background: 'rgba(16,16,16,0.75)'}}><Icon name="wand" size={13} /></span>
          {del && <div style={{position: 'absolute', inset: 0, background: 'rgba(6,6,6,0.72)', display: 'grid', placeItems: 'center'}}>
            <span style={{width: 34, height: 34, borderRadius: 17, background: '#2a2a2a', display: 'grid', placeItems: 'center'}} aria-label={t(['已标记删除', 'Marked for deletion'])}><Icon name="trash" /></span></div>}
          {hover && !del && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '0.6rem 0.5rem 0.35rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', fontSize: '0.6875rem'}}>
            <div>Nikon Z 6III | ISO 400 | f/2.8</div>
            <div className={styles.muted}>2026-12-04 16:42 | {t(['日落, 山', 'sunset, hills'])}</div>
            <div>{[1, 2, 3, 4, 5].map((n) => <span key={n} style={{color: n <= rating ? '#eee' : '#666'}}><Icon name="star" size={11} fill={n <= rating} /></span>)}</div>
          </div>}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, fontSize: '0.75rem'}}>
          <span>DSC_0042.NEF</span>
          <span style={{display: 'inline-flex'}} aria-label={[...labels].map((i) => t(LABEL_NAMES[i])).join(', ')}>
            {[...labels].sort().map((i, k) => <i key={i} style={{width: 9, height: 9, borderRadius: 5, background: LABEL_COLORS[i], boxShadow: '0 0 0 1.5px #1a1a1a', marginLeft: k ? -3 : 0}} />)}
          </span>
        </div>
      </div>
      <div className={styles.side}>
        <div className={styles.row}><span>{t(['星级', 'Rating'])}</span>
          <span>{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={styles.iconButton} onClick={() => setRating(n === rating ? 0 : n)}
            style={{color: n <= rating ? '#eee' : '#666'}}><Icon name="star" size={14} fill={n <= rating} /></button>)}</span></div>
        <div className={styles.row}><span>{t(['颜色标签', 'Color Labels'])}</span>
          <span style={{display: 'flex', gap: 4}}>{LABEL_COLORS.map((c, i) => <button type="button" key={i} aria-pressed={labels.has(i)} title={t(LABEL_NAMES[i])}
            onClick={() => { const s = new Set(labels); if (s.has(i)) s.delete(i); else s.add(i); setLabels(s); }}
            style={{width: 16, height: 16, borderRadius: 8, background: c, border: labels.has(i) ? '2px solid #eee' : '2px solid transparent', cursor: 'pointer', padding: 0}} />)}</span></div>
        <label className={styles.check}><input type="checkbox" checked={del} onChange={(e) => setDel(e.target.checked)} />{t(['标记为待删除', 'Mark for deletion'])}</label>
        <p className={styles.muted} style={{margin: 0}}>{t(['悬停信息只在“自适应行”布局里出现；每行 6 列及以下时，星星可以直接点击。', 'The hover details show in the Justified rows layout; at 6 columns or fewer the stars take clicks.'])}</p>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// GPU start failure (BackendErrorDialog.qml)

export function GpuErrorDialogMock(): ReactNode {
  const t = useT();
  const [details, setDetails] = useState(false);
  const [copied, setCopied] = useState(false);
  const detail = 'vkCreateDevice: VK_ERROR_FEATURE_NOT_PRESENT\nVulkan 1.3 required; device reports 1.2.198\nDevice: Example GPU (driver 27.20.100)';
  return <Frame title={['启动错误', 'Start error']}
    hint={['界面示意：标题与详细信息为示例，实际内容取决于启动检查失败的原因', 'Interface demo: the title and the details are examples; the real text depends on why the start check failed']}>
    <div className={styles.dialog}>
      <h4 style={{display: 'flex', gap: 8, alignItems: 'center'}}><Icon name="warning" />{t(['GPU 启动检查失败', 'The GPU start check failed'])}</h4>
      <button type="button" className={styles.button} style={{justifySelf: 'start'}} onClick={() => setDetails(!details)}>{t(details ? ['隐藏详细信息', 'Hide Details'] : ['显示详细信息', 'Show Details'])}</button>
      {details && <pre className={styles.details}>{detail}</pre>}
      <span className={styles.muted} style={{userSelect: 'text'}}>{t(['日志文件：', 'Log file: '])}C:\Users\you\AppData\Local\Alcedo Studio\logs\alcedo_main.log</span>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => setCopied(true)}><Icon name="copy" size={14} />{t(copied ? ['已复制', 'Copied'] : ['复制详细信息', 'Copy Details'])}</button>
        <button type="button" className={styles.button}>{t(['上一版本', 'Previous Release'])}</button>
        <button type="button" className={`${styles.button} ${styles.primary}`}>{t(['退出', 'Quit'])}</button>
      </div>
    </div>
  </Frame>;
}

// ---------------------------------------------------------------------------
// Settings: Acceleration and RAW Import defaults (SettingDialog.qml, RawImportLookSettingsSection.qml)

const CATEGORIES: Text[] = [['语言/主题', 'Language / Theme'], ['默认行为', 'Default Behavior'], ['缓存', 'Cache'], ['本地内容识别', 'Local Content Recognition'],
  ['已保存的 AI 密钥', 'Saved AI Keys'], ['加速', 'Acceleration'], ['更新', 'Updates'], ['键盘', 'Keyboard'], ['LUT 和色彩管理', 'LUTs and Color Management'], ['AI 模型', 'AI Models'], ['关于', 'About']];

export function SettingsMock(): ReactNode {
  const t = useT();
  const [cat, setCat] = useState(1);
  return <Frame title={['设置', 'Settings']}
    hint={['界面示意：左侧分类的顺序依据 SettingDialog.qml；只有“默认行为”和“加速”两页填了内容，设备名为示例', 'Interface demo: the category order follows SettingDialog.qml; only Default Behavior and Acceleration have content, and the device name is an example']}>
    <div className={styles.panelDemo} style={{gridTemplateColumns: '170px minmax(0, 1fr)'}}>
      <div className={styles.tree}>{CATEGORIES.map((c, i) => <button type="button" key={i} className={`${styles.treeRow} ${i === cat ? styles.treeRowOn : ''}`} onClick={() => setCat(i)}>{t(c)}</button>)}</div>
      <div className={styles.panel}>
        {cat === 1 ? <>
          <div className={styles.section}>
            <div className={styles.sectionTitle}>{t(['导入', 'Import'])}</div>
            <div className={styles.row}><span>{t(['导入文件夹', 'Import Folder'])}</span><label className={styles.check}><input type="checkbox" defaultChecked />{t(['每次询问', 'Ask every time'])}</label></div>
            <label className={styles.check}><input type="checkbox" defaultChecked />{t(['跳过重复导入', 'Skip duplicate imports'])}</label>
          </div>
          <div className={styles.section}>
            <div className={styles.sectionTitle}>{t(['RAW 导入', 'RAW Import'])}</div>
            <div className={styles.row}><span>{t(['曝光', 'Exposure'])}</span><span className={styles.num}>0.00</span></div>
            <div className={styles.row}><span>{t(['饱和度', 'Saturation'])}</span><span className={styles.num}>+15</span></div>
            <div className={styles.row}><span>{t(['色调曲线', 'Tone Curve'])}</span><select className={styles.select} defaultValue="c"><option value="c">{t(['经典数码', 'Cl. Digit'])}</option><option>{t(['线性', 'Linear'])}</option></select></div>
            <div className={styles.row}><span>{t(['显示变换', 'Display Transform'])}</span><select className={styles.select}><option>ALDRT</option><option>ACES 2.0</option></select></div>
            <div className={styles.row}><span>{t(['镜头校正', 'Lens Correction'])}</span><input type="checkbox" defaultChecked /></div>
            <button type="button" className={styles.button}>{t(['恢复默认', 'Restore Defaults'])}</button>
          </div>
        </> : cat === 5 ? <div className={styles.section}>
          <div className={styles.sectionTitle}>{t(['图像处理后端', 'Image processing backend'])}</div>
          <div className={styles.row}><span>{t(['后端', 'Backend'])}</span><span>Vulkan</span></div>
          <div className={styles.row}><span>{t(['设备', 'Device'])}</span><span>NVIDIA GeForce RTX 4070</span></div>
          <div className={styles.row}><span>{t(['驱动版本', 'Driver version'])}</span><span className={styles.num}>566.36</span></div>
          <div className={styles.row}><span>{t(['启动检查', 'Start check'])}</span><span>✓</span></div>
        </div> : <div className={styles.pagePlaceholder}><i /><i /><i /></div>}
      </div>
    </div>
  </Frame>;
}
