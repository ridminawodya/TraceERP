import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type user_roleModel = runtime.Types.Result.DefaultSelection<Prisma.$user_rolePayload>;
export type AggregateUser_role = {
    _count: User_roleCountAggregateOutputType | null;
    _avg: User_roleAvgAggregateOutputType | null;
    _sum: User_roleSumAggregateOutputType | null;
    _min: User_roleMinAggregateOutputType | null;
    _max: User_roleMaxAggregateOutputType | null;
};
export type User_roleAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
    user_id: number | null;
    role_id: number | null;
    branch_id: number | null;
    approval_limit: runtime.Decimal | null;
};
export type User_roleSumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    user_id: bigint | null;
    role_id: bigint | null;
    branch_id: bigint | null;
    approval_limit: runtime.Decimal | null;
};
export type User_roleMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    user_id: bigint | null;
    role_id: bigint | null;
    branch_id: bigint | null;
    approval_limit: runtime.Decimal | null;
};
export type User_roleMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    user_id: bigint | null;
    role_id: bigint | null;
    branch_id: bigint | null;
    approval_limit: runtime.Decimal | null;
};
export type User_roleCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    user_id: number;
    role_id: number;
    branch_id: number;
    approval_limit: number;
    _all: number;
};
export type User_roleAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
    user_id?: true;
    role_id?: true;
    branch_id?: true;
    approval_limit?: true;
};
export type User_roleSumAggregateInputType = {
    id?: true;
    tenant_id?: true;
    user_id?: true;
    role_id?: true;
    branch_id?: true;
    approval_limit?: true;
};
export type User_roleMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    user_id?: true;
    role_id?: true;
    branch_id?: true;
    approval_limit?: true;
};
export type User_roleMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    user_id?: true;
    role_id?: true;
    branch_id?: true;
    approval_limit?: true;
};
export type User_roleCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    user_id?: true;
    role_id?: true;
    branch_id?: true;
    approval_limit?: true;
    _all?: true;
};
export type User_roleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_roleWhereInput;
    orderBy?: Prisma.user_roleOrderByWithRelationInput | Prisma.user_roleOrderByWithRelationInput[];
    cursor?: Prisma.user_roleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | User_roleCountAggregateInputType;
    _avg?: User_roleAvgAggregateInputType;
    _sum?: User_roleSumAggregateInputType;
    _min?: User_roleMinAggregateInputType;
    _max?: User_roleMaxAggregateInputType;
};
export type GetUser_roleAggregateType<T extends User_roleAggregateArgs> = {
    [P in keyof T & keyof AggregateUser_role]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser_role[P]> : Prisma.GetScalarType<T[P], AggregateUser_role[P]>;
};
export type user_roleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_roleWhereInput;
    orderBy?: Prisma.user_roleOrderByWithAggregationInput | Prisma.user_roleOrderByWithAggregationInput[];
    by: Prisma.User_roleScalarFieldEnum[] | Prisma.User_roleScalarFieldEnum;
    having?: Prisma.user_roleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: User_roleCountAggregateInputType | true;
    _avg?: User_roleAvgAggregateInputType;
    _sum?: User_roleSumAggregateInputType;
    _min?: User_roleMinAggregateInputType;
    _max?: User_roleMaxAggregateInputType;
};
export type User_roleGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    user_id: bigint;
    role_id: bigint;
    branch_id: bigint | null;
    approval_limit: runtime.Decimal | null;
    _count: User_roleCountAggregateOutputType | null;
    _avg: User_roleAvgAggregateOutputType | null;
    _sum: User_roleSumAggregateOutputType | null;
    _min: User_roleMinAggregateOutputType | null;
    _max: User_roleMaxAggregateOutputType | null;
};
export type GetUser_roleGroupByPayload<T extends user_roleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<User_roleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof User_roleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], User_roleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], User_roleGroupByOutputType[P]>;
}>>;
export type user_roleWhereInput = {
    AND?: Prisma.user_roleWhereInput | Prisma.user_roleWhereInput[];
    OR?: Prisma.user_roleWhereInput[];
    NOT?: Prisma.user_roleWhereInput | Prisma.user_roleWhereInput[];
    id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    user_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    role_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    branch_id?: Prisma.BigIntNullableFilter<"user_role"> | bigint | number | null;
    approval_limit?: Prisma.DecimalNullableFilter<"user_role"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.XOR<Prisma.BranchNullableScalarRelationFilter, Prisma.branchWhereInput> | null;
    role?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.roleWhereInput>;
    app_user?: Prisma.XOR<Prisma.App_userScalarRelationFilter, Prisma.app_userWhereInput>;
};
export type user_roleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    approval_limit?: Prisma.SortOrderInput | Prisma.SortOrder;
    branch?: Prisma.branchOrderByWithRelationInput;
    role?: Prisma.roleOrderByWithRelationInput;
    app_user?: Prisma.app_userOrderByWithRelationInput;
};
export type user_roleWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.user_roleWhereInput | Prisma.user_roleWhereInput[];
    OR?: Prisma.user_roleWhereInput[];
    NOT?: Prisma.user_roleWhereInput | Prisma.user_roleWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    user_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    role_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    branch_id?: Prisma.BigIntNullableFilter<"user_role"> | bigint | number | null;
    approval_limit?: Prisma.DecimalNullableFilter<"user_role"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.XOR<Prisma.BranchNullableScalarRelationFilter, Prisma.branchWhereInput> | null;
    role?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.roleWhereInput>;
    app_user?: Prisma.XOR<Prisma.App_userScalarRelationFilter, Prisma.app_userWhereInput>;
}, "id">;
export type user_roleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    approval_limit?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.user_roleCountOrderByAggregateInput;
    _avg?: Prisma.user_roleAvgOrderByAggregateInput;
    _max?: Prisma.user_roleMaxOrderByAggregateInput;
    _min?: Prisma.user_roleMinOrderByAggregateInput;
    _sum?: Prisma.user_roleSumOrderByAggregateInput;
};
export type user_roleScalarWhereWithAggregatesInput = {
    AND?: Prisma.user_roleScalarWhereWithAggregatesInput | Prisma.user_roleScalarWhereWithAggregatesInput[];
    OR?: Prisma.user_roleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.user_roleScalarWhereWithAggregatesInput | Prisma.user_roleScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"user_role"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"user_role"> | bigint | number;
    user_id?: Prisma.BigIntWithAggregatesFilter<"user_role"> | bigint | number;
    role_id?: Prisma.BigIntWithAggregatesFilter<"user_role"> | bigint | number;
    branch_id?: Prisma.BigIntNullableWithAggregatesFilter<"user_role"> | bigint | number | null;
    approval_limit?: Prisma.DecimalNullableWithAggregatesFilter<"user_role"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateInput = {
    id?: bigint | number;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.branchCreateNestedOneWithoutUser_roleInput;
    role: Prisma.roleCreateNestedOneWithoutUser_roleInput;
    app_user: Prisma.app_userCreateNestedOneWithoutUser_roleInput;
};
export type user_roleUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    user_id: bigint | number;
    role_id: bigint | number;
    branch_id?: bigint | number | null;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.branchUpdateOneWithoutUser_roleNestedInput;
    role?: Prisma.roleUpdateOneRequiredWithoutUser_roleNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutUser_roleNestedInput;
};
export type user_roleUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    role_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    user_id: bigint | number;
    role_id: bigint | number;
    branch_id?: bigint | number | null;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    role_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type User_roleListRelationFilter = {
    every?: Prisma.user_roleWhereInput;
    some?: Prisma.user_roleWhereInput;
    none?: Prisma.user_roleWhereInput;
};
export type user_roleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type user_roleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    approval_limit?: Prisma.SortOrder;
};
export type user_roleAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    approval_limit?: Prisma.SortOrder;
};
export type user_roleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    approval_limit?: Prisma.SortOrder;
};
export type user_roleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    approval_limit?: Prisma.SortOrder;
};
export type user_roleSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    approval_limit?: Prisma.SortOrder;
};
export type user_roleCreateNestedManyWithoutApp_userInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutApp_userInput, Prisma.user_roleUncheckedCreateWithoutApp_userInput> | Prisma.user_roleCreateWithoutApp_userInput[] | Prisma.user_roleUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutApp_userInput | Prisma.user_roleCreateOrConnectWithoutApp_userInput[];
    createMany?: Prisma.user_roleCreateManyApp_userInputEnvelope;
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
};
export type user_roleUncheckedCreateNestedManyWithoutApp_userInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutApp_userInput, Prisma.user_roleUncheckedCreateWithoutApp_userInput> | Prisma.user_roleCreateWithoutApp_userInput[] | Prisma.user_roleUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutApp_userInput | Prisma.user_roleCreateOrConnectWithoutApp_userInput[];
    createMany?: Prisma.user_roleCreateManyApp_userInputEnvelope;
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
};
export type user_roleUpdateManyWithoutApp_userNestedInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutApp_userInput, Prisma.user_roleUncheckedCreateWithoutApp_userInput> | Prisma.user_roleCreateWithoutApp_userInput[] | Prisma.user_roleUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutApp_userInput | Prisma.user_roleCreateOrConnectWithoutApp_userInput[];
    upsert?: Prisma.user_roleUpsertWithWhereUniqueWithoutApp_userInput | Prisma.user_roleUpsertWithWhereUniqueWithoutApp_userInput[];
    createMany?: Prisma.user_roleCreateManyApp_userInputEnvelope;
    set?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    disconnect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    delete?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    update?: Prisma.user_roleUpdateWithWhereUniqueWithoutApp_userInput | Prisma.user_roleUpdateWithWhereUniqueWithoutApp_userInput[];
    updateMany?: Prisma.user_roleUpdateManyWithWhereWithoutApp_userInput | Prisma.user_roleUpdateManyWithWhereWithoutApp_userInput[];
    deleteMany?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
};
export type user_roleUncheckedUpdateManyWithoutApp_userNestedInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutApp_userInput, Prisma.user_roleUncheckedCreateWithoutApp_userInput> | Prisma.user_roleCreateWithoutApp_userInput[] | Prisma.user_roleUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutApp_userInput | Prisma.user_roleCreateOrConnectWithoutApp_userInput[];
    upsert?: Prisma.user_roleUpsertWithWhereUniqueWithoutApp_userInput | Prisma.user_roleUpsertWithWhereUniqueWithoutApp_userInput[];
    createMany?: Prisma.user_roleCreateManyApp_userInputEnvelope;
    set?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    disconnect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    delete?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    update?: Prisma.user_roleUpdateWithWhereUniqueWithoutApp_userInput | Prisma.user_roleUpdateWithWhereUniqueWithoutApp_userInput[];
    updateMany?: Prisma.user_roleUpdateManyWithWhereWithoutApp_userInput | Prisma.user_roleUpdateManyWithWhereWithoutApp_userInput[];
    deleteMany?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
};
export type user_roleCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutBranchInput, Prisma.user_roleUncheckedCreateWithoutBranchInput> | Prisma.user_roleCreateWithoutBranchInput[] | Prisma.user_roleUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutBranchInput | Prisma.user_roleCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.user_roleCreateManyBranchInputEnvelope;
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
};
export type user_roleUncheckedCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutBranchInput, Prisma.user_roleUncheckedCreateWithoutBranchInput> | Prisma.user_roleCreateWithoutBranchInput[] | Prisma.user_roleUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutBranchInput | Prisma.user_roleCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.user_roleCreateManyBranchInputEnvelope;
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
};
export type user_roleUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutBranchInput, Prisma.user_roleUncheckedCreateWithoutBranchInput> | Prisma.user_roleCreateWithoutBranchInput[] | Prisma.user_roleUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutBranchInput | Prisma.user_roleCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.user_roleUpsertWithWhereUniqueWithoutBranchInput | Prisma.user_roleUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.user_roleCreateManyBranchInputEnvelope;
    set?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    disconnect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    delete?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    update?: Prisma.user_roleUpdateWithWhereUniqueWithoutBranchInput | Prisma.user_roleUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.user_roleUpdateManyWithWhereWithoutBranchInput | Prisma.user_roleUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
};
export type user_roleUncheckedUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutBranchInput, Prisma.user_roleUncheckedCreateWithoutBranchInput> | Prisma.user_roleCreateWithoutBranchInput[] | Prisma.user_roleUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutBranchInput | Prisma.user_roleCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.user_roleUpsertWithWhereUniqueWithoutBranchInput | Prisma.user_roleUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.user_roleCreateManyBranchInputEnvelope;
    set?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    disconnect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    delete?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    update?: Prisma.user_roleUpdateWithWhereUniqueWithoutBranchInput | Prisma.user_roleUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.user_roleUpdateManyWithWhereWithoutBranchInput | Prisma.user_roleUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
};
export type user_roleCreateNestedManyWithoutRoleInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutRoleInput, Prisma.user_roleUncheckedCreateWithoutRoleInput> | Prisma.user_roleCreateWithoutRoleInput[] | Prisma.user_roleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutRoleInput | Prisma.user_roleCreateOrConnectWithoutRoleInput[];
    createMany?: Prisma.user_roleCreateManyRoleInputEnvelope;
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
};
export type user_roleUncheckedCreateNestedManyWithoutRoleInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutRoleInput, Prisma.user_roleUncheckedCreateWithoutRoleInput> | Prisma.user_roleCreateWithoutRoleInput[] | Prisma.user_roleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutRoleInput | Prisma.user_roleCreateOrConnectWithoutRoleInput[];
    createMany?: Prisma.user_roleCreateManyRoleInputEnvelope;
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
};
export type user_roleUpdateManyWithoutRoleNestedInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutRoleInput, Prisma.user_roleUncheckedCreateWithoutRoleInput> | Prisma.user_roleCreateWithoutRoleInput[] | Prisma.user_roleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutRoleInput | Prisma.user_roleCreateOrConnectWithoutRoleInput[];
    upsert?: Prisma.user_roleUpsertWithWhereUniqueWithoutRoleInput | Prisma.user_roleUpsertWithWhereUniqueWithoutRoleInput[];
    createMany?: Prisma.user_roleCreateManyRoleInputEnvelope;
    set?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    disconnect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    delete?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    update?: Prisma.user_roleUpdateWithWhereUniqueWithoutRoleInput | Prisma.user_roleUpdateWithWhereUniqueWithoutRoleInput[];
    updateMany?: Prisma.user_roleUpdateManyWithWhereWithoutRoleInput | Prisma.user_roleUpdateManyWithWhereWithoutRoleInput[];
    deleteMany?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
};
export type user_roleUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: Prisma.XOR<Prisma.user_roleCreateWithoutRoleInput, Prisma.user_roleUncheckedCreateWithoutRoleInput> | Prisma.user_roleCreateWithoutRoleInput[] | Prisma.user_roleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.user_roleCreateOrConnectWithoutRoleInput | Prisma.user_roleCreateOrConnectWithoutRoleInput[];
    upsert?: Prisma.user_roleUpsertWithWhereUniqueWithoutRoleInput | Prisma.user_roleUpsertWithWhereUniqueWithoutRoleInput[];
    createMany?: Prisma.user_roleCreateManyRoleInputEnvelope;
    set?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    disconnect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    delete?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    connect?: Prisma.user_roleWhereUniqueInput | Prisma.user_roleWhereUniqueInput[];
    update?: Prisma.user_roleUpdateWithWhereUniqueWithoutRoleInput | Prisma.user_roleUpdateWithWhereUniqueWithoutRoleInput[];
    updateMany?: Prisma.user_roleUpdateManyWithWhereWithoutRoleInput | Prisma.user_roleUpdateManyWithWhereWithoutRoleInput[];
    deleteMany?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type user_roleCreateWithoutApp_userInput = {
    id?: bigint | number;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.branchCreateNestedOneWithoutUser_roleInput;
    role: Prisma.roleCreateNestedOneWithoutUser_roleInput;
};
export type user_roleUncheckedCreateWithoutApp_userInput = {
    id?: bigint | number;
    role_id: bigint | number;
    branch_id?: bigint | number | null;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateOrConnectWithoutApp_userInput = {
    where: Prisma.user_roleWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_roleCreateWithoutApp_userInput, Prisma.user_roleUncheckedCreateWithoutApp_userInput>;
};
export type user_roleCreateManyApp_userInputEnvelope = {
    data: Prisma.user_roleCreateManyApp_userInput | Prisma.user_roleCreateManyApp_userInput[];
    skipDuplicates?: boolean;
};
export type user_roleUpsertWithWhereUniqueWithoutApp_userInput = {
    where: Prisma.user_roleWhereUniqueInput;
    update: Prisma.XOR<Prisma.user_roleUpdateWithoutApp_userInput, Prisma.user_roleUncheckedUpdateWithoutApp_userInput>;
    create: Prisma.XOR<Prisma.user_roleCreateWithoutApp_userInput, Prisma.user_roleUncheckedCreateWithoutApp_userInput>;
};
export type user_roleUpdateWithWhereUniqueWithoutApp_userInput = {
    where: Prisma.user_roleWhereUniqueInput;
    data: Prisma.XOR<Prisma.user_roleUpdateWithoutApp_userInput, Prisma.user_roleUncheckedUpdateWithoutApp_userInput>;
};
export type user_roleUpdateManyWithWhereWithoutApp_userInput = {
    where: Prisma.user_roleScalarWhereInput;
    data: Prisma.XOR<Prisma.user_roleUpdateManyMutationInput, Prisma.user_roleUncheckedUpdateManyWithoutApp_userInput>;
};
export type user_roleScalarWhereInput = {
    AND?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
    OR?: Prisma.user_roleScalarWhereInput[];
    NOT?: Prisma.user_roleScalarWhereInput | Prisma.user_roleScalarWhereInput[];
    id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    user_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    role_id?: Prisma.BigIntFilter<"user_role"> | bigint | number;
    branch_id?: Prisma.BigIntNullableFilter<"user_role"> | bigint | number | null;
    approval_limit?: Prisma.DecimalNullableFilter<"user_role"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateWithoutBranchInput = {
    id?: bigint | number;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    role: Prisma.roleCreateNestedOneWithoutUser_roleInput;
    app_user: Prisma.app_userCreateNestedOneWithoutUser_roleInput;
};
export type user_roleUncheckedCreateWithoutBranchInput = {
    id?: bigint | number;
    user_id: bigint | number;
    role_id: bigint | number;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateOrConnectWithoutBranchInput = {
    where: Prisma.user_roleWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_roleCreateWithoutBranchInput, Prisma.user_roleUncheckedCreateWithoutBranchInput>;
};
export type user_roleCreateManyBranchInputEnvelope = {
    data: Prisma.user_roleCreateManyBranchInput | Prisma.user_roleCreateManyBranchInput[];
    skipDuplicates?: boolean;
};
export type user_roleUpsertWithWhereUniqueWithoutBranchInput = {
    where: Prisma.user_roleWhereUniqueInput;
    update: Prisma.XOR<Prisma.user_roleUpdateWithoutBranchInput, Prisma.user_roleUncheckedUpdateWithoutBranchInput>;
    create: Prisma.XOR<Prisma.user_roleCreateWithoutBranchInput, Prisma.user_roleUncheckedCreateWithoutBranchInput>;
};
export type user_roleUpdateWithWhereUniqueWithoutBranchInput = {
    where: Prisma.user_roleWhereUniqueInput;
    data: Prisma.XOR<Prisma.user_roleUpdateWithoutBranchInput, Prisma.user_roleUncheckedUpdateWithoutBranchInput>;
};
export type user_roleUpdateManyWithWhereWithoutBranchInput = {
    where: Prisma.user_roleScalarWhereInput;
    data: Prisma.XOR<Prisma.user_roleUpdateManyMutationInput, Prisma.user_roleUncheckedUpdateManyWithoutBranchInput>;
};
export type user_roleCreateWithoutRoleInput = {
    id?: bigint | number;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.branchCreateNestedOneWithoutUser_roleInput;
    app_user: Prisma.app_userCreateNestedOneWithoutUser_roleInput;
};
export type user_roleUncheckedCreateWithoutRoleInput = {
    id?: bigint | number;
    user_id: bigint | number;
    branch_id?: bigint | number | null;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateOrConnectWithoutRoleInput = {
    where: Prisma.user_roleWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_roleCreateWithoutRoleInput, Prisma.user_roleUncheckedCreateWithoutRoleInput>;
};
export type user_roleCreateManyRoleInputEnvelope = {
    data: Prisma.user_roleCreateManyRoleInput | Prisma.user_roleCreateManyRoleInput[];
    skipDuplicates?: boolean;
};
export type user_roleUpsertWithWhereUniqueWithoutRoleInput = {
    where: Prisma.user_roleWhereUniqueInput;
    update: Prisma.XOR<Prisma.user_roleUpdateWithoutRoleInput, Prisma.user_roleUncheckedUpdateWithoutRoleInput>;
    create: Prisma.XOR<Prisma.user_roleCreateWithoutRoleInput, Prisma.user_roleUncheckedCreateWithoutRoleInput>;
};
export type user_roleUpdateWithWhereUniqueWithoutRoleInput = {
    where: Prisma.user_roleWhereUniqueInput;
    data: Prisma.XOR<Prisma.user_roleUpdateWithoutRoleInput, Prisma.user_roleUncheckedUpdateWithoutRoleInput>;
};
export type user_roleUpdateManyWithWhereWithoutRoleInput = {
    where: Prisma.user_roleScalarWhereInput;
    data: Prisma.XOR<Prisma.user_roleUpdateManyMutationInput, Prisma.user_roleUncheckedUpdateManyWithoutRoleInput>;
};
export type user_roleCreateManyApp_userInput = {
    id?: bigint | number;
    role_id: bigint | number;
    branch_id?: bigint | number | null;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUpdateWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.branchUpdateOneWithoutUser_roleNestedInput;
    role?: Prisma.roleUpdateOneRequiredWithoutUser_roleNestedInput;
};
export type user_roleUncheckedUpdateWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    role_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUncheckedUpdateManyWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    role_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateManyBranchInput = {
    id?: bigint | number;
    user_id: bigint | number;
    role_id: bigint | number;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUpdateWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    role?: Prisma.roleUpdateOneRequiredWithoutUser_roleNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutUser_roleNestedInput;
};
export type user_roleUncheckedUpdateWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    role_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUncheckedUpdateManyWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    role_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleCreateManyRoleInput = {
    id?: bigint | number;
    user_id: bigint | number;
    branch_id?: bigint | number | null;
    approval_limit?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUpdateWithoutRoleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    branch?: Prisma.branchUpdateOneWithoutUser_roleNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutUser_roleNestedInput;
};
export type user_roleUncheckedUpdateWithoutRoleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleUncheckedUpdateManyWithoutRoleInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    approval_limit?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type user_roleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    user_id?: boolean;
    role_id?: boolean;
    branch_id?: boolean;
    approval_limit?: boolean;
    branch?: boolean | Prisma.user_role$branchArgs<ExtArgs>;
    role?: boolean | Prisma.roleDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_role"]>;
export type user_roleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    user_id?: boolean;
    role_id?: boolean;
    branch_id?: boolean;
    approval_limit?: boolean;
    branch?: boolean | Prisma.user_role$branchArgs<ExtArgs>;
    role?: boolean | Prisma.roleDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_role"]>;
export type user_roleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    user_id?: boolean;
    role_id?: boolean;
    branch_id?: boolean;
    approval_limit?: boolean;
    branch?: boolean | Prisma.user_role$branchArgs<ExtArgs>;
    role?: boolean | Prisma.roleDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_role"]>;
export type user_roleSelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    user_id?: boolean;
    role_id?: boolean;
    branch_id?: boolean;
    approval_limit?: boolean;
};
export type user_roleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "user_id" | "role_id" | "branch_id" | "approval_limit", ExtArgs["result"]["user_role"]>;
export type user_roleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.user_role$branchArgs<ExtArgs>;
    role?: boolean | Prisma.roleDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
};
export type user_roleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.user_role$branchArgs<ExtArgs>;
    role?: boolean | Prisma.roleDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
};
export type user_roleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.user_role$branchArgs<ExtArgs>;
    role?: boolean | Prisma.roleDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
};
export type $user_rolePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "user_role";
    objects: {
        branch: Prisma.$branchPayload<ExtArgs> | null;
        role: Prisma.$rolePayload<ExtArgs>;
        app_user: Prisma.$app_userPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        user_id: bigint;
        role_id: bigint;
        branch_id: bigint | null;
        approval_limit: runtime.Decimal | null;
    }, ExtArgs["result"]["user_role"]>;
    composites: {};
};
export type user_roleGetPayload<S extends boolean | null | undefined | user_roleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$user_rolePayload, S>;
export type user_roleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<user_roleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: User_roleCountAggregateInputType | true;
};
export interface user_roleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['user_role'];
        meta: {
            name: 'user_role';
        };
    };
    findUnique<T extends user_roleFindUniqueArgs>(args: Prisma.SelectSubset<T, user_roleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends user_roleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, user_roleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends user_roleFindFirstArgs>(args?: Prisma.SelectSubset<T, user_roleFindFirstArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends user_roleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, user_roleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends user_roleFindManyArgs>(args?: Prisma.SelectSubset<T, user_roleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends user_roleCreateArgs>(args: Prisma.SelectSubset<T, user_roleCreateArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends user_roleCreateManyArgs>(args?: Prisma.SelectSubset<T, user_roleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends user_roleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, user_roleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends user_roleDeleteArgs>(args: Prisma.SelectSubset<T, user_roleDeleteArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends user_roleUpdateArgs>(args: Prisma.SelectSubset<T, user_roleUpdateArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends user_roleDeleteManyArgs>(args?: Prisma.SelectSubset<T, user_roleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends user_roleUpdateManyArgs>(args: Prisma.SelectSubset<T, user_roleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends user_roleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, user_roleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends user_roleUpsertArgs>(args: Prisma.SelectSubset<T, user_roleUpsertArgs<ExtArgs>>): Prisma.Prisma__user_roleClient<runtime.Types.Result.GetResult<Prisma.$user_rolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends user_roleCountArgs>(args?: Prisma.Subset<T, user_roleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], User_roleCountAggregateOutputType> : number>;
    aggregate<T extends User_roleAggregateArgs>(args: Prisma.Subset<T, User_roleAggregateArgs>): Prisma.PrismaPromise<GetUser_roleAggregateType<T>>;
    groupBy<T extends user_roleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: user_roleGroupByArgs['orderBy'];
    } : {
        orderBy?: user_roleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, user_roleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_roleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: user_roleFieldRefs;
}
export interface Prisma__user_roleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    branch<T extends Prisma.user_role$branchArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.user_role$branchArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    role<T extends Prisma.roleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.roleDefaultArgs<ExtArgs>>): Prisma.Prisma__roleClient<runtime.Types.Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    app_user<T extends Prisma.app_userDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.app_userDefaultArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface user_roleFieldRefs {
    readonly id: Prisma.FieldRef<"user_role", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"user_role", 'BigInt'>;
    readonly user_id: Prisma.FieldRef<"user_role", 'BigInt'>;
    readonly role_id: Prisma.FieldRef<"user_role", 'BigInt'>;
    readonly branch_id: Prisma.FieldRef<"user_role", 'BigInt'>;
    readonly approval_limit: Prisma.FieldRef<"user_role", 'Decimal'>;
}
export type user_roleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
    where: Prisma.user_roleWhereUniqueInput;
};
export type user_roleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
    where: Prisma.user_roleWhereUniqueInput;
};
export type user_roleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_roleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_roleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_roleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_roleCreateInput, Prisma.user_roleUncheckedCreateInput>;
};
export type user_roleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.user_roleCreateManyInput | Prisma.user_roleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type user_roleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    data: Prisma.user_roleCreateManyInput | Prisma.user_roleCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.user_roleIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type user_roleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_roleUpdateInput, Prisma.user_roleUncheckedUpdateInput>;
    where: Prisma.user_roleWhereUniqueInput;
};
export type user_roleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.user_roleUpdateManyMutationInput, Prisma.user_roleUncheckedUpdateManyInput>;
    where?: Prisma.user_roleWhereInput;
    limit?: number;
};
export type user_roleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_roleUpdateManyMutationInput, Prisma.user_roleUncheckedUpdateManyInput>;
    where?: Prisma.user_roleWhereInput;
    limit?: number;
    include?: Prisma.user_roleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type user_roleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
    where: Prisma.user_roleWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_roleCreateInput, Prisma.user_roleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.user_roleUpdateInput, Prisma.user_roleUncheckedUpdateInput>;
};
export type user_roleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
    where: Prisma.user_roleWhereUniqueInput;
};
export type user_roleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_roleWhereInput;
    limit?: number;
};
export type user_role$branchArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.branchSelect<ExtArgs> | null;
    omit?: Prisma.branchOmit<ExtArgs> | null;
    include?: Prisma.branchInclude<ExtArgs> | null;
    where?: Prisma.branchWhereInput;
};
export type user_roleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_roleSelect<ExtArgs> | null;
    omit?: Prisma.user_roleOmit<ExtArgs> | null;
    include?: Prisma.user_roleInclude<ExtArgs> | null;
};
