import { useEffect, useState } from 'react';
import { api } from './api';
import './reports.css';

type Log = {
  id: string; time: string; user: string; action: string;
  entity: string; entityId: string; details: unknown;
};

export default function AuditLog({ token }: { token: string }) {
  const [logs, setLogs] = useState<Log[]>([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api<Log[]>('/reports/audit', token).then(setLogs).catch((e: Error) => setError(e.message));
  }, [token]);

  const text = (l: Log) => `${l.user} ${l.action} ${l.entity} ${l.entityId}`.replaceAll('_', ' ');
  const shown = logs.filter((l) => text(l).toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="card">
      <h2>Audit log</h2>
      <input placeholder="Search by user, action or record" value={search}
        onChange={(e) => setSearch(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <ol className="history">
        {shown.map((l) => (
          <li key={l.id}>
            <b>{l.user}</b> {l.action.replaceAll('_', ' ')} {l.entity.replaceAll('_', ' ')} #{l.entityId}
            <time>{new Date(l.time).toLocaleString('en-GB', { timeZone: 'Asia/Colombo' })}</time>
            {l.details != null && (
              <details><summary>Details</summary><code>{JSON.stringify(l.details)}</code></details>
            )}
          </li>
        ))}
      </ol>
      {shown.length === 0 && <p>Nothing matches.</p>}
      <p>Shows the latest 200 records.</p>
    </section>
  );
}
