import { api } from '../api';
import { Screen, Table } from '../ui';
import { useLoad } from '../useLoad';

export function Queue() {
  const { data, error, loading, reload } = useLoad(api.queue);
  return (
    <Screen title="Queue" loading={loading} error={error} onRefresh={reload}>
      {data && (
        <>
          <p>Size: {data.length}</p>
          <p>Currently playing: {data.current?.data.filename}</p>
          <Table head={['#', 'Track']} rows={data.first_10_tracks.map((track, i) => ({ key: i, cells: [i + 1, track.data.filename] }))} />
        </>
      )}
    </Screen>
  );
}
