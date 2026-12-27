import { Fragment, useCallback, useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';
import './workflow.css';

type Rule = { id: string; above: string; approvers: number };

export default function Workflow({ token }: { token: string }) {
  const [rules, setRules] = useState<Rule[]>([]);
  const [above, setAbove] = useState('');
  const [approvers, setApprovers] = useState(2);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const load = useCallback(() => {
    api<Rule[]>('/workflow', token).then(setRules).catch((e: Error) => setMessage(e.message));
  }, [token]);
  useEffect(load, [load]);

  async function run(path: string, body: unknown, success: string) {
    try {
      await api(path, token, body);
      setMessage(success);
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  function add(event: SyntheticEvent) {
    event.preventDefault();
    run('/workflow', { above, approvers }, 'Rule added');
    setAbove('');
  }

  // Rules are sorted, so the last match is the one that applies
  const needed = [...rules].reverse().find((r) => Number(amount) > Number(r.above))?.approvers ?? 1;
  const nodes = ['Entered', ...Array.from({ length: needed }, (_, i) => `Approver ${i + 1}`), 'Posted', 'Paid'];

  return (
    <>
      <section className="card">
        <h2>Approval rules</h2>
        <form className="row" onSubmit={add}>
          <input placeholder="Above amount" inputMode="decimal" pattern="\d{1,13}(\.\d{1,2})?"
            value={above} onChange={(e) => setAbove(e.target.value)} required />
          <select value={approvers} onChange={(e) => setApprovers(Number(e.target.value))}>
            {[1, 2, 3].map((n) => <option key={n} value={n}>{n} approver{n > 1 ? 's' : ''}</option>)}
          </select>
          <button>Add rule</button>
        </form>
        {message && <p role="status">{message}</p>}
        <p>Invoices need 1 approval unless a rule says otherwise. Changes apply to new invoices only.</p>
        {rules.map((r) => (
          <p className="total" key={r.id}>
            <span>Above {r.above}: <b>{r.approvers} approver{r.approvers > 1 ? 's' : ''}</b></span>
            <button className="link" onClick={() => run(`/workflow/${r.id}/remove`, {}, 'Rule removed')}>Remove</button>
          </p>
        ))}
      </section>

      <section className="card">
        <h2>Test an invoice amount</h2>
        <input placeholder="Amount" type="number" min="0" step="0.01" value={amount}
          onChange={(e) => setAmount(e.target.value)} />
        <div className="flowline" key={needed}>
          {nodes.map((node, i) => (
            <Fragment key={node}>
              {i > 0 && <i style={{ animationDelay: `${i * 0.2 - 0.1}s` }} />}
              <span style={{ animationDelay: `${i * 0.2}s` }}>{node}</span>
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
