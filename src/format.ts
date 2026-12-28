import type { FileEntry } from './api';

/** 58:15, or 1:02:03 from an hour on. */
export function formatTime(seconds: number | null): string {
  if (seconds === null) return '';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
}

/** The server sends its local time with a Z behind it, so don't convert it. */
export const formatDate = (iso: string | null) => (iso ? iso.slice(0, 16).replace('T', ' ') : '');

export const joinPath = (folder: string, name: string) => `${folder === '/' ? '' : folder}/${name}`;

/** '/a/b' -> [{name:'Home',path:'/'},{name:'a',path:'/a'},{name:'b',path:'/a/b'}] */
export function crumbs(path: string): { name: string; path: string }[] {
  const parts = path.split('/').filter(Boolean);
  return [{ name: 'Home', path: '/' }, ...parts.map((name, i) => ({ name, path: `/${parts.slice(0, i + 1).join('/')}` }))];
}

export type PreviewKind = 'pdf' | 'image' | 'text';
const KINDS: Record<PreviewKind, string[]> = {
  pdf: ['pdf'],
  image: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'svg'],
  text: ['txt', 'log', 'json', 'csv', 'md', 'xml', 'yml', 'yaml', 'ini', 'cfg', 'conf', 'm3u', 'lst', 'evt', 'rot', 'seq'],
};

export function previewKind(name: string): PreviewKind | null {
  const extension = name.includes('.') ? name.split('.').pop()!.toLowerCase() : '';
  return (Object.keys(KINDS) as PreviewKind[]).find(kind => KINDS[kind].includes(extension)) ?? null;
}

export type SortKey = 'name' | 'size' | 'modifiedDate';

/** Folders first, then by the chosen column. */
export function sortFiles(files: FileEntry[], key: SortKey, descending: boolean): FileEntry[] {
  const byName = (a: FileEntry, b: FileEntry) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
  const compare = (a: FileEntry, b: FileEntry) => {
    if (key === 'size') return a.size - b.size || byName(a, b);
    if (key === 'modifiedDate') return (a.modifiedDate ?? '').localeCompare(b.modifiedDate ?? '') || byName(a, b);
    return byName(a, b);
  };
  return files.toSorted((a, b) => Number(b.isDirectory) - Number(a.isDirectory) || (descending ? -compare(a, b) : compare(a, b)));
}
