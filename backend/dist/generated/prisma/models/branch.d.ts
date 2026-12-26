import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type branchModel = runtime.Types.Result.DefaultSelection<Prisma.$branchPayload>;
export type AggregateBranch = {
    _count: BranchCountAggregateOutputType | null;
    _avg: BranchAvgAggregateOutputType | null;
    _sum: BranchSumAggregateOutputType | null;
    _min: BranchMinAggregateOutputType | null;
    _max: BranchMaxAggregateOutputType | null;
};
export type BranchAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
};
export type BranchSumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
};
export type BranchMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    code: string | null;
    name: string | null;
};
export type BranchMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    code: string | null;
    name: string | null;
};
export type BranchCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    code: number;
    name: number;
    _all: number;
};
export type BranchAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type BranchSumAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type BranchMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    code?: true;
    name?: true;
};
export type BranchMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    code?: true;
    name?: true;
};
export type BranchCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    code?: true;
    name?: true;
    _all?: true;
};
export type BranchAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.branchWhereInput;
    orderBy?: Prisma.branchOrderByWithRelationInput | Prisma.branchOrderByWithRelationInput[];
    cursor?: Prisma.branchWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BranchCountAggregateInputType;
    _avg?: BranchAvgAggregateInputType;
    _sum?: BranchSumAggregateInputType;
    _min?: BranchMinAggregateInputType;
    _max?: BranchMaxAggregateInputType;
};
export type GetBranchAggregateType<T extends BranchAggregateArgs> = {
    [P in keyof T & keyof AggregateBranch]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBranch[P]> : Prisma.GetScalarType<T[P], AggregateBranch[P]>;
};
export type branchGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.branchWhereInput;
    orderBy?: Prisma.branchOrderByWithAggregationInput | Prisma.branchOrderByWithAggregationInput[];
    by: Prisma.BranchScalarFieldEnum[] | Prisma.BranchScalarFieldEnum;
    having?: Prisma.branchScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BranchCountAggregateInputType | true;
    _avg?: BranchAvgAggregateInputType;
    _sum?: BranchSumAggregateInputType;
    _min?: BranchMinAggregateInputType;
    _max?: BranchMaxAggregateInputType;
};
export type BranchGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    code: string;
    name: string;
    _count: BranchCountAggregateOutputType | null;
    _avg: BranchAvgAggregateOutputType | null;
    _sum: BranchSumAggregateOutputType | null;
    _min: BranchMinAggregateOutputType | null;
    _max: BranchMaxAggregateOutputType | null;
};
export type GetBranchGroupByPayload<T extends branchGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BranchGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BranchGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BranchGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BranchGroupByOutputType[P]>;
}>>;
export type branchWhereInput = {
    AND?: Prisma.branchWhereInput | Prisma.branchWhereInput[];
    OR?: Prisma.branchWhereInput[];
    NOT?: Prisma.branchWhereInput | Prisma.branchWhereInput[];
    id?: Prisma.BigIntFilter<"branch"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"branch"> | bigint | number;
    code?: Prisma.StringFilter<"branch"> | string;
    name?: Prisma.StringFilter<"branch"> | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    journal_entry?: Prisma.Journal_entryListRelationFilter;
    user_role?: Prisma.User_roleListRelationFilter;
};
export type branchOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    tenant?: Prisma.tenantOrderByWithRelationInput;
    journal_entry?: Prisma.journal_entryOrderByRelationAggregateInput;
    user_role?: Prisma.user_roleOrderByRelationAggregateInput;
};
export type branchWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    tenant_id_code?: Prisma.branchTenant_idCodeCompoundUniqueInput;
    tenant_id_id?: Prisma.branchTenant_idIdCompoundUniqueInput;
    AND?: Prisma.branchWhereInput | Prisma.branchWhereInput[];
    OR?: Prisma.branchWhereInput[];
    NOT?: Prisma.branchWhereInput | Prisma.branchWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"branch"> | bigint | number;
    code?: Prisma.StringFilter<"branch"> | string;
    name?: Prisma.StringFilter<"branch"> | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    journal_entry?: Prisma.Journal_entryListRelationFilter;
    user_role?: Prisma.User_roleListRelationFilter;
}, "id" | "tenant_id_code" | "tenant_id_id">;
export type branchOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.branchCountOrderByAggregateInput;
    _avg?: Prisma.branchAvgOrderByAggregateInput;
    _max?: Prisma.branchMaxOrderByAggregateInput;
    _min?: Prisma.branchMinOrderByAggregateInput;
    _sum?: Prisma.branchSumOrderByAggregateInput;
};
export type branchScalarWhereWithAggregatesInput = {
    AND?: Prisma.branchScalarWhereWithAggregatesInput | Prisma.branchScalarWhereWithAggregatesInput[];
    OR?: Prisma.branchScalarWhereWithAggregatesInput[];
    NOT?: Prisma.branchScalarWhereWithAggregatesInput | Prisma.branchScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"branch"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"branch"> | bigint | number;
    code?: Prisma.StringWithAggregatesFilter<"branch"> | string;
    name?: Prisma.StringWithAggregatesFilter<"branch"> | string;
};
export type branchCreateInput = {
    id?: bigint | number;
    code: string;
    name: string;
    tenant: Prisma.tenantCreateNestedOneWithoutBranchInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutBranchInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutBranchInput;
};
export type branchUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    code: string;
    name: string;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutBranchInput;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutBranchInput;
};
export type branchUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutBranchNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutBranchNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutBranchNestedInput;
};
export type branchUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutBranchNestedInput;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutBranchNestedInput;
};
export type branchCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    code: string;
    name: string;
};
export type branchUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type branchUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type branchTenant_idCodeCompoundUniqueInput = {
    tenant_id: bigint | number;
    code: string;
};
export type branchTenant_idIdCompoundUniqueInput = {
    tenant_id: bigint | number;
    id: bigint | number;
};
export type branchCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type branchAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type branchMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type branchMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type branchSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type BranchScalarRelationFilter = {
    is?: Prisma.branchWhereInput;
    isNot?: Prisma.branchWhereInput;
};
export type BranchListRelationFilter = {
    every?: Prisma.branchWhereInput;
    some?: Prisma.branchWhereInput;
    none?: Prisma.branchWhereInput;
};
export type branchOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BranchNullableScalarRelationFilter = {
    is?: Prisma.branchWhereInput | null;
    isNot?: Prisma.branchWhereInput | null;
};
export type branchCreateNestedOneWithoutJournal_entryInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutJournal_entryInput, Prisma.branchUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutJournal_entryInput;
    connect?: Prisma.branchWhereUniqueInput;
};
export type branchUpdateOneRequiredWithoutJournal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutJournal_entryInput, Prisma.branchUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutJournal_entryInput;
    upsert?: Prisma.branchUpsertWithoutJournal_entryInput;
    connect?: Prisma.branchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.branchUpdateToOneWithWhereWithoutJournal_entryInput, Prisma.branchUpdateWithoutJournal_entryInput>, Prisma.branchUncheckedUpdateWithoutJournal_entryInput>;
};
export type branchCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutTenantInput, Prisma.branchUncheckedCreateWithoutTenantInput> | Prisma.branchCreateWithoutTenantInput[] | Prisma.branchUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutTenantInput | Prisma.branchCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.branchCreateManyTenantInputEnvelope;
    connect?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
};
export type branchUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutTenantInput, Prisma.branchUncheckedCreateWithoutTenantInput> | Prisma.branchCreateWithoutTenantInput[] | Prisma.branchUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutTenantInput | Prisma.branchCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.branchCreateManyTenantInputEnvelope;
    connect?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
};
export type branchUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutTenantInput, Prisma.branchUncheckedCreateWithoutTenantInput> | Prisma.branchCreateWithoutTenantInput[] | Prisma.branchUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutTenantInput | Prisma.branchCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.branchUpsertWithWhereUniqueWithoutTenantInput | Prisma.branchUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.branchCreateManyTenantInputEnvelope;
    set?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    disconnect?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    delete?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    connect?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    update?: Prisma.branchUpdateWithWhereUniqueWithoutTenantInput | Prisma.branchUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.branchUpdateManyWithWhereWithoutTenantInput | Prisma.branchUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.branchScalarWhereInput | Prisma.branchScalarWhereInput[];
};
export type branchUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutTenantInput, Prisma.branchUncheckedCreateWithoutTenantInput> | Prisma.branchCreateWithoutTenantInput[] | Prisma.branchUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutTenantInput | Prisma.branchCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.branchUpsertWithWhereUniqueWithoutTenantInput | Prisma.branchUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.branchCreateManyTenantInputEnvelope;
    set?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    disconnect?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    delete?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    connect?: Prisma.branchWhereUniqueInput | Prisma.branchWhereUniqueInput[];
    update?: Prisma.branchUpdateWithWhereUniqueWithoutTenantInput | Prisma.branchUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.branchUpdateManyWithWhereWithoutTenantInput | Prisma.branchUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.branchScalarWhereInput | Prisma.branchScalarWhereInput[];
};
export type branchCreateNestedOneWithoutUser_roleInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutUser_roleInput, Prisma.branchUncheckedCreateWithoutUser_roleInput>;
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutUser_roleInput;
    connect?: Prisma.branchWhereUniqueInput;
};
export type branchUpdateOneWithoutUser_roleNestedInput = {
    create?: Prisma.XOR<Prisma.branchCreateWithoutUser_roleInput, Prisma.branchUncheckedCreateWithoutUser_roleInput>;
    connectOrCreate?: Prisma.branchCreateOrConnectWithoutUser_roleInput;
    upsert?: Prisma.branchUpsertWithoutUser_roleInput;
    disconnect?: Prisma.branchWhereInput | boolean;
    delete?: Prisma.branchWhereInput | boolean;
    connect?: Prisma.branchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.branchUpdateToOneWithWhereWithoutUser_roleInput, Prisma.branchUpdateWithoutUser_roleInput>, Prisma.branchUncheckedUpdateWithoutUser_roleInput>;
};
export type branchCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    code: string;
    name: string;
    tenant: Prisma.tenantCreateNestedOneWithoutBranchInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutBranchInput;
};
export type branchUncheckedCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    code: string;
    name: string;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutBranchInput;
};
export type branchCreateOrConnectWithoutJournal_entryInput = {
    where: Prisma.branchWhereUniqueInput;
    create: Prisma.XOR<Prisma.branchCreateWithoutJournal_entryInput, Prisma.branchUncheckedCreateWithoutJournal_entryInput>;
};
export type branchUpsertWithoutJournal_entryInput = {
    update: Prisma.XOR<Prisma.branchUpdateWithoutJournal_entryInput, Prisma.branchUncheckedUpdateWithoutJournal_entryInput>;
    create: Prisma.XOR<Prisma.branchCreateWithoutJournal_entryInput, Prisma.branchUncheckedCreateWithoutJournal_entryInput>;
    where?: Prisma.branchWhereInput;
};
export type branchUpdateToOneWithWhereWithoutJournal_entryInput = {
    where?: Prisma.branchWhereInput;
    data: Prisma.XOR<Prisma.branchUpdateWithoutJournal_entryInput, Prisma.branchUncheckedUpdateWithoutJournal_entryInput>;
};
export type branchUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutBranchNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutBranchNestedInput;
};
export type branchUncheckedUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutBranchNestedInput;
};
export type branchCreateWithoutTenantInput = {
    id?: bigint | number;
    code: string;
    name: string;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutBranchInput;
    user_role?: Prisma.user_roleCreateNestedManyWithoutBranchInput;
};
export type branchUncheckedCreateWithoutTenantInput = {
    id?: bigint | number;
    code: string;
    name: string;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutBranchInput;
    user_role?: Prisma.user_roleUncheckedCreateNestedManyWithoutBranchInput;
};
export type branchCreateOrConnectWithoutTenantInput = {
    where: Prisma.branchWhereUniqueInput;
    create: Prisma.XOR<Prisma.branchCreateWithoutTenantInput, Prisma.branchUncheckedCreateWithoutTenantInput>;
};
export type branchCreateManyTenantInputEnvelope = {
    data: Prisma.branchCreateManyTenantInput | Prisma.branchCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type branchUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.branchWhereUniqueInput;
    update: Prisma.XOR<Prisma.branchUpdateWithoutTenantInput, Prisma.branchUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.branchCreateWithoutTenantInput, Prisma.branchUncheckedCreateWithoutTenantInput>;
};
export type branchUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.branchWhereUniqueInput;
    data: Prisma.XOR<Prisma.branchUpdateWithoutTenantInput, Prisma.branchUncheckedUpdateWithoutTenantInput>;
};
export type branchUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.branchScalarWhereInput;
    data: Prisma.XOR<Prisma.branchUpdateManyMutationInput, Prisma.branchUncheckedUpdateManyWithoutTenantInput>;
};
export type branchScalarWhereInput = {
    AND?: Prisma.branchScalarWhereInput | Prisma.branchScalarWhereInput[];
    OR?: Prisma.branchScalarWhereInput[];
    NOT?: Prisma.branchScalarWhereInput | Prisma.branchScalarWhereInput[];
    id?: Prisma.BigIntFilter<"branch"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"branch"> | bigint | number;
    code?: Prisma.StringFilter<"branch"> | string;
    name?: Prisma.StringFilter<"branch"> | string;
};
export type branchCreateWithoutUser_roleInput = {
    id?: bigint | number;
    code: string;
    name: string;
    tenant: Prisma.tenantCreateNestedOneWithoutBranchInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutBranchInput;
};
export type branchUncheckedCreateWithoutUser_roleInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    code: string;
    name: string;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutBranchInput;
};
export type branchCreateOrConnectWithoutUser_roleInput = {
    where: Prisma.branchWhereUniqueInput;
    create: Prisma.XOR<Prisma.branchCreateWithoutUser_roleInput, Prisma.branchUncheckedCreateWithoutUser_roleInput>;
};
export type branchUpsertWithoutUser_roleInput = {
    update: Prisma.XOR<Prisma.branchUpdateWithoutUser_roleInput, Prisma.branchUncheckedUpdateWithoutUser_roleInput>;
    create: Prisma.XOR<Prisma.branchCreateWithoutUser_roleInput, Prisma.branchUncheckedCreateWithoutUser_roleInput>;
    where?: Prisma.branchWhereInput;
};
export type branchUpdateToOneWithWhereWithoutUser_roleInput = {
    where?: Prisma.branchWhereInput;
    data: Prisma.XOR<Prisma.branchUpdateWithoutUser_roleInput, Prisma.branchUncheckedUpdateWithoutUser_roleInput>;
};
export type branchUpdateWithoutUser_roleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutBranchNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutBranchNestedInput;
};
export type branchUncheckedUpdateWithoutUser_roleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutBranchNestedInput;
};
export type branchCreateManyTenantInput = {
    id?: bigint | number;
    code: string;
    name: string;
};
export type branchUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutBranchNestedInput;
    user_role?: Prisma.user_roleUpdateManyWithoutBranchNestedInput;
};
export type branchUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutBranchNestedInput;
    user_role?: Prisma.user_roleUncheckedUpdateManyWithoutBranchNestedInput;
};
export type branchUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BranchCountOutputType = {
    journal_entry: number;
    user_role: number;
};
export type BranchCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    journal_entry?: boolean | BranchCountOutputTypeCountJournal_entryArgs;
    user_role?: boolean | BranchCountOutputTypeCountUser_roleArgs;
};
export type BranchCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchCountOutputTypeSelect<ExtArgs> | null;
};
export type BranchCountOutputTypeCountJournal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_entryWhereInput;
};
export type BranchCountOutputTypeCountUser_roleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_roleWhereInput;
};
export type branchSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.branch$journal_entryArgs<ExtArgs>;
    user_role?: boolean | Prisma.branch$user_roleArgs<ExtArgs>;
    _count?: boolean | Prisma.BranchCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branch"]>;
export type branchSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branch"]>;
export type branchSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branch"]>;
export type branchSelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
};
export type branchOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "code" | "name", ExtArgs["result"]["branch"]>;
export type branchInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.branch$journal_entryArgs<ExtArgs>;
    user_role?: boolean | Prisma.branch$user_roleArgs<ExtArgs>;
    _count?: boolean | Prisma.BranchCountOutputTypeDefaultArgs<ExtArgs>;
};
export type branchIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type branchIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type $branchPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "branch";
    objects: {
        tenant: Prisma.$tenantPayload<ExtArgs>;
        journal_entry: Prisma.$journal_entryPayload<ExtArgs>[];
        user_role: Prisma.$user_rolePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        code: string;
        name: string;
    }, ExtArgs["result"]["branch"]>;
    composites: {};
};
export type branchGetPayload<S extends boolean | null | undefined | branchDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$branchPayload, S>;
export type branchCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<branchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BranchCountAggregateInputType | true;
};
export interface branchDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['branch'];
        meta: {
            name: 'branch';
        };
    };
    findUnique<T extends branchFindUniqueArgs>(args: Prisma.SelectSubset<T, branchFindUniqueArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends branchFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, branchFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends branchFindFirstArgs>(args?: Prisma.SelectSubset<T, branchFindFirstArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends branchFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, branchFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends branchFindManyArgs>(args?: Prisma.SelectSubset<T, branchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends branchCreateArgs>(args: Prisma.SelectSubset<T, branchCreateArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends branchCreateManyArgs>(args?: Prisma.SelectSubset<T, branchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends branchCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, branchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends branchDeleteArgs>(args: Prisma.SelectSubset<T, branchDeleteArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends branchUpdateArgs>(args: Prisma.SelectSubset<T, branchUpdateArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends branchDeleteManyArgs>(args?: Prisma.SelectSubset<T, branchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends branchUpdateManyArgs>(args: Prisma.SelectSubset<T, branchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends branchUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, branchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends branchUpsertArgs>(args: Prisma.SelectSubset<T, branchUpsertArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends branchCountArgs>(args?: Prisma.Subset<T, branchCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BranchCountAggregateOutputType> : number>;
    aggregate<T extends BranchAggregateArgs>(args: Prisma.Subset<T, BranchAggregateArgs>): Prisma.PrismaPromise<GetBranchAggregateType<T>>;
    groupBy<T extends branchGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: branchGroupByArgs['orderBy'];
    } : {
        orderBy?: branchGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, branchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBranchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: branchFieldRefs;
}
export interface Prisma__branchClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.tenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenantDefaultArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    journal_entry<T extends Prisma.branch$journal_entryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.branch$journal_entryArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    user_role<T extends Prisma.branch$user_roleArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.branch$user_roleArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface branchFieldRefs {
    readonly id: Prisma.FieldRef<"branch", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"branch", 'BigInt'>;
    readonly code: Prisma.FieldRef<"branch", 'String'>;
    readonly name: Prisma.FieldRef<"branch", 'String'>;
}
export type branchFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    where: Prisma.branchWhereUniqueInput;
};
export type branchFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    where: Prisma.branchWhereUniqueInput;
};
export type branchFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type branchFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type branchFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type branchCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.branchCreateInput, Prisma.branchUncheckedCreateInput>;
};
export type branchCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.branchCreateManyInput | Prisma.branchCreateManyInput[];
    skipDuplicates?: boolean;
};
export type branchCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    data: Prisma.branchCreateManyInput | Prisma.branchCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.branchIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type branchUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.branchUpdateInput, Prisma.branchUncheckedUpdateInput>;
    where: Prisma.branchWhereUniqueInput;
};
export type branchUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.branchUpdateManyMutationInput, Prisma.branchUncheckedUpdateManyInput>;
    where?: Prisma.branchWhereInput;
    limit?: number;
};
export type branchUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.branchUpdateManyMutationInput, Prisma.branchUncheckedUpdateManyInput>;
    where?: Prisma.branchWhereInput;
    limit?: number;
    include?: Prisma.branchIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type branchUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    where: Prisma.branchWhereUniqueInput;
    create: Prisma.XOR<Prisma.branchCreateInput, Prisma.branchUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.branchUpdateInput, Prisma.branchUncheckedUpdateInput>;
};
export type branchDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    where: Prisma.branchWhereUniqueInput;
};
export type branchDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.branchWhereInput;
    limit?: number;
};
export type branch$journal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type branch$user_roleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type branchDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
};
