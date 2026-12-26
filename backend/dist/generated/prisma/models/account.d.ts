import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type accountModel = runtime.Types.Result.DefaultSelection<Prisma.$accountPayload>;
export type AggregateAccount = {
    _count: AccountCountAggregateOutputType | null;
    _avg: AccountAvgAggregateOutputType | null;
    _sum: AccountSumAggregateOutputType | null;
    _min: AccountMinAggregateOutputType | null;
    _max: AccountMaxAggregateOutputType | null;
};
export type AccountAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
};
export type AccountSumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
};
export type AccountMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    code: string | null;
    name: string | null;
    type: string | null;
};
export type AccountMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    code: string | null;
    name: string | null;
    type: string | null;
};
export type AccountCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    code: number;
    name: number;
    type: number;
    _all: number;
};
export type AccountAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type AccountSumAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type AccountMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    code?: true;
    name?: true;
    type?: true;
};
export type AccountMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    code?: true;
    name?: true;
    type?: true;
};
export type AccountCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    code?: true;
    name?: true;
    type?: true;
    _all?: true;
};
export type AccountAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.accountWhereInput;
    orderBy?: Prisma.accountOrderByWithRelationInput | Prisma.accountOrderByWithRelationInput[];
    cursor?: Prisma.accountWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AccountCountAggregateInputType;
    _avg?: AccountAvgAggregateInputType;
    _sum?: AccountSumAggregateInputType;
    _min?: AccountMinAggregateInputType;
    _max?: AccountMaxAggregateInputType;
};
export type GetAccountAggregateType<T extends AccountAggregateArgs> = {
    [P in keyof T & keyof AggregateAccount]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAccount[P]> : Prisma.GetScalarType<T[P], AggregateAccount[P]>;
};
export type accountGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.accountWhereInput;
    orderBy?: Prisma.accountOrderByWithAggregationInput | Prisma.accountOrderByWithAggregationInput[];
    by: Prisma.AccountScalarFieldEnum[] | Prisma.AccountScalarFieldEnum;
    having?: Prisma.accountScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AccountCountAggregateInputType | true;
    _avg?: AccountAvgAggregateInputType;
    _sum?: AccountSumAggregateInputType;
    _min?: AccountMinAggregateInputType;
    _max?: AccountMaxAggregateInputType;
};
export type AccountGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    code: string;
    name: string;
    type: string;
    _count: AccountCountAggregateOutputType | null;
    _avg: AccountAvgAggregateOutputType | null;
    _sum: AccountSumAggregateOutputType | null;
    _min: AccountMinAggregateOutputType | null;
    _max: AccountMaxAggregateOutputType | null;
};
export type GetAccountGroupByPayload<T extends accountGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AccountGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AccountGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AccountGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AccountGroupByOutputType[P]>;
}>>;
export type accountWhereInput = {
    AND?: Prisma.accountWhereInput | Prisma.accountWhereInput[];
    OR?: Prisma.accountWhereInput[];
    NOT?: Prisma.accountWhereInput | Prisma.accountWhereInput[];
    id?: Prisma.BigIntFilter<"account"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"account"> | bigint | number;
    code?: Prisma.StringFilter<"account"> | string;
    name?: Prisma.StringFilter<"account"> | string;
    type?: Prisma.StringFilter<"account"> | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    journal_line?: Prisma.Journal_lineListRelationFilter;
};
export type accountOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    tenant?: Prisma.tenantOrderByWithRelationInput;
    journal_line?: Prisma.journal_lineOrderByRelationAggregateInput;
};
export type accountWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    tenant_id_code?: Prisma.accountTenant_idCodeCompoundUniqueInput;
    tenant_id_id?: Prisma.accountTenant_idIdCompoundUniqueInput;
    AND?: Prisma.accountWhereInput | Prisma.accountWhereInput[];
    OR?: Prisma.accountWhereInput[];
    NOT?: Prisma.accountWhereInput | Prisma.accountWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"account"> | bigint | number;
    code?: Prisma.StringFilter<"account"> | string;
    name?: Prisma.StringFilter<"account"> | string;
    type?: Prisma.StringFilter<"account"> | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    journal_line?: Prisma.Journal_lineListRelationFilter;
}, "id" | "tenant_id_code" | "tenant_id_id">;
export type accountOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    _count?: Prisma.accountCountOrderByAggregateInput;
    _avg?: Prisma.accountAvgOrderByAggregateInput;
    _max?: Prisma.accountMaxOrderByAggregateInput;
    _min?: Prisma.accountMinOrderByAggregateInput;
    _sum?: Prisma.accountSumOrderByAggregateInput;
};
export type accountScalarWhereWithAggregatesInput = {
    AND?: Prisma.accountScalarWhereWithAggregatesInput | Prisma.accountScalarWhereWithAggregatesInput[];
    OR?: Prisma.accountScalarWhereWithAggregatesInput[];
    NOT?: Prisma.accountScalarWhereWithAggregatesInput | Prisma.accountScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"account"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"account"> | bigint | number;
    code?: Prisma.StringWithAggregatesFilter<"account"> | string;
    name?: Prisma.StringWithAggregatesFilter<"account"> | string;
    type?: Prisma.StringWithAggregatesFilter<"account"> | string;
};
export type accountCreateInput = {
    id?: bigint | number;
    code: string;
    name: string;
    type: string;
    tenant: Prisma.tenantCreateNestedOneWithoutAccountInput;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutAccountInput;
};
export type accountUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    code: string;
    name: string;
    type: string;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutAccountInput;
};
export type accountUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutAccountNestedInput;
    journal_line?: Prisma.journal_lineUpdateManyWithoutAccountNestedInput;
};
export type accountUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutAccountNestedInput;
};
export type accountCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    code: string;
    name: string;
    type: string;
};
export type accountUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type accountUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type accountTenant_idCodeCompoundUniqueInput = {
    tenant_id: bigint | number;
    code: string;
};
export type accountTenant_idIdCompoundUniqueInput = {
    tenant_id: bigint | number;
    id: bigint | number;
};
export type accountCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
};
export type accountAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type accountMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
};
export type accountMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
};
export type accountSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type AccountScalarRelationFilter = {
    is?: Prisma.accountWhereInput;
    isNot?: Prisma.accountWhereInput;
};
export type AccountListRelationFilter = {
    every?: Prisma.accountWhereInput;
    some?: Prisma.accountWhereInput;
    none?: Prisma.accountWhereInput;
};
export type accountOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type accountCreateNestedOneWithoutJournal_lineInput = {
    create?: Prisma.XOR<Prisma.accountCreateWithoutJournal_lineInput, Prisma.accountUncheckedCreateWithoutJournal_lineInput>;
    connectOrCreate?: Prisma.accountCreateOrConnectWithoutJournal_lineInput;
    connect?: Prisma.accountWhereUniqueInput;
};
export type accountUpdateOneRequiredWithoutJournal_lineNestedInput = {
    create?: Prisma.XOR<Prisma.accountCreateWithoutJournal_lineInput, Prisma.accountUncheckedCreateWithoutJournal_lineInput>;
    connectOrCreate?: Prisma.accountCreateOrConnectWithoutJournal_lineInput;
    upsert?: Prisma.accountUpsertWithoutJournal_lineInput;
    connect?: Prisma.accountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.accountUpdateToOneWithWhereWithoutJournal_lineInput, Prisma.accountUpdateWithoutJournal_lineInput>, Prisma.accountUncheckedUpdateWithoutJournal_lineInput>;
};
export type accountCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.accountCreateWithoutTenantInput, Prisma.accountUncheckedCreateWithoutTenantInput> | Prisma.accountCreateWithoutTenantInput[] | Prisma.accountUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.accountCreateOrConnectWithoutTenantInput | Prisma.accountCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.accountCreateManyTenantInputEnvelope;
    connect?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
};
export type accountUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.accountCreateWithoutTenantInput, Prisma.accountUncheckedCreateWithoutTenantInput> | Prisma.accountCreateWithoutTenantInput[] | Prisma.accountUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.accountCreateOrConnectWithoutTenantInput | Prisma.accountCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.accountCreateManyTenantInputEnvelope;
    connect?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
};
export type accountUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.accountCreateWithoutTenantInput, Prisma.accountUncheckedCreateWithoutTenantInput> | Prisma.accountCreateWithoutTenantInput[] | Prisma.accountUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.accountCreateOrConnectWithoutTenantInput | Prisma.accountCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.accountUpsertWithWhereUniqueWithoutTenantInput | Prisma.accountUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.accountCreateManyTenantInputEnvelope;
    set?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    disconnect?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    delete?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    connect?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    update?: Prisma.accountUpdateWithWhereUniqueWithoutTenantInput | Prisma.accountUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.accountUpdateManyWithWhereWithoutTenantInput | Prisma.accountUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.accountScalarWhereInput | Prisma.accountScalarWhereInput[];
};
export type accountUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.accountCreateWithoutTenantInput, Prisma.accountUncheckedCreateWithoutTenantInput> | Prisma.accountCreateWithoutTenantInput[] | Prisma.accountUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.accountCreateOrConnectWithoutTenantInput | Prisma.accountCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.accountUpsertWithWhereUniqueWithoutTenantInput | Prisma.accountUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.accountCreateManyTenantInputEnvelope;
    set?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    disconnect?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    delete?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    connect?: Prisma.accountWhereUniqueInput | Prisma.accountWhereUniqueInput[];
    update?: Prisma.accountUpdateWithWhereUniqueWithoutTenantInput | Prisma.accountUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.accountUpdateManyWithWhereWithoutTenantInput | Prisma.accountUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.accountScalarWhereInput | Prisma.accountScalarWhereInput[];
};
export type accountCreateWithoutJournal_lineInput = {
    id?: bigint | number;
    code: string;
    name: string;
    type: string;
    tenant: Prisma.tenantCreateNestedOneWithoutAccountInput;
};
export type accountUncheckedCreateWithoutJournal_lineInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    code: string;
    name: string;
    type: string;
};
export type accountCreateOrConnectWithoutJournal_lineInput = {
    where: Prisma.accountWhereUniqueInput;
    create: Prisma.XOR<Prisma.accountCreateWithoutJournal_lineInput, Prisma.accountUncheckedCreateWithoutJournal_lineInput>;
};
export type accountUpsertWithoutJournal_lineInput = {
    update: Prisma.XOR<Prisma.accountUpdateWithoutJournal_lineInput, Prisma.accountUncheckedUpdateWithoutJournal_lineInput>;
    create: Prisma.XOR<Prisma.accountCreateWithoutJournal_lineInput, Prisma.accountUncheckedCreateWithoutJournal_lineInput>;
    where?: Prisma.accountWhereInput;
};
export type accountUpdateToOneWithWhereWithoutJournal_lineInput = {
    where?: Prisma.accountWhereInput;
    data: Prisma.XOR<Prisma.accountUpdateWithoutJournal_lineInput, Prisma.accountUncheckedUpdateWithoutJournal_lineInput>;
};
export type accountUpdateWithoutJournal_lineInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutAccountNestedInput;
};
export type accountUncheckedUpdateWithoutJournal_lineInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type accountCreateWithoutTenantInput = {
    id?: bigint | number;
    code: string;
    name: string;
    type: string;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutAccountInput;
};
export type accountUncheckedCreateWithoutTenantInput = {
    id?: bigint | number;
    code: string;
    name: string;
    type: string;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutAccountInput;
};
export type accountCreateOrConnectWithoutTenantInput = {
    where: Prisma.accountWhereUniqueInput;
    create: Prisma.XOR<Prisma.accountCreateWithoutTenantInput, Prisma.accountUncheckedCreateWithoutTenantInput>;
};
export type accountCreateManyTenantInputEnvelope = {
    data: Prisma.accountCreateManyTenantInput | Prisma.accountCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type accountUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.accountWhereUniqueInput;
    update: Prisma.XOR<Prisma.accountUpdateWithoutTenantInput, Prisma.accountUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.accountCreateWithoutTenantInput, Prisma.accountUncheckedCreateWithoutTenantInput>;
};
export type accountUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.accountWhereUniqueInput;
    data: Prisma.XOR<Prisma.accountUpdateWithoutTenantInput, Prisma.accountUncheckedUpdateWithoutTenantInput>;
};
export type accountUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.accountScalarWhereInput;
    data: Prisma.XOR<Prisma.accountUpdateManyMutationInput, Prisma.accountUncheckedUpdateManyWithoutTenantInput>;
};
export type accountScalarWhereInput = {
    AND?: Prisma.accountScalarWhereInput | Prisma.accountScalarWhereInput[];
    OR?: Prisma.accountScalarWhereInput[];
    NOT?: Prisma.accountScalarWhereInput | Prisma.accountScalarWhereInput[];
    id?: Prisma.BigIntFilter<"account"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"account"> | bigint | number;
    code?: Prisma.StringFilter<"account"> | string;
    name?: Prisma.StringFilter<"account"> | string;
    type?: Prisma.StringFilter<"account"> | string;
};
export type accountCreateManyTenantInput = {
    id?: bigint | number;
    code: string;
    name: string;
    type: string;
};
export type accountUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    journal_line?: Prisma.journal_lineUpdateManyWithoutAccountNestedInput;
};
export type accountUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutAccountNestedInput;
};
export type accountUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AccountCountOutputType = {
    journal_line: number;
};
export type AccountCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    journal_line?: boolean | AccountCountOutputTypeCountJournal_lineArgs;
};
export type AccountCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AccountCountOutputTypeSelect<ExtArgs> | null;
};
export type AccountCountOutputTypeCountJournal_lineArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_lineWhereInput;
};
export type accountSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    journal_line?: boolean | Prisma.account$journal_lineArgs<ExtArgs>;
    _count?: boolean | Prisma.AccountCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["account"]>;
export type accountSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["account"]>;
export type accountSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["account"]>;
export type accountSelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
};
export type accountOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "code" | "name" | "type", ExtArgs["result"]["account"]>;
export type accountInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    journal_line?: boolean | Prisma.account$journal_lineArgs<ExtArgs>;
    _count?: boolean | Prisma.AccountCountOutputTypeDefaultArgs<ExtArgs>;
};
export type accountIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type accountIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type $accountPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "account";
    objects: {
        tenant: Prisma.$tenantPayload<ExtArgs>;
        journal_line: Prisma.$journal_linePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        code: string;
        name: string;
        type: string;
    }, ExtArgs["result"]["account"]>;
    composites: {};
};
export type accountGetPayload<S extends boolean | null | undefined | accountDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$accountPayload, S>;
export type accountCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<accountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AccountCountAggregateInputType | true;
};
export interface accountDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['account'];
        meta: {
            name: 'account';
        };
    };
    findUnique<T extends accountFindUniqueArgs>(args: Prisma.SelectSubset<T, accountFindUniqueArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends accountFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, accountFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends accountFindFirstArgs>(args?: Prisma.SelectSubset<T, accountFindFirstArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends accountFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, accountFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends accountFindManyArgs>(args?: Prisma.SelectSubset<T, accountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends accountCreateArgs>(args: Prisma.SelectSubset<T, accountCreateArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends accountCreateManyArgs>(args?: Prisma.SelectSubset<T, accountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends accountCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, accountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends accountDeleteArgs>(args: Prisma.SelectSubset<T, accountDeleteArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends accountUpdateArgs>(args: Prisma.SelectSubset<T, accountUpdateArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends accountDeleteManyArgs>(args?: Prisma.SelectSubset<T, accountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends accountUpdateManyArgs>(args: Prisma.SelectSubset<T, accountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends accountUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, accountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends accountUpsertArgs>(args: Prisma.SelectSubset<T, accountUpsertArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends accountCountArgs>(args?: Prisma.Subset<T, accountCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AccountCountAggregateOutputType> : number>;
    aggregate<T extends AccountAggregateArgs>(args: Prisma.Subset<T, AccountAggregateArgs>): Prisma.PrismaPromise<GetAccountAggregateType<T>>;
    groupBy<T extends accountGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: accountGroupByArgs['orderBy'];
    } : {
        orderBy?: accountGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, accountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: accountFieldRefs;
}
export interface Prisma__accountClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.tenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenantDefaultArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    journal_line<T extends Prisma.account$journal_lineArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.account$journal_lineArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface accountFieldRefs {
    readonly id: Prisma.FieldRef<"account", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"account", 'BigInt'>;
    readonly code: Prisma.FieldRef<"account", 'String'>;
    readonly name: Prisma.FieldRef<"account", 'String'>;
    readonly type: Prisma.FieldRef<"account", 'String'>;
}
export type accountFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
    where: Prisma.accountWhereUniqueInput;
};
export type accountFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
    where: Prisma.accountWhereUniqueInput;
};
export type accountFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type accountFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type accountFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type accountCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.accountCreateInput, Prisma.accountUncheckedCreateInput>;
};
export type accountCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.accountCreateManyInput | Prisma.accountCreateManyInput[];
    skipDuplicates?: boolean;
};
export type accountCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    data: Prisma.accountCreateManyInput | Prisma.accountCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.accountIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type accountUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.accountUpdateInput, Prisma.accountUncheckedUpdateInput>;
    where: Prisma.accountWhereUniqueInput;
};
export type accountUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.accountUpdateManyMutationInput, Prisma.accountUncheckedUpdateManyInput>;
    where?: Prisma.accountWhereInput;
    limit?: number;
};
export type accountUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.accountUpdateManyMutationInput, Prisma.accountUncheckedUpdateManyInput>;
    where?: Prisma.accountWhereInput;
    limit?: number;
    include?: Prisma.accountIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type accountUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
    where: Prisma.accountWhereUniqueInput;
    create: Prisma.XOR<Prisma.accountCreateInput, Prisma.accountUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.accountUpdateInput, Prisma.accountUncheckedUpdateInput>;
};
export type accountDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
    where: Prisma.accountWhereUniqueInput;
};
export type accountDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.accountWhereInput;
    limit?: number;
};
export type account$journal_lineArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
    where?: Prisma.journal_lineWhereInput;
    orderBy?: Prisma.journal_lineOrderByWithRelationInput | Prisma.journal_lineOrderByWithRelationInput[];
    cursor?: Prisma.journal_lineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Journal_lineScalarFieldEnum | Prisma.Journal_lineScalarFieldEnum[];
};
export type accountDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.accountSelect<ExtArgs> | null;
    omit?: Prisma.accountOmit<ExtArgs> | null;
    include?: Prisma.accountInclude<ExtArgs> | null;
};
