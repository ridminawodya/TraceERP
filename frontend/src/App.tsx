import { useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';
import Journals from './Journals';

type Row = { id: string; code: string; name: string; debit: string; credit: string };
type Entry = {
  journalId: string;
  date: string;
  memo: string;
  debit: string;
  credit: string;
  createdBy: string | null;
  postedBy: string | null;
};
type Explanation = { account: string; debitMinusCredit: string; entries: Entry[] };

const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date());

// Net balance in cents: positive is a debit, negative is a credit
const net = (r: Row) =>
  Math.round(Number(r.debit) * 100) - Math.round(Number(r.credit) * 100);
const money = (cents: number) => (cents / 100).toFixed(2);

function Login({ onLogin }: { onLogin: (token: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(event: SyntheticEvent) {
    event.preventDefault();
    setError('');
    try {
      const result = await api<{ token: string }>('/auth/login', undefined, {
        email,
        password,
      });
      onLogin(result.token);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <form className="card login" onSubmit={submit}>
      <h1>TraceERP</h1>
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} required />
      <button>Sign in</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

function Dashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [asOf, setAsOf] = useState(today());
  const [rows, setRows] = useState<Row[]>([]);
  const [detail, setDetail] = useState<Explanation | null>(null);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!asOf) return;
    let active = true;
    setDetail(null);
    setError('');
    api<Row[]>(`/ledger/trial-balance?asOf=${asOf}`, token)
      .then((data) => active && setRows(data))
      .catch((e: Error) => {
        if (!active) return;
        setRows([]);
        setError(e.message);
      });
    return () => {
      active = false;
    };
  }, [asOf, token, version]);

  async function explain(id: string) {
    setError('');
    try {
      setDetail(await api<Explanation>(`/ledger/explain/${id}?asOf=${asOf}`, token));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function logout() {
    await api('/auth/logout', token, {}).catch(() => undefined);
    onLogout();
  }

  const totalDebit = rows.reduce((sum, r) => sum + Math.max(net(r), 0), 0);
  const totalCredit = rows.reduce((sum, r) => sum + Math.max(-net(r), 0), 0);

  return (
    <main>
      <header>
        <h1>TraceERP</h1>
        <button onClick={logout}>Sign out</button>
      </header>

      <Journals token={token} onPosted={() => setVersion((v) => v + 1)} />

      <section className="card">
        <h2>Trial balance</h2>
        <label>
          As of{' '}
          <input type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <table>
          <thead>
            <tr><th>Code</th><th>Account</th><th>Debit</th><th>Credit</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.code}</td>
                <td>
                  <button className="link" onClick={() => explain(r.id)}>{r.name}</button>
                </td>
                <td>{money(Math.max(net(r), 0))}</td>
                <td>{money(Math.max(-net(r), 0))}</td>
              </tr>
            ))}
            <tr>
              <th></th><th>Total</th>
              <th>{money(totalDebit)}</th><th>{money(totalCredit)}</th>
            </tr>
          </tbody>
        </table>
      </section>

      {detail && (
        <section className="card">
          <h2>{detail.account}</h2>
          <p>Balance (debit minus credit): <strong>{detail.debitMinusCredit}</strong></p>
          <table>
            <thead>
              <tr>
                <th>Date</th><th>Journal</th><th>Debit</th><th>Credit</th>
                <th>Created by</th><th>Posted by</th>
              </tr>
            </thead>
            <tbody>
              {detail.entries.map((e, index) => (
                <tr key={index}>
                  <td>{e.date}</td>
                  <td>#{e.journalId} {e.memo}</td>
                  <td>{e.debit}</td>
                  <td>{e.credit}</td>
                  <td>{e.createdBy}</td>
                  <td>{e.postedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </main>
  );
}

export default function App() {
  // Kept in memory only, so refreshing the page signs you out
  const [token, setToken] = useState('');
  return token
    ? <Dashboard token={token} onLogout={() => setToken('')} />
    : <Login onLogin={setToken} />;
}