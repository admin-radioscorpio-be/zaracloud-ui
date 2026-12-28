export interface MixerChannel {
  name: string;
  filename: string;
  playing: number;
  elapsed_time: number;
  remaining_time: number | null;
}
export interface MixerStatus { statuses: MixerChannel[] }

export interface QueueTrack { data: { filename: string } }
export interface QueueStatus { length: number; current: QueueTrack | null; first_10_tracks: QueueTrack[] }

export interface SchedulerEvent {
  timestamp_iso: string;
  unique_id: number;
  /** A programme has a file (fichero), an internal task has a method. */
  event: { name: string; fichero?: string; target_method?: string; args?: unknown[] };
}
export interface SchedulerStatus { event_meta: { size: number; tag: string }; events: SchedulerEvent[] }

export interface LogTrack { time: string; type: string; trackname: string }

export interface FileEntry { name: string; isDirectory: boolean; size: number; modifiedDate: string | null }

async function request(path: string, body?: unknown): Promise<Response> {
  const response = await fetch(`/api${path}`, body === undefined ? undefined : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (response.status === 401) {
    window.location.href = '/api/login';
    throw new Error('Not logged in, going to the login page…');
  }
  if (!response.ok) {
    const answer = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(answer?.error ?? `The server answered ${response.status}`);
  }
  return response;
}

const json = async <T>(path: string, body?: unknown) => (await request(path, body)).json() as Promise<T>;

// The server decodes file paths once more than usual, so encode them once more:
// otherwise names with a % in them are not found.
const encoded = encodeURIComponent;

export const api = {
  mixer: () => json<MixerStatus>('/mixer/status'),
  next: () => request('/playqueue/next'),
  cue: (point: string) => request('/playqueue/cue', { cue_point: point }),
  queue: () => json<QueueStatus>('/playqueue/status'),
  scheduler: () => json<SchedulerStatus>('/scheduler/status'),
  log: (date: string) => json<LogTrack[]>('/tracklogger/status', date ? { logdate: date } : {}),
  files: (path: string) => json<FileEntry[]>(`/fileexplorer/ls?path=${encoded(encoded(path))}`),
  open: async (path: string) => (await request(`/fileexplorer/open?file=${encoded(encoded(path))}`)).blob(),
  load: (path: string) => request('/fileexplorer/load', { path: encoded(path) }),
  rename: (oldPath: string, newPath: string) =>
    request('/fileexplorer/rename', { oldPath: encoded(oldPath), newPath: encoded(newPath) }),
};
