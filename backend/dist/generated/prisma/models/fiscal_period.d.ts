import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type fiscal_periodModel = runtime.Types.Result.DefaultSelection<Prisma.$fiscal_periodPayload>;
export type AggregateFiscal_period = {
    _count: Fiscal_periodCountAggregateOutputType | null;
    _avg: Fiscal_periodAvgAggregateOutputType | null;
    _sum: Fiscal_periodSumAggregateOutputType | null;
    _min: Fiscal_periodMinAggregateOutputType | null;
    _max: Fiscal_periodMaxAggregateOutputType | null;
};
export type Fiscal_periodAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
};
export type Fiscal_periodSumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
};
export type Fiscal_periodMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    start_date: Date | null;
    end_date: Date | null;
    is_closed: boolean | null;
};
export type Fiscal_periodMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    start_date: Date | null;
    end_date: Date | null;
    is_closed: boolean | null;
};
export type Fiscal_periodCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    start_date: number;
    end_date: number;
    is_closed: number;
    _all: number;
};
export type Fiscal_periodAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type Fiscal_periodSumAggregateInputType = {
    id?: true;
    tenant_id?: true;
};
export type Fiscal_periodMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    start_date?: true;
    end_date?: true;
    is_closed?: true;
};
export type Fiscal_periodMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    start_date?: true;
    end_date?: true;
    is_closed?: true;
};
export type Fiscal_periodCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    start_date?: true;
    end_date?: true;
    is_closed?: true;
    _all?: true;
};
export type Fiscal_periodAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.fiscal_periodWhereInput;
    orderBy?: Prisma.fiscal_periodOrderByWithRelationInput | Prisma.fiscal_periodOrderByWithRelationInput[];
    cursor?: Prisma.fiscal_periodWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Fiscal_periodCountAggregateInputType;
    _avg?: Fiscal_periodAvgAggregateInputType;
    _sum?: Fiscal_periodSumAggregateInputType;
    _min?: Fiscal_periodMinAggregateInputType;
    _max?: Fiscal_periodMaxAggregateInputType;
};
export type GetFiscal_periodAggregateType<T extends Fiscal_periodAggregateArgs> = {
    [P in keyof T & keyof AggregateFiscal_period]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFiscal_period[P]> : Prisma.GetScalarType<T[P], AggregateFiscal_period[P]>;
};
export type fiscal_periodGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.fiscal_periodWhereInput;
    orderBy?: Prisma.fiscal_periodOrderByWithAggregationInput | Prisma.fiscal_periodOrderByWithAggregationInput[];
    by: Prisma.Fiscal_periodScalarFieldEnum[] | Prisma.Fiscal_periodScalarFieldEnum;
    having?: Prisma.fiscal_periodScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Fiscal_periodCountAggregateInputType | true;
    _avg?: Fiscal_periodAvgAggregateInputType;
    _sum?: Fiscal_periodSumAggregateInputType;
    _min?: Fiscal_periodMinAggregateInputType;
    _max?: Fiscal_periodMaxAggregateInputType;
};
export type Fiscal_periodGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    start_date: Date;
    end_date: Date;
    is_closed: boolean;
    _count: Fiscal_periodCountAggregateOutputType | null;
    _avg: Fiscal_periodAvgAggregateOutputType | null;
    _sum: Fiscal_periodSumAggregateOutputType | null;
    _min: Fiscal_periodMinAggregateOutputType | null;
    _max: Fiscal_periodMaxAggregateOutputType | null;
};
export type GetFiscal_periodGroupByPayload<T extends fiscal_periodGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Fiscal_periodGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Fiscal_periodGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Fiscal_periodGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Fiscal_periodGroupByOutputType[P]>;
}>>;
export type fiscal_periodWhereInput = {
    AND?: Prisma.fiscal_periodWhereInput | Prisma.fiscal_periodWhereInput[];
    OR?: Prisma.fiscal_periodWhereInput[];
    NOT?: Prisma.fiscal_periodWhereInput | Prisma.fiscal_periodWhereInput[];
    id?: Prisma.BigIntFilter<"fiscal_period"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"fiscal_period"> | bigint | number;
    start_date?: Prisma.DateTimeFilter<"fiscal_period"> | Date | string;
    end_date?: Prisma.DateTimeFilter<"fiscal_period"> | Date | string;
    is_closed?: Prisma.BoolFilter<"fiscal_period"> | boolean;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    journal_entry?: Prisma.Journal_entryListRelationFilter;
};
export type fiscal_periodOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
    is_closed?: Prisma.SortOrder;
    tenant?: Prisma.tenantOrderByWithRelationInput;
    journal_entry?: Prisma.journal_entryOrderByRelationAggregateInput;
};
export type fiscal_periodWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    tenant_id_id?: Prisma.fiscal_periodTenant_idIdCompoundUniqueInput;
    AND?: Prisma.fiscal_periodWhereInput | Prisma.fiscal_periodWhereInput[];
    OR?: Prisma.fiscal_periodWhereInput[];
    NOT?: Prisma.fiscal_periodWhereInput | Prisma.fiscal_periodWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"fiscal_period"> | bigint | number;
    start_date?: Prisma.DateTimeFilter<"fiscal_period"> | Date | string;
    end_date?: Prisma.DateTimeFilter<"fiscal_period"> | Date | string;
    is_closed?: Prisma.BoolFilter<"fiscal_period"> | boolean;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.tenantWhereInput>;
    journal_entry?: Prisma.Journal_entryListRelationFilter;
}, "id" | "tenant_id_id">;
export type fiscal_periodOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
    is_closed?: Prisma.SortOrder;
    _count?: Prisma.fiscal_periodCountOrderByAggregateInput;
    _avg?: Prisma.fiscal_periodAvgOrderByAggregateInput;
    _max?: Prisma.fiscal_periodMaxOrderByAggregateInput;
    _min?: Prisma.fiscal_periodMinOrderByAggregateInput;
    _sum?: Prisma.fiscal_periodSumOrderByAggregateInput;
};
export type fiscal_periodScalarWhereWithAggregatesInput = {
    AND?: Prisma.fiscal_periodScalarWhereWithAggregatesInput | Prisma.fiscal_periodScalarWhereWithAggregatesInput[];
    OR?: Prisma.fiscal_periodScalarWhereWithAggregatesInput[];
    NOT?: Prisma.fiscal_periodScalarWhereWithAggregatesInput | Prisma.fiscal_periodScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"fiscal_period"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"fiscal_period"> | bigint | number;
    start_date?: Prisma.DateTimeWithAggregatesFilter<"fiscal_period"> | Date | string;
    end_date?: Prisma.DateTimeWithAggregatesFilter<"fiscal_period"> | Date | string;
    is_closed?: Prisma.BoolWithAggregatesFilter<"fiscal_period"> | boolean;
};
export type fiscal_periodCreateInput = {
    id?: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
    tenant: Prisma.tenantCreateNestedOneWithoutFiscal_periodInput;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutFiscal_periodInput;
};
export type fiscal_periodUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutFiscal_periodInput;
};
export type fiscal_periodUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutFiscal_periodNestedInput;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutFiscal_periodNestedInput;
};
export type fiscal_periodUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutFiscal_periodNestedInput;
};
export type fiscal_periodCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
};
export type fiscal_periodUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type fiscal_periodUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type fiscal_periodTenant_idIdCompoundUniqueInput = {
    tenant_id: bigint | number;
    id: bigint | number;
};
export type fiscal_periodCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
    is_closed?: Prisma.SortOrder;
};
export type fiscal_periodAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type fiscal_periodMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
    is_closed?: Prisma.SortOrder;
};
export type fiscal_periodMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
    is_closed?: Prisma.SortOrder;
};
export type fiscal_periodSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
};
export type Fiscal_periodScalarRelationFilter = {
    is?: Prisma.fiscal_periodWhereInput;
    isNot?: Prisma.fiscal_periodWhereInput;
};
export type Fiscal_periodListRelationFilter = {
    every?: Prisma.fiscal_periodWhereInput;
    some?: Prisma.fiscal_periodWhereInput;
    none?: Prisma.fiscal_periodWhereInput;
};
export type fiscal_periodOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type fiscal_periodCreateNestedOneWithoutJournal_entryInput = {
    create?: Prisma.XOR<Prisma.fiscal_periodCreateWithoutJournal_entryInput, Prisma.fiscal_periodUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.fiscal_periodCreateOrConnectWithoutJournal_entryInput;
    connect?: Prisma.fiscal_periodWhereUniqueInput;
};
export type fiscal_periodUpdateOneRequiredWithoutJournal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.fiscal_periodCreateWithoutJournal_entryInput, Prisma.fiscal_periodUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.fiscal_periodCreateOrConnectWithoutJournal_entryInput;
    upsert?: Prisma.fiscal_periodUpsertWithoutJournal_entryInput;
    connect?: Prisma.fiscal_periodWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.fiscal_periodUpdateToOneWithWhereWithoutJournal_entryInput, Prisma.fiscal_periodUpdateWithoutJournal_entryInput>, Prisma.fiscal_periodUncheckedUpdateWithoutJournal_entryInput>;
};
export type fiscal_periodCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.fiscal_periodCreateWithoutTenantInput, Prisma.fiscal_periodUncheckedCreateWithoutTenantInput> | Prisma.fiscal_periodCreateWithoutTenantInput[] | Prisma.fiscal_periodUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.fiscal_periodCreateOrConnectWithoutTenantInput | Prisma.fiscal_periodCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.fiscal_periodCreateManyTenantInputEnvelope;
    connect?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
};
export type fiscal_periodUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.fiscal_periodCreateWithoutTenantInput, Prisma.fiscal_periodUncheckedCreateWithoutTenantInput> | Prisma.fiscal_periodCreateWithoutTenantInput[] | Prisma.fiscal_periodUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.fiscal_periodCreateOrConnectWithoutTenantInput | Prisma.fiscal_periodCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.fiscal_periodCreateManyTenantInputEnvelope;
    connect?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
};
export type fiscal_periodUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.fiscal_periodCreateWithoutTenantInput, Prisma.fiscal_periodUncheckedCreateWithoutTenantInput> | Prisma.fiscal_periodCreateWithoutTenantInput[] | Prisma.fiscal_periodUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.fiscal_periodCreateOrConnectWithoutTenantInput | Prisma.fiscal_periodCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.fiscal_periodUpsertWithWhereUniqueWithoutTenantInput | Prisma.fiscal_periodUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.fiscal_periodCreateManyTenantInputEnvelope;
    set?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    disconnect?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    delete?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    connect?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    update?: Prisma.fiscal_periodUpdateWithWhereUniqueWithoutTenantInput | Prisma.fiscal_periodUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.fiscal_periodUpdateManyWithWhereWithoutTenantInput | Prisma.fiscal_periodUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.fiscal_periodScalarWhereInput | Prisma.fiscal_periodScalarWhereInput[];
};
export type fiscal_periodUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.fiscal_periodCreateWithoutTenantInput, Prisma.fiscal_periodUncheckedCreateWithoutTenantInput> | Prisma.fiscal_periodCreateWithoutTenantInput[] | Prisma.fiscal_periodUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.fiscal_periodCreateOrConnectWithoutTenantInput | Prisma.fiscal_periodCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.fiscal_periodUpsertWithWhereUniqueWithoutTenantInput | Prisma.fiscal_periodUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.fiscal_periodCreateManyTenantInputEnvelope;
    set?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    disconnect?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    delete?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    connect?: Prisma.fiscal_periodWhereUniqueInput | Prisma.fiscal_periodWhereUniqueInput[];
    update?: Prisma.fiscal_periodUpdateWithWhereUniqueWithoutTenantInput | Prisma.fiscal_periodUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.fiscal_periodUpdateManyWithWhereWithoutTenantInput | Prisma.fiscal_periodUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.fiscal_periodScalarWhereInput | Prisma.fiscal_periodScalarWhereInput[];
};
export type fiscal_periodCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
    tenant: Prisma.tenantCreateNestedOneWithoutFiscal_periodInput;
};
export type fiscal_periodUncheckedCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
};
export type fiscal_periodCreateOrConnectWithoutJournal_entryInput = {
    where: Prisma.fiscal_periodWhereUniqueInput;
    create: Prisma.XOR<Prisma.fiscal_periodCreateWithoutJournal_entryInput, Prisma.fiscal_periodUncheckedCreateWithoutJournal_entryInput>;
};
export type fiscal_periodUpsertWithoutJournal_entryInput = {
    update: Prisma.XOR<Prisma.fiscal_periodUpdateWithoutJournal_entryInput, Prisma.fiscal_periodUncheckedUpdateWithoutJournal_entryInput>;
    create: Prisma.XOR<Prisma.fiscal_periodCreateWithoutJournal_entryInput, Prisma.fiscal_periodUncheckedCreateWithoutJournal_entryInput>;
    where?: Prisma.fiscal_periodWhereInput;
};
export type fiscal_periodUpdateToOneWithWhereWithoutJournal_entryInput = {
    where?: Prisma.fiscal_periodWhereInput;
    data: Prisma.XOR<Prisma.fiscal_periodUpdateWithoutJournal_entryInput, Prisma.fiscal_periodUncheckedUpdateWithoutJournal_entryInput>;
};
export type fiscal_periodUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tenant?: Prisma.tenantUpdateOneRequiredWithoutFiscal_periodNestedInput;
};
export type fiscal_periodUncheckedUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type fiscal_periodCreateWithoutTenantInput = {
    id?: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
    journal_entry?: Prisma.journal_entryCreateNestedManyWithoutFiscal_periodInput;
};
export type fiscal_periodUncheckedCreateWithoutTenantInput = {
    id?: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
    journal_entry?: Prisma.journal_entryUncheckedCreateNestedManyWithoutFiscal_periodInput;
};
export type fiscal_periodCreateOrConnectWithoutTenantInput = {
    where: Prisma.fiscal_periodWhereUniqueInput;
    create: Prisma.XOR<Prisma.fiscal_periodCreateWithoutTenantInput, Prisma.fiscal_periodUncheckedCreateWithoutTenantInput>;
};
export type fiscal_periodCreateManyTenantInputEnvelope = {
    data: Prisma.fiscal_periodCreateManyTenantInput | Prisma.fiscal_periodCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type fiscal_periodUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.fiscal_periodWhereUniqueInput;
    update: Prisma.XOR<Prisma.fiscal_periodUpdateWithoutTenantInput, Prisma.fiscal_periodUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.fiscal_periodCreateWithoutTenantInput, Prisma.fiscal_periodUncheckedCreateWithoutTenantInput>;
};
export type fiscal_periodUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.fiscal_periodWhereUniqueInput;
    data: Prisma.XOR<Prisma.fiscal_periodUpdateWithoutTenantInput, Prisma.fiscal_periodUncheckedUpdateWithoutTenantInput>;
};
export type fiscal_periodUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.fiscal_periodScalarWhereInput;
    data: Prisma.XOR<Prisma.fiscal_periodUpdateManyMutationInput, Prisma.fiscal_periodUncheckedUpdateManyWithoutTenantInput>;
};
export type fiscal_periodScalarWhereInput = {
    AND?: Prisma.fiscal_periodScalarWhereInput | Prisma.fiscal_periodScalarWhereInput[];
    OR?: Prisma.fiscal_periodScalarWhereInput[];
    NOT?: Prisma.fiscal_periodScalarWhereInput | Prisma.fiscal_periodScalarWhereInput[];
    id?: Prisma.BigIntFilter<"fiscal_period"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"fiscal_period"> | bigint | number;
    start_date?: Prisma.DateTimeFilter<"fiscal_period"> | Date | string;
    end_date?: Prisma.DateTimeFilter<"fiscal_period"> | Date | string;
    is_closed?: Prisma.BoolFilter<"fiscal_period"> | boolean;
};
export type fiscal_periodCreateManyTenantInput = {
    id?: bigint | number;
    start_date: Date | string;
    end_date: Date | string;
    is_closed?: boolean;
};
export type fiscal_periodUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    journal_entry?: Prisma.journal_entryUpdateManyWithoutFiscal_periodNestedInput;
};
export type fiscal_periodUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    journal_entry?: Prisma.journal_entryUncheckedUpdateManyWithoutFiscal_periodNestedInput;
};
export type fiscal_periodUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    is_closed?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type Fiscal_periodCountOutputType = {
    journal_entry: number;
};
export type Fiscal_periodCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    journal_entry?: boolean | Fiscal_periodCountOutputTypeCountJournal_entryArgs;
};
export type Fiscal_periodCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Fiscal_periodCountOutputTypeSelect<ExtArgs> | null;
};
export type Fiscal_periodCountOutputTypeCountJournal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_entryWhereInput;
};
export type fiscal_periodSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    start_date?: boolean;
    end_date?: boolean;
    is_closed?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.fiscal_period$journal_entryArgs<ExtArgs>;
    _count?: boolean | Prisma.Fiscal_periodCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fiscal_period"]>;
export type fiscal_periodSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    start_date?: boolean;
    end_date?: boolean;
    is_closed?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fiscal_period"]>;
export type fiscal_periodSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    start_date?: boolean;
    end_date?: boolean;
    is_closed?: boolean;
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fiscal_period"]>;
export type fiscal_periodSelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    start_date?: boolean;
    end_date?: boolean;
    is_closed?: boolean;
};
export type fiscal_periodOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "start_date" | "end_date" | "is_closed", ExtArgs["result"]["fiscal_period"]>;
export type fiscal_periodInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.fiscal_period$journal_entryArgs<ExtArgs>;
    _count?: boolean | Prisma.Fiscal_periodCountOutputTypeDefaultArgs<ExtArgs>;
};
export type fiscal_periodIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type fiscal_periodIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.tenantDefaultArgs<ExtArgs>;
};
export type $fiscal_periodPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "fiscal_period";
    objects: {
        tenant: Prisma.$tenantPayload<ExtArgs>;
        journal_entry: Prisma.$journal_entryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        start_date: Date;
        end_date: Date;
        is_closed: boolean;
    }, ExtArgs["result"]["fiscal_period"]>;
    composites: {};
};
export type fiscal_periodGetPayload<S extends boolean | null | undefined | fiscal_periodDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload, S>;
export type fiscal_periodCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<fiscal_periodFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Fiscal_periodCountAggregateInputType | true;
};
export interface fiscal_periodDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['fiscal_period'];
        meta: {
            name: 'fiscal_period';
        };
    };
    findUnique<T extends fiscal_periodFindUniqueArgs>(args: Prisma.SelectSubset<T, fiscal_periodFindUniqueArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends fiscal_periodFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, fiscal_periodFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends fiscal_periodFindFirstArgs>(args?: Prisma.SelectSubset<T, fiscal_periodFindFirstArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends fiscal_periodFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, fiscal_periodFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends fiscal_periodFindManyArgs>(args?: Prisma.SelectSubset<T, fiscal_periodFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends fiscal_periodCreateArgs>(args: Prisma.SelectSubset<T, fiscal_periodCreateArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends fiscal_periodCreateManyArgs>(args?: Prisma.SelectSubset<T, fiscal_periodCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends fiscal_periodCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, fiscal_periodCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends fiscal_periodDeleteArgs>(args: Prisma.SelectSubset<T, fiscal_periodDeleteArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends fiscal_periodUpdateArgs>(args: Prisma.SelectSubset<T, fiscal_periodUpdateArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends fiscal_periodDeleteManyArgs>(args?: Prisma.SelectSubset<T, fiscal_periodDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends fiscal_periodUpdateManyArgs>(args: Prisma.SelectSubset<T, fiscal_periodUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends fiscal_periodUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, fiscal_periodUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends fiscal_periodUpsertArgs>(args: Prisma.SelectSubset<T, fiscal_periodUpsertArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends fiscal_periodCountArgs>(args?: Prisma.Subset<T, fiscal_periodCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Fiscal_periodCountAggregateOutputType> : number>;
    aggregate<T extends Fiscal_periodAggregateArgs>(args: Prisma.Subset<T, Fiscal_periodAggregateArgs>): Prisma.PrismaPromise<GetFiscal_periodAggregateType<T>>;
    groupBy<T extends fiscal_periodGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: fiscal_periodGroupByArgs['orderBy'];
    } : {
        orderBy?: fiscal_periodGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, fiscal_periodGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFiscal_periodGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: fiscal_periodFieldRefs;
}
export interface Prisma__fiscal_periodClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.tenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tenantDefaultArgs<ExtArgs>>): Prisma.Prisma__tenantClient<runtime.Types.Result.GetResult<Prisma.$tenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    journal_entry<T extends Prisma.fiscal_period$journal_entryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.fiscal_period$journal_entryArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface fiscal_periodFieldRefs {
    readonly id: Prisma.FieldRef<"fiscal_period", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"fiscal_period", 'BigInt'>;
    readonly start_date: Prisma.FieldRef<"fiscal_period", 'DateTime'>;
    readonly end_date: Prisma.FieldRef<"fiscal_period", 'DateTime'>;
    readonly is_closed: Prisma.FieldRef<"fiscal_period", 'Boolean'>;
}
export type fiscal_periodFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
    where: Prisma.fiscal_periodWhereUniqueInput;
};
export type fiscal_periodFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
    where: Prisma.fiscal_periodWhereUniqueInput;
};
export type fiscal_periodFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type fiscal_periodFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type fiscal_periodFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type fiscal_periodCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.fiscal_periodCreateInput, Prisma.fiscal_periodUncheckedCreateInput>;
};
export type fiscal_periodCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.fiscal_periodCreateManyInput | Prisma.fiscal_periodCreateManyInput[];
    skipDuplicates?: boolean;
};
export type fiscal_periodCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    data: Prisma.fiscal_periodCreateManyInput | Prisma.fiscal_periodCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.fiscal_periodIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type fiscal_periodUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.fiscal_periodUpdateInput, Prisma.fiscal_periodUncheckedUpdateInput>;
    where: Prisma.fiscal_periodWhereUniqueInput;
};
export type fiscal_periodUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.fiscal_periodUpdateManyMutationInput, Prisma.fiscal_periodUncheckedUpdateManyInput>;
    where?: Prisma.fiscal_periodWhereInput;
    limit?: number;
};
export type fiscal_periodUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.fiscal_periodUpdateManyMutationInput, Prisma.fiscal_periodUncheckedUpdateManyInput>;
    where?: Prisma.fiscal_periodWhereInput;
    limit?: number;
    include?: Prisma.fiscal_periodIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type fiscal_periodUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
    where: Prisma.fiscal_periodWhereUniqueInput;
    create: Prisma.XOR<Prisma.fiscal_periodCreateInput, Prisma.fiscal_periodUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.fiscal_periodUpdateInput, Prisma.fiscal_periodUncheckedUpdateInput>;
};
export type fiscal_periodDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
    where: Prisma.fiscal_periodWhereUniqueInput;
};
export type fiscal_periodDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.fiscal_periodWhereInput;
    limit?: number;
};
export type fiscal_period$journal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type fiscal_periodDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.fiscal_periodSelect<ExtArgs> | null;
    omit?: Prisma.fiscal_periodOmit<ExtArgs> | null;
    include?: Prisma.fiscal_periodInclude<ExtArgs> | null;
};
