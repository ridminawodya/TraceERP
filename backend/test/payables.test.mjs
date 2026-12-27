import assert from 'node:assert/strict';
import { execSync, spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import dotenv from 'dotenv';

const read = (file) => dotenv.parse(readFileSync(file)).DATABASE_URL;
const testDb = read('.env.test');
assert.ok(testDb && testDb !== read('.env'), '.env.test needs a separate database');

const PORT = 3200;
const env = { ...process.env, DATABASE_URL: testDb, PORT: String(PORT), REGISTRATION_OPEN: 'true' };
const run = Date.now();
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date());
const password = 'TestPass123!';

let server;
let admin; // company A admin token
let other; // company B admin token
let clerk; // enters invoices
let approver; // { id, token }
let ids;

async function call(path, token, body) {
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

async function ok(path, token, body) {
  const result = await call(path, token, body);
  assert.ok(result.status < 300, `${path}: ${result.status} ${JSON.stringify(result.data)}`);
  return result.data;
}

const login = async (email) => (await ok('/auth/login', null, { email, password })).token;

async function register(name) {
  const email = `${name}-${run}@test.com`;
  await ok('/auth/register', null, { companyName: name, email, password });
  return login(email);
}

async function createUser(name, permissions) {
  const email = `${name}-${run}@test.com`;
  const user = await ok('/users', admin, { email, password });
  const role = await ok('/roles', admin, { name, permissions });
  await ok('/roles/assign', admin, { userId: user.id, roleId: role.id });
  return { id: user.id, token: await login(email) };
}

const invoice = (invoiceNo, amount = '200.00') => ({
  supplierId: ids.supplier,
  invoiceNo,
  amount,
  expenseAccountId: ids.expense,
  payableAccountId: ids.payable,
});
const enter = async (no, amount) => (await ok('/payables/invoices', clerk, invoice(no, amount))).id;
const approve = (id, token) => call(`/payables/invoices/${id}/approve`, token, {});
const pay = (id) => call(`/payables/invoices/${id}/pay`, approver.token, { cashAccountId: ids.cash });

before(async () => {
  execSync('npx prisma migrate deploy', { env, stdio: 'inherit' });
  execSync('npm run build', { stdio: 'inherit' });
  server = spawn(process.execPath, ['dist/main.js'], { env, stdio: 'ignore' });

  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    ready = await call('/health').then((r) => r.status === 200, () => false);
  }
  assert.ok(ready, 'Server did not start');

  admin = await register('gamma');
  other = await register('delta');

  const account = async (code, name, type) =>
    (await ok('/accounts', admin, { code, name, type })).id;
  ids = {
    cash: await account('1000', 'Cash', 'asset'),
    payable: await account('2000', 'Payable', 'liability'),
    expense: await account('5000', 'Purchases', 'expense'),
    supplier: (await ok('/payables/suppliers', admin, { name: 'Test supplier' })).id,
  };
  await ok('/ledger/periods', admin, {
    startDate: `${today.slice(0, 4)}-01-01`,
    endDate: `${today.slice(0, 4)}-12-31`,
  });

  clerk = (await createUser('clerk', ['invoice.view', 'invoice.create'])).token;
  approver = await createUser('approver', ['invoice.view', 'invoice.approve', 'invoice.pay']);
});

after(() => server?.kill());

test('needs an approval limit that covers the amount', async () => {
  const id = await enter('A-1', '5000.00');
  assert.equal((await approve(id, approver.token)).status, 403); // no limit yet
  await ok('/payables/limits', admin, { userId: approver.id, limit: '1000' });
  assert.equal((await approve(id, approver.token)).status, 403); // above limit
});

test('stops people approving their own invoice', async () => {
  const { id } = await ok('/payables/invoices', admin, invoice('A-2'));
  assert.equal((await approve(id, admin)).status, 403);
});

test('rejects a duplicate invoice number', async () => {
  await enter('A-3');
  assert.equal((await call('/payables/invoices', clerk, invoice('A-3'))).status, 409);
});

test('pays only once, after approval, and posts to the ledger', async () => {
  const id = await enter('A-4');
  assert.equal((await pay(id)).status, 409); // not approved yet
  assert.equal((await approve(id, approver.token)).status, 201);

  const statuses = (await Promise.all([pay(id), pay(id)])).map((r) => r.status);
  assert.deepEqual(statuses.sort(), [201, 409]);

  const rows = await ok('/ledger/trial-balance', admin);
  const row = (code) => rows.find((r) => r.code === code);
  assert.equal(row('1000').credit, '200.00');
  assert.equal(row('5000').debit, '200.00');
  assert.equal(row('2000').debit, row('2000').credit);
});

test('keeps invoices separate between companies', async () => {
  const id = await enter('A-5');
  assert.deepEqual(await ok('/payables/invoices', other), []);
  assert.equal((await approve(id, other)).status, 404);
});

test('needs two different approvers above the rule amount', async () => {
  await ok('/workflow', admin, { above: '800', approvers: 2 });
  const id = await enter('A-6', '900.00');
  assert.equal((await approve(id, approver.token)).data.status, 'submitted');
  assert.equal((await approve(id, approver.token)).status, 409);
  assert.equal((await pay(id)).status, 409);
  assert.equal((await approve(id, admin)).data.status, 'approved');
});
