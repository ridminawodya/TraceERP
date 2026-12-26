import { useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';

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
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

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
  }, [asOf, token]);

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

  return (
    <main>
      <header>
        <h1>TraceERP</h1>
        <button onClick={logout}>Sign out</button>
      </header>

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
                <td>{r.debit}</td>
                <td>{r.credit}</td>
              </tr>
            ))}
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