// Creates a fictional company through the API, so every business rule applies
const password = process.env.SEED_PASSWORD;
if (!password || password.length < 10) throw new Error('Set SEED_PASSWORD (10+ characters)');

const base = 'http://localhost:3000';
const mail = (name) => `${name}@serendib.example.com`;
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date());
const year = today.slice(0, 4);

async function send(path, token, body = {}) {
  const response = await fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${path}: ${response.status} ${text}`);
  return text ? JSON.parse(text) : null;
}
const login = async (name) => (await send('/auth/login', null, { email: mail(name), password })).token;

await send('/auth/register', null, { companyName: 'Serendib Stationers', email: mail('dilani'), password });
const owner = await login('dilani');

const ids = {};
for (const [code, name, type] of [
  ['1010', 'Bank', 'asset'], ['2000', 'Accounts payable', 'liability'], ['3000', 'Owner capital', 'equity'],
  ['4000', 'Shop sales', 'income'], ['5000', 'Stock purchases', 'expense'], ['5100', 'Salaries', 'expense'],
  ['5200', 'Shop rent', 'expense'], ['5300', 'Utilities', 'expense'],
]) ids[code] = (await send('/accounts', owner, { code, name, type })).id;
await send('/ledger/periods', owner, { startDate: `${year}-01-01`, endDate: `${year}-12-31` });

async function member(name, role, permissions) {
  const user = await send('/users', owner, { email: mail(name), password });
  const created = await send('/roles', owner, { name: role, permissions });
  await send('/roles/assign', owner, { userId: user.id, roleId: created.id });
  return user.id;
}
await member('kasun', 'Accountant', ['journal.create']);
const manager = await member('nirmala', 'Finance manager', ['invoice.view', 'invoice.approve']);
await member('tharindu', 'Purchasing officer', ['invoice.view', 'invoice.create', 'supplier.manage']);
await send('/payables/limits', owner, { userId: manager, limit: '100000' });
const [accountant, approver, buyer] = [await login('kasun'), await login('nirmala'), await login('tharindu')];

async function journal(date, memo, debit, credit, amount) {
  if (date > today) return;
  const value = amount.toFixed(2);
  const entry = await send('/ledger/journals', accountant, {
    date, memo, lines: [{ accountId: ids[debit], debit: value }, { accountId: ids[credit], credit: value }],
  });
  await send(`/ledger/journals/${entry.id}/post`, owner);
}

await journal(`${year}-01-02`, 'Capital introduced by owner', '1010', '3000', 2500000);
const sales = [412500, 438900, 521300, 604750, 468200, 455600, 472800, 498350, 489900, 517400, 563800, 688250];
const months = 'January February March April May June July August September October November December'.split(' ');
for (let m = 0; m < 12; m++) {
  const day = (d) => `${year}-${String(m + 1).padStart(2, '0')}-${d}`;
  await journal(day('05'), `Shop rent, ${months[m]}`, '5200', '1010', 65000);
  await journal(day('15'), `Counter and card sales, ${months[m]}`, '1010', '4000', sales[m]);
  await journal(day('20'), `Electricity and water, ${months[m]}`, '5300', '1010', 18400 + m * 650);
  await journal(day('25'), `Staff salaries, ${months[m]}`, '5100', '1010', 185000);
  console.log(`${months[m]} done`);
}

async function supplier(name) {
  return (await send('/payables/suppliers', buyer, { name })).id;
}
const paper = await supplier('Ceylon Paper Mills');
const pens = await supplier('Lakmal Pen Distributors');
const packing = await supplier('Negombo Packaging Works');
const enter = async (supplierId, invoiceNo, amount) => (await send('/payables/invoices', buyer,
  { supplierId, invoiceNo, amount, expenseAccountId: ids['5000'], payableAccountId: ids['2000'] })).id;
const approve = (id, token) => send(`/payables/invoices/${id}/approve`, token);
const pay = (id) => send(`/payables/invoices/${id}/pay`, owner, { cashAccountId: ids['1010'] });

for (const [who, no, amount] of [[paper, 'CPM-2041', '72450.00'], [pens, 'LPD-0887', '38600.00'], [packing, 'NPW-315', '21850.00']]) {
  const id = await enter(who, no, amount);
  await approve(id, approver);
  await pay(id);
}
await approve(await enter(paper, 'CPM-2077', '54900.00'), approver);
await enter(pens, 'LPD-0912', '46300.00');
await send('/workflow', owner, { above: '75000', approvers: 2 });
await approve(await enter(paper, 'CPM-2093', '88500.00'), approver);
console.log(`Done. Sign in as ${mail('dilani')} with your SEED_PASSWORD.`);
