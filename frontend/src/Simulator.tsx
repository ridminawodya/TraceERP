import { useCallback, useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';
import './simulator.css';

type User = { id: string; email: string };
type Result = {
  active: boolean;
  approvalLimit: number | null;
  permissions: { code: string; description: string; grantedBy: string[] }[];
};

export default function Simulator({ token, email }: { token: string; email: string }) {
  const [users, setUsers] = useState<User[]>([]);
  const [userId, setUserId] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [amount, setAmount] = useState('');
  const [limit, setLimit] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api<User[]>('/users', token).then(setUsers).catch((e: Error) => setMessage(e.message));
  }, [token]);

  const load = useCallback(() => {
    setResult(null);
    if (!userId) return;
    api<Result>(`/simulator/${userId}`, token)
      .then(setResult)
      .catch((e: Error) => setMessage(e.message));
  }, [userId, token]);
  useEffect(load, [load]);

  async function saveLimit(event: SyntheticEvent) {
    event.preventDefault();
    try {
      await api('/payables/limits', token, { userId, limit });
      setLimit('');
      setMessage('Approval limit saved');
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  const user = users.find((u) => u.id === userId);
  const canApprove = result?.permissions.some((p) => p.code === 'invoice.approve' && p.grantedBy.length);

  function verdict(r: Result) {
    if (!r.active) return [false, 'No: this user is inactive.'] as const;
    if (!canApprove) return [false, 'No: none of their roles can approve invoices.'] as const;
    if (r.approvalLimit === null) return [false, 'No: they have no approval limit.'] as const;
    if (Number(amount) > r.approvalLimit) {
      return [false, `No: it is above their limit of ${r.approvalLimit.toFixed(2)}.`] as const;
    }
    return [true, 'Yes, as long as someone else entered the invoice.'] as const;
  }

  return (
    <>
      <section className="card">
        <h2>Permission simulator</h2>
        <select value={userId} onChange={(e) => { setUserId(e.target.value); setMessage(''); }}
          aria-label="User">
          <option value="">Choose a user</option>
          {users.map((u) => <option key={u.id} value={u.id}>{u.email}</option>)}
        </select>
        {message && <p role="status">{message}</p>}
      </section>

      {result && (
        <>
          <section className="card">
            <h2>Can they approve this amount?</h2>
            <p>Approval limit: <b>{result.approvalLimit?.toFixed(2) ?? 'none'}</b></p>
            <input type="number" min="0.01" step="0.01" placeholder="Invoice amount" value={amount}
              onChange={(e) => setAmount(e.target.value)} />
            {Number(amount) > 0 && (
              <p key={amount} className={`verdict ${verdict(result)[0] ? 'yes' : 'no'}`}>
                {verdict(result)[1]}
              </p>
            )}
            {user?.email !== email && (
              <form className="row" onSubmit={saveLimit}>
                <input placeholder="New limit" inputMode="decimal" pattern="\d{1,13}(\.\d{1,2})?"
                  value={limit} onChange={(e) => setLimit(e.target.value)} required />
                <button>Save limit</button>
              </form>
            )}
          </section>

          <section className="card">
            <h2>What they can do</h2>
            <div className="grid" key={userId}>
              {result.permissions.map((p, i) => (
                <div key={p.code} className={`perm ${p.grantedBy.length ? 'on' : ''}`}
                  style={{ animationDelay: `${i * 0.05}s` }}>
                  <b>{p.grantedBy.length ? '✓' : '✕'} {p.description}</b>
                  <span>{p.grantedBy.length ? `From ${p.grantedBy.join(', ')}` : 'No role grants this'}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}
