import { useCallback, useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';

type Account = { id: string; code: string; name: string; type: string };
const TYPES = ['asset', 'liability', 'equity', 'income', 'expense'];

export default function Accounts({ token }: { token: string }) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState('asset');
  const [message, setMessage] = useState('');

  const load = useCallback(() => {
    api<Account[]>('/accounts', token)
      .then(setAccounts)
      .catch((e: Error) => setMessage(e.message));
  }, [token]);

  useEffect(load, [load]);

  async function create(event: SyntheticEvent) {
    event.preventDefault();
    try {
      await api('/accounts', token, { code, name, type });
      setCode('');
      setName('');
      setMessage('Account added');
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  return (
    <section className="card">
      <h2>Chart of accounts</h2>
      <form className="row" onSubmit={create}>
        <input placeholder="Code" value={code} maxLength={20}
          onChange={(e) => setCode(e.target.value)} required />
        <input placeholder="Account name" value={name} maxLength={100}
          onChange={(e) => setName(e.target.value)} required />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <button>Add account</button>
      </form>
      {message && <p>{message}</p>}
      <table>
        <thead>
          <tr><th>Code</th><th>Name</th><th>Type</th></tr>
        </thead>
        <tbody>
          {accounts.map((a) => (
            <tr key={a.id}>
              <td>{a.code}</td>
              <td>{a.name}</td>
              <td>{a.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}