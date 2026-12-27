import { useCallback, useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { api } from './api';

type User = { id: string; email: string; roleIds: string[] };
type Role = { id: string; name: string; permissions: string[] };
type Permission = { code: string; description: string };

export default function Users({ token, email: myEmail }: { token: string; email: string }) {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [roleName, setRoleName] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  const load = useCallback(() => {
    Promise.all([
      api<User[]>('/users', token),
      api<Role[]>('/roles', token),
      api<Permission[]>('/users/permissions', token),
    ])
      .then(([u, r, p]) => {
        setUsers(u);
        setRoles(r);
        setPermissions(p);
      })
      .catch((e: Error) => setMessage(e.message));
  }, [token]);

  useEffect(load, [load]);

  async function run(action: () => Promise<unknown>, success: string) {
    try {
      await action();
      setMessage(success);
      load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  function addUser(event: SyntheticEvent) {
    event.preventDefault();
    run(async () => {
      await api('/users', token, { email, password });
      setEmail('');
      setPassword('');
    }, 'User added');
  }

  function addRole(event: SyntheticEvent) {
    event.preventDefault();
    if (selected.length === 0) {
      setMessage('Choose at least one permission');
      return;
    }
    run(async () => {
      await api('/roles', token, { name: roleName, permissions: selected });
      setRoleName('');
      setSelected([]);
    }, 'Role added');
  }

  const toggle = (code: string) =>
    setSelected((list) =>
      list.includes(code) ? list.filter((c) => c !== code) : [...list, code],
    );

  return (
    <>
      {message && <p className="card">{message}</p>}

      <section className="card">
        <h2>Users</h2>
        <form className="row" onSubmit={addUser}>
          <input type="email" placeholder="Email" value={email} autoComplete="off"
            onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password (10+ characters)" value={password}
            autoComplete="new-password" minLength={10}
            onChange={(e) => setPassword(e.target.value)} required />
          <button>Add user</button>
        </form>
        <table>
          <thead>
            <tr><th>Email</th><th>Roles</th><th>Assign role</th></tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const isMe = u.email === myEmail;
              return (
                <tr key={u.id}>
                  <td>{u.email}</td>
                  <td>
                    <div className="row">
                      {roles.filter((r) => u.roleIds.includes(r.id)).map((r) => (
                        <span className="chip" key={r.id}>
                          {r.name}
                          {!isMe && (
                            <button className="link" aria-label={`Remove ${r.name}`}
                              onClick={() => run(
                                () => api(`/users/${u.id}/roles/${r.id}/remove`, token, {}),
                                'Role removed',
                              )}>
                              ×
                            </button>
                          )}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    {!isMe && (
                      <select value="" onChange={(e) => {
                        const roleId = e.target.value;
                        run(
                          () => api('/roles/assign', token, { userId: u.id, roleId }),
                          'Role assigned',
                        );
                      }}>
                        <option value="">Choose…</option>
                        {roles.filter((r) => !u.roleIds.includes(r.id)).map((r) => (
                          <option key={r.id} value={r.id}>{r.name}</option>
                        ))}
                      </select>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Roles</h2>
        <form onSubmit={addRole}>
          <input placeholder="Role name" value={roleName} maxLength={50}
            onChange={(e) => setRoleName(e.target.value)} required />
          {permissions.map((p) => (
            <label className="check" key={p.code}>
              <input type="checkbox" checked={selected.includes(p.code)}
                onChange={() => toggle(p.code)} />{' '}
              {p.description}
            </label>
          ))}
          <button>Add role</button>
        </form>
        <table>
          <thead>
            <tr><th>Role</th><th>Permissions</th></tr>
          </thead>
          <tbody>
            {roles.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.permissions.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}