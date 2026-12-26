import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type tenantModel = runtime.Types.Result.DefaultSelection<Prisma.$tenantPayload>;
export type AggregateTenant = {
    _count: TenantCountAggregateOutputType | null;
    _avg: TenantAvgAggregateOutputType | null;
    _sum: TenantSumAggregateOutputType | null;
    _min: TenantMinAggregateOutputType | null;
    _max: TenantMaxAggregateOutputType | null;
};
export type TenantAvgAggregateOutputType = {
    id: number | null;
};
export type TenantSumAggregateOutputType = {
    id: bigint | null;
};
export type TenantMinAggregateOutputType = {
    id: bigint | null;
    name: string | null;
    base_currency: string | null;
};
export type TenantMaxAggregateOutputType = {
    id: bigint | null;
    name: string | null;
    base_currency: string | null;
};
export type TenantCountAggregateOutputType = {
    id: number;
    name: number;
    base_currency: number;
    _all: number;
};
export type TenantAvgAggregateInputType = {
    id?: true;
};
export type TenantSumAggregateInputType = {
    id?: true;
};
export type TenantMinAggregateInputType = {
    id?: true;
    name?: true;
    base_currency?: true;
};
export type TenantMaxAggregateInputType = {
    id?: true;
    name?: true;
    base_currency?: true;
};
export type TenantCountAggregateInputType = {
    id?: true;
    name?: true;
    base_currency?: true;
    _all?: true;
};
export type TenantAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.tenantWhereInput;
    orderBy?: Prisma.tenantOrderByWithRelationInput | Prisma.tenantOrderByWithRelationInput[];
    cursor?: Prisma.tenantWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TenantCountAggregateInputType;
    _avg?: TenantAvgAggregateInputType;
    _sum?: TenantSumAggregateInputType;
    _min?: TenantMinAggregateInputType;
    _max?: TenantMaxAggregateInputType;
};
export type GetTenantAggregateType<T extends TenantAggregateArgs> = {
    [P in keyof T & keyof AggregateTenant]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTenant[P]> : Prisma.GetScalarType<T[P], AggregateTenant[P]>;
};
export type tenantGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.tenantWhereInput;
    orderBy?: Prisma.tenantOrderByWithAggregationInput | Prisma.tenantOrderByWithAggregationInput[];
    by: Prisma.TenantScalarFieldEnum[] | Prisma.TenantScalarFieldEnum;
    having?: Prisma.tenantScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TenantCountAggregateInputType | true;
    _avg?: TenantAvgAggregateInputType;
    _sum?: TenantSumAggregateInputType;
    _min?: TenantMinAggregateInputType;
    _max?: TenantMaxAggregateInputType;
};
export type TenantGroupByOutputType = {
    id: bigint;
    name: string;
    base_currency: string;
    _count: TenantCountAggregateOutputType | null;
    _avg: TenantAvgAggregateOutputType | null;
    _sum: TenantSumAggregateOutputType | null;
    _min: TenantMinAggregateOutputType | null;
    _max: TenantMaxAggregateOutputType | null;
};
export type GetTenantGroupByPayload<T extends tenantGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TenantGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TenantGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TenantGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TenantGroupByOutputType[P]>;
}>>;
export type tenantWhereInput = {
    AND?: Prisma.tenantWhereInput | Prisma.tenantWhereInput[];
    OR?: Prisma.tenantWhereInput[];
    NOT?: Prisma.tenantWhereInput | Prisma.tenantWhereInput[];
    id?: Prisma.BigIntFilter<"tenant"> | bigint | number;
    name?: Prisma.StringFilter<"tenant"> | string;
    base_currency?: Prisma.StringFilter<"tenant"> | string;
    account?: Prisma.AccountListRelationFilter;
    app_user?: Prisma.App_userListRelationFilter;
    audit_log?: Prisma.Audit_logListRelationFilter;
    branch?: Prisma.BranchListRelationFilter;
    fiscal_period?: Prisma.Fiscal_periodListRelationFilter;
    role?: Prisma.RoleListRelationFilter;
    supplier?: Prisma.SupplierListRelationFilter;
};
export type tenantOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    base_currency?: Prisma.SortOrder;
    account?: Prisma.accountOrderByRelationAggregateInput;
    app_user?: Prisma.app_userOrderByRelationAggregateInput;
    audit_log?: Prisma.audit_logOrderByRelationAggregateInput;
    branch?: Prisma.branchOrderByRelationAggregateInput;
    fiscal_period?: Prisma.fiscal_periodOrderByRelationAggregateInput;
    role?: Prisma.roleOrderByRelationAggregateInput;
    supplier?: Prisma.supplierOrderByRelationAggregateInput;
};
export type tenantWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.tenantWhereInput | Prisma.tenantWhereInput[];
    OR?: Prisma.tenantWhereInput[];
    NOT?: Prisma.tenantWhereInput | Prisma.tenantWhereInput[];
    name?: Prisma.StringFilter<"tenant"> | string;
    base_currency?: Prisma.StringFilter<"tenant"> | string;
    account?: Prisma.AccountListRelationFilter;
    app_user?: Prisma.App_userListRelationFilter;
    audit_log?: Prisma.Audit_logListRelationFilter;
    branch?: Prisma.BranchListRelationFilter;
    fiscal_period?: Prisma.Fiscal_periodListRelationFilter;
    role?: Prisma.RoleListRelationFilter;
    supplier?: Prisma.SupplierListRelationFilter;
}, "id">;
export type tenantOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    base_currency?: Prisma.SortOrder;
    _count?: Prisma.tenantCountOrderByAggregateInput;
    _avg?: Prisma.tenantAvgOrderByAggregateInput;
    _max?: Prisma.tenantMaxOrderByAggregateInput;
    _min?: Prisma.tenantMinOrderByAggregateInput;
    _sum?: Prisma.tenantSumOrderByAggregateInput;
};
export type tenantScalarWhereWithAggregatesInput = {
    AND?: Prisma.tenantScalarWhereWithAggregatesInput | Prisma.tenantScalarWhereWithAggregatesInput[];
    OR?: Prisma.tenantScalarWhereWithAggregatesInput[];
    NOT?: Prisma.tenantScalarWhereWithAggregatesInput | Prisma.tenantScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"tenant"> | bigint | number;
    name?: Prisma.StringWithAggregatesFilter<"tenant"> | string;
    base_currency?: Prisma.StringWithAggregatesFilter<"tenant"> | string;
};
export type tenantCreateInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountUncheckedCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userUncheckedCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchUncheckedCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleUncheckedCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUncheckedUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUncheckedUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUncheckedUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUncheckedUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUncheckedUpdateManyWithoutTenantNestedInput;
};
export type tenantCreateManyInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
};
export type tenantUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type tenantUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type TenantScalarRelationFilter = {
    is?: Prisma.tenantWhereInput;
    isNot?: Prisma.tenantWhereInput;
};
export type tenantCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    base_currency?: Prisma.SortOrder;
};
export type tenantAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type tenantMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    base_currency?: Prisma.SortOrder;
};
export type tenantMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    base_currency?: Prisma.SortOrder;
};
export type tenantSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type tenantCreateNestedOneWithoutAccountInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutAccountInput, Prisma.tenantUncheckedCreateWithoutAccountInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutAccountInput;
    connect?: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateOneRequiredWithoutAccountNestedInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutAccountInput, Prisma.tenantUncheckedCreateWithoutAccountInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutAccountInput;
    upsert?: Prisma.tenantUpsertWithoutAccountInput;
    connect?: Prisma.tenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tenantUpdateToOneWithWhereWithoutAccountInput, Prisma.tenantUpdateWithoutAccountInput>, Prisma.tenantUncheckedUpdateWithoutAccountInput>;
};
export type tenantCreateNestedOneWithoutApp_userInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutApp_userInput, Prisma.tenantUncheckedCreateWithoutApp_userInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutApp_userInput;
    connect?: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateOneRequiredWithoutApp_userNestedInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutApp_userInput, Prisma.tenantUncheckedCreateWithoutApp_userInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutApp_userInput;
    upsert?: Prisma.tenantUpsertWithoutApp_userInput;
    connect?: Prisma.tenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tenantUpdateToOneWithWhereWithoutApp_userInput, Prisma.tenantUpdateWithoutApp_userInput>, Prisma.tenantUncheckedUpdateWithoutApp_userInput>;
};
export type tenantCreateNestedOneWithoutAudit_logInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutAudit_logInput, Prisma.tenantUncheckedCreateWithoutAudit_logInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutAudit_logInput;
    connect?: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateOneRequiredWithoutAudit_logNestedInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutAudit_logInput, Prisma.tenantUncheckedCreateWithoutAudit_logInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutAudit_logInput;
    upsert?: Prisma.tenantUpsertWithoutAudit_logInput;
    connect?: Prisma.tenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tenantUpdateToOneWithWhereWithoutAudit_logInput, Prisma.tenantUpdateWithoutAudit_logInput>, Prisma.tenantUncheckedUpdateWithoutAudit_logInput>;
};
export type tenantCreateNestedOneWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutBranchInput, Prisma.tenantUncheckedCreateWithoutBranchInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutBranchInput;
    connect?: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateOneRequiredWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutBranchInput, Prisma.tenantUncheckedCreateWithoutBranchInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutBranchInput;
    upsert?: Prisma.tenantUpsertWithoutBranchInput;
    connect?: Prisma.tenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tenantUpdateToOneWithWhereWithoutBranchInput, Prisma.tenantUpdateWithoutBranchInput>, Prisma.tenantUncheckedUpdateWithoutBranchInput>;
};
export type tenantCreateNestedOneWithoutFiscal_periodInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutFiscal_periodInput, Prisma.tenantUncheckedCreateWithoutFiscal_periodInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutFiscal_periodInput;
    connect?: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateOneRequiredWithoutFiscal_periodNestedInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutFiscal_periodInput, Prisma.tenantUncheckedCreateWithoutFiscal_periodInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutFiscal_periodInput;
    upsert?: Prisma.tenantUpsertWithoutFiscal_periodInput;
    connect?: Prisma.tenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tenantUpdateToOneWithWhereWithoutFiscal_periodInput, Prisma.tenantUpdateWithoutFiscal_periodInput>, Prisma.tenantUncheckedUpdateWithoutFiscal_periodInput>;
};
export type tenantCreateNestedOneWithoutRoleInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutRoleInput, Prisma.tenantUncheckedCreateWithoutRoleInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutRoleInput;
    connect?: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateOneRequiredWithoutRoleNestedInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutRoleInput, Prisma.tenantUncheckedCreateWithoutRoleInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutRoleInput;
    upsert?: Prisma.tenantUpsertWithoutRoleInput;
    connect?: Prisma.tenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tenantUpdateToOneWithWhereWithoutRoleInput, Prisma.tenantUpdateWithoutRoleInput>, Prisma.tenantUncheckedUpdateWithoutRoleInput>;
};
export type tenantCreateNestedOneWithoutSupplierInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutSupplierInput, Prisma.tenantUncheckedCreateWithoutSupplierInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutSupplierInput;
    connect?: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateOneRequiredWithoutSupplierNestedInput = {
    create?: Prisma.XOR<Prisma.tenantCreateWithoutSupplierInput, Prisma.tenantUncheckedCreateWithoutSupplierInput>;
    connectOrCreate?: Prisma.tenantCreateOrConnectWithoutSupplierInput;
    upsert?: Prisma.tenantUpsertWithoutSupplierInput;
    connect?: Prisma.tenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tenantUpdateToOneWithWhereWithoutSupplierInput, Prisma.tenantUpdateWithoutSupplierInput>, Prisma.tenantUncheckedUpdateWithoutSupplierInput>;
};
export type tenantCreateWithoutAccountInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    app_user?: Prisma.app_userCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateWithoutAccountInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    app_user?: Prisma.app_userUncheckedCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchUncheckedCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleUncheckedCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantCreateOrConnectWithoutAccountInput = {
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateWithoutAccountInput, Prisma.tenantUncheckedCreateWithoutAccountInput>;
};
export type tenantUpsertWithoutAccountInput = {
    update: Prisma.XOR<Prisma.tenantUpdateWithoutAccountInput, Prisma.tenantUncheckedUpdateWithoutAccountInput>;
    create: Prisma.XOR<Prisma.tenantCreateWithoutAccountInput, Prisma.tenantUncheckedCreateWithoutAccountInput>;
    where?: Prisma.tenantWhereInput;
};
export type tenantUpdateToOneWithWhereWithoutAccountInput = {
    where?: Prisma.tenantWhereInput;
    data: Prisma.XOR<Prisma.tenantUpdateWithoutAccountInput, Prisma.tenantUncheckedUpdateWithoutAccountInput>;
};
export type tenantUpdateWithoutAccountInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    app_user?: Prisma.app_userUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateWithoutAccountInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    app_user?: Prisma.app_userUncheckedUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUncheckedUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUncheckedUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUncheckedUpdateManyWithoutTenantNestedInput;
};
export type tenantCreateWithoutApp_userInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateWithoutApp_userInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountUncheckedCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchUncheckedCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleUncheckedCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantCreateOrConnectWithoutApp_userInput = {
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateWithoutApp_userInput, Prisma.tenantUncheckedCreateWithoutApp_userInput>;
};
export type tenantUpsertWithoutApp_userInput = {
    update: Prisma.XOR<Prisma.tenantUpdateWithoutApp_userInput, Prisma.tenantUncheckedUpdateWithoutApp_userInput>;
    create: Prisma.XOR<Prisma.tenantCreateWithoutApp_userInput, Prisma.tenantUncheckedCreateWithoutApp_userInput>;
    where?: Prisma.tenantWhereInput;
};
export type tenantUpdateToOneWithWhereWithoutApp_userInput = {
    where?: Prisma.tenantWhereInput;
    data: Prisma.XOR<Prisma.tenantUpdateWithoutApp_userInput, Prisma.tenantUncheckedUpdateWithoutApp_userInput>;
};
export type tenantUpdateWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUncheckedUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUncheckedUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUncheckedUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUncheckedUpdateManyWithoutTenantNestedInput;
};
export type tenantCreateWithoutAudit_logInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateWithoutAudit_logInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountUncheckedCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userUncheckedCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchUncheckedCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleUncheckedCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantCreateOrConnectWithoutAudit_logInput = {
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateWithoutAudit_logInput, Prisma.tenantUncheckedCreateWithoutAudit_logInput>;
};
export type tenantUpsertWithoutAudit_logInput = {
    update: Prisma.XOR<Prisma.tenantUpdateWithoutAudit_logInput, Prisma.tenantUncheckedUpdateWithoutAudit_logInput>;
    create: Prisma.XOR<Prisma.tenantCreateWithoutAudit_logInput, Prisma.tenantUncheckedCreateWithoutAudit_logInput>;
    where?: Prisma.tenantWhereInput;
};
export type tenantUpdateToOneWithWhereWithoutAudit_logInput = {
    where?: Prisma.tenantWhereInput;
    data: Prisma.XOR<Prisma.tenantUpdateWithoutAudit_logInput, Prisma.tenantUncheckedUpdateWithoutAudit_logInput>;
};
export type tenantUpdateWithoutAudit_logInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateWithoutAudit_logInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUncheckedUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUncheckedUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUncheckedUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUncheckedUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUncheckedUpdateManyWithoutTenantNestedInput;
};
export type tenantCreateWithoutBranchInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateWithoutBranchInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountUncheckedCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userUncheckedCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleUncheckedCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantCreateOrConnectWithoutBranchInput = {
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateWithoutBranchInput, Prisma.tenantUncheckedCreateWithoutBranchInput>;
};
export type tenantUpsertWithoutBranchInput = {
    update: Prisma.XOR<Prisma.tenantUpdateWithoutBranchInput, Prisma.tenantUncheckedUpdateWithoutBranchInput>;
    create: Prisma.XOR<Prisma.tenantCreateWithoutBranchInput, Prisma.tenantUncheckedCreateWithoutBranchInput>;
    where?: Prisma.tenantWhereInput;
};
export type tenantUpdateToOneWithWhereWithoutBranchInput = {
    where?: Prisma.tenantWhereInput;
    data: Prisma.XOR<Prisma.tenantUpdateWithoutBranchInput, Prisma.tenantUncheckedUpdateWithoutBranchInput>;
};
export type tenantUpdateWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUncheckedUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUncheckedUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUncheckedUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUncheckedUpdateManyWithoutTenantNestedInput;
};
export type tenantCreateWithoutFiscal_periodInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateWithoutFiscal_periodInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountUncheckedCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userUncheckedCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchUncheckedCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleUncheckedCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantCreateOrConnectWithoutFiscal_periodInput = {
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateWithoutFiscal_periodInput, Prisma.tenantUncheckedCreateWithoutFiscal_periodInput>;
};
export type tenantUpsertWithoutFiscal_periodInput = {
    update: Prisma.XOR<Prisma.tenantUpdateWithoutFiscal_periodInput, Prisma.tenantUncheckedUpdateWithoutFiscal_periodInput>;
    create: Prisma.XOR<Prisma.tenantCreateWithoutFiscal_periodInput, Prisma.tenantUncheckedCreateWithoutFiscal_periodInput>;
    where?: Prisma.tenantWhereInput;
};
export type tenantUpdateToOneWithWhereWithoutFiscal_periodInput = {
    where?: Prisma.tenantWhereInput;
    data: Prisma.XOR<Prisma.tenantUpdateWithoutFiscal_periodInput, Prisma.tenantUncheckedUpdateWithoutFiscal_periodInput>;
};
export type tenantUpdateWithoutFiscal_periodInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateWithoutFiscal_periodInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUncheckedUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUncheckedUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUncheckedUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUncheckedUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUncheckedUpdateManyWithoutTenantNestedInput;
};
export type tenantCreateWithoutRoleInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateWithoutRoleInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountUncheckedCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userUncheckedCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchUncheckedCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedCreateNestedManyWithoutTenantInput;
    supplier?: Prisma.supplierUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantCreateOrConnectWithoutRoleInput = {
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateWithoutRoleInput, Prisma.tenantUncheckedCreateWithoutRoleInput>;
};
export type tenantUpsertWithoutRoleInput = {
    update: Prisma.XOR<Prisma.tenantUpdateWithoutRoleInput, Prisma.tenantUncheckedUpdateWithoutRoleInput>;
    create: Prisma.XOR<Prisma.tenantCreateWithoutRoleInput, Prisma.tenantUncheckedCreateWithoutRoleInput>;
    where?: Prisma.tenantWhereInput;
};
export type tenantUpdateToOneWithWhereWithoutRoleInput = {
    where?: Prisma.tenantWhereInput;
    data: Prisma.XOR<Prisma.tenantUpdateWithoutRoleInput, Prisma.tenantUncheckedUpdateWithoutRoleInput>;
};
export type tenantUpdateWithoutRoleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateWithoutRoleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUncheckedUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUncheckedUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUncheckedUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput;
    supplier?: Prisma.supplierUncheckedUpdateManyWithoutTenantNestedInput;
};
export type tenantCreateWithoutSupplierInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleCreateNestedManyWithoutTenantInput;
};
export type tenantUncheckedCreateWithoutSupplierInput = {
    id?: bigint | number;
    name: string;
    base_currency?: string;
    account?: Prisma.accountUncheckedCreateNestedManyWithoutTenantInput;
    app_user?: Prisma.app_userUncheckedCreateNestedManyWithoutTenantInput;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutTenantInput;
    branch?: Prisma.branchUncheckedCreateNestedManyWithoutTenantInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedCreateNestedManyWithoutTenantInput;
    role?: Prisma.roleUncheckedCreateNestedManyWithoutTenantInput;
};
export type tenantCreateOrConnectWithoutSupplierInput = {
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateWithoutSupplierInput, Prisma.tenantUncheckedCreateWithoutSupplierInput>;
};
export type tenantUpsertWithoutSupplierInput = {
    update: Prisma.XOR<Prisma.tenantUpdateWithoutSupplierInput, Prisma.tenantUncheckedUpdateWithoutSupplierInput>;
    create: Prisma.XOR<Prisma.tenantCreateWithoutSupplierInput, Prisma.tenantUncheckedCreateWithoutSupplierInput>;
    where?: Prisma.tenantWhereInput;
};
export type tenantUpdateToOneWithWhereWithoutSupplierInput = {
    where?: Prisma.tenantWhereInput;
    data: Prisma.XOR<Prisma.tenantUpdateWithoutSupplierInput, Prisma.tenantUncheckedUpdateWithoutSupplierInput>;
};
export type tenantUpdateWithoutSupplierInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUpdateManyWithoutTenantNestedInput;
};
export type tenantUncheckedUpdateWithoutSupplierInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    base_currency?: Prisma.StringFieldUpdateOperationsInput | string;
    account?: Prisma.accountUncheckedUpdateManyWithoutTenantNestedInput;
    app_user?: Prisma.app_userUncheckedUpdateManyWithoutTenantNestedInput;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutTenantNestedInput;
    branch?: Prisma.branchUncheckedUpdateManyWithoutTenantNestedInput;
    fiscal_period?: Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput;
    role?: Prisma.roleUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCountOutputType = {
    account: number;
    app_user: number;
    audit_log: number;
    branch: number;
    fiscal_period: number;
    role: number;
    supplier: number;
};
export type TenantCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    account?: boolean | TenantCountOutputTypeCountAccountArgs;
    app_user?: boolean | TenantCountOutputTypeCountApp_userArgs;
    audit_log?: boolean | TenantCountOutputTypeCountAudit_logArgs;
    branch?: boolean | TenantCountOutputTypeCountBranchArgs;
    fiscal_period?: boolean | TenantCountOutputTypeCountFiscal_periodArgs;
    role?: boolean | TenantCountOutputTypeCountRoleArgs;
    supplier?: boolean | TenantCountOutputTypeCountSupplierArgs;
};
export type TenantCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TenantCountOutputTypeSelect<ExtArgs> | null;
};
export type TenantCountOutputTypeCountAccountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.accountWhereInput;
};
export type TenantCountOutputTypeCountApp_userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.app_userWhereInput;
};
export type TenantCountOutputTypeCountAudit_logArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.audit_logWhereInput;
};
export type TenantCountOutputTypeCountBranchArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.branchWhereInput;
};
export type TenantCountOutputTypeCountFiscal_periodArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.fiscal_periodWhereInput;
};
export type TenantCountOutputTypeCountRoleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.roleWhereInput;
};
export type TenantCountOutputTypeCountSupplierArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.supplierWhereInput;
};
export type tenantSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    base_currency?: boolean;
    account?: boolean | Prisma.tenant$accountArgs<ExtArgs>;
    app_user?: boolean | Prisma.tenant$app_userArgs<ExtArgs>;
    audit_log?: boolean | Prisma.tenant$audit_logArgs<ExtArgs>;
    branch?: boolean | Prisma.tenant$branchArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.tenant$fiscal_periodArgs<ExtArgs>;
    role?: boolean | Prisma.tenant$roleArgs<ExtArgs>;
    supplier?: boolean | Prisma.tenant$supplierArgs<ExtArgs>;
    _count?: boolean | Prisma.TenantCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["tenant"]>;
export type tenantSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    base_currency?: boolean;
}, ExtArgs["result"]["tenant"]>;
export type tenantSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    base_currency?: boolean;
}, ExtArgs["result"]["tenant"]>;
export type tenantSelectScalar = {
    id?: boolean;
    name?: boolean;
    base_currency?: boolean;
};
export type tenantOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "base_currency", ExtArgs["result"]["tenant"]>;
export type tenantInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    account?: boolean | Prisma.tenant$accountArgs<ExtArgs>;
    app_user?: boolean | Prisma.tenant$app_userArgs<ExtArgs>;
    audit_log?: boolean | Prisma.tenant$audit_logArgs<ExtArgs>;
    branch?: boolean | Prisma.tenant$branchArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.tenant$fiscal_periodArgs<ExtArgs>;
    role?: boolean | Prisma.tenant$roleArgs<ExtArgs>;
    supplier?: boolean | Prisma.tenant$supplierArgs<ExtArgs>;
    _count?: boolean | Prisma.TenantCountOutputTypeDefaultArgs<ExtArgs>;
};
export type tenantIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type tenantIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $tenantPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "tenant";
    objects: {
        account: Prisma.$accountPayload<ExtArgs>[];
        app_user: Prisma.$app_userPayload<ExtArgs>[];
        audit_log: Prisma.$audit_logPayload<ExtArgs>[];
        branch: Prisma.$branchPayload<ExtArgs>[];
        fiscal_period: Prisma.$fiscal_periodPayload<ExtArgs>[];
        role: Prisma.$rolePayload<ExtArgs>[];
        supplier: Prisma.$supplierPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        name: string;
        base_currency: string;
    }, ExtArgs["result"]["tenant"]>;
    composites: {};
};
export type tenantGetPayload<S extends boolean | null | undefined | tenantDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$tenantPayload, S>;
export type tenantCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<tenantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TenantCountAggregateInputType | true;
};
export interface tenantDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['tenant'];
        meta: {
            name: 'tenant';
        };
    };
    findUnique<T extends tenantFindUniqueArgs>(args: Prisma.SelectSubset<T, tenantFindUniqueArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends tenantFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, tenantFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends tenantFindFirstArgs>(args?: Prisma.SelectSubset<T, tenantFindFirstArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends tenantFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, tenantFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends tenantFindManyArgs>(args?: Prisma.SelectSubset<T, tenantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends tenantCreateArgs>(args: Prisma.SelectSubset<T, tenantCreateArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends tenantCreateManyArgs>(args?: Prisma.SelectSubset<T, tenantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends tenantCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, tenantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends tenantDeleteArgs>(args: Prisma.SelectSubset<T, tenantDeleteArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends tenantUpdateArgs>(args: Prisma.SelectSubset<T, tenantUpdateArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends tenantDeleteManyArgs>(args?: Prisma.SelectSubset<T, tenantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends tenantUpdateManyArgs>(args: Prisma.SelectSubset<T, tenantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends tenantUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, tenantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends tenantUpsertArgs>(args: Prisma.SelectSubset<T, tenantUpsertArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends tenantCountArgs>(args?: Prisma.Subset<T, tenantCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TenantCountAggregateOutputType> : number>;
    aggregate<T extends TenantAggregateArgs>(args: Prisma.Subset<T, TenantAggregateArgs>): Prisma.PrismaPromise<GetTenantAggregateType<T>>;
    groupBy<T extends tenantGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: tenantGroupByArgs['orderBy'];
    } : {
        orderBy?: tenantGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, tenantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTenantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: tenantFieldRefs;
}
export interface Prisma__tenantClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    account<T extends Prisma.tenant$accountArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenant$accountArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    app_user<T extends Prisma.tenant$app_userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenant$app_userArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    audit_log<T extends Prisma.tenant$audit_logArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenant$audit_logArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$audit_logPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    branch<T extends Prisma.tenant$branchArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenant$branchArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    fiscal_period<T extends Prisma.tenant$fiscal_periodArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenant$fiscal_periodArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    role<T extends Prisma.tenant$roleArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenant$roleArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    supplier<T extends Prisma.tenant$supplierArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenant$supplierArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface tenantFieldRefs {
    readonly id: Prisma.FieldRef<"tenant", 'BigInt'>;
    readonly name: Prisma.FieldRef<"tenant", 'String'>;
    readonly base_currency: Prisma.FieldRef<"tenant", 'String'>;
}
export type tenantFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    where: Prisma.tenantWhereUniqueInput;
};
export type tenantFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    where: Prisma.tenantWhereUniqueInput;
};
export type tenantFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    where?: Prisma.tenantWhereInput;
    orderBy?: Prisma.tenantOrderByWithRelationInput | Prisma.tenantOrderByWithRelationInput[];
    cursor?: Prisma.tenantWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantScalarFieldEnum | Prisma.TenantScalarFieldEnum[];
};
export type tenantFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    where?: Prisma.tenantWhereInput;
    orderBy?: Prisma.tenantOrderByWithRelationInput | Prisma.tenantOrderByWithRelationInput[];
    cursor?: Prisma.tenantWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantScalarFieldEnum | Prisma.TenantScalarFieldEnum[];
};
export type tenantFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    where?: Prisma.tenantWhereInput;
    orderBy?: Prisma.tenantOrderByWithRelationInput | Prisma.tenantOrderByWithRelationInput[];
    cursor?: Prisma.tenantWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantScalarFieldEnum | Prisma.TenantScalarFieldEnum[];
};
export type tenantCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.tenantCreateInput, Prisma.tenantUncheckedCreateInput>;
};
export type tenantCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.tenantCreateManyInput | Prisma.tenantCreateManyInput[];
    skipDuplicates?: boolean;
};
export type tenantCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    data: Prisma.tenantCreateManyInput | Prisma.tenantCreateManyInput[];
    skipDuplicates?: boolean;
};
export type tenantUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.tenantUpdateInput, Prisma.tenantUncheckedUpdateInput>;
    where: Prisma.tenantWhereUniqueInput;
};
export type tenantUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.tenantUpdateManyMutationInput, Prisma.tenantUncheckedUpdateManyInput>;
    where?: Prisma.tenantWhereInput;
    limit?: number;
};
export type tenantUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.tenantUpdateManyMutationInput, Prisma.tenantUncheckedUpdateManyInput>;
    where?: Prisma.tenantWhereInput;
    limit?: number;
};
export type tenantUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    where: Prisma.tenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.tenantCreateInput, Prisma.tenantUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.tenantUpdateInput, Prisma.tenantUncheckedUpdateInput>;
};
export type tenantDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
    where: Prisma.tenantWhereUniqueInput;
};
export type tenantDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.tenantWhereInput;
    limit?: number;
};
export type tenant$accountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
    where?: Prisma.accountWhereInput;
    orderBy?: Prisma.accountOrderByWithRelationInput | Prisma.accountOrderByWithRelationInput[];
    cursor?: Prisma.accountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AccountScalarFieldEnum | Prisma.AccountScalarFieldEnum[];
};
export type tenant$app_userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
    where?: Prisma.app_userWhereInput;
    orderBy?: Prisma.app_userOrderByWithRelationInput | Prisma.app_userOrderByWithRelationInput[];
    cursor?: Prisma.app_userWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.App_userScalarFieldEnum | Prisma.App_userScalarFieldEnum[];
};
export type tenant$audit_logArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.audit_logSelect<ExtArgs> | null;
    omit?: Prisma.audit_logOmit<ExtArgs> | null;
    include?: Prisma.audit_logInclude<ExtArgs> | null;
    where?: Prisma.audit_logWhereInput;
    orderBy?: Prisma.audit_logOrderByWithRelationInput | Prisma.audit_logOrderByWithRelationInput[];
    cursor?: Prisma.audit_logWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Audit_logScalarFieldEnum | Prisma.Audit_logScalarFieldEnum[];
};
export type tenant$branchArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    where?: Prisma.branchWhereInput;
    orderBy?: Prisma.branchOrderByWithRelationInput | Prisma.branchOrderByWithRelationInput[];
    cursor?: Prisma.branchWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BranchScalarFieldEnum | Prisma.BranchScalarFieldEnum[];
};
export type tenant$fiscal_periodArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
    where?: Prisma.fiscal_periodWhereInput;
    orderBy?: Prisma.fiscal_periodOrderByWithRelationInput | Prisma.fiscal_periodOrderByWithRelationInput[];
    cursor?: Prisma.fiscal_periodWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Fiscal_periodScalarFieldEnum | Prisma.Fiscal_periodScalarFieldEnum[];
};
export type tenant$roleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.roleSelect<ExtArgs> | null;
    omit?: Prisma.roleOmit<ExtArgs> | null;
    include?: Prisma.roleInclude<ExtArgs> | null;
    where?: Prisma.roleWhereInput;
    orderBy?: Prisma.roleOrderByWithRelationInput | Prisma.roleOrderByWithRelationInput[];
    cursor?: Prisma.roleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoleScalarFieldEnum | Prisma.RoleScalarFieldEnum[];
};
export type tenant$supplierArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
    where?: Prisma.supplierWhereInput;
    orderBy?: Prisma.supplierOrderByWithRelationInput | Prisma.supplierOrderByWithRelationInput[];
    cursor?: Prisma.supplierWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SupplierScalarFieldEnum | Prisma.SupplierScalarFieldEnum[];
};
export type tenantDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.tenantSelect<ExtArgs> | null;
    omit?: Prisma.tenantOmit<ExtArgs> | null;
    include?: Prisma.tenantInclude<ExtArgs> | null;
};
