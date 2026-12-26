"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.NullsOrder = exports.JsonNullValueFilter = exports.QueryMode = exports.NullableJsonNullValueInput = exports.SortOrder = exports.User_sessionScalarFieldEnum = exports.User_roleScalarFieldEnum = exports.TenantScalarFieldEnum = exports.SupplierScalarFieldEnum = exports.Role_permissionScalarFieldEnum = exports.RoleScalarFieldEnum = exports.PermissionScalarFieldEnum = exports.Journal_lineScalarFieldEnum = exports.Journal_entryScalarFieldEnum = exports.Fiscal_periodScalarFieldEnum = exports.BranchScalarFieldEnum = exports.Audit_logScalarFieldEnum = exports.App_userScalarFieldEnum = exports.AccountScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    account: 'account',
    app_user: 'app_user',
    audit_log: 'audit_log',
    branch: 'branch',
    fiscal_period: 'fiscal_period',
    journal_entry: 'journal_entry',
    journal_line: 'journal_line',
    permission: 'permission',
    role: 'role',
    role_permission: 'role_permission',
    supplier: 'supplier',
    tenant: 'tenant',
    user_role: 'user_role',
    user_session: 'user_session'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.AccountScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    code: 'code',
    name: 'name',
    type: 'type'
};
exports.App_userScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    email: 'email',
    password_hash: 'password_hash',
    is_active: 'is_active'
};
exports.Audit_logScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    user_id: 'user_id',
    action: 'action',
    entity: 'entity',
    entity_id: 'entity_id',
    old_value: 'old_value',
    new_value: 'new_value',
    created_at: 'created_at'
};
exports.BranchScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    code: 'code',
    name: 'name'
};
exports.Fiscal_periodScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    start_date: 'start_date',
    end_date: 'end_date',
    is_closed: 'is_closed'
};
exports.Journal_entryScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    branch_id: 'branch_id',
    period_id: 'period_id',
    entry_date: 'entry_date',
    memo: 'memo',
    status: 'status',
    created_by: 'created_by',
    posted_at: 'posted_at',
    reverses_id: 'reverses_id'
};
exports.Journal_lineScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    entry_id: 'entry_id',
    account_id: 'account_id',
    debit: 'debit',
    credit: 'credit'
};
exports.PermissionScalarFieldEnum = {
    code: 'code',
    description: 'description'
};
exports.RoleScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    name: 'name'
};
exports.Role_permissionScalarFieldEnum = {
    role_id: 'role_id',
    permission_code: 'permission_code'
};
exports.SupplierScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    name: 'name'
};
exports.TenantScalarFieldEnum = {
    id: 'id',
    name: 'name',
    base_currency: 'base_currency'
};
exports.User_roleScalarFieldEnum = {
    id: 'id',
    tenant_id: 'tenant_id',
    user_id: 'user_id',
    role_id: 'role_id',
    branch_id: 'branch_id',
    approval_limit: 'approval_limit'
};
exports.User_sessionScalarFieldEnum = {
    token_hash: 'token_hash',
    user_id: 'user_id',
    expires_at: 'expires_at',
    revoked_at: 'revoked_at'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.NullableJsonNullValueInput = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map