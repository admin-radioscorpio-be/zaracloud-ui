import { useCallback, useEffect, useState } from 'react';
import { api, type FileEntry } from '../api';
import { crumbs, formatDate, formatSize, joinPath, previewKind, sortFiles, type PreviewKind, type SortKey } from '../format';
import { Screen } from '../ui';
import { messageOf, useLoad } from '../useLoad';

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: 'name', label: 'Name' }, { key: 'size', label: 'Size' }, { key: 'modifiedDate', label: 'Modified' },
];
interface Preview { name: string; kind: PreviewKind; url: string; text: string }

/** The folder is part of the address, so the browser's back button works. */
export const explorerLink = (path: string) => `#/tables/explorer?path=${encodeURIComponent(path)}`;

export function Explorer({ path }: { path: string }) {
  const { data, error, loading, reload } = useLoad(useCallback(() => api.files(path), [path]));
  const [sort, setSort] = useState<{ key: SortKey; descending: boolean }>({ key: 'name', descending: false });
  const [icons, setIcons] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [message, setMessage] = useState('');
  const [failed, setFailed] = useState('');
  const [preview, setPreview] = useState<Preview | null>(null);

  useEffect(() => { setMessage(''); setFailed(''); }, [path]);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);

  async function run(action: () => Promise<void>) {
    setMessage(''); setFailed('');
    try { await action(); } catch (e) { setFailed(messageOf(e)); }
  }

  const show = (name: string, kind: PreviewKind) => run(async () => {
    const blob = await api.open(joinPath(path, name));
    const typed = kind === 'pdf' ? new Blob([blob], { type: 'application/pdf' }) : blob;
    setPreview({ name, kind, url: URL.createObjectURL(typed), text: kind === 'text' ? await blob.text() : '' });
  });

  function load(name: string) {
    if (!window.confirm(`Send "${name}" to the live playout?`)) return;
    void run(async () => { await api.load(joinPath(path, name)); setMessage(`${name} was sent to the playout.`); });
  }

  function rename(name: string) {
    const newName = window.prompt('New name', name)?.trim();
    if (!newName || newName === name) return;
    if (newName.includes('/')) { setFailed('A name can\'t contain a /'); return; }
    void run(async () => { await api.rename(joinPath(path, name), joinPath(path, newName)); setMessage(`Renamed to ${newName}.`); reload(); });
  }

  const nameOf = (file: FileEntry) => {
    const kind = previewKind(file.name);
    if (file.isDirectory) return <a href={explorerLink(joinPath(path, file.name))}><span aria-hidden>📁</span> {file.name}</a>;
    if (kind) return <button type="button" className="link" onClick={() => void show(file.name, kind)}><span aria-hidden>📄</span> {file.name}</button>;
    return <span><span aria-hidden>🎵</span> {file.name}</span>;
  };
  const actionsOf = (file: FileEntry) => (
    <span className="actions">
      {!file.isDirectory && !['pdf', 'image'].includes(previewKind(file.name) ?? '') && <button type="button" onClick={() => load(file.name)}>Play out</button>}
      <button type="button" onClick={() => rename(file.name)}>Rename</button>
    </span>
  );

  const files = sortFiles((data ?? []).filter(file => hidden || !file.name.startsWith('.')), sort.key, sort.descending);
  const sortBy = (key: SortKey) => setSort(s => ({ key, descending: s.key === key && !s.descending }));

  return (
    <Screen title="Explorer" loading={loading} error={failed || error} onRefresh={reload}>
      <nav className="crumbs" aria-label="Folder">
        {crumbs(path).map(crumb => <a key={crumb.path} href={explorerLink(crumb.path)}>{crumb.name}</a>)}
      </nav>
      <div className="toolbar">
        <button type="button" onClick={() => setIcons(!icons)}>{icons ? 'Show as list' : 'Show as icons'}</button>
        <label><input type="checkbox" checked={hidden} onChange={e => setHidden(e.target.checked)} /> Hidden files</label>
      </div>
      {message && <p role="status">{message}</p>}
      {!data ? null : icons ? (
        <ul className="card icons">{files.map(file => <li key={file.name}>{nameOf(file)}{actionsOf(file)}</li>)}</ul>
      ) : (
        <div className="card scroll">
          <table>
            <thead><tr>
              {COLUMNS.map(({ key, label }) => (
                <th key={key} scope="col" aria-sort={sort.key !== key ? 'none' : sort.descending ? 'descending' : 'ascending'}>
                  <button type="button" className="link" onClick={() => sortBy(key)}>{label}{sort.key === key && (sort.descending ? ' ↓' : ' ↑')}</button>
                </th>
              ))}
              <th scope="col">Actions</th>
            </tr></thead>
            <tbody>{files.map(file => (
              <tr key={file.name}>
                <td>{nameOf(file)}</td>
                <td>{file.isDirectory ? '' : formatSize(file.size)}</td>
                <td>{formatDate(file.modifiedDate)}</td>
                <td>{actionsOf(file)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {data && files.length === 0 && <p>This folder is empty.</p>}
      {preview && (
        <dialog ref={element => { if (element && !element.open) element.showModal(); }} onClose={() => setPreview(null)} aria-label={preview.name}>
          <div className="title"><h2>{preview.name}</h2><button type="button" onClick={() => setPreview(null)}>Close</button></div>
          {preview.kind === 'pdf' && <iframe src={preview.url} title={preview.name} />}
          {preview.kind === 'image' && <img src={preview.url} alt={preview.name} />}
          {preview.kind === 'text' && <pre>{preview.text}</pre>}
        </dialog>
      )}
    </Screen>
  );
}
