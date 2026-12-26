import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type journal_lineModel = runtime.Types.Result.DefaultSelection<Prisma.$journal_linePayload>;
export type AggregateJournal_line = {
    _count: Journal_lineCountAggregateOutputType | null;
    _avg: Journal_lineAvgAggregateOutputType | null;
    _sum: Journal_lineSumAggregateOutputType | null;
    _min: Journal_lineMinAggregateOutputType | null;
    _max: Journal_lineMaxAggregateOutputType | null;
};
export type Journal_lineAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
    entry_id: number | null;
    account_id: number | null;
    debit: runtime.Decimal | null;
    credit: runtime.Decimal | null;
};
export type Journal_lineSumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    entry_id: bigint | null;
    account_id: bigint | null;
    debit: runtime.Decimal | null;
    credit: runtime.Decimal | null;
};
export type Journal_lineMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    entry_id: bigint | null;
    account_id: bigint | null;
    debit: runtime.Decimal | null;
    credit: runtime.Decimal | null;
};
export type Journal_lineMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    entry_id: bigint | null;
    account_id: bigint | null;
    debit: runtime.Decimal | null;
    credit: runtime.Decimal | null;
};
export type Journal_lineCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    entry_id: number;
    account_id: number;
    debit: number;
    credit: number;
    _all: number;
};
export type Journal_lineAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
    entry_id?: true;
    account_id?: true;
    debit?: true;
    credit?: true;
};
export type Journal_lineSumAggregateInputType = {
    id?: true;
    tenant_id?: true;
    entry_id?: true;
    account_id?: true;
    debit?: true;
    credit?: true;
};
export type Journal_lineMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    entry_id?: true;
    account_id?: true;
    debit?: true;
    credit?: true;
};
export type Journal_lineMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    entry_id?: true;
    account_id?: true;
    debit?: true;
    credit?: true;
};
export type Journal_lineCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    entry_id?: true;
    account_id?: true;
    debit?: true;
    credit?: true;
    _all?: true;
};
export type Journal_lineAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_lineWhereInput;
    orderBy?: Prisma.journal_lineOrderByWithRelationInput | Prisma.journal_lineOrderByWithRelationInput[];
    cursor?: Prisma.journal_lineWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Journal_lineCountAggregateInputType;
    _avg?: Journal_lineAvgAggregateInputType;
    _sum?: Journal_lineSumAggregateInputType;
    _min?: Journal_lineMinAggregateInputType;
    _max?: Journal_lineMaxAggregateInputType;
};
export type GetJournal_lineAggregateType<T extends Journal_lineAggregateArgs> = {
    [P in keyof T & keyof AggregateJournal_line]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateJournal_line[P]> : Prisma.GetScalarType<T[P], AggregateJournal_line[P]>;
};
export type journal_lineGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_lineWhereInput;
    orderBy?: Prisma.journal_lineOrderByWithAggregationInput | Prisma.journal_lineOrderByWithAggregationInput[];
    by: Prisma.Journal_lineScalarFieldEnum[] | Prisma.Journal_lineScalarFieldEnum;
    having?: Prisma.journal_lineScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Journal_lineCountAggregateInputType | true;
    _avg?: Journal_lineAvgAggregateInputType;
    _sum?: Journal_lineSumAggregateInputType;
    _min?: Journal_lineMinAggregateInputType;
    _max?: Journal_lineMaxAggregateInputType;
};
export type Journal_lineGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    entry_id: bigint;
    account_id: bigint;
    debit: runtime.Decimal;
    credit: runtime.Decimal;
    _count: Journal_lineCountAggregateOutputType | null;
    _avg: Journal_lineAvgAggregateOutputType | null;
    _sum: Journal_lineSumAggregateOutputType | null;
    _min: Journal_lineMinAggregateOutputType | null;
    _max: Journal_lineMaxAggregateOutputType | null;
};
export type GetJournal_lineGroupByPayload<T extends journal_lineGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Journal_lineGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Journal_lineGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Journal_lineGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Journal_lineGroupByOutputType[P]>;
}>>;
export type journal_lineWhereInput = {
    AND?: Prisma.journal_lineWhereInput | Prisma.journal_lineWhereInput[];
    OR?: Prisma.journal_lineWhereInput[];
    NOT?: Prisma.journal_lineWhereInput | Prisma.journal_lineWhereInput[];
    id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    entry_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    account_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    debit?: Prisma.DecimalFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    account?: Prisma.XOR<Prisma.AccountScalarRelationFilter, Prisma.accountWhereInput>;
    journal_entry?: Prisma.XOR<Prisma.Journal_entryScalarRelationFilter, Prisma.journal_entryWhereInput>;
};
export type journal_lineOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    entry_id?: Prisma.SortOrder;
    account_id?: Prisma.SortOrder;
    debit?: Prisma.SortOrder;
    credit?: Prisma.SortOrder;
    account?: Prisma.accountOrderByWithRelationInput;
    journal_entry?: Prisma.journal_entryOrderByWithRelationInput;
};
export type journal_lineWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.journal_lineWhereInput | Prisma.journal_lineWhereInput[];
    OR?: Prisma.journal_lineWhereInput[];
    NOT?: Prisma.journal_lineWhereInput | Prisma.journal_lineWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    entry_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    account_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    debit?: Prisma.DecimalFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    account?: Prisma.XOR<Prisma.AccountScalarRelationFilter, Prisma.accountWhereInput>;
    journal_entry?: Prisma.XOR<Prisma.Journal_entryScalarRelationFilter, Prisma.journal_entryWhereInput>;
}, "id">;
export type journal_lineOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    entry_id?: Prisma.SortOrder;
    account_id?: Prisma.SortOrder;
    debit?: Prisma.SortOrder;
    credit?: Prisma.SortOrder;
    _count?: Prisma.journal_lineCountOrderByAggregateInput;
    _avg?: Prisma.journal_lineAvgOrderByAggregateInput;
    _max?: Prisma.journal_lineMaxOrderByAggregateInput;
    _min?: Prisma.journal_lineMinOrderByAggregateInput;
    _sum?: Prisma.journal_lineSumOrderByAggregateInput;
};
export type journal_lineScalarWhereWithAggregatesInput = {
    AND?: Prisma.journal_lineScalarWhereWithAggregatesInput | Prisma.journal_lineScalarWhereWithAggregatesInput[];
    OR?: Prisma.journal_lineScalarWhereWithAggregatesInput[];
    NOT?: Prisma.journal_lineScalarWhereWithAggregatesInput | Prisma.journal_lineScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"journal_line"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"journal_line"> | bigint | number;
    entry_id?: Prisma.BigIntWithAggregatesFilter<"journal_line"> | bigint | number;
    account_id?: Prisma.BigIntWithAggregatesFilter<"journal_line"> | bigint | number;
    debit?: Prisma.DecimalWithAggregatesFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalWithAggregatesFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineCreateInput = {
    id?: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    account: Prisma.accountCreateNestedOneWithoutJournal_lineInput;
    journal_entry: Prisma.journal_entryCreateNestedOneWithoutJournal_lineInput;
};
export type journal_lineUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    entry_id: bigint | number;
    account_id: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    account?: Prisma.accountUpdateOneRequiredWithoutJournal_lineNestedInput;
    journal_entry?: Prisma.journal_entryUpdateOneRequiredWithoutJournal_lineNestedInput;
};
export type journal_lineUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    account_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    entry_id: bigint | number;
    account_id: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    account_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type Journal_lineListRelationFilter = {
    every?: Prisma.journal_lineWhereInput;
    some?: Prisma.journal_lineWhereInput;
    none?: Prisma.journal_lineWhereInput;
};
export type journal_lineOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type journal_lineCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    entry_id?: Prisma.SortOrder;
    account_id?: Prisma.SortOrder;
    debit?: Prisma.SortOrder;
    credit?: Prisma.SortOrder;
};
export type journal_lineAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    entry_id?: Prisma.SortOrder;
    account_id?: Prisma.SortOrder;
    debit?: Prisma.SortOrder;
    credit?: Prisma.SortOrder;
};
export type journal_lineMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    entry_id?: Prisma.SortOrder;
    account_id?: Prisma.SortOrder;
    debit?: Prisma.SortOrder;
    credit?: Prisma.SortOrder;
};
export type journal_lineMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    entry_id?: Prisma.SortOrder;
    account_id?: Prisma.SortOrder;
    debit?: Prisma.SortOrder;
    credit?: Prisma.SortOrder;
};
export type journal_lineSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    entry_id?: Prisma.SortOrder;
    account_id?: Prisma.SortOrder;
    debit?: Prisma.SortOrder;
    credit?: Prisma.SortOrder;
};
export type journal_lineCreateNestedManyWithoutAccountInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutAccountInput, Prisma.journal_lineUncheckedCreateWithoutAccountInput> | Prisma.journal_lineCreateWithoutAccountInput[] | Prisma.journal_lineUncheckedCreateWithoutAccountInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutAccountInput | Prisma.journal_lineCreateOrConnectWithoutAccountInput[];
    createMany?: Prisma.journal_lineCreateManyAccountInputEnvelope;
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
};
export type journal_lineUncheckedCreateNestedManyWithoutAccountInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutAccountInput, Prisma.journal_lineUncheckedCreateWithoutAccountInput> | Prisma.journal_lineCreateWithoutAccountInput[] | Prisma.journal_lineUncheckedCreateWithoutAccountInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutAccountInput | Prisma.journal_lineCreateOrConnectWithoutAccountInput[];
    createMany?: Prisma.journal_lineCreateManyAccountInputEnvelope;
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
};
export type journal_lineUpdateManyWithoutAccountNestedInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutAccountInput, Prisma.journal_lineUncheckedCreateWithoutAccountInput> | Prisma.journal_lineCreateWithoutAccountInput[] | Prisma.journal_lineUncheckedCreateWithoutAccountInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutAccountInput | Prisma.journal_lineCreateOrConnectWithoutAccountInput[];
    upsert?: Prisma.journal_lineUpsertWithWhereUniqueWithoutAccountInput | Prisma.journal_lineUpsertWithWhereUniqueWithoutAccountInput[];
    createMany?: Prisma.journal_lineCreateManyAccountInputEnvelope;
    set?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    disconnect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    delete?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    update?: Prisma.journal_lineUpdateWithWhereUniqueWithoutAccountInput | Prisma.journal_lineUpdateWithWhereUniqueWithoutAccountInput[];
    updateMany?: Prisma.journal_lineUpdateManyWithWhereWithoutAccountInput | Prisma.journal_lineUpdateManyWithWhereWithoutAccountInput[];
    deleteMany?: Prisma.journal_lineScalarWhereInput | Prisma.journal_lineScalarWhereInput[];
};
export type journal_lineUncheckedUpdateManyWithoutAccountNestedInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutAccountInput, Prisma.journal_lineUncheckedCreateWithoutAccountInput> | Prisma.journal_lineCreateWithoutAccountInput[] | Prisma.journal_lineUncheckedCreateWithoutAccountInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutAccountInput | Prisma.journal_lineCreateOrConnectWithoutAccountInput[];
    upsert?: Prisma.journal_lineUpsertWithWhereUniqueWithoutAccountInput | Prisma.journal_lineUpsertWithWhereUniqueWithoutAccountInput[];
    createMany?: Prisma.journal_lineCreateManyAccountInputEnvelope;
    set?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    disconnect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    delete?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    update?: Prisma.journal_lineUpdateWithWhereUniqueWithoutAccountInput | Prisma.journal_lineUpdateWithWhereUniqueWithoutAccountInput[];
    updateMany?: Prisma.journal_lineUpdateManyWithWhereWithoutAccountInput | Prisma.journal_lineUpdateManyWithWhereWithoutAccountInput[];
    deleteMany?: Prisma.journal_lineScalarWhereInput | Prisma.journal_lineScalarWhereInput[];
};
export type journal_lineCreateNestedManyWithoutJournal_entryInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutJournal_entryInput, Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput> | Prisma.journal_lineCreateWithoutJournal_entryInput[] | Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput | Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput[];
    createMany?: Prisma.journal_lineCreateManyJournal_entryInputEnvelope;
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
};
export type journal_lineUncheckedCreateNestedManyWithoutJournal_entryInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutJournal_entryInput, Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput> | Prisma.journal_lineCreateWithoutJournal_entryInput[] | Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput | Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput[];
    createMany?: Prisma.journal_lineCreateManyJournal_entryInputEnvelope;
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
};
export type journal_lineUpdateManyWithoutJournal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutJournal_entryInput, Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput> | Prisma.journal_lineCreateWithoutJournal_entryInput[] | Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput | Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput[];
    upsert?: Prisma.journal_lineUpsertWithWhereUniqueWithoutJournal_entryInput | Prisma.journal_lineUpsertWithWhereUniqueWithoutJournal_entryInput[];
    createMany?: Prisma.journal_lineCreateManyJournal_entryInputEnvelope;
    set?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    disconnect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    delete?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    update?: Prisma.journal_lineUpdateWithWhereUniqueWithoutJournal_entryInput | Prisma.journal_lineUpdateWithWhereUniqueWithoutJournal_entryInput[];
    updateMany?: Prisma.journal_lineUpdateManyWithWhereWithoutJournal_entryInput | Prisma.journal_lineUpdateManyWithWhereWithoutJournal_entryInput[];
    deleteMany?: Prisma.journal_lineScalarWhereInput | Prisma.journal_lineScalarWhereInput[];
};
export type journal_lineUncheckedUpdateManyWithoutJournal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.journal_lineCreateWithoutJournal_entryInput, Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput> | Prisma.journal_lineCreateWithoutJournal_entryInput[] | Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput[];
    connectOrCreate?: Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput | Prisma.journal_lineCreateOrConnectWithoutJournal_entryInput[];
    upsert?: Prisma.journal_lineUpsertWithWhereUniqueWithoutJournal_entryInput | Prisma.journal_lineUpsertWithWhereUniqueWithoutJournal_entryInput[];
    createMany?: Prisma.journal_lineCreateManyJournal_entryInputEnvelope;
    set?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    disconnect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    delete?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    connect?: Prisma.journal_lineWhereUniqueInput | Prisma.journal_lineWhereUniqueInput[];
    update?: Prisma.journal_lineUpdateWithWhereUniqueWithoutJournal_entryInput | Prisma.journal_lineUpdateWithWhereUniqueWithoutJournal_entryInput[];
    updateMany?: Prisma.journal_lineUpdateManyWithWhereWithoutJournal_entryInput | Prisma.journal_lineUpdateManyWithWhereWithoutJournal_entryInput[];
    deleteMany?: Prisma.journal_lineScalarWhereInput | Prisma.journal_lineScalarWhereInput[];
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineCreateWithoutAccountInput = {
    id?: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    journal_entry: Prisma.journal_entryCreateNestedOneWithoutJournal_lineInput;
};
export type journal_lineUncheckedCreateWithoutAccountInput = {
    id?: bigint | number;
    entry_id: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineCreateOrConnectWithoutAccountInput = {
    where: Prisma.journal_lineWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_lineCreateWithoutAccountInput, Prisma.journal_lineUncheckedCreateWithoutAccountInput>;
};
export type journal_lineCreateManyAccountInputEnvelope = {
    data: Prisma.journal_lineCreateManyAccountInput | Prisma.journal_lineCreateManyAccountInput[];
    skipDuplicates?: boolean;
};
export type journal_lineUpsertWithWhereUniqueWithoutAccountInput = {
    where: Prisma.journal_lineWhereUniqueInput;
    update: Prisma.XOR<Prisma.journal_lineUpdateWithoutAccountInput, Prisma.journal_lineUncheckedUpdateWithoutAccountInput>;
    create: Prisma.XOR<Prisma.journal_lineCreateWithoutAccountInput, Prisma.journal_lineUncheckedCreateWithoutAccountInput>;
};
export type journal_lineUpdateWithWhereUniqueWithoutAccountInput = {
    where: Prisma.journal_lineWhereUniqueInput;
    data: Prisma.XOR<Prisma.journal_lineUpdateWithoutAccountInput, Prisma.journal_lineUncheckedUpdateWithoutAccountInput>;
};
export type journal_lineUpdateManyWithWhereWithoutAccountInput = {
    where: Prisma.journal_lineScalarWhereInput;
    data: Prisma.XOR<Prisma.journal_lineUpdateManyMutationInput, Prisma.journal_lineUncheckedUpdateManyWithoutAccountInput>;
};
export type journal_lineScalarWhereInput = {
    AND?: Prisma.journal_lineScalarWhereInput | Prisma.journal_lineScalarWhereInput[];
    OR?: Prisma.journal_lineScalarWhereInput[];
    NOT?: Prisma.journal_lineScalarWhereInput | Prisma.journal_lineScalarWhereInput[];
    id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    entry_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    account_id?: Prisma.BigIntFilter<"journal_line"> | bigint | number;
    debit?: Prisma.DecimalFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFilter<"journal_line"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    account: Prisma.accountCreateNestedOneWithoutJournal_lineInput;
};
export type journal_lineUncheckedCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    account_id: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineCreateOrConnectWithoutJournal_entryInput = {
    where: Prisma.journal_lineWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_lineCreateWithoutJournal_entryInput, Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput>;
};
export type journal_lineCreateManyJournal_entryInputEnvelope = {
    data: Prisma.journal_lineCreateManyJournal_entryInput | Prisma.journal_lineCreateManyJournal_entryInput[];
    skipDuplicates?: boolean;
};
export type journal_lineUpsertWithWhereUniqueWithoutJournal_entryInput = {
    where: Prisma.journal_lineWhereUniqueInput;
    update: Prisma.XOR<Prisma.journal_lineUpdateWithoutJournal_entryInput, Prisma.journal_lineUncheckedUpdateWithoutJournal_entryInput>;
    create: Prisma.XOR<Prisma.journal_lineCreateWithoutJournal_entryInput, Prisma.journal_lineUncheckedCreateWithoutJournal_entryInput>;
};
export type journal_lineUpdateWithWhereUniqueWithoutJournal_entryInput = {
    where: Prisma.journal_lineWhereUniqueInput;
    data: Prisma.XOR<Prisma.journal_lineUpdateWithoutJournal_entryInput, Prisma.journal_lineUncheckedUpdateWithoutJournal_entryInput>;
};
export type journal_lineUpdateManyWithWhereWithoutJournal_entryInput = {
    where: Prisma.journal_lineScalarWhereInput;
    data: Prisma.XOR<Prisma.journal_lineUpdateManyMutationInput, Prisma.journal_lineUncheckedUpdateManyWithoutJournal_entryInput>;
};
export type journal_lineCreateManyAccountInput = {
    id?: bigint | number;
    entry_id: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineUpdateWithoutAccountInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    journal_entry?: Prisma.journal_entryUpdateOneRequiredWithoutJournal_lineNestedInput;
};
export type journal_lineUncheckedUpdateWithoutAccountInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineUncheckedUpdateManyWithoutAccountInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineCreateManyJournal_entryInput = {
    id?: bigint | number;
    account_id: bigint | number;
    debit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    account?: Prisma.accountUpdateOneRequiredWithoutJournal_lineNestedInput;
};
export type journal_lineUncheckedUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    account_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineUncheckedUpdateManyWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    account_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    debit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    credit?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type journal_lineSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    entry_id?: boolean;
    account_id?: boolean;
    debit?: boolean;
    credit?: boolean;
    account?: boolean | Prisma.accountDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["journal_line"]>;
export type journal_lineSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    entry_id?: boolean;
    account_id?: boolean;
    debit?: boolean;
    credit?: boolean;
    account?: boolean | Prisma.accountDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["journal_line"]>;
export type journal_lineSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    entry_id?: boolean;
    account_id?: boolean;
    debit?: boolean;
    credit?: boolean;
    account?: boolean | Prisma.accountDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["journal_line"]>;
export type journal_lineSelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    entry_id?: boolean;
    account_id?: boolean;
    debit?: boolean;
    credit?: boolean;
};
export type journal_lineOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "entry_id" | "account_id" | "debit" | "credit", ExtArgs["result"]["journal_line"]>;
export type journal_lineInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    account?: boolean | Prisma.accountDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entryDefaultArgs<ExtArgs>;
};
export type journal_lineIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    account?: boolean | Prisma.accountDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entryDefaultArgs<ExtArgs>;
};
export type journal_lineIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    account?: boolean | Prisma.accountDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entryDefaultArgs<ExtArgs>;
};
export type $journal_linePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "journal_line";
    objects: {
        account: Prisma.$accountPayload<ExtArgs>;
        journal_entry: Prisma.$journal_entryPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        entry_id: bigint;
        account_id: bigint;
        debit: runtime.Decimal;
        credit: runtime.Decimal;
    }, ExtArgs["result"]["journal_line"]>;
    composites: {};
};
export type journal_lineGetPayload<S extends boolean | null | undefined | journal_lineDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$journal_linePayload, S>;
export type journal_lineCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<journal_lineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Journal_lineCountAggregateInputType | true;
};
export interface journal_lineDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['journal_line'];
        meta: {
            name: 'journal_line';
        };
    };
    findUnique<T extends journal_lineFindUniqueArgs>(args: Prisma.SelectSubset<T, journal_lineFindUniqueArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends journal_lineFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, journal_lineFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends journal_lineFindFirstArgs>(args?: Prisma.SelectSubset<T, journal_lineFindFirstArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends journal_lineFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, journal_lineFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends journal_lineFindManyArgs>(args?: Prisma.SelectSubset<T, journal_lineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends journal_lineCreateArgs>(args: Prisma.SelectSubset<T, journal_lineCreateArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends journal_lineCreateManyArgs>(args?: Prisma.SelectSubset<T, journal_lineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends journal_lineCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, journal_lineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends journal_lineDeleteArgs>(args: Prisma.SelectSubset<T, journal_lineDeleteArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends journal_lineUpdateArgs>(args: Prisma.SelectSubset<T, journal_lineUpdateArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends journal_lineDeleteManyArgs>(args?: Prisma.SelectSubset<T, journal_lineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends journal_lineUpdateManyArgs>(args: Prisma.SelectSubset<T, journal_lineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends journal_lineUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, journal_lineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends journal_lineUpsertArgs>(args: Prisma.SelectSubset<T, journal_lineUpsertArgs<ExtArgs>>): Prisma.Prisma__journal_lineClient<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends journal_lineCountArgs>(args?: Prisma.Subset<T, journal_lineCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Journal_lineCountAggregateOutputType> : number>;
    aggregate<T extends Journal_lineAggregateArgs>(args: Prisma.Subset<T, Journal_lineAggregateArgs>): Prisma.PrismaPromise<GetJournal_lineAggregateType<T>>;
    groupBy<T extends journal_lineGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: journal_lineGroupByArgs['orderBy'];
    } : {
        orderBy?: journal_lineGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, journal_lineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJournal_lineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: journal_lineFieldRefs;
}
export interface Prisma__journal_lineClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    account<T extends Prisma.accountDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.accountDefaultArgs<ExtArgs>>): Prisma.Prisma__accountClient<runtime.Types.Result.GetResult<Prisma.$accountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    journal_entry<T extends Prisma.journal_entryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.journal_entryDefaultArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface journal_lineFieldRefs {
    readonly id: Prisma.FieldRef<"journal_line", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"journal_line", 'BigInt'>;
    readonly entry_id: Prisma.FieldRef<"journal_line", 'BigInt'>;
    readonly account_id: Prisma.FieldRef<"journal_line", 'BigInt'>;
    readonly debit: Prisma.FieldRef<"journal_line", 'Decimal'>;
    readonly credit: Prisma.FieldRef<"journal_line", 'Decimal'>;
}
export type journal_lineFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
    where: Prisma.journal_lineWhereUniqueInput;
};
export type journal_lineFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
    where: Prisma.journal_lineWhereUniqueInput;
};
export type journal_lineFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type journal_lineFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type journal_lineFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type journal_lineCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.journal_lineCreateInput, Prisma.journal_lineUncheckedCreateInput>;
};
export type journal_lineCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.journal_lineCreateManyInput | Prisma.journal_lineCreateManyInput[];
    skipDuplicates?: boolean;
};
export type journal_lineCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    data: Prisma.journal_lineCreateManyInput | Prisma.journal_lineCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.journal_lineIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type journal_lineUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.journal_lineUpdateInput, Prisma.journal_lineUncheckedUpdateInput>;
    where: Prisma.journal_lineWhereUniqueInput;
};
export type journal_lineUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.journal_lineUpdateManyMutationInput, Prisma.journal_lineUncheckedUpdateManyInput>;
    where?: Prisma.journal_lineWhereInput;
    limit?: number;
};
export type journal_lineUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.journal_lineUpdateManyMutationInput, Prisma.journal_lineUncheckedUpdateManyInput>;
    where?: Prisma.journal_lineWhereInput;
    limit?: number;
    include?: Prisma.journal_lineIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type journal_lineUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
    where: Prisma.journal_lineWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_lineCreateInput, Prisma.journal_lineUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.journal_lineUpdateInput, Prisma.journal_lineUncheckedUpdateInput>;
};
export type journal_lineDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
    where: Prisma.journal_lineWhereUniqueInput;
};
export type journal_lineDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_lineWhereInput;
    limit?: number;
};
export type journal_lineDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_lineSelect<ExtArgs> | null;
    omit?: Prisma.journal_lineOmit<ExtArgs> | null;
    include?: Prisma.journal_lineInclude<ExtArgs> | null;
};
