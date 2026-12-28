import type { ReactNode } from 'react';

interface ScreenProps { title: string; loading: boolean; error?: string; onRefresh: () => void; children: ReactNode }

export function Screen({ title, loading, error, onRefresh, children }: ScreenProps) {
  return (
    <>
      <div className="title">
        <h1>{title}</h1>
        <button type="button" onClick={onRefresh} disabled={loading}>{loading ? 'Loading…' : 'Refresh'}</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {children}
    </>
  );
}

export function Table({ head, rows }: { head: string[]; rows: { key: string | number; cells: ReactNode[] }[] }) {
  return (
    <div className="card scroll">
      <table>
        <thead><tr>{head.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>
          {rows.map(row => <tr key={row.key}>{row.cells.map((cell, i) => <td key={head[i]}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}
