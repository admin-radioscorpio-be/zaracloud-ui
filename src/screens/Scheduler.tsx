import { api, type SchedulerEvent } from '../api';
import { Screen, Table } from '../ui';
import { useLoad } from '../useLoad';

const action = ({ event }: SchedulerEvent) => event.fichero ?? `${event.target_method ?? ''} ${event.args?.join(',') ?? ''}`.trim();

export function Scheduler() {
  const { data, error, loading, reload } = useLoad(api.scheduler);
  return (
    <Screen title="Scheduler" loading={loading} error={error} onRefresh={reload}>
      {data && (
        <>
          <p>Size: {data.event_meta.size}</p>
          <p>Tag: {data.event_meta.tag}</p>
          <Table head={['#', 'Time', 'Name', 'Action']} rows={data.events.map((item, i) => ({
            key: `${item.unique_id}-${i}`,
            cells: [i + 1, item.timestamp_iso, item.event.name, action(item)],
          }))} />
        </>
      )}
    </Screen>
  );
}
