import { useCallback, useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';

type Account = { id: string; code: string; name: string };
type Draft = { id: string; date: string; memo: string; amount: string; createdBy: string };

export default function Journals({
  token,
  canCreate,
  canPost,
  onPosted,
}: {
  token: string;
  canCreate: boolean;
  canPost: boolean;
  onPosted: () => void;
}) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [date, setDate] = useState(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date()),
  );
  const [memo, setMemo] = useState('');
  const [debitId, setDebitId] = useState('');
  const [creditId, setCreditId] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const loadDrafts = useCallback(() => {
    if (!canPost) return;
    api<Draft[]>('/ledger/journals/drafts', token)
      .then(setDrafts)
      .catch((e: Error) => setMessage(e.message));
  }, [token, canPost]);

  useEffect(() => {
    if (canCreate) {
      api<Account[]>('/ledger/accounts', token)
        .then(setAccounts)
        .catch((e: Error) => setMessage(e.message));
    }
    loadDrafts();
  }, [token, canCreate, loadDrafts]);

  async function create(event: SyntheticEvent) {
    event.preventDefault();
    if (debitId === creditId) {
      setMessage('Choose two different accounts');
      return;
    }
    try {
      await api('/ledger/journals', token, {
        date,
        memo,
        lines: [
          { accountId: debitId, debit: amount },
          { accountId: creditId, credit: amount },
        ],
      });
      setMemo('');
      setAmount('');
      setMessage('Draft saved. Another user must post it.');
      loadDrafts();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  async function post(id: string) {
    try {
      await api(`/ledger/journals/${id}/post`, token, {});
      setMessage(`Journal #${id} posted`);
      loadDrafts();
      onPosted();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  const options = accounts.map((a) => (
    <option key={a.id} value={a.id}>{a.code} {a.name}</option>
  ));

  return (
    <>
      {message && <p className="card">{message}</p>}

      {canCreate && (
        <section className="card">
          <h2>New journal</h2>
          <form className="row" onSubmit={create}>
            <input type="date" value={date}
              onChange={(e) => setDate(e.target.value)} required />
            <input placeholder="Description" value={memo} maxLength={200}
              onChange={(e) => setMemo(e.target.value)} required />
            <select value={debitId} onChange={(e) => setDebitId(e.target.value)} required>
              <option value="">Debit account</option>
              {options}
            </select>
            <select value={creditId} onChange={(e) => setCreditId(e.target.value)} required>
              <option value="">Credit account</option>
              {options}
            </select>
            <input placeholder="Amount" inputMode="decimal" value={amount}
              pattern="\d{1,13}(\.\d{1,2})?"
              onChange={(e) => setAmount(e.target.value)} required />
            <button>Save draft</button>
          </form>
        </section>
      )}

      {canPost && drafts.length > 0 && (
        <section className="card">
          <h2>Waiting for approval</h2>
          <table>
            <thead>
              <tr><th>Date</th><th>Description</th><th>Amount</th><th>Created by</th><th></th></tr>
            </thead>
            <tbody>
              {drafts.map((d) => (
                <tr key={d.id}>
                  <td>{d.date}</td>
                  <td>#{d.id} {d.memo}</td>
                  <td>{d.amount}</td>
                  <td>{d.createdBy}</td>
                  <td><button onClick={() => post(d.id)}>Post</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  );
}