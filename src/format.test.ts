import { expect, test } from 'vitest';
import type { FileEntry } from './api';
import { crumbs, formatDate, formatSize, formatTime, joinPath, previewKind, sortFiles } from './format';

test('formatTime', () => {
  expect(formatTime(null)).toBe('');
  expect(formatTime(51.9)).toBe('0:51');
  expect(formatTime(3495.6)).toBe('58:15');
  expect(formatTime(3723)).toBe('1:02:03');
});

test('formatSize and formatDate', () => {
  expect(formatSize(12)).toBe('12 B');
  expect(formatSize(12345)).toBe('12 KB');
  expect(formatSize(5 * 1024 ** 2)).toBe('5.0 MB');
  expect(formatDate('2026-12-01T10:00:00.123Z')).toBe('2026-12-01 10:00');
  expect(formatDate(null)).toBe('');
});

test('paths', () => {
  expect(joinPath('/', 'a')).toBe('/a');
  expect(joinPath('/a', 'b c')).toBe('/a/b c');
  expect(crumbs('/').map(c => c.path)).toEqual(['/']);
  expect(crumbs('/a/b')).toEqual([{ name: 'Home', path: '/' }, { name: 'a', path: '/a' }, { name: 'b', path: '/a/b' }]);
});

test('previewKind', () => {
  expect(previewKind('A.PDF')).toBe('pdf');
  expect(previewKind('list.m3u')).toBe('text');
  expect(previewKind('song.mp3')).toBeNull();
  expect(previewKind('txt')).toBeNull();
});

test('sortFiles keeps folders first', () => {
  const file = (name: string, size: number, isDirectory = false): FileEntry => ({ name, size, isDirectory, modifiedDate: null });
  const files = [file('10.mp3', 1), file('2.mp3', 3), file('z', 0, true)];
  expect(sortFiles(files, 'name', false).map(f => f.name)).toEqual(['z', '2.mp3', '10.mp3']);
  expect(sortFiles(files, 'name', true).map(f => f.name)).toEqual(['z', '10.mp3', '2.mp3']);
  expect(sortFiles(files, 'size', true).map(f => f.name)).toEqual(['z', '2.mp3', '10.mp3']);
});
