import { useState } from 'react';

const trail = [
  { title: 'Cash, debit 500.00', note: 'The figure on the trial balance' },
  { title: 'Journal #3, Extra capital', note: 'Cash debited, Capital credited' },
  { title: 'Created by staff', note: 'Saved as a draft' },
  { title: 'Posted by admin', note: 'Checked by a second person, then locked' },
];

const features = [
  { title: 'Explain any balance', text: 'Open an account to see every entry behind it, who created it and who posted it.' },
  { title: 'Look back in time', text: 'Pick a date and see the trial balance for that day.' },
  { title: 'Control who does what', text: 'Build roles from permissions. Nobody can post their own journal.' },
];

const steps = [
  ['Draft', 'Debits and credits must match before it is saved.'],
  ['Post', 'A different person approves it.'],
  ['Lock', 'Posted entries cannot be edited or deleted.'],
  ['Reverse', 'Mistakes are corrected with a new entry, so history stays.'],
];

export default function Landing({ onSignIn }: { onSignIn: () => void }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="landing">
      <nav className="topbar">
        <span className="brand">TraceERP</span>
        <button onClick={onSignIn}>Sign in</button>
      </nav>

      <section className="hero">
        <div>
          <h1>Every number has a story you can check.</h1>
          <p>
            TraceERP is an accounting system that keeps the trail behind each
            balance: the entry, the people and the approval.
          </p>
          <button className="big" onClick={onSignIn}>Sign in to TraceERP</button>
        </div>

        <div className="trace">
          <button className="figure" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span>Cash balance (example)</span>
            <strong>500.00</strong>
            <span>{open ? 'Hide the trail' : 'Trace this number'}</span>
          </button>
          {open && (
            <ol>
              {trail.map((step, i) => (
                <li key={step.title} style={{ animationDelay: `${i * 0.35}s` }}>
                  <b>{step.title}</b>
                  <span>{step.note}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section className="features">
        {features.map((f) => (
          <div key={f.title}>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className="flow">
        <h2>How an entry moves</h2>
        <ol>
          {steps.map(([title, text]) => (
            <li key={title}>
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
