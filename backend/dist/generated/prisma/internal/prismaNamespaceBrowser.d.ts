import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly account: "account";
    readonly app_user: "app_user";
    readonly audit_log: "audit_log";
    readonly branch: "branch";
    readonly fiscal_period: "fiscal_period";
    readonly journal_entry: "journal_entry";
    readonly journal_line: "journal_line";
    readonly permission: "permission";
    readonly role: "role";
    readonly role_permission: "role_permission";
    readonly supplier: "supplier";
    readonly tenant: "tenant";
    readonly user_role: "user_role";
    readonly user_session: "user_session";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const AccountScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly code: "code";
    readonly name: "name";
    readonly type: "type";
};
export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum];
export declare const App_userScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly email: "email";
    readonly password_hash: "password_hash";
    readonly is_active: "is_active";
};
export type App_userScalarFieldEnum = (typeof App_userScalarFieldEnum)[keyof typeof App_userScalarFieldEnum];
export declare const Audit_logScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly user_id: "user_id";
    readonly action: "action";
    readonly entity: "entity";
    readonly entity_id: "entity_id";
    readonly old_value: "old_value";
    readonly new_value: "new_value";
    readonly created_at: "created_at";
};
export type Audit_logScalarFieldEnum = (typeof Audit_logScalarFieldEnum)[keyof typeof Audit_logScalarFieldEnum];
export declare const BranchScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly code: "code";
    readonly name: "name";
};
export type BranchScalarFieldEnum = (typeof BranchScalarFieldEnum)[keyof typeof BranchScalarFieldEnum];
export declare const Fiscal_periodScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly start_date: "start_date";
    readonly end_date: "end_date";
    readonly is_closed: "is_closed";
};
export type Fiscal_periodScalarFieldEnum = (typeof Fiscal_periodScalarFieldEnum)[keyof typeof Fiscal_periodScalarFieldEnum];
export declare const Journal_entryScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly branch_id: "branch_id";
    readonly period_id: "period_id";
    readonly entry_date: "entry_date";
    readonly memo: "memo";
    readonly status: "status";
    readonly created_by: "created_by";
    readonly posted_at: "posted_at";
    readonly reverses_id: "reverses_id";
};
export type Journal_entryScalarFieldEnum = (typeof Journal_entryScalarFieldEnum)[keyof typeof Journal_entryScalarFieldEnum];
export declare const Journal_lineScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly entry_id: "entry_id";
    readonly account_id: "account_id";
    readonly debit: "debit";
    readonly credit: "credit";
};
export type Journal_lineScalarFieldEnum = (typeof Journal_lineScalarFieldEnum)[keyof typeof Journal_lineScalarFieldEnum];
export declare const PermissionScalarFieldEnum: {
    readonly code: "code";
    readonly description: "description";
};
export type PermissionScalarFieldEnum = (typeof PermissionScalarFieldEnum)[keyof typeof PermissionScalarFieldEnum];
export declare const RoleScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly name: "name";
};
export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum];
export declare const Role_permissionScalarFieldEnum: {
    readonly role_id: "role_id";
    readonly permission_code: "permission_code";
};
export type Role_permissionScalarFieldEnum = (typeof Role_permissionScalarFieldEnum)[keyof typeof Role_permissionScalarFieldEnum];
export declare const SupplierScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly name: "name";
};
export type SupplierScalarFieldEnum = (typeof SupplierScalarFieldEnum)[keyof typeof SupplierScalarFieldEnum];
export declare const TenantScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly base_currency: "base_currency";
};
export type TenantScalarFieldEnum = (typeof TenantScalarFieldEnum)[keyof typeof TenantScalarFieldEnum];
export declare const User_roleScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly user_id: "user_id";
    readonly role_id: "role_id";
    readonly branch_id: "branch_id";
    readonly approval_limit: "approval_limit";
};
export type User_roleScalarFieldEnum = (typeof User_roleScalarFieldEnum)[keyof typeof User_roleScalarFieldEnum];
export declare const User_sessionScalarFieldEnum: {
    readonly token_hash: "token_hash";
    readonly user_id: "user_id";
    readonly expires_at: "expires_at";
    readonly revoked_at: "revoked_at";
};
export type User_sessionScalarFieldEnum = (typeof User_sessionScalarFieldEnum)[keyof typeof User_sessionScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
