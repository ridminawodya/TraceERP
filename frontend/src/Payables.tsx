import { useCallback, useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';
import './payables.css';

type Account = { id: string; code: string; name: string; type: string };
type Options = { suppliers: { id: string; name: string }[]; accounts: Account[] };
type Invoice = {
  id: string; supplier: string; invoiceNo: string; amount: string; status: string;
  createdBy: string | null; createdAt: string;
  approvedBy: string | null; approvedAt: string | null;
  paidBy: string | null; paidAt: string | null;
  required: number; approvals: string[];
};

const empty = { supplierId: '', invoiceNo: '', amount: '', expenseAccountId: '', payableAccountId: '' };
const when = (value: string | null) =>
  value ? new Date(value).toLocaleString('en-GB', { timeZone: 'Asia/Colombo', dateStyle: 'medium', timeStyle: 'short' }) : '';

export default function Payables({ token, email, permissions }: {
  token: string; email: string; permissions: string[];
}) {
  const [options, setOptions] = useState<Options>({ suppliers: [], accounts: [] });
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [form, setForm] = useState(empty);
  const [supplier, setSupplier] = useState('');
  const [cashId, setCashId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const can = (code: string) => permissions.includes(code);

  const load = useCallback(() => {
    Promise.all([api<Options>('/payables/options', token), api<Invoice[]>('/payables/invoices', token)])
      .then(([o, i]) => { setOptions(o); setInvoices(i); })
      .catch((e: Error) => setMessage(e.message));
  }, [token]);
  useEffect(load, [load]);

  async function run(action: () => Promise<unknown>, success: string) {
    setBusy(true);
    try {
      await action();
      setMessage(success);
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
    setBusy(false);
  }

  function addSupplier(event: SyntheticEvent) {
    event.preventDefault();
    run(async () => {
      await api('/payables/suppliers', token, { name: supplier });
      setSupplier('');
    }, 'Supplier added');
  }

  function addInvoice(event: SyntheticEvent) {
    event.preventDefault();
    run(async () => {
      await api('/payables/invoices', token, form);
      setForm(empty);
    }, 'Invoice entered. Another user must approve it.');
  }

  const field = (key: keyof typeof empty) => ({
    value: form[key],
    required: true,
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
  });
  const accounts = (type: string) =>
    options.accounts.filter((a) => a.type === type)
      .map((a) => <option key={a.id} value={a.id}>{a.code} {a.name}</option>);

  return (
    <>
      {message && <p className="card" role="status">{message}</p>}

      {can('supplier.manage') && (
        <section className="card">
          <h2>New supplier</h2>
          <form className="row" onSubmit={addSupplier}>
            <input placeholder="Supplier name" value={supplier} maxLength={100}
              onChange={(e) => setSupplier(e.target.value)} required />
            <button disabled={busy}>Add supplier</button>
          </form>
        </section>
      )}

      {can('invoice.create') && (
        <section className="card">
          <h2>New invoice</h2>
          <form className="row" onSubmit={addInvoice}>
            <select {...field('supplierId')}>
              <option value="">Supplier</option>
              {options.suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input placeholder="Invoice number" maxLength={50} {...field('invoiceNo')} />
            <input placeholder="Amount" inputMode="decimal" pattern="\d{1,13}(\.\d{1,2})?" {...field('amount')} />
            <select {...field('expenseAccountId')}>
              <option value="">Expense account</option>
              {accounts('expense')}
            </select>
            <select {...field('payableAccountId')}>
              <option value="">Payable account</option>
              {accounts('liability')}
            </select>
            <button disabled={busy}>Enter invoice</button>
          </form>
        </section>
      )}

      <section className="card">
        <h2>Invoices</h2>
        {can('invoice.pay') && (
          <label>
            Pay from{' '}
            <select value={cashId} onChange={(e) => setCashId(e.target.value)}>
              <option value="">Choose a cash account</option>
              {accounts('asset')}
            </select>
          </label>
        )}
        {invoices.length === 0 && <p>No invoices yet.</p>}
        {invoices.map((i) => {
          const mine = i.createdBy === email;
          const steps = [
            ['Entered', i.createdBy, i.createdAt],
            ['Approved', i.approvedBy ? i.approvals.join(', ') : null, i.approvedAt],
            ['Paid', i.paidBy, i.paidAt],
          ];
          return (
            <article className="invoice" key={i.id}>
              <div className="invoice-head">
                <b>{i.supplier}, {i.invoiceNo}</b>
                <strong>{i.amount}</strong>
              </div>
              <ol className="steps">
                {steps.map(([label, person, time]) => (
                  <li key={label} className={person ? 'done' : ''}>
                    <b>{label}</b>
                    <span>{person ?? (label === 'Approved' ? `${i.approvals.length} of ${i.required} approved` : 'Waiting')}</span>
                    <span>{when(time)}</span>
                  </li>
                ))}
              </ol>
              {!mine && !i.approvals.includes(email) && i.status === 'submitted' && can('invoice.approve') && (
                <button disabled={busy}
                  onClick={() => run(() => api(`/payables/invoices/${i.id}/approve`, token, {}), 'Invoice approved and posted')}>
                  Approve
                </button>
              )}
              {!mine && i.status === 'approved' && can('invoice.pay') && (
                <button disabled={busy || !cashId}
                  onClick={() => run(() => api(`/payables/invoices/${i.id}/pay`, token, { cashAccountId: cashId }), 'Payment recorded')}>
                  Record payment
                </button>
              )}
            </article>
          );
        })}
      </section>
    </>
  );
}
