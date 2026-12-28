import { useState } from 'react';
import { api } from '../api';
import { formatTime } from '../format';
import { Screen, Table } from '../ui';
import { messageOf, useLoad } from '../useLoad';

export function Mixer() {
  const { data, error, loading, reload } = useLoad(api.mixer);
  const [cue, setCue] = useState('');
  const [failed, setFailed] = useState('');

  async function run(action: () => Promise<unknown>) {
    setFailed('');
    try { await action(); reload(); } catch (e) { setFailed(messageOf(e)); }
  }

  return (
    <Screen title="Mixer" loading={loading} error={failed || error} onRefresh={reload}>
      {data && (
        <>
          <div className="toolbar">
            <button type="button" className="primary" onClick={() => {
              if (window.confirm('Skip to the next track on the live radio?')) void run(api.next);
            }}>Next</button>
            <form onSubmit={event => {
              event.preventDefault();
              const point = cue.trim();
              if (point) void run(async () => { await api.cue(point); setCue(''); });
            }}>
              <input value={cue} onChange={e => setCue(e.target.value)} placeholder="Cue point (e.g. 58:00)" aria-label="Cue point" />
              <button type="submit" className="primary" disabled={!cue.trim()}>Cue</button>
            </form>
          </div>
          <Table head={['#', 'Track', 'Elapsed', 'Remaining']} rows={data.statuses.map((channel, i) => ({
            key: channel.name,
            cells: channel.playing === 1
              ? [i + 1, channel.filename, formatTime(channel.elapsed_time), formatTime(channel.remaining_time)]
              : [i + 1, '', '', ''],
          }))} />
        </>
      )}
    </Screen>
  );
}
