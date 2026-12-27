CREATE TABLE approval_rule (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id bigint NOT NULL REFERENCES tenant,
  above numeric(18,2) NOT NULL CHECK (above >= 0),
  approvers int NOT NULL CHECK (approvers BETWEEN 1 AND 3),
  UNIQUE (tenant_id, above)
);
ALTER TABLE supplier_invoice
  ADD COLUMN required_approvals int NOT NULL DEFAULT 1,
  ADD CONSTRAINT supplier_invoice_tenant_id_key UNIQUE (tenant_id, id);
CREATE TABLE invoice_approval (
  tenant_id bigint NOT NULL,
  invoice_id bigint NOT NULL,
  user_id bigint NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (invoice_id, user_id),
  FOREIGN KEY (tenant_id, invoice_id) REFERENCES supplier_invoice (tenant_id, id),
  FOREIGN KEY (tenant_id, user_id) REFERENCES app_user (tenant_id, id)
);
INSERT INTO invoice_approval
SELECT tenant_id, id, approved_by, approved_at FROM supplier_invoice WHERE approved_by IS NOT NULL;
INSERT INTO permission VALUES ('workflow.manage','Manage approval rules');
INSERT INTO role_permission SELECT id, 'workflow.manage' FROM role WHERE name = 'Admin';
