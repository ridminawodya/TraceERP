import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type app_userModel = runtime.Types.Result.DefaultSelection<Prisma.$app_userPayload>;
export type AggregateApp_user = {
    _count: App_userCountAggregateOutputType | null;
    _avg: App_userAvgAggregateOutputType | null;
    _sum: App_userSumAggregateOutputType | null;
    _min: App_userMinAggregateOutputType | null;
    _max: App_userMaxAggregateOutputType | null;
};
export type App_userAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
};
export type App_userSumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
};
export type App_userMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    email: string | null;
    password_hash: string | null;
    is_active: boolean | null;
};
export type App_userMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    email: string | null;
    password_hash: string | null;
    is_active: boolean | null;
};
export type App_userCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    email: number;
    password_hash: number;
    is_active: number;
    _all: number;
};
export type App_userAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type App_userSumAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type App_userMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    email?: true;
    password_hash?: true;
    is_active?: true;
};
export type App_userMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    email?: true;
    password_hash?: true;
    is_active?: true;
};
export type App_userCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    email?: true;
    password_hash?: true;
    is_active?: true;
    _all?: true;
};
export type App_userAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.app_userWhereInput;
    orderBy?: Prisma.app_userOrderByWithRelationInput | Prisma.app_userOrderByWithRelationInput[];
    cursor?: Prisma.app_userWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | App_userCountAggregateInputType;
    _avg?: App_userAvgAggregateInputType;
    _sum?: App_userSumAggregateInputType;
    _min?: App_userMinAggregateInputType;
    _max?: App_userMaxAggregateInputType;
};
export type GetApp_userAggregateType<T extends App_userAggregateArgs> = {
    [P in keyof T & keyof AggregateApp_user]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateApp_user[P]> : Prisma.GetScalarType<T[P], AggregateApp_user[P]>;
};
export type app_userGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.app_userWhereInput;
    orderBy?: Prisma.app_userOrderByWithAggregationInput | Prisma.app_userOrderByWithAggregationInput[];
    by: Prisma.App_userScalarFieldEnum[] | Prisma.App_userScalarFieldEnum;
    having?: Prisma.app_userScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: App_userCountAggregateInputType | true;
    _avg?: App_userAvgAggregateInputType;
    _sum?: App_userSumAggregateInputType;
    _min?: App_userMinAggregateInputType;
    _max?: App_userMaxAggregateInputType;
};
export type App_userGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    email: string;
    password_hash: string;
    is_active: boolean;
    _count: App_userCountAggregateOutputType | null;
    _avg: App_userAvgAggregateOutputType | null;
    _sum: App_userSumAggregateOutputType | null;
    _min: App_userMinAggregateOutputType | null;
    _max: App_userMaxAggregateOutputType | null;
};
export type GetApp_userGroupByPayload<T extends app_userGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<App_userGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof App_userGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], App_userGroupByOutputType[P]> : Prisma.GetScalarType<T[P], App_userGroupByOutputType[P]>;
}>>;
export type app_userWhereInput = {
    AND?: Prisma.app_userWhereInput | Prisma.app_userWhereInput[];
    OR?: Prisma.app_userWhereInput[];
    NOT?: Prisma.app_userWhereInput | Prisma.app_userWhereInput[];
    id?: Prisma.BigIntFilter<"app_user"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"app_user"> | bigint | number;
    email?: Prisma.StringFilter<"app_user"> | string;
    password_hash?: Prisma.StringFilter<"app_user"> | string;
    is_active?: Prisma.BoolFilter<"app_user"> | boolean;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    audit_log?: Prisma.Audit_logListRelationFilter;
    journal_entry?: Prisma.Journal_entryListRelationFilter;
    user_role?: Prisma.User_roleListRelationFilter;
    user_session?: Prisma.User_sessionListRelationFilter;
};
export type app_userOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password_hash?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
    tenant?: Prisma.tenantOrderByWithRelationInput;
    audit_log?: Prisma.audit_logOrderByRelationAggregateInput;
    journal_entry?: Prisma.journal_entryOrderByRelationAggregateInput;
    user_role?: Prisma.user_roleOrderByRelationAggregateInput;
    user_session?: Prisma.user_sessionOrderByRelationAggregateInput;
};
export type app_userWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    tenant_id_id?: Prisma.app_userTenant_idIdCompoundUniqueInput;
    AND?: Prisma.app_userWhereInput | Prisma.app_userWhereInput[];
    OR?: Prisma.app_userWhereInput[];
    NOT?: Prisma.app_userWhereInput | Prisma.app_userWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"app_user"> | bigint | number;
    email?: Prisma.StringFilter<"app_user"> | string;
    password_hash?: Prisma.StringFilter<"app_user"> | string;
    is_active?: Prisma.BoolFilter<"app_user"> | boolean;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    audit_log?: Prisma.Audit_logListRelationFilter;
    journal_entry?: Prisma.Journal_entryListRelationFilter;
    user_role?: Prisma.User_roleListRelationFilter;
    user_session?: Prisma.User_sessionListRelationFilter;
}, "id" | "tenant_id_id">;
export type app_userOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password_hash?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
    _count?: Prisma.app_userCountOrderByAggregateInput;
    _avg?: Prisma.app_userAvgOrderByAggregateInput;
    _max?: Prisma.app_userMaxOrderByAggregateInput;
    _min?: Prisma.app_userMinOrderByAggregateInput;
    _sum?: Prisma.app_userSumOrderByAggregateInput;
};
export type app_userScalarWhereWithAggregatesInput = {
    AND?: Prisma.app_userScalarWhereWithAggregatesInput | Prisma.app_userScalarWhereWithAggregatesInput[];
    OR?: Prisma.app_userScalarWhereWithAggregatesInput[];
    NOT?: Prisma.app_userScalarWhereWithAggregatesInput | Prisma.app_userScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"app_user"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"app_user"> | bigint | number;
    email?: Prisma.StringWithAggregatesFilter<"app_user"> | string;
    password_hash?: Prisma.StringWithAggregatesFilter<"app_user"> | string;
    is_active?: Prisma.BoolWithAggregatesFilter<"app_user"> | boolean;
};
export type app_userCreateInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    tenant: Prisma.tenantCreateNestedOneWithoutApp_userInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionCreateNestedManyWithoutApp_userInput;
};
export type app_userUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionUncheckedCreateNestedManyWithoutApp_userInput;
};
export type app_userUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutApp_userNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUpdateManyWithoutApp_userNestedInput;
};
export type app_userUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUncheckedUpdateManyWithoutApp_userNestedInput;
};
export type app_userCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
};
export type app_userUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type app_userUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type app_userTenant_idIdCompoundUniqueInput = {
    tenant_id: bigint | number;
    id: bigint | number;
};
export type app_userCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password_hash?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
};
export type app_userAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type app_userMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password_hash?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
};
export type app_userMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password_hash?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
};
export type app_userSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type App_userNullableScalarRelationFilter = {
    is?: Prisma.app_userWhereInput | null;
    isNot?: Prisma.app_userWhereInput | null;
};
export type App_userScalarRelationFilter = {
    is?: Prisma.app_userWhereInput;
    isNot?: Prisma.app_userWhereInput;
};
export type App_userListRelationFilter = {
    every?: Prisma.app_userWhereInput;
    some?: Prisma.app_userWhereInput;
    none?: Prisma.app_userWhereInput;
};
export type app_userOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type app_userCreateNestedOneWithoutAudit_logInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutAudit_logInput, Prisma.app_userUncheckedCreateWithoutAudit_logInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutAudit_logInput;
    connect?: Prisma.app_userWhereUniqueInput;
};
export type app_userUpdateOneWithoutAudit_logNestedInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutAudit_logInput, Prisma.app_userUncheckedCreateWithoutAudit_logInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutAudit_logInput;
    upsert?: Prisma.app_userUpsertWithoutAudit_logInput;
    disconnect?: Prisma.app_userWhereInput | boolean;
    delete?: Prisma.app_userWhereInput | boolean;
    connect?: Prisma.app_userWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.app_userUpdateToOneWithWhereWithoutAudit_logInput, Prisma.app_userUpdateWithoutAudit_logInput>, Prisma.app_userUncheckedUpdateWithoutAudit_logInput>;
};
export type app_userCreateNestedOneWithoutJournal_entryInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutJournal_entryInput, Prisma.app_userUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutJournal_entryInput;
    connect?: Prisma.app_userWhereUniqueInput;
};
export type app_userUpdateOneRequiredWithoutJournal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutJournal_entryInput, Prisma.app_userUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutJournal_entryInput;
    upsert?: Prisma.app_userUpsertWithoutJournal_entryInput;
    connect?: Prisma.app_userWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.app_userUpdateToOneWithWhereWithoutJournal_entryInput, Prisma.app_userUpdateWithoutJournal_entryInput>, Prisma.app_userUncheckedUpdateWithoutJournal_entryInput>;
};
export type app_userCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutTenantInput, Prisma.app_userUncheckedCreateWithoutTenantInput> | Prisma.app_userCreateWithoutTenantInput[] | Prisma.app_userUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutTenantInput | Prisma.app_userCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.app_userCreateManyTenantInputEnvelope;
    connect?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
};
export type app_userUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutTenantInput, Prisma.app_userUncheckedCreateWithoutTenantInput> | Prisma.app_userCreateWithoutTenantInput[] | Prisma.app_userUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutTenantInput | Prisma.app_userCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.app_userCreateManyTenantInputEnvelope;
    connect?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
};
export type app_userUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutTenantInput, Prisma.app_userUncheckedCreateWithoutTenantInput> | Prisma.app_userCreateWithoutTenantInput[] | Prisma.app_userUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutTenantInput | Prisma.app_userCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.app_userUpsertWithWhereUniqueWithoutTenantInput | Prisma.app_userUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.app_userCreateManyTenantInputEnvelope;
    set?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    disconnect?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    delete?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    connect?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    update?: Prisma.app_userUpdateWithWhereUniqueWithoutTenantInput | Prisma.app_userUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.app_userUpdateManyWithWhereWithoutTenantInput | Prisma.app_userUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.app_userScalarWhereInput | Prisma.app_userScalarWhereInput[];
};
export type app_userUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutTenantInput, Prisma.app_userUncheckedCreateWithoutTenantInput> | Prisma.app_userCreateWithoutTenantInput[] | Prisma.app_userUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutTenantInput | Prisma.app_userCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.app_userUpsertWithWhereUniqueWithoutTenantInput | Prisma.app_userUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.app_userCreateManyTenantInputEnvelope;
    set?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    disconnect?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    delete?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    connect?: Prisma.app_userWhereUniqueInput | Prisma.app_userWhereUniqueInput[];
    update?: Prisma.app_userUpdateWithWhereUniqueWithoutTenantInput | Prisma.app_userUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.app_userUpdateManyWithWhereWithoutTenantInput | Prisma.app_userUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.app_userScalarWhereInput | Prisma.app_userScalarWhereInput[];
};
export type app_userCreateNestedOneWithoutUser_roleInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutUser_roleInput, Prisma.app_userUncheckedCreateWithoutUser_roleInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutUser_roleInput;
    connect?: Prisma.app_userWhereUniqueInput;
};
export type app_userUpdateOneRequiredWithoutUser_roleNestedInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutUser_roleInput, Prisma.app_userUncheckedCreateWithoutUser_roleInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutUser_roleInput;
    upsert?: Prisma.app_userUpsertWithoutUser_roleInput;
    connect?: Prisma.app_userWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.app_userUpdateToOneWithWhereWithoutUser_roleInput, Prisma.app_userUpdateWithoutUser_roleInput>, Prisma.app_userUncheckedUpdateWithoutUser_roleInput>;
};
export type app_userCreateNestedOneWithoutUser_sessionInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutUser_sessionInput, Prisma.app_userUncheckedCreateWithoutUser_sessionInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutUser_sessionInput;
    connect?: Prisma.app_userWhereUniqueInput;
};
export type app_userUpdateOneRequiredWithoutUser_sessionNestedInput = {
    create?: Prisma.XOR<Prisma.app_userCreateWithoutUser_sessionInput, Prisma.app_userUncheckedCreateWithoutUser_sessionInput>;
    connectOrCreate?: Prisma.app_userCreateOrConnectWithoutUser_sessionInput;
    upsert?: Prisma.app_userUpsertWithoutUser_sessionInput;
    connect?: Prisma.app_userWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.app_userUpdateToOneWithWhereWithoutUser_sessionInput, Prisma.app_userUpdateWithoutUser_sessionInput>, Prisma.app_userUncheckedUpdateWithoutUser_sessionInput>;
};
export type app_userCreateWithoutAudit_logInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    tenant: Prisma.tenantCreateNestedOneWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionCreateNestedManyWithoutApp_userInput;
};
export type app_userUncheckedCreateWithoutAudit_logInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionUncheckedCreateNestedManyWithoutApp_userInput;
};
export type app_userCreateOrConnectWithoutAudit_logInput = {
    where: Prisma.app_userWhereUniqueInput;
    create: Prisma.XOR<Prisma.app_userCreateWithoutAudit_logInput, Prisma.app_userUncheckedCreateWithoutAudit_logInput>;
};
export type app_userUpsertWithoutAudit_logInput = {
    update: Prisma.XOR<Prisma.app_userUpdateWithoutAudit_logInput, Prisma.app_userUncheckedUpdateWithoutAudit_logInput>;
    create: Prisma.XOR<Prisma.app_userCreateWithoutAudit_logInput, Prisma.app_userUncheckedCreateWithoutAudit_logInput>;
    where?: Prisma.app_userWhereInput;
};
export type app_userUpdateToOneWithWhereWithoutAudit_logInput = {
    where?: Prisma.app_userWhereInput;
    data: Prisma.XOR<Prisma.app_userUpdateWithoutAudit_logInput, Prisma.app_userUncheckedUpdateWithoutAudit_logInput>;
};
export type app_userUpdateWithoutAudit_logInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUpdateManyWithoutApp_userNestedInput;
};
export type app_userUncheckedUpdateWithoutAudit_logInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUncheckedUpdateManyWithoutApp_userNestedInput;
};
export type app_userCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    tenant: Prisma.tenantCreateNestedOneWithoutApp_userInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionCreateNestedManyWithoutApp_userInput;
};
export type app_userUncheckedCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionUncheckedCreateNestedManyWithoutApp_userInput;
};
export type app_userCreateOrConnectWithoutJournal_entryInput = {
    where: Prisma.app_userWhereUniqueInput;
    create: Prisma.XOR<Prisma.app_userCreateWithoutJournal_entryInput, Prisma.app_userUncheckedCreateWithoutJournal_entryInput>;
};
export type app_userUpsertWithoutJournal_entryInput = {
    update: Prisma.XOR<Prisma.app_userUpdateWithoutJournal_entryInput, Prisma.app_userUncheckedUpdateWithoutJournal_entryInput>;
    create: Prisma.XOR<Prisma.app_userCreateWithoutJournal_entryInput, Prisma.app_userUncheckedCreateWithoutJournal_entryInput>;
    where?: Prisma.app_userWhereInput;
};
export type app_userUpdateToOneWithWhereWithoutJournal_entryInput = {
    where?: Prisma.app_userWhereInput;
    data: Prisma.XOR<Prisma.app_userUpdateWithoutJournal_entryInput, Prisma.app_userUncheckedUpdateWithoutJournal_entryInput>;
};
export type app_userUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutApp_userNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUpdateManyWithoutApp_userNestedInput;
};
export type app_userUncheckedUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUncheckedUpdateManyWithoutApp_userNestedInput;
};
export type app_userCreateWithoutTenantInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionCreateNestedManyWithoutApp_userInput;
};
export type app_userUncheckedCreateWithoutTenantInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionUncheckedCreateNestedManyWithoutApp_userInput;
};
export type app_userCreateOrConnectWithoutTenantInput = {
    where: Prisma.app_userWhereUniqueInput;
    create: Prisma.XOR<Prisma.app_userCreateWithoutTenantInput, Prisma.app_userUncheckedCreateWithoutTenantInput>;
};
export type app_userCreateManyTenantInputEnvelope = {
    data: Prisma.app_userCreateManyTenantInput | Prisma.app_userCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type app_userUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.app_userWhereUniqueInput;
    update: Prisma.XOR<Prisma.app_userUpdateWithoutTenantInput, Prisma.app_userUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.app_userCreateWithoutTenantInput, Prisma.app_userUncheckedCreateWithoutTenantInput>;
};
export type app_userUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.app_userWhereUniqueInput;
    data: Prisma.XOR<Prisma.app_userUpdateWithoutTenantInput, Prisma.app_userUncheckedUpdateWithoutTenantInput>;
};
export type app_userUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.app_userScalarWhereInput;
    data: Prisma.XOR<Prisma.app_userUpdateManyMutationInput, Prisma.app_userUncheckedUpdateManyWithoutTenantInput>;
};
export type app_userScalarWhereInput = {
    AND?: Prisma.app_userScalarWhereInput | Prisma.app_userScalarWhereInput[];
    OR?: Prisma.app_userScalarWhereInput[];
    NOT?: Prisma.app_userScalarWhereInput | Prisma.app_userScalarWhereInput[];
    id?: Prisma.BigIntFilter<"app_user"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"app_user"> | bigint | number;
    email?: Prisma.StringFilter<"app_user"> | string;
    password_hash?: Prisma.StringFilter<"app_user"> | string;
    is_active?: Prisma.BoolFilter<"app_user"> | boolean;
};
export type app_userCreateWithoutUser_roleInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    tenant: Prisma.tenantCreateNestedOneWithoutApp_userInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionCreateNestedManyWithoutApp_userInput;
};
export type app_userUncheckedCreateWithoutUser_roleInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutApp_userInput;
    user_session?: Prisma.user_sessionUncheckedCreateNestedManyWithoutApp_userInput;
};
export type app_userCreateOrConnectWithoutUser_roleInput = {
    where: Prisma.app_userWhereUniqueInput;
    create: Prisma.XOR<Prisma.app_userCreateWithoutUser_roleInput, Prisma.app_userUncheckedCreateWithoutUser_roleInput>;
};
export type app_userUpsertWithoutUser_roleInput = {
    update: Prisma.XOR<Prisma.app_userUpdateWithoutUser_roleInput, Prisma.app_userUncheckedUpdateWithoutUser_roleInput>;
    create: Prisma.XOR<Prisma.app_userCreateWithoutUser_roleInput, Prisma.app_userUncheckedCreateWithoutUser_roleInput>;
    where?: Prisma.app_userWhereInput;
};
export type app_userUpdateToOneWithWhereWithoutUser_roleInput = {
    where?: Prisma.app_userWhereInput;
    data: Prisma.XOR<Prisma.app_userUpdateWithoutUser_roleInput, Prisma.app_userUncheckedUpdateWithoutUser_roleInput>;
};
export type app_userUpdateWithoutUser_roleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutApp_userNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUpdateManyWithoutApp_userNestedInput;
};
export type app_userUncheckedUpdateWithoutUser_roleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUncheckedUpdateManyWithoutApp_userNestedInput;
};
export type app_userCreateWithoutUser_sessionInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    tenant: Prisma.tenantCreateNestedOneWithoutApp_userInput;
    audit_log?: Prisma.audit_logCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutApp_userInput;
};
export type app_userUncheckedCreateWithoutUser_sessionInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
    audit_log?: Prisma.audit_logUncheckedCreateNestedManyWithoutApp_userInput;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutApp_userInput;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutApp_userInput;
};
export type app_userCreateOrConnectWithoutUser_sessionInput = {
    where: Prisma.app_userWhereUniqueInput;
    create: Prisma.XOR<Prisma.app_userCreateWithoutUser_sessionInput, Prisma.app_userUncheckedCreateWithoutUser_sessionInput>;
};
export type app_userUpsertWithoutUser_sessionInput = {
    update: Prisma.XOR<Prisma.app_userUpdateWithoutUser_sessionInput, Prisma.app_userUncheckedUpdateWithoutUser_sessionInput>;
    create: Prisma.XOR<Prisma.app_userCreateWithoutUser_sessionInput, Prisma.app_userUncheckedCreateWithoutUser_sessionInput>;
    where?: Prisma.app_userWhereInput;
};
export type app_userUpdateToOneWithWhereWithoutUser_sessionInput = {
    where?: Prisma.app_userWhereInput;
    data: Prisma.XOR<Prisma.app_userUpdateWithoutUser_sessionInput, Prisma.app_userUncheckedUpdateWithoutUser_sessionInput>;
};
export type app_userUpdateWithoutUser_sessionInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutApp_userNestedInput;
    audit_log?: Prisma.audit_logUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutApp_userNestedInput;
};
export type app_userUncheckedUpdateWithoutUser_sessionInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutApp_userNestedInput;
};
export type app_userCreateManyTenantInput = {
    id?: bigint | number;
    email: string;
    password_hash: string;
    is_active?: boolean;
};
export type app_userUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    audit_log?: Prisma.audit_logUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUpdateManyWithoutApp_userNestedInput;
};
export type app_userUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    audit_log?: Prisma.audit_logUncheckedUpdateManyWithoutApp_userNestedInput;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutApp_userNestedInput;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutApp_userNestedInput;
    user_session?: Prisma.user_sessionUncheckedUpdateManyWithoutApp_userNestedInput;
};
export type app_userUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type App_userCountOutputType = {
    audit_log: number;
    journal_entry: number;
    user_role: number;
    user_session: number;
};
export type App_userCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    audit_log?: boolean | App_userCountOutputTypeCountAudit_logArgs;
    journal_entry?: boolean | App_userCountOutputTypeCountJournal_entryArgs;
    user_role?: boolean | App_userCountOutputTypeCountUser_roleArgs;
    user_session?: boolean | App_userCountOutputTypeCountUser_sessionArgs;
};
export type App_userCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.App_userCountOutputTypeSelect<ExtArgs> | null;
};
export type App_userCountOutputTypeCountAudit_logArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.audit_logWhereInput;
};
export type App_userCountOutputTypeCountJournal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_entryWhereInput;
};
export type App_userCountOutputTypeCountUser_roleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_roleWhereInput;
};
export type App_userCountOutputTypeCountUser_sessionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_sessionWhereInput;
};
export type app_userSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    email?: boolean;
    password_hash?: boolean;
    is_active?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    audit_log?: boolean | Prisma.app_user$audit_logArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.app_user$journal_entryArgs<ExtArgs>;
    user_role?: boolean | Prisma.app_user$user_roleArgs<ExtArgs>;
    user_session?: boolean | Prisma.app_user$user_sessionArgs<ExtArgs>;
    _count?: boolean | Prisma.App_userCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["app_user"]>;
export type app_userSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    email?: boolean;
    password_hash?: boolean;
    is_active?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["app_user"]>;
export type app_userSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    email?: boolean;
    password_hash?: boolean;
    is_active?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["app_user"]>;
export type app_userSelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    email?: boolean;
    password_hash?: boolean;
    is_active?: boolean;
};
export type app_userOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "email" | "password_hash" | "is_active", ExtArgs["result"]["app_user"]>;
export type app_userInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    audit_log?: boolean | Prisma.app_user$audit_logArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.app_user$journal_entryArgs<ExtArgs>;
    user_role?: boolean | Prisma.app_user$user_roleArgs<ExtArgs>;
    user_session?: boolean | Prisma.app_user$user_sessionArgs<ExtArgs>;
    _count?: boolean | Prisma.App_userCountOutputTypeDefaultArgs<ExtArgs>;
};
export type app_userIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type app_userIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type $app_userPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "app_user";
    objects: {
        tenant: Prisma.$tenantPayload<ExtArgs>;
        audit_log: Prisma.$audit_logPayload<ExtArgs>[];
        journal_entry: Prisma.$journal_entryPayload<ExtArgs>[];
        user_role: Prisma.$user_rolePayload<ExtArgs>[];
        user_session: Prisma.$user_sessionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        email: string;
        password_hash: string;
        is_active: boolean;
    }, ExtArgs["result"]["app_user"]>;
    composites: {};
};
export type app_userGetPayload<S extends boolean | null | undefined | app_userDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$app_userPayload, S>;
export type app_userCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<app_userFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: App_userCountAggregateInputType | true;
};
export interface app_userDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['app_user'];
        meta: {
            name: 'app_user';
        };
    };
    findUnique<T extends app_userFindUniqueArgs>(args: Prisma.SelectSubset<T, app_userFindUniqueArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends app_userFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, app_userFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends app_userFindFirstArgs>(args?: Prisma.SelectSubset<T, app_userFindFirstArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends app_userFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, app_userFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends app_userFindManyArgs>(args?: Prisma.SelectSubset<T, app_userFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends app_userCreateArgs>(args: Prisma.SelectSubset<T, app_userCreateArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends app_userCreateManyArgs>(args?: Prisma.SelectSubset<T, app_userCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends app_userCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, app_userCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends app_userDeleteArgs>(args: Prisma.SelectSubset<T, app_userDeleteArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends app_userUpdateArgs>(args: Prisma.SelectSubset<T, app_userUpdateArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends app_userDeleteManyArgs>(args?: Prisma.SelectSubset<T, app_userDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends app_userUpdateManyArgs>(args: Prisma.SelectSubset<T, app_userUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends app_userUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, app_userUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends app_userUpsertArgs>(args: Prisma.SelectSubset<T, app_userUpsertArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends app_userCountArgs>(args?: Prisma.Subset<T, app_userCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], App_userCountAggregateOutputType> : number>;
    aggregate<T extends App_userAggregateArgs>(args: Prisma.Subset<T, App_userAggregateArgs>): Prisma.PrismaPromise<GetApp_userAggregateType<T>>;
    groupBy<T extends app_userGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: app_userGroupByArgs['orderBy'];
    } : {
        orderBy?: app_userGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, app_userGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApp_userGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: app_userFieldRefs;
}
export interface Prisma__app_userClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.tenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenantDefaultArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    audit_log<T extends Prisma.app_user$audit_logArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.app_user$audit_logArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$audit_logPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    journal_entry<T extends Prisma.app_user$journal_entryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.app_user$journal_entryArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    user_role<T extends Prisma.app_user$user_roleArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.app_user$user_roleArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    user_session<T extends Prisma.app_user$user_sessionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.app_user$user_sessionArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface app_userFieldRefs {
    readonly id: Prisma.FieldRef<"app_user", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"app_user", 'BigInt'>;
    readonly email: Prisma.FieldRef<"app_user", 'String'>;
    readonly password_hash: Prisma.FieldRef<"app_user", 'String'>;
    readonly is_active: Prisma.FieldRef<"app_user", 'Boolean'>;
}
export type app_userFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
    where: Prisma.app_userWhereUniqueInput;
};
export type app_userFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
    where: Prisma.app_userWhereUniqueInput;
};
export type app_userFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type app_userFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type app_userFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type app_userCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.app_userCreateInput, Prisma.app_userUncheckedCreateInput>;
};
export type app_userCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.app_userCreateManyInput | Prisma.app_userCreateManyInput[];
    skipDuplicates?: boolean;
};
export type app_userCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    data: Prisma.app_userCreateManyInput | Prisma.app_userCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.app_userIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type app_userUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.app_userUpdateInput, Prisma.app_userUncheckedUpdateInput>;
    where: Prisma.app_userWhereUniqueInput;
};
export type app_userUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.app_userUpdateManyMutationInput, Prisma.app_userUncheckedUpdateManyInput>;
    where?: Prisma.app_userWhereInput;
    limit?: number;
};
export type app_userUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.app_userUpdateManyMutationInput, Prisma.app_userUncheckedUpdateManyInput>;
    where?: Prisma.app_userWhereInput;
    limit?: number;
    include?: Prisma.app_userIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type app_userUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
    where: Prisma.app_userWhereUniqueInput;
    create: Prisma.XOR<Prisma.app_userCreateInput, Prisma.app_userUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.app_userUpdateInput, Prisma.app_userUncheckedUpdateInput>;
};
export type app_userDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
    where: Prisma.app_userWhereUniqueInput;
};
export type app_userDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.app_userWhereInput;
    limit?: number;
};
export type app_user$audit_logArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type app_user$journal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    where?: Prisma.journal_entryWhereInput;
    orderBy?: Prisma.journal_entryOrderByWithRelationInput | Prisma.journal_entryOrderByWithRelationInput[];
    cursor?: Prisma.journal_entryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Journal_entryScalarFieldEnum | Prisma.Journal_entryScalarFieldEnum[];
};
export type app_user$user_roleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
    where?: Prisma.user_roleWhereInput;
    orderBy?: Prisma.user_roleOrderByWithRelationInput | Prisma.user_roleOrderByWithRelationInput[];
    cursor?: Prisma.user_roleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_roleScalarFieldEnum | Prisma.User_roleScalarFieldEnum[];
};
export type app_user$user_sessionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
    where?: Prisma.user_sessionWhereInput;
    orderBy?: Prisma.user_sessionOrderByWithRelationInput | Prisma.user_sessionOrderByWithRelationInput[];
    cursor?: Prisma.user_sessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.User_sessionScalarFieldEnum | Prisma.User_sessionScalarFieldEnum[];
};
export type app_userDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.app_userSelect<ExtArgs> | null;
    omit?: Prisma.app_userOmit<ExtArgs> | null;
    include?: Prisma.app_userInclude<ExtArgs> | null;
};
