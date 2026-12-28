import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import Accounts from './Accounts';
import AuditLog from './AuditLog';
import { api } from './api';
import Effects from './Effects';
import FraudRadar from './FraudRadar';
import Journals from './Journals';
import Landing from './Landing';
import Overview from './Overview';
import Payables from './Payables';
import Periods from './Periods';
import Reports from './Reports';
import Simulator from './Simulator';
import TrialBalance from './TrialBalance';
import Users from './Users';
import Workflow from './Workflow';
import './theme.css';
import './dark.css';

const FONTS =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap';

type Session = { token: string; email: string; permissions: string[] };

function Login({ onLogin, onBack }: { onLogin: (s: Session) => void; onBack: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: SyntheticEvent) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { token } = await api<{ token: string }>('/auth/login', undefined, { email, password });
      const me = await api<{ email: string; permissions: string[] }>('/auth/me', token);
      onLogin({ token, email: me.email, permissions: me.permissions });
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <form className="card login" onSubmit={submit}>
      <h1>Sign in to TraceERP</h1>
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} required />
      <button disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      {error && <p className="error">{error}</p>}
      <button type="button" className="link back" onClick={onBack}>Back to introduction</button>
    </form>
  );
}

function Dashboard({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const [version, setVersion] = useState(0);
  const { token, email, permissions } = session;
  const canCreate = permissions.includes('journal.create');
  const canPost = permissions.includes('journal.post');

  const tabs = [
    ...(canPost ? ['Overview'] : []),
    ...(canCreate || canPost ? ['Journals'] : []),
    ...(permissions.includes('invoice.view') ? ['Payables'] : []),
    ...(canPost ? ['Reports'] : []),
    ...(permissions.includes('account.manage') ? ['Accounts'] : []),
    ...(permissions.includes('period.close') ? ['Periods'] : []),
    ...(permissions.includes('user.manage') ? ['Users', 'Simulator'] : []),
    ...(permissions.includes('workflow.manage') ? ['Workflow'] : []),
    ...(permissions.includes('audit.view') ? ['Fraud radar', 'Audit log'] : []),
  ];
  const [tab, setTab] = useState(tabs[0]);

  async function logout() {
    await api('/auth/logout', token, {}).catch(() => undefined);
    onLogout();
  }

  return (
    <main className="shell">
      <header>
        <h1>TraceERP</h1>
        <div>
          {email} <button onClick={logout}>Sign out</button>
        </div>
      </header>

      <nav className="row tabs">
        {tabs.map((name) => (
          <button key={name} className={name === tab ? '' : 'inactive'} onClick={() => setTab(name)}>
            {name}
          </button>
        ))}
      </nav>

      <div>
      {tab === 'Overview' && <Overview token={token} />}
      {tab === 'Journals' && (
        <>
          <Journals token={token} canCreate={canCreate} canPost={canPost}
            onPosted={() => setVersion((v) => v + 1)} />
          {canPost && <TrialBalance token={token} version={version} />}
        </>
      )}
      {tab === 'Payables' && <Payables token={token} email={email} permissions={permissions} />}
      {tab === 'Reports' && <Reports token={token} />}
      {tab === 'Audit log' && <AuditLog token={token} />}
      {tab === 'Simulator' && <Simulator token={token} email={email} />}
      {tab === 'Workflow' && <Workflow token={token} />}
      {tab === 'Fraud radar' && <FraudRadar token={token} />}
      {tab === 'Accounts' && <Accounts token={token} />}
      {tab === 'Periods' && <Periods token={token} />}
      {tab === 'Users' && <Users token={token} email={email} />}
      {tabs.length === 0 && <p className="card">You don’t have access to any features.</p>}
      </div>
    </main>
  );
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <Effects />
      {session ? (
        <Dashboard session={session}
          onLogout={() => { setSession(null); setShowLogin(false); }} />
      ) : showLogin ? (
        <Login onLogin={setSession} onBack={() => setShowLogin(false)} />
      ) : (
        <Landing onSignIn={() => setShowLogin(true)} />
      )}
    </>
  );
}
