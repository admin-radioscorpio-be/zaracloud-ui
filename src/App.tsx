import { useSyncExternalStore } from 'react';
import { Explorer } from './screens/Explorer';
import { Log } from './screens/Log';
import { Mixer } from './screens/Mixer';
import { Queue } from './screens/Queue';
import { Scheduler } from './screens/Scheduler';

// Same addresses as before: #/tables/mixer and so on.
const MENU = ['Mixer', 'Scheduler', 'Queue', 'Log', 'Explorer'] as const;

const subscribe = (changed: () => void) => {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
};

export function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  const [route, query] = hash.split('?');
  const screen = MENU.find(name => route.endsWith(`/${name.toLowerCase()}`)) ?? 'Mixer';

  return (
    <div className="layout">
      <aside>
        <strong>ZaraCloud</strong>
        <nav aria-label="Screens">
          {MENU.map(name => (
            <a key={name} href={`#/tables/${name.toLowerCase()}`} aria-current={name === screen ? 'page' : undefined}>{name}</a>
          ))}
        </nav>
      </aside>
      <main>
        {screen === 'Mixer' && <Mixer />}
        {screen === 'Scheduler' && <Scheduler />}
        {screen === 'Queue' && <Queue />}
        {screen === 'Log' && <Log />}
        {screen === 'Explorer' && <Explorer path={new URLSearchParams(query).get('path') || '/'} />}
      </main>
    </div>
  );
}
