import { useEffect, useState } from 'react';
import './landing.css';

const trail = [
  ['Sales, September', 'The figure you are checking'],
  ['Journal entry', 'Bank debited, Shop sales credited'],
  ['Created by the accountant', 'Saved as a draft'],
  ['Posted by the owner', 'Checked by a second person, then locked'],
];

// Sample data for the demo chart
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const sales = [412, 439, 521, 605, 468, 456, 473, 498, 490, 517, 564, 688];

const modules = [
  { name: 'Payables', text: 'Enter a supplier invoice, approve it, pay it. Each step records who and when.', nodes: ['Entered', 'Approved', 'Paid'] },
  { name: 'Workflow', text: 'Ask for two or three approvers when an invoice passes an amount you set.', nodes: ['Entered', 'Approver 1', 'Approver 2', 'Posted'] },
  { name: 'Reports', text: 'Profit and loss, balance sheet and trial balance from posted entries.', nodes: ['Journals', 'Ledger', 'Reports'] },
  { name: 'Access', text: 'Build roles from permissions, then test what any user is allowed to do.', nodes: ['User', 'Role', 'Permission'] },
  { name: 'Fraud radar', text: 'Simple rules point out duplicates and unusual activity for a person to check.', nodes: ['Scan', 'Flag', 'Review'] },
];

export default function Landing({ onSignIn }: { onSignIn: () => void }) {
  const [step, setStep] = useState(1);
  const [month, setMonth] = useState(8);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The trail draws itself one step at a time
  useEffect(() => {
    if (step >= trail.length) return;
    const timer = setTimeout(() => setStep(step + 1), 600);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (!auto || calm) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % modules.length), 4000);
    return () => clearInterval(timer);
  }, [auto, calm]);

  // Reveal sections as they scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('seen')),
      { threshold: 0.15 },
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const total = sales.slice(0, month + 1).reduce((a, b) => a + b, 0);

  return (
    <div className="lp">
      <div className="lp-glow" aria-hidden="true" />

      <nav className="lp-nav">
        <span className="brand">TraceERP</span>
        <a href="#time">Time travel</a>
        <a href="#modules">Modules</a>
        <button onClick={onSignIn}>Sign in</button>
      </nav>

      <header className="lp-hero">
        <div>
          <h1>Every number has a story <em>you can check.</em></h1>
          <p>Accounting and approvals for a small business, with the trail behind each balance one click away.</p>
          <div className="lp-actions">
            <button onClick={onSignIn}>Sign in</button>
            <button className="ghost" onClick={() => setStep(0)}>Replay the trail</button>
          </div>
        </div>
        <div className="lp-panel">
          <small>Example</small>
          <strong className="lp-figure">490,000.00</strong>
          <ol>
            {trail.slice(0, step || 0).map(([title, note]) => (
              <li key={title}><b>{title}</b><span>{note}</span></li>
            ))}
          </ol>
        </div>
      </header>

      <section id="time" className="reveal">
        <h2>Go back to any month</h2>
        <p>Drag the slider. This chart uses sample sales figures.</p>
        <div className="lp-panel">
          <div className="lp-chart" aria-hidden="true">
            {sales.map((v, i) => (
              <i key={months[i]} className={i <= month ? 'on' : ''} style={{ height: `${(v / 700) * 100}%` }} />
            ))}
          </div>
          <input type="range" min={0} max={11} value={month} aria-label="Month"
            onChange={(e) => setMonth(Number(e.target.value))} />
          <p>Sales from January to {months[month]}: <b>{(total * 1000).toLocaleString('en-US')}</b></p>
        </div>
      </section>

      <section id="modules" className="reveal">
        <h2>One system, five tools</h2>
        <div className="lp-tabs">
          {modules.map((m, i) => (
            <button key={m.name} className={i === active ? '' : 'ghost'} aria-pressed={i === active}
              onClick={() => { setActive(i); setAuto(false); }}>
              {m.name}
            </button>
          ))}
        </div>
        <div className="lp-panel lp-module" key={active}>
          <p>{modules[active].text}</p>
          <div className="lp-nodes">
            {modules[active].nodes.map((n, i) => (
              <span key={n} style={{ animationDelay: `${i * 0.25}s` }}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal lp-end">
        <h2>See where your numbers come from</h2>
        <button onClick={onSignIn}>Sign in to TraceERP</button>
      </section>
    </div>
  );
}
