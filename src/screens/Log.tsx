import { useCallback, useState } from 'react';
import { api } from '../api';
import { Screen, Table } from '../ui';
import { useLoad } from '../useLoad';

export function Log() {
  const [date, setDate] = useState('');
  const { data, error, loading, reload } = useLoad(useCallback(() => api.log(date), [date]));
  return (
    <Screen title="Log" loading={loading} error={error} onRefresh={reload}>
      <div className="toolbar">
        <label>Date <input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      </div>
      {data && (
        <Table head={['#', 'Time', 'Type', 'Track']} rows={data.map((track, i) => ({
          key: i, cells: [i + 1, track.time, track.type, track.trackname],
        }))} />
      )}
    </Screen>
  );
}
