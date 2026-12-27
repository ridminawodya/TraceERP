import { useEffect, useState } from 'react';
import { api } from './api';
import './reports.css';

type Section = { lines: { name: string; amount: string }[]; total: string };
type ProfitLoss = { income: Section; expenses: Section; profit: string };
type BalanceSheet = {
  assets: Section; liabilities: Section; equity: Section;
  earnings: string; claims: string; balanced: boolean;
};

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date());
const money = (v: string | number) => Number(v).toFixed(2);

function Group({ title, data, max }: { title: string; data: Section; max: number }) {
  return (
    <div>
      <h3>{title}</h3>
      {data.lines.map((l) => (
        <div className="line" key={l.name}>
          <span>{l.name}</span>
          <i style={{ width: `${(Math.abs(Number(l.amount)) / max) * 100}%` }} />
          <span>{money(l.amount)}</span>
        </div>
      ))}
      <p className="total"><span>Total {title.toLowerCase()}</span><b>{money(data.total)}</b></p>
    </div>
  );
}

const largest = (...sections: Section[]) =>
  Math.max(1, ...sections.flatMap((s) => s.lines.map((l) => Math.abs(Number(l.amount)))));

export default function Reports({ token }: { token: string }) {
  const [from, setFrom] = useState(`${today().slice(0, 4)}-01-01`);
  const [to, setTo] = useState(today());
  const [pl, setPl] = useState<ProfitLoss | null>(null);
  const [sheet, setSheet] = useState<BalanceSheet | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!from || !to) return;
    let active = true;
    Promise.all([
      api<ProfitLoss>(`/reports/profit-loss?from=${from}&to=${to}`, token),
      api<BalanceSheet>(`/reports/balance-sheet?asOf=${to}`, token),
    ])
      .then(([p, s]) => { if (active) { setPl(p); setSheet(s); setError(''); } })
      .catch((e: Error) => active && setError(e.message));
    return () => { active = false; };
  }, [from, to, token]);

  return (
    <>
      <div className="card row">
        <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
      </div>
      {error && <p className="card error">{error}</p>}

      {pl && (
        <section className="card">
          <h2>Profit and loss</h2>
          <Group title="Income" data={pl.income} max={largest(pl.income, pl.expenses)} />
          <Group title="Expenses" data={pl.expenses} max={largest(pl.income, pl.expenses)} />
          <p className={`result ${Number(pl.profit) < 0 ? 'bad' : 'good'}`}>
            {Number(pl.profit) < 0 ? 'Loss' : 'Profit'} {money(Math.abs(Number(pl.profit)))}
          </p>
        </section>
      )}

      {sheet && (
        <section className="card">
          <h2>Balance sheet on {to}</h2>
          <Group title="Assets" data={sheet.assets} max={largest(sheet.assets, sheet.liabilities, sheet.equity)} />
          <Group title="Liabilities" data={sheet.liabilities} max={largest(sheet.assets, sheet.liabilities, sheet.equity)} />
          <Group title="Equity" data={sheet.equity} max={largest(sheet.assets, sheet.liabilities, sheet.equity)} />
          <p className="total"><span>Profit or loss to date</span><b>{money(sheet.earnings)}</b></p>
          <p className={`result ${sheet.balanced ? 'good' : 'bad'}`}>
            {sheet.balanced ? 'Balanced' : 'Not balanced'}: assets {money(sheet.assets.total)},
            liabilities and equity {money(sheet.claims)}
          </p>
        </section>
      )}
    </>
  );
}
