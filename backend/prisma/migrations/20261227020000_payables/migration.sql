CREATE TABLE supplier_invoice (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL,
  supplier_id bigint NOT NULL,
  invoice_no text NOT NULL,
  amount numeric(18,2) NOT NULL CHECK (amount > 0),
  expense_account_id bigint NOT NULL,
  payable_account_id bigint NOT NULL,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','approved','paid')),
  created_by bigint NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  approved_by bigint,
  approved_at timestamptz,
  paid_by bigint,
  paid_at timestamptz,
  UNIQUE (tenant_id, supplier_id, invoice_no),
  FOREIGN KEY (tenant_id, supplier_id) REFERENCES supplier (tenant_id, id),
  FOREIGN KEY (tenant_id, expense_account_id) REFERENCES account (tenant_id, id),
  FOREIGN KEY (tenant_id, payable_account_id) REFERENCES account (tenant_id, id),
  FOREIGN KEY (tenant_id, created_by) REFERENCES app_user (tenant_id, id)
);

INSERT INTO permission VALUES
 ('supplier.manage','Manage suppliers'),
 ('invoice.view','View supplier invoices'),
 ('invoice.create','Enter supplier invoices'),
 ('invoice.approve','Approve supplier invoices'),
 ('invoice.pay','Pay supplier invoices');

INSERT INTO role_permission
SELECT r.id, p.code FROM role r CROSS JOIN permission p
WHERE r.name = 'Admin' AND (p.code LIKE 'invoice.%' OR p.code = 'supplier.manage');

UPDATE user_role SET approval_limit = 100000
WHERE role_id IN (SELECT id FROM role WHERE name = 'Admin');
