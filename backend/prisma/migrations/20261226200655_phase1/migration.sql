-- TraceERP Phase 1 schema (PostgreSQL 14+)
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- Organisation
CREATE TABLE tenant (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  base_currency char(3) NOT NULL DEFAULT 'LKR'
);
CREATE TABLE branch (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  code text NOT NULL, name text NOT NULL,
  UNIQUE (tenant_id, code), UNIQUE (tenant_id, id)
);

-- Authentication and RBAC
CREATE TABLE app_user (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  email text NOT NULL, password_hash text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  UNIQUE (tenant_id, id)
);
CREATE UNIQUE INDEX app_user_email ON app_user (tenant_id, lower(email));
CREATE TABLE user_session (
  token_hash text PRIMARY KEY,
  user_id bigint NOT NULL REFERENCES app_user,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz
);
CREATE TABLE role (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  name text NOT NULL,
  UNIQUE (tenant_id, name), UNIQUE (tenant_id, id)
);
CREATE TABLE permission (code text PRIMARY KEY, description text NOT NULL);
CREATE TABLE role_permission (
  role_id bigint NOT NULL REFERENCES role,
  permission_code text NOT NULL REFERENCES permission,
  PRIMARY KEY (role_id, permission_code)
);
CREATE TABLE user_role (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL,
  user_id bigint NOT NULL,
  role_id bigint NOT NULL,
  branch_id bigint,                 -- NULL = all branches
  approval_limit numeric(18,2) CHECK (approval_limit >= 0), -- NULL = no approval right
  FOREIGN KEY (tenant_id, user_id) REFERENCES app_user (tenant_id, id),
  FOREIGN KEY (tenant_id, role_id) REFERENCES role (tenant_id, id),
  FOREIGN KEY (tenant_id, branch_id) REFERENCES branch (tenant_id, id)
);
CREATE UNIQUE INDEX user_role_unique ON user_role (user_id, role_id, COALESCE(branch_id, 0));

-- Audit log (append-only; written by the application)
CREATE TABLE audit_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  user_id bigint REFERENCES app_user,
  action text NOT NULL, entity text NOT NULL, entity_id bigint,
  old_value jsonb, new_value jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Master data
CREATE TABLE supplier (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  name text NOT NULL,
  UNIQUE (tenant_id, id)
);
CREATE TABLE account (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  code text NOT NULL, name text NOT NULL,
  type text NOT NULL CHECK (type IN ('asset','liability','equity','income','expense')),
  UNIQUE (tenant_id, code), UNIQUE (tenant_id, id)
);

-- General ledger
CREATE TABLE fiscal_period (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  start_date date NOT NULL, end_date date NOT NULL CHECK (end_date >= start_date),
  is_closed boolean NOT NULL DEFAULT false,
  UNIQUE (tenant_id, id),
  EXCLUDE USING gist (tenant_id WITH =, daterange(start_date, end_date, '[]') WITH &&)
);
CREATE TABLE journal_entry (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL,
  branch_id bigint NOT NULL,
  period_id bigint NOT NULL,
  entry_date date NOT NULL,
  memo text NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','posted')),
  created_by bigint NOT NULL,
  posted_at timestamptz,
  reverses_id bigint UNIQUE,
  UNIQUE (tenant_id, id),
  FOREIGN KEY (tenant_id, branch_id) REFERENCES branch (tenant_id, id),
  FOREIGN KEY (tenant_id, period_id) REFERENCES fiscal_period (tenant_id, id),
  FOREIGN KEY (tenant_id, created_by) REFERENCES app_user (tenant_id, id),
  FOREIGN KEY (tenant_id, reverses_id) REFERENCES journal_entry (tenant_id, id)
);
CREATE TABLE journal_line (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL,
  entry_id bigint NOT NULL,
  account_id bigint NOT NULL,
  debit numeric(18,2) NOT NULL DEFAULT 0,  -- base currency
  credit numeric(18,2) NOT NULL DEFAULT 0,
  CHECK (debit >= 0 AND credit >= 0 AND (debit = 0) <> (credit = 0)),
  FOREIGN KEY (tenant_id, entry_id) REFERENCES journal_entry (tenant_id, id),
  FOREIGN KEY (tenant_id, account_id) REFERENCES account (tenant_id, id)
);
CREATE INDEX ON journal_line (entry_id);
CREATE INDEX ON journal_line (account_id);

-- Rules enforced by the database
CREATE FUNCTION guard_entry() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE p fiscal_period; d numeric; c numeric;
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.status <> 'draft' THEN RAISE EXCEPTION 'New entries must be drafts'; END IF;
    RETURN NEW;
  END IF;
  IF OLD.status = 'posted' THEN RAISE EXCEPTION 'Posted entries are immutable'; END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  IF NEW.status = 'posted' THEN
    SELECT * INTO p FROM fiscal_period WHERE id = NEW.period_id FOR SHARE;
    IF p.is_closed OR NEW.entry_date NOT BETWEEN p.start_date AND p.end_date THEN
      RAISE EXCEPTION 'Period is closed or does not cover the entry date';
    END IF;
    SELECT sum(debit), sum(credit) INTO d, c FROM journal_line WHERE entry_id = NEW.id;
    IF d IS NULL OR d <> c THEN RAISE EXCEPTION 'Entry does not balance'; END IF;
    NEW.posted_at := now();
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER entry_guard BEFORE INSERT OR UPDATE OR DELETE ON journal_entry
  FOR EACH ROW EXECUTE FUNCTION guard_entry();

CREATE FUNCTION guard_line() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE s text;
BEGIN
  IF TG_OP <> 'INSERT' THEN
    SELECT status INTO s FROM journal_entry WHERE id = OLD.entry_id FOR UPDATE;
    IF s = 'posted' THEN RAISE EXCEPTION 'Posted lines are immutable'; END IF;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  SELECT status INTO s FROM journal_entry WHERE id = NEW.entry_id FOR UPDATE;
  IF s = 'posted' THEN RAISE EXCEPTION 'Posted lines are immutable'; END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER line_guard BEFORE INSERT OR UPDATE OR DELETE ON journal_line
  FOR EACH ROW EXECUTE FUNCTION guard_line();

CREATE FUNCTION deny_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'Audit log is append-only'; END $$;
CREATE TRIGGER audit_guard BEFORE UPDATE OR DELETE ON audit_log
  FOR EACH ROW EXECUTE FUNCTION deny_change();

INSERT INTO permission VALUES
 ('user.manage','Manage users and roles'),
 ('account.manage','Manage chart of accounts'),
 ('journal.create','Create draft journals'),
 ('journal.post','Post journals'),
 ('period.close','Close fiscal periods'),
 ('audit.view','View the audit log');
