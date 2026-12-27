import { useEffect, useState } from 'react';
import { api } from './api';

type Row = { id: string; code: string; name: string; debit: string; credit: string };
type Entry = { journalId: string; date: string; memo: string; debit: string; credit: string; createdBy: string | null; postedBy: string | null };
type Trail = { account: string; debitMinusCredit: string; entries: Entry[] };

const dayAgo = (days: number) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' })
    .format(new Date(Date.now() - days * 86400000));
const net = (r: Row) => Number(r.debit) - Number(r.credit);

// Animates from the previous value to the new one
function Count({ value, decimals = 2 }: { value: number; decimals?: number }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const from = shown;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min((now - start) / 700, 1);
      setShown(from + (value - from) * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <strong>{shown.toFixed(decimals)}</strong>;
}

export default function Overview({ token }: { token: string }) {
  const [back, setBack] = useState(0);
  const [rows, setRows] = useState<Row[]>([]);
  const [pending, setPending] = useState(0);
  const [trail, setTrail] = useState<Trail | null>(null);
  const [error, setError] = useState('');
  const asOf = dayAgo(back);

  useEffect(() => {
    let active = true;
    // Wait until the slider settles before asking the server
    const timer = setTimeout(() => {
      api<Row[]>(`/ledger/trial-balance?asOf=${asOf}`, token)
        .then((data) => active && setRows(data))
        .catch((e: Error) => active && setError(e.message));
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [asOf, token]);

  useEffect(() => {
    api<unknown[]>('/ledger/journals/drafts', token)
      .then((d) => setPending(d.length))
      .catch((e: Error) => setError(e.message));
  }, [token]);

  async function open(id: string) {
    try {
      setTrail(await api<Trail>(`/ledger/explain/${id}?asOf=${asOf}`, token));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const total = rows.reduce((sum, r) => sum + Math.max(net(r), 0), 0);
  const largest = Math.max(1, ...rows.map((r) => Math.abs(net(r))));

  return (
    <>
      {error && <p className="card error">{error}</p>}

      <div className="stats">
        <div className="card">Total debit balances<Count value={total} /></div>
        <div className="card">Waiting for approval<Count value={pending} decimals={0} /></div>
        <div className="card">Accounts<Count value={rows.length} decimals={0} /></div>
      </div>

      <section className="card">
        <h2>Time travel</h2>
        <p>Balances on {asOf}</p>
        <input className="slider" type="range" min={0} max={365} value={365 - back}
          aria-label="Date of balances"
          onChange={(e) => setBack(365 - Number(e.target.value))} />
        {rows.map((r) => (
          <button className="bar" key={r.id} onClick={() => open(r.id)}>
            <span>{r.name}</span>
            <span className="rail">
              <i className={net(r) < 0 ? 'credit' : ''}
                style={{ width: `${(Math.abs(net(r)) / largest) * 100}%` }} />
            </span>
            <span>{Math.abs(net(r)).toFixed(2)} {net(r) < 0 ? 'Cr' : 'Dr'}</span>
          </button>
        ))}
        <p>Select an account to trace its balance.</p>
      </section>

      {trail && (
        <>
          <div className="shade" onClick={() => setTrail(null)} />
          <aside className="drawer" aria-label="Balance trail">
            <button onClick={() => setTrail(null)}>Close</button>
            <h2>{trail.account}</h2>
            <p>Debit minus credit: {trail.debitMinusCredit}</p>
            <div className="trace">
              <ol>
                {trail.entries.map((e, i) => (
                  <li key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                    <b>#{e.journalId} {e.memo}</b>
                    <span>{e.date}, {Number(e.debit) ? `debit ${e.debit}` : `credit ${e.credit}`}</span>
                    <span>Created by {e.createdBy}</span>
                    <span>Posted by {e.postedBy}</span>
                  </li>
                ))}
              </ol>
              {trail.entries.length === 0 && <p>No posted entries by this date.</p>}
            </div>
          </aside>
        </>
      )}
    </>
  );
}
