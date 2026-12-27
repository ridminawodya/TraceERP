import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';
import Journals from './Journals';
import TrialBalance from './TrialBalance';

type Session = { token: string; email: string; permissions: string[] };

function Login({ onLogin }: { onLogin: (session: Session) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(event: SyntheticEvent) {
    event.preventDefault();
    setError('');
    try {
      const { token } = await api<{ token: string }>('/auth/login', undefined, {
        email,
        password,
      });
      const me = await api<{ email: string; permissions: string[] }>('/auth/me', token);
      onLogin({ token, email: me.email, permissions: me.permissions });
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <form className="card login" onSubmit={submit}>
      <h1>TraceERP</h1>
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} required />
      <button>Sign in</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

function Dashboard({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const [version, setVersion] = useState(0);
  const { token, email, permissions } = session;
  const canCreate = permissions.includes('journal.create');
  const canPost = permissions.includes('journal.post');

  async function logout() {
    await api('/auth/logout', token, {}).catch(() => undefined);
    onLogout();
  }

  return (
    <main>
      <header>
        <h1>TraceERP</h1>
        <div>
          {email} <button onClick={logout}>Sign out</button>
        </div>
      </header>

      <Journals token={token} canCreate={canCreate} canPost={canPost}
        onPosted={() => setVersion((v) => v + 1)} />
      {canPost && <TrialBalance token={token} version={version} />}
      {!canCreate && !canPost && (
        <p className="card">You don’t have access to any journal features.</p>
      )}
    </main>
  );
}

export default function App() {
  // Kept in memory only, so refreshing the page signs you out
  const [session, setSession] = useState<Session | null>(null);
  return session
    ? <Dashboard session={session} onLogout={() => setSession(null)} />
    : <Login onLogin={setSession} />;
}