import { useCallback, useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';

type Period = { id: string; startDate: string; endDate: string; isClosed: boolean };

export default function Periods({ token }: { token: string }) {
  const [periods, setPeriods] = useState<Period[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');

  const load = useCallback(() => {
    api<Period[]>('/ledger/periods', token)
      .then(setPeriods)
      .catch((e: Error) => setMessage(e.message));
  }, [token]);

  useEffect(load, [load]);

  async function create(event: SyntheticEvent) {
    event.preventDefault();
    try {
      await api('/ledger/periods', token, { startDate, endDate });
      setStartDate('');
      setEndDate('');
      setMessage('Period added');
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  async function close(period: Period) {
    const question = `Close ${period.startDate} to ${period.endDate}? It cannot be reopened here.`;
    if (!window.confirm(question)) return;
    try {
      await api(`/ledger/periods/${period.id}/close`, token, {});
      setMessage('Period closed');
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  return (
    <section className="card">
      <h2>Fiscal periods</h2>
      <form className="row" onSubmit={create}>
        <label>
          From{' '}
          <input type="date" value={startDate}
            onChange={(e) => setStartDate(e.target.value)} required />
        </label>
        <label>
          To{' '}
          <input type="date" value={endDate}
            onChange={(e) => setEndDate(e.target.value)} required />
        </label>
        <button>Add period</button>
      </form>
      {message && <p>{message}</p>}
      <table>
        <thead>
          <tr><th>Start</th><th>End</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {periods.map((p) => (
            <tr key={p.id}>
              <td>{p.startDate}</td>
              <td>{p.endDate}</td>
              <td>{p.isClosed ? 'Closed' : 'Open'}</td>
              <td>{!p.isClosed && <button onClick={() => close(p)}>Close</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}