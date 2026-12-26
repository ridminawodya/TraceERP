import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type supplierModel = runtime.Types.Result.DefaultSelection<Prisma.$supplierPayload>;
export type AggregateSupplier = {
    _count: SupplierCountAggregateOutputType | null;
    _avg: SupplierAvgAggregateOutputType | null;
    _sum: SupplierSumAggregateOutputType | null;
    _min: SupplierMinAggregateOutputType | null;
    _max: SupplierMaxAggregateOutputType | null;
};
export type SupplierAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
};
export type SupplierSumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
};
export type SupplierMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    name: string | null;
};
export type SupplierMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    name: string | null;
};
export type SupplierCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    name: number;
    _all: number;
};
export type SupplierAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type SupplierSumAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type SupplierMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    name?: true;
};
export type SupplierMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    name?: true;
};
export type SupplierCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    name?: true;
    _all?: true;
};
export type SupplierAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.supplierWhereInput;
    orderBy?: Prisma.supplierOrderByWithRelationInput | Prisma.supplierOrderByWithRelationInput[];
    cursor?: Prisma.supplierWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SupplierCountAggregateInputType;
    _avg?: SupplierAvgAggregateInputType;
    _sum?: SupplierSumAggregateInputType;
    _min?: SupplierMinAggregateInputType;
    _max?: SupplierMaxAggregateInputType;
};
export type GetSupplierAggregateType<T extends SupplierAggregateArgs> = {
    [P in keyof T & keyof AggregateSupplier]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSupplier[P]> : Prisma.GetScalarType<T[P], AggregateSupplier[P]>;
};
export type supplierGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.supplierWhereInput;
    orderBy?: Prisma.supplierOrderByWithAggregationInput | Prisma.supplierOrderByWithAggregationInput[];
    by: Prisma.SupplierScalarFieldEnum[] | Prisma.SupplierScalarFieldEnum;
    having?: Prisma.supplierScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SupplierCountAggregateInputType | true;
    _avg?: SupplierAvgAggregateInputType;
    _sum?: SupplierSumAggregateInputType;
    _min?: SupplierMinAggregateInputType;
    _max?: SupplierMaxAggregateInputType;
};
export type SupplierGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    name: string;
    _count: SupplierCountAggregateOutputType | null;
    _avg: SupplierAvgAggregateOutputType | null;
    _sum: SupplierSumAggregateOutputType | null;
    _min: SupplierMinAggregateOutputType | null;
    _max: SupplierMaxAggregateOutputType | null;
};
export type GetSupplierGroupByPayload<T extends supplierGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SupplierGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SupplierGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SupplierGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SupplierGroupByOutputType[P]>;
}>>;
export type supplierWhereInput = {
    AND?: Prisma.supplierWhereInput | Prisma.supplierWhereInput[];
    OR?: Prisma.supplierWhereInput[];
    NOT?: Prisma.supplierWhereInput | Prisma.supplierWhereInput[];
    id?: Prisma.BigIntFilter<"supplier"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"supplier"> | bigint | number;
    name?: Prisma.StringFilter<"supplier"> | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
};
export type supplierOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    tenant?: Prisma.tenantOrderByWithRelationInput;
};
export type supplierWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    tenant_id_id?: Prisma.supplierTenant_idIdCompoundUniqueInput;
    AND?: Prisma.supplierWhereInput | Prisma.supplierWhereInput[];
    OR?: Prisma.supplierWhereInput[];
    NOT?: Prisma.supplierWhereInput | Prisma.supplierWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"supplier"> | bigint | number;
    name?: Prisma.StringFilter<"supplier"> | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
}, "id" | "tenant_id_id">;
export type supplierOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.supplierCountOrderByAggregateInput;
    _avg?: Prisma.supplierAvgOrderByAggregateInput;
    _max?: Prisma.supplierMaxOrderByAggregateInput;
    _min?: Prisma.supplierMinOrderByAggregateInput;
    _sum?: Prisma.supplierSumOrderByAggregateInput;
};
export type supplierScalarWhereWithAggregatesInput = {
    AND?: Prisma.supplierScalarWhereWithAggregatesInput | Prisma.supplierScalarWhereWithAggregatesInput[];
    OR?: Prisma.supplierScalarWhereWithAggregatesInput[];
    NOT?: Prisma.supplierScalarWhereWithAggregatesInput | Prisma.supplierScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"supplier"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"supplier"> | bigint | number;
    name?: Prisma.StringWithAggregatesFilter<"supplier"> | string;
};
export type supplierCreateInput = {
    id?: bigint | number;
    name: string;
    tenant: Prisma.tenantCreateNestedOneWithoutSupplierInput;
};
export type supplierUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    name: string;
};
export type supplierUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutSupplierNestedInput;
};
export type supplierUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type supplierCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    name: string;
};
export type supplierUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type supplierUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type supplierTenant_idIdCompoundUniqueInput = {
    tenant_id: bigint | number;
    id: bigint | number;
};
export type supplierCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type supplierAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type supplierMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type supplierMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type supplierSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type SupplierListRelationFilter = {
    every?: Prisma.supplierWhereInput;
    some?: Prisma.supplierWhereInput;
    none?: Prisma.supplierWhereInput;
};
export type supplierOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type supplierCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.supplierCreateWithoutTenantInput, Prisma.supplierUncheckedCreateWithoutTenantInput> | Prisma.supplierCreateWithoutTenantInput[] | Prisma.supplierUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.supplierCreateOrConnectWithoutTenantInput | Prisma.supplierCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.supplierCreateManyTenantInputEnvelope;
    connect?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
};
export type supplierUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.supplierCreateWithoutTenantInput, Prisma.supplierUncheckedCreateWithoutTenantInput> | Prisma.supplierCreateWithoutTenantInput[] | Prisma.supplierUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.supplierCreateOrConnectWithoutTenantInput | Prisma.supplierCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.supplierCreateManyTenantInputEnvelope;
    connect?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
};
export type supplierUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.supplierCreateWithoutTenantInput, Prisma.supplierUncheckedCreateWithoutTenantInput> | Prisma.supplierCreateWithoutTenantInput[] | Prisma.supplierUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.supplierCreateOrConnectWithoutTenantInput | Prisma.supplierCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.supplierUpsertWithWhereUniqueWithoutTenantInput | Prisma.supplierUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.supplierCreateManyTenantInputEnvelope;
    set?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    disconnect?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    delete?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    connect?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    update?: Prisma.supplierUpdateWithWhereUniqueWithoutTenantInput | Prisma.supplierUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.supplierUpdateManyWithWhereWithoutTenantInput | Prisma.supplierUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.supplierScalarWhereInput | Prisma.supplierScalarWhereInput[];
};
export type supplierUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.supplierCreateWithoutTenantInput, Prisma.supplierUncheckedCreateWithoutTenantInput> | Prisma.supplierCreateWithoutTenantInput[] | Prisma.supplierUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.supplierCreateOrConnectWithoutTenantInput | Prisma.supplierCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.supplierUpsertWithWhereUniqueWithoutTenantInput | Prisma.supplierUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.supplierCreateManyTenantInputEnvelope;
    set?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    disconnect?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    delete?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    connect?: Prisma.supplierWhereUniqueInput | Prisma.supplierWhereUniqueInput[];
    update?: Prisma.supplierUpdateWithWhereUniqueWithoutTenantInput | Prisma.supplierUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.supplierUpdateManyWithWhereWithoutTenantInput | Prisma.supplierUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.supplierScalarWhereInput | Prisma.supplierScalarWhereInput[];
};
export type supplierCreateWithoutTenantInput = {
    id?: bigint | number;
    name: string;
};
export type supplierUncheckedCreateWithoutTenantInput = {
    id?: bigint | number;
    name: string;
};
export type supplierCreateOrConnectWithoutTenantInput = {
    where: Prisma.supplierWhereUniqueInput;
    create: Prisma.XOR<Prisma.supplierCreateWithoutTenantInput, Prisma.supplierUncheckedCreateWithoutTenantInput>;
};
export type supplierCreateManyTenantInputEnvelope = {
    data: Prisma.supplierCreateManyTenantInput | Prisma.supplierCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type supplierUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.supplierWhereUniqueInput;
    update: Prisma.XOR<Prisma.supplierUpdateWithoutTenantInput, Prisma.supplierUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.supplierCreateWithoutTenantInput, Prisma.supplierUncheckedCreateWithoutTenantInput>;
};
export type supplierUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.supplierWhereUniqueInput;
    data: Prisma.XOR<Prisma.supplierUpdateWithoutTenantInput, Prisma.supplierUncheckedUpdateWithoutTenantInput>;
};
export type supplierUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.supplierScalarWhereInput;
    data: Prisma.XOR<Prisma.supplierUpdateManyMutationInput, Prisma.supplierUncheckedUpdateManyWithoutTenantInput>;
};
export type supplierScalarWhereInput = {
    AND?: Prisma.supplierScalarWhereInput | Prisma.supplierScalarWhereInput[];
    OR?: Prisma.supplierScalarWhereInput[];
    NOT?: Prisma.supplierScalarWhereInput | Prisma.supplierScalarWhereInput[];
    id?: Prisma.BigIntFilter<"supplier"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"supplier"> | bigint | number;
    name?: Prisma.StringFilter<"supplier"> | string;
};
export type supplierCreateManyTenantInput = {
    id?: bigint | number;
    name: string;
};
export type supplierUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type supplierUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type supplierUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type supplierSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    name?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["supplier"]>;
export type supplierSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    name?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["supplier"]>;
export type supplierSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    name?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["supplier"]>;
export type supplierSelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    name?: boolean;
};
export type supplierOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "name", ExtArgs["result"]["supplier"]>;
export type supplierInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type supplierIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type supplierIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type $supplierPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "supplier";
    objects: {
        tenant: Prisma.$tenantPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        name: string;
    }, ExtArgs["result"]["supplier"]>;
    composites: {};
};
export type supplierGetPayload<S extends boolean | null | undefined | supplierDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$supplierPayload, S>;
export type supplierCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<supplierFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SupplierCountAggregateInputType | true;
};
export interface supplierDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['supplier'];
        meta: {
            name: 'supplier';
        };
    };
    findUnique<T extends supplierFindUniqueArgs>(args: Prisma.SelectSubset<T, supplierFindUniqueArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends supplierFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, supplierFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends supplierFindFirstArgs>(args?: Prisma.SelectSubset<T, supplierFindFirstArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends supplierFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, supplierFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends supplierFindManyArgs>(args?: Prisma.SelectSubset<T, supplierFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends supplierCreateArgs>(args: Prisma.SelectSubset<T, supplierCreateArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends supplierCreateManyArgs>(args?: Prisma.SelectSubset<T, supplierCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends supplierCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, supplierCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends supplierDeleteArgs>(args: Prisma.SelectSubset<T, supplierDeleteArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends supplierUpdateArgs>(args: Prisma.SelectSubset<T, supplierUpdateArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends supplierDeleteManyArgs>(args?: Prisma.SelectSubset<T, supplierDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends supplierUpdateManyArgs>(args: Prisma.SelectSubset<T, supplierUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends supplierUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, supplierUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends supplierUpsertArgs>(args: Prisma.SelectSubset<T, supplierUpsertArgs<ExtArgs>>): Prisma.Prisma__supplierClient<runtime.Types.Result.GetResult<Prisma.$supplierPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends supplierCountArgs>(args?: Prisma.Subset<T, supplierCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SupplierCountAggregateOutputType> : number>;
    aggregate<T extends SupplierAggregateArgs>(args: Prisma.Subset<T, SupplierAggregateArgs>): Prisma.PrismaPromise<GetSupplierAggregateType<T>>;
    groupBy<T extends supplierGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: supplierGroupByArgs['orderBy'];
    } : {
        orderBy?: supplierGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, supplierGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSupplierGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: supplierFieldRefs;
}
export interface Prisma__supplierClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.tenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenantDefaultArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface supplierFieldRefs {
    readonly id: Prisma.FieldRef<"supplier", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"supplier", 'BigInt'>;
    readonly name: Prisma.FieldRef<"supplier", 'String'>;
}
export type supplierFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
    where: Prisma.supplierWhereUniqueInput;
};
export type supplierFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
    where: Prisma.supplierWhereUniqueInput;
};
export type supplierFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type supplierFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type supplierFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type supplierCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.supplierCreateInput, Prisma.supplierUncheckedCreateInput>;
};
export type supplierCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.supplierCreateManyInput | Prisma.supplierCreateManyInput[];
    skipDuplicates?: boolean;
};
export type supplierCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    data: Prisma.supplierCreateManyInput | Prisma.supplierCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.supplierIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type supplierUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.supplierUpdateInput, Prisma.supplierUncheckedUpdateInput>;
    where: Prisma.supplierWhereUniqueInput;
};
export type supplierUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.supplierUpdateManyMutationInput, Prisma.supplierUncheckedUpdateManyInput>;
    where?: Prisma.supplierWhereInput;
    limit?: number;
};
export type supplierUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.supplierUpdateManyMutationInput, Prisma.supplierUncheckedUpdateManyInput>;
    where?: Prisma.supplierWhereInput;
    limit?: number;
    include?: Prisma.supplierIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type supplierUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
    where: Prisma.supplierWhereUniqueInput;
    create: Prisma.XOR<Prisma.supplierCreateInput, Prisma.supplierUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.supplierUpdateInput, Prisma.supplierUncheckedUpdateInput>;
};
export type supplierDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
    where: Prisma.supplierWhereUniqueInput;
};
export type supplierDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.supplierWhereInput;
    limit?: number;
};
export type supplierDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.supplierSelect<ExtArgs> | null;
    omit?: Prisma.supplierOmit<ExtArgs> | null;
    include?: Prisma.supplierInclude<ExtArgs> | null;
};
