import assert from 'node:assert/strict';
import { execSync, spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import dotenv from 'dotenv';

const read = (file) => dotenv.parse(readFileSync(file)).DATABASE_URL;
const testDb = read('.env.test');
// Safety: never run tests against the development database
assert.ok(testDb && testDb !== read('.env'), '.env.test needs a separate database');

const PORT = 3100;
const env = { ...process.env, DATABASE_URL: testDb, PORT: String(PORT) };
const run = Date.now();
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date());
const year = today.slice(0, 4);

let server;
let a; // Company A
let b; // Company B

async function call(path, { token, body } = {}) {
  const response = await fetch(`http://localhost:${PORT}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, data: text ? JSON.parse(text) : null };
}

async function ok(path, options) {
  const result = await call(path, options);
  assert.ok(result.status < 300, `${path}: ${result.status} ${JSON.stringify(result.data)}`);
  return result.data;
}

const login = async (email) =>
  (await ok('/auth/login', { body: { email, password: 'TestPass123!' } })).token;

async function createCompany(name) {
  const email = `${name}-${run}@test.com`;
  await ok('/auth/register', {
    body: { companyName: name, email, password: 'TestPass123!' },
  });
  const token = await login(email);
  const account = (code, label, type) =>
    ok('/accounts', { token, body: { code, name: label, type } });
  const cash = await account('1000', 'Cash', 'asset');
  const capital = await account('3000', 'Capital', 'equity');
  await ok('/ledger/periods', {
    token,
    body: { startDate: `${year}-01-01`, endDate: `${year}-12-31` },
  });
  return { token, cash: cash.id, capital: capital.id };
}

async function createUser(name, permissions) {
  const email = `${name}-${run}@test.com`;
  const user = await ok('/users', {
    token: a.token,
    body: { email, password: 'TestPass123!' },
  });
  if (permissions.length) {
    const role = await ok('/roles', {
      token: a.token,
      body: { name: `${name}-${run}`, permissions },
    });
    await ok('/roles/assign', {
      token: a.token,
      body: { userId: user.id, roleId: role.id },
    });
  }
  return { id: user.id, token: await login(email) };
}

const journal = (company, credit = '100.00') => ({
  date: today,
  memo: 'Test',
  lines: [
    { accountId: company.cash, debit: '100.00' },
    { accountId: company.capital, credit },
  ],
});

const draft = () => ok('/ledger/journals', { token: a.token, body: journal(a) });

before(async () => {
  execSync('npx prisma migrate deploy', { env, stdio: 'inherit' });
  execSync('npm run build', { stdio: 'inherit' });
  server = spawn(process.execPath, ['dist/main.js'], { env, stdio: 'inherit' });

  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    ready = await call('/health').then((r) => r.status === 200, () => false);
  }
  assert.ok(ready, 'Server did not start');

  a = await createCompany('alpha');
  b = await createCompany('beta');
});

after(() => server?.kill());

test('rejects requests without a login', async () => {
  assert.equal((await call('/accounts')).status, 401);
});

test('rejects an unbalanced journal', async () => {
  const result = await call('/ledger/journals', {
    token: a.token,
    body: journal(a, '90.00'),
  });
  assert.equal(result.status, 400);
});

test('blocks users without permission', async () => {
  const user = await createUser('nobody', []);
  assert.equal((await call('/accounts', { token: user.token })).status, 403);
});

test('stops a user posting their own journal', async () => {
  const { id } = await draft();
  const result = await call(`/ledger/journals/${id}/post`, { token: a.token, body: {} });
  assert.equal(result.status, 403);
});

test('lets another user post, but only once', async () => {
  const poster = await createUser('poster', ['journal.post']);
  const { id } = await draft();
  const post = () => call(`/ledger/journals/${id}/post`, { token: poster.token, body: {} });
  assert.equal((await post()).status, 201);
  assert.equal((await post()).status, 409);
});

test('keeps companies separate', async () => {
  const { id } = await draft();
  const user = await createUser('target', []);
  const token = b.token;

  const accounts = await ok('/accounts', { token });
  assert.ok(accounts.every((x) => x.id !== a.cash && x.id !== a.capital));

  assert.equal((await call(`/ledger/explain/${a.cash}`, { token })).status, 404);
  assert.equal(
    (await call(`/ledger/journals/${id}/post`, { token, body: {} })).status,
    404,
  );
  assert.equal((await call('/ledger/journals', { token, body: journal(a) })).status, 400);

  const role = await ok('/roles', {
    token,
    body: { name: `beta-${run}`, permissions: ['journal.post'] },
  });
  const assigned = await call('/roles/assign', {
    token,
    body: { userId: user.id, roleId: role.id },
  });
  assert.equal(assigned.status, 404);
});