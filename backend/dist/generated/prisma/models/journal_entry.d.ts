import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type journal_entryModel = runtime.Types.Result.DefaultSelection<Prisma.$journal_entryPayload>;
export type AggregateJournal_entry = {
    _count: Journal_entryCountAggregateOutputType | null;
    _avg: Journal_entryAvgAggregateOutputType | null;
    _sum: Journal_entrySumAggregateOutputType | null;
    _min: Journal_entryMinAggregateOutputType | null;
    _max: Journal_entryMaxAggregateOutputType | null;
};
export type Journal_entryAvgAggregateOutputType = {
    id: number | null;
    tenant_id: number | null;
    branch_id: number | null;
    period_id: number | null;
    created_by: number | null;
    reverses_id: number | null;
};
export type Journal_entrySumAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    branch_id: bigint | null;
    period_id: bigint | null;
    created_by: bigint | null;
    reverses_id: bigint | null;
};
export type Journal_entryMinAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    branch_id: bigint | null;
    period_id: bigint | null;
    entry_date: Date | null;
    memo: string | null;
    status: string | null;
    created_by: bigint | null;
    posted_at: Date | null;
    reverses_id: bigint | null;
};
export type Journal_entryMaxAggregateOutputType = {
    id: bigint | null;
    tenant_id: bigint | null;
    branch_id: bigint | null;
    period_id: bigint | null;
    entry_date: Date | null;
    memo: string | null;
    status: string | null;
    created_by: bigint | null;
    posted_at: Date | null;
    reverses_id: bigint | null;
};
export type Journal_entryCountAggregateOutputType = {
    id: number;
    tenant_id: number;
    branch_id: number;
    period_id: number;
    entry_date: number;
    memo: number;
    status: number;
    created_by: number;
    posted_at: number;
    reverses_id: number;
    _all: number;
};
export type Journal_entryAvgAggregateInputType = {
    id?: true;
    tenant_id?: true;
    branch_id?: true;
    period_id?: true;
    created_by?: true;
    reverses_id?: true;
};
export type Journal_entrySumAggregateInputType = {
    id?: true;
    tenant_id?: true;
    branch_id?: true;
    period_id?: true;
    created_by?: true;
    reverses_id?: true;
};
export type Journal_entryMinAggregateInputType = {
    id?: true;
    tenant_id?: true;
    branch_id?: true;
    period_id?: true;
    entry_date?: true;
    memo?: true;
    status?: true;
    created_by?: true;
    posted_at?: true;
    reverses_id?: true;
};
export type Journal_entryMaxAggregateInputType = {
    id?: true;
    tenant_id?: true;
    branch_id?: true;
    period_id?: true;
    entry_date?: true;
    memo?: true;
    status?: true;
    created_by?: true;
    posted_at?: true;
    reverses_id?: true;
};
export type Journal_entryCountAggregateInputType = {
    id?: true;
    tenant_id?: true;
    branch_id?: true;
    period_id?: true;
    entry_date?: true;
    memo?: true;
    status?: true;
    created_by?: true;
    posted_at?: true;
    reverses_id?: true;
    _all?: true;
};
export type Journal_entryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_entryWhereInput;
    orderBy?: Prisma.journal_entryOrderByWithRelationInput | Prisma.journal_entryOrderByWithRelationInput[];
    cursor?: Prisma.journal_entryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Journal_entryCountAggregateInputType;
    _avg?: Journal_entryAvgAggregateInputType;
    _sum?: Journal_entrySumAggregateInputType;
    _min?: Journal_entryMinAggregateInputType;
    _max?: Journal_entryMaxAggregateInputType;
};
export type GetJournal_entryAggregateType<T extends Journal_entryAggregateArgs> = {
    [P in keyof T & keyof AggregateJournal_entry]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateJournal_entry[P]> : Prisma.GetScalarType<T[P], AggregateJournal_entry[P]>;
};
export type journal_entryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_entryWhereInput;
    orderBy?: Prisma.journal_entryOrderByWithAggregationInput | Prisma.journal_entryOrderByWithAggregationInput[];
    by: Prisma.Journal_entryScalarFieldEnum[] | Prisma.Journal_entryScalarFieldEnum;
    having?: Prisma.journal_entryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Journal_entryCountAggregateInputType | true;
    _avg?: Journal_entryAvgAggregateInputType;
    _sum?: Journal_entrySumAggregateInputType;
    _min?: Journal_entryMinAggregateInputType;
    _max?: Journal_entryMaxAggregateInputType;
};
export type Journal_entryGroupByOutputType = {
    id: bigint;
    tenant_id: bigint;
    branch_id: bigint;
    period_id: bigint;
    entry_date: Date;
    memo: string;
    status: string;
    created_by: bigint;
    posted_at: Date | null;
    reverses_id: bigint | null;
    _count: Journal_entryCountAggregateOutputType | null;
    _avg: Journal_entryAvgAggregateOutputType | null;
    _sum: Journal_entrySumAggregateOutputType | null;
    _min: Journal_entryMinAggregateOutputType | null;
    _max: Journal_entryMaxAggregateOutputType | null;
};
export type GetJournal_entryGroupByPayload<T extends journal_entryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Journal_entryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Journal_entryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Journal_entryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Journal_entryGroupByOutputType[P]>;
}>>;
export type journal_entryWhereInput = {
    AND?: Prisma.journal_entryWhereInput | Prisma.journal_entryWhereInput[];
    OR?: Prisma.journal_entryWhereInput[];
    NOT?: Prisma.journal_entryWhereInput | Prisma.journal_entryWhereInput[];
    id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    branch_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    period_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    entry_date?: Prisma.DateTimeFilter<"journal_entry"> | Date | string;
    memo?: Prisma.StringFilter<"journal_entry"> | string;
    status?: Prisma.StringFilter<"journal_entry"> | string;
    created_by?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    posted_at?: Prisma.DateTimeNullableFilter<"journal_entry"> | Date | string | null;
    reverses_id?: Prisma.BigIntNullableFilter<"journal_entry"> | bigint | number | null;
    branch?: Prisma.XOR<Prisma.BranchScalarRelationFilter, Prisma.branchWhereInput>;
    app_user?: Prisma.XOR<Prisma.App_userScalarRelationFilter, Prisma.app_userWhereInput>;
    fiscal_period?: Prisma.XOR<Prisma.Fiscal_periodScalarRelationFilter, Prisma.fiscal_periodWhereInput>;
    journal_entry?: Prisma.XOR<Prisma.Journal_entryNullableScalarRelationFilter, Prisma.journal_entryWhereInput> | null;
    other_journal_entry?: Prisma.XOR<Prisma.Journal_entryNullableScalarRelationFilter, Prisma.journal_entryWhereInput> | null;
    journal_line?: Prisma.Journal_lineListRelationFilter;
};
export type journal_entryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    period_id?: Prisma.SortOrder;
    entry_date?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    posted_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    reverses_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    branch?: Prisma.branchOrderByWithRelationInput;
    app_user?: Prisma.app_userOrderByWithRelationInput;
    fiscal_period?: Prisma.fiscal_periodOrderByWithRelationInput;
    journal_entry?: Prisma.journal_entryOrderByWithRelationInput;
    other_journal_entry?: Prisma.journal_entryOrderByWithRelationInput;
    journal_line?: Prisma.journal_lineOrderByRelationAggregateInput;
};
export type journal_entryWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    reverses_id?: bigint | number;
    tenant_id_id?: Prisma.journal_entryTenant_idIdCompoundUniqueInput;
    tenant_id_reverses_id?: Prisma.journal_entryTenant_idReverses_idCompoundUniqueInput;
    AND?: Prisma.journal_entryWhereInput | Prisma.journal_entryWhereInput[];
    OR?: Prisma.journal_entryWhereInput[];
    NOT?: Prisma.journal_entryWhereInput | Prisma.journal_entryWhereInput[];
    tenant_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    branch_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    period_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    entry_date?: Prisma.DateTimeFilter<"journal_entry"> | Date | string;
    memo?: Prisma.StringFilter<"journal_entry"> | string;
    status?: Prisma.StringFilter<"journal_entry"> | string;
    created_by?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    posted_at?: Prisma.DateTimeNullableFilter<"journal_entry"> | Date | string | null;
    branch?: Prisma.XOR<Prisma.BranchScalarRelationFilter, Prisma.branchWhereInput>;
    app_user?: Prisma.XOR<Prisma.App_userScalarRelationFilter, Prisma.app_userWhereInput>;
    fiscal_period?: Prisma.XOR<Prisma.Fiscal_periodScalarRelationFilter, Prisma.fiscal_periodWhereInput>;
    journal_entry?: Prisma.XOR<Prisma.Journal_entryNullableScalarRelationFilter, Prisma.journal_entryWhereInput> | null;
    other_journal_entry?: Prisma.XOR<Prisma.Journal_entryNullableScalarRelationFilter, Prisma.journal_entryWhereInput> | null;
    journal_line?: Prisma.Journal_lineListRelationFilter;
}, "id" | "reverses_id" | "tenant_id_id" | "tenant_id_reverses_id">;
export type journal_entryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    period_id?: Prisma.SortOrder;
    entry_date?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    posted_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    reverses_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.journal_entryCountOrderByAggregateInput;
    _avg?: Prisma.journal_entryAvgOrderByAggregateInput;
    _max?: Prisma.journal_entryMaxOrderByAggregateInput;
    _min?: Prisma.journal_entryMinOrderByAggregateInput;
    _sum?: Prisma.journal_entrySumOrderByAggregateInput;
};
export type journal_entryScalarWhereWithAggregatesInput = {
    AND?: Prisma.journal_entryScalarWhereWithAggregatesInput | Prisma.journal_entryScalarWhereWithAggregatesInput[];
    OR?: Prisma.journal_entryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.journal_entryScalarWhereWithAggregatesInput | Prisma.journal_entryScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"journal_entry"> | bigint | number;
    tenant_id?: Prisma.BigIntWithAggregatesFilter<"journal_entry"> | bigint | number;
    branch_id?: Prisma.BigIntWithAggregatesFilter<"journal_entry"> | bigint | number;
    period_id?: Prisma.BigIntWithAggregatesFilter<"journal_entry"> | bigint | number;
    entry_date?: Prisma.DateTimeWithAggregatesFilter<"journal_entry"> | Date | string;
    memo?: Prisma.StringWithAggregatesFilter<"journal_entry"> | string;
    status?: Prisma.StringWithAggregatesFilter<"journal_entry"> | string;
    created_by?: Prisma.BigIntWithAggregatesFilter<"journal_entry"> | bigint | number;
    posted_at?: Prisma.DateTimeNullableWithAggregatesFilter<"journal_entry"> | Date | string | null;
    reverses_id?: Prisma.BigIntNullableWithAggregatesFilter<"journal_entry"> | bigint | number | null;
};
export type journal_entryCreateInput = {
    id?: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    branch: Prisma.branchCreateNestedOneWithoutJournal_entryInput;
    app_user: Prisma.app_userCreateNestedOneWithoutJournal_entryInput;
    fiscal_period: Prisma.fiscal_periodCreateNestedOneWithoutJournal_entryInput;
    journal_entry?: Prisma.journal_entryCreateNestedOneWithoutOther_journal_entryInput;
    other_journal_entry?: Prisma.journal_entryCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryUncheckedCreateInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    branch_id: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    branch?: Prisma.branchUpdateOneRequiredWithoutJournal_entryNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutJournal_entryNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateOneRequiredWithoutJournal_entryNestedInput;
    journal_entry?: Prisma.journal_entryUpdateOneWithoutOther_journal_entryNestedInput;
    other_journal_entry?: Prisma.journal_entryUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryCreateManyInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    branch_id: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
};
export type journal_entryUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type journal_entryUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
};
export type Journal_entryListRelationFilter = {
    every?: Prisma.journal_entryWhereInput;
    some?: Prisma.journal_entryWhereInput;
    none?: Prisma.journal_entryWhereInput;
};
export type journal_entryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type Journal_entryNullableScalarRelationFilter = {
    is?: Prisma.journal_entryWhereInput | null;
    isNot?: Prisma.journal_entryWhereInput | null;
};
export type journal_entryTenant_idIdCompoundUniqueInput = {
    tenant_id: bigint | number;
    id: bigint | number;
};
export type journal_entryTenant_idReverses_idCompoundUniqueInput = {
    tenant_id: bigint | number;
    reverses_id: bigint | number;
};
export type journal_entryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    period_id?: Prisma.SortOrder;
    entry_date?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    posted_at?: Prisma.SortOrder;
    reverses_id?: Prisma.SortOrder;
};
export type journal_entryAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    period_id?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    reverses_id?: Prisma.SortOrder;
};
export type journal_entryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    period_id?: Prisma.SortOrder;
    entry_date?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    posted_at?: Prisma.SortOrder;
    reverses_id?: Prisma.SortOrder;
};
export type journal_entryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    period_id?: Prisma.SortOrder;
    entry_date?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    posted_at?: Prisma.SortOrder;
    reverses_id?: Prisma.SortOrder;
};
export type journal_entrySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenant_id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    period_id?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    reverses_id?: Prisma.SortOrder;
};
export type Journal_entryScalarRelationFilter = {
    is?: Prisma.journal_entryWhereInput;
    isNot?: Prisma.journal_entryWhereInput;
};
export type journal_entryCreateNestedManyWithoutApp_userInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutApp_userInput, Prisma.journal_entryUncheckedCreateWithoutApp_userInput> | Prisma.journal_entryCreateWithoutApp_userInput[] | Prisma.journal_entryUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutApp_userInput | Prisma.journal_entryCreateOrConnectWithoutApp_userInput[];
    createMany?: Prisma.journal_entryCreateManyApp_userInputEnvelope;
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
};
export type journal_entryUncheckedCreateNestedManyWithoutApp_userInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutApp_userInput, Prisma.journal_entryUncheckedCreateWithoutApp_userInput> | Prisma.journal_entryCreateWithoutApp_userInput[] | Prisma.journal_entryUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutApp_userInput | Prisma.journal_entryCreateOrConnectWithoutApp_userInput[];
    createMany?: Prisma.journal_entryCreateManyApp_userInputEnvelope;
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
};
export type journal_entryUpdateManyWithoutApp_userNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutApp_userInput, Prisma.journal_entryUncheckedCreateWithoutApp_userInput> | Prisma.journal_entryCreateWithoutApp_userInput[] | Prisma.journal_entryUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutApp_userInput | Prisma.journal_entryCreateOrConnectWithoutApp_userInput[];
    upsert?: Prisma.journal_entryUpsertWithWhereUniqueWithoutApp_userInput | Prisma.journal_entryUpsertWithWhereUniqueWithoutApp_userInput[];
    createMany?: Prisma.journal_entryCreateManyApp_userInputEnvelope;
    set?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    disconnect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    delete?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    update?: Prisma.journal_entryUpdateWithWhereUniqueWithoutApp_userInput | Prisma.journal_entryUpdateWithWhereUniqueWithoutApp_userInput[];
    updateMany?: Prisma.journal_entryUpdateManyWithWhereWithoutApp_userInput | Prisma.journal_entryUpdateManyWithWhereWithoutApp_userInput[];
    deleteMany?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
};
export type journal_entryUncheckedUpdateManyWithoutApp_userNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutApp_userInput, Prisma.journal_entryUncheckedCreateWithoutApp_userInput> | Prisma.journal_entryCreateWithoutApp_userInput[] | Prisma.journal_entryUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutApp_userInput | Prisma.journal_entryCreateOrConnectWithoutApp_userInput[];
    upsert?: Prisma.journal_entryUpsertWithWhereUniqueWithoutApp_userInput | Prisma.journal_entryUpsertWithWhereUniqueWithoutApp_userInput[];
    createMany?: Prisma.journal_entryCreateManyApp_userInputEnvelope;
    set?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    disconnect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    delete?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    update?: Prisma.journal_entryUpdateWithWhereUniqueWithoutApp_userInput | Prisma.journal_entryUpdateWithWhereUniqueWithoutApp_userInput[];
    updateMany?: Prisma.journal_entryUpdateManyWithWhereWithoutApp_userInput | Prisma.journal_entryUpdateManyWithWhereWithoutApp_userInput[];
    deleteMany?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
};
export type journal_entryCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutBranchInput, Prisma.journal_entryUncheckedCreateWithoutBranchInput> | Prisma.journal_entryCreateWithoutBranchInput[] | Prisma.journal_entryUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutBranchInput | Prisma.journal_entryCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.journal_entryCreateManyBranchInputEnvelope;
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
};
export type journal_entryUncheckedCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutBranchInput, Prisma.journal_entryUncheckedCreateWithoutBranchInput> | Prisma.journal_entryCreateWithoutBranchInput[] | Prisma.journal_entryUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutBranchInput | Prisma.journal_entryCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.journal_entryCreateManyBranchInputEnvelope;
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
};
export type journal_entryUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutBranchInput, Prisma.journal_entryUncheckedCreateWithoutBranchInput> | Prisma.journal_entryCreateWithoutBranchInput[] | Prisma.journal_entryUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutBranchInput | Prisma.journal_entryCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.journal_entryUpsertWithWhereUniqueWithoutBranchInput | Prisma.journal_entryUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.journal_entryCreateManyBranchInputEnvelope;
    set?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    disconnect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    delete?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    update?: Prisma.journal_entryUpdateWithWhereUniqueWithoutBranchInput | Prisma.journal_entryUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.journal_entryUpdateManyWithWhereWithoutBranchInput | Prisma.journal_entryUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
};
export type journal_entryUncheckedUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutBranchInput, Prisma.journal_entryUncheckedCreateWithoutBranchInput> | Prisma.journal_entryCreateWithoutBranchInput[] | Prisma.journal_entryUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutBranchInput | Prisma.journal_entryCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.journal_entryUpsertWithWhereUniqueWithoutBranchInput | Prisma.journal_entryUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.journal_entryCreateManyBranchInputEnvelope;
    set?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    disconnect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    delete?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    update?: Prisma.journal_entryUpdateWithWhereUniqueWithoutBranchInput | Prisma.journal_entryUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.journal_entryUpdateManyWithWhereWithoutBranchInput | Prisma.journal_entryUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
};
export type journal_entryCreateNestedManyWithoutFiscal_periodInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput> | Prisma.journal_entryCreateWithoutFiscal_periodInput[] | Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput | Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput[];
    createMany?: Prisma.journal_entryCreateManyFiscal_periodInputEnvelope;
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
};
export type journal_entryUncheckedCreateNestedManyWithoutFiscal_periodInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput> | Prisma.journal_entryCreateWithoutFiscal_periodInput[] | Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput | Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput[];
    createMany?: Prisma.journal_entryCreateManyFiscal_periodInputEnvelope;
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
};
export type journal_entryUpdateManyWithoutFiscal_periodNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput> | Prisma.journal_entryCreateWithoutFiscal_periodInput[] | Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput | Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput[];
    upsert?: Prisma.journal_entryUpsertWithWhereUniqueWithoutFiscal_periodInput | Prisma.journal_entryUpsertWithWhereUniqueWithoutFiscal_periodInput[];
    createMany?: Prisma.journal_entryCreateManyFiscal_periodInputEnvelope;
    set?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    disconnect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    delete?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    update?: Prisma.journal_entryUpdateWithWhereUniqueWithoutFiscal_periodInput | Prisma.journal_entryUpdateWithWhereUniqueWithoutFiscal_periodInput[];
    updateMany?: Prisma.journal_entryUpdateManyWithWhereWithoutFiscal_periodInput | Prisma.journal_entryUpdateManyWithWhereWithoutFiscal_periodInput[];
    deleteMany?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
};
export type journal_entryUncheckedUpdateManyWithoutFiscal_periodNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput> | Prisma.journal_entryCreateWithoutFiscal_periodInput[] | Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput[];
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput | Prisma.journal_entryCreateOrConnectWithoutFiscal_periodInput[];
    upsert?: Prisma.journal_entryUpsertWithWhereUniqueWithoutFiscal_periodInput | Prisma.journal_entryUpsertWithWhereUniqueWithoutFiscal_periodInput[];
    createMany?: Prisma.journal_entryCreateManyFiscal_periodInputEnvelope;
    set?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    disconnect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    delete?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    connect?: Prisma.journal_entryWhereUniqueInput | Prisma.journal_entryWhereUniqueInput[];
    update?: Prisma.journal_entryUpdateWithWhereUniqueWithoutFiscal_periodInput | Prisma.journal_entryUpdateWithWhereUniqueWithoutFiscal_periodInput[];
    updateMany?: Prisma.journal_entryUpdateManyWithWhereWithoutFiscal_periodInput | Prisma.journal_entryUpdateManyWithWhereWithoutFiscal_periodInput[];
    deleteMany?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
};
export type journal_entryCreateNestedOneWithoutOther_journal_entryInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutOther_journal_entryInput, Prisma.journal_entryUncheckedCreateWithoutOther_journal_entryInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutOther_journal_entryInput;
    connect?: Prisma.journal_entryWhereUniqueInput;
};
export type journal_entryCreateNestedOneWithoutJournal_entryInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_entryInput, Prisma.journal_entryUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutJournal_entryInput;
    connect?: Prisma.journal_entryWhereUniqueInput;
};
export type journal_entryUncheckedCreateNestedOneWithoutJournal_entryInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_entryInput, Prisma.journal_entryUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutJournal_entryInput;
    connect?: Prisma.journal_entryWhereUniqueInput;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type journal_entryUpdateOneWithoutOther_journal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutOther_journal_entryInput, Prisma.journal_entryUncheckedCreateWithoutOther_journal_entryInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutOther_journal_entryInput;
    upsert?: Prisma.journal_entryUpsertWithoutOther_journal_entryInput;
    disconnect?: Prisma.journal_entryWhereInput | boolean;
    delete?: Prisma.journal_entryWhereInput | boolean;
    connect?: Prisma.journal_entryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.journal_entryUpdateToOneWithWhereWithoutOther_journal_entryInput, Prisma.journal_entryUpdateWithoutOther_journal_entryInput>, Prisma.journal_entryUncheckedUpdateWithoutOther_journal_entryInput>;
};
export type journal_entryUpdateOneWithoutJournal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_entryInput, Prisma.journal_entryUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutJournal_entryInput;
    upsert?: Prisma.journal_entryUpsertWithoutJournal_entryInput;
    disconnect?: Prisma.journal_entryWhereInput | boolean;
    delete?: Prisma.journal_entryWhereInput | boolean;
    connect?: Prisma.journal_entryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.journal_entryUpdateToOneWithWhereWithoutJournal_entryInput, Prisma.journal_entryUpdateWithoutJournal_entryInput>, Prisma.journal_entryUncheckedUpdateWithoutJournal_entryInput>;
};
export type journal_entryUncheckedUpdateOneWithoutJournal_entryNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_entryInput, Prisma.journal_entryUncheckedCreateWithoutJournal_entryInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutJournal_entryInput;
    upsert?: Prisma.journal_entryUpsertWithoutJournal_entryInput;
    disconnect?: Prisma.journal_entryWhereInput | boolean;
    delete?: Prisma.journal_entryWhereInput | boolean;
    connect?: Prisma.journal_entryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.journal_entryUpdateToOneWithWhereWithoutJournal_entryInput, Prisma.journal_entryUpdateWithoutJournal_entryInput>, Prisma.journal_entryUncheckedUpdateWithoutJournal_entryInput>;
};
export type journal_entryCreateNestedOneWithoutJournal_lineInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_lineInput, Prisma.journal_entryUncheckedCreateWithoutJournal_lineInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutJournal_lineInput;
    connect?: Prisma.journal_entryWhereUniqueInput;
};
export type journal_entryUpdateOneRequiredWithoutJournal_lineNestedInput = {
    create?: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_lineInput, Prisma.journal_entryUncheckedCreateWithoutJournal_lineInput>;
    connectOrCreate?: Prisma.journal_entryCreateOrConnectWithoutJournal_lineInput;
    upsert?: Prisma.journal_entryUpsertWithoutJournal_lineInput;
    connect?: Prisma.journal_entryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.journal_entryUpdateToOneWithWhereWithoutJournal_lineInput, Prisma.journal_entryUpdateWithoutJournal_lineInput>, Prisma.journal_entryUncheckedUpdateWithoutJournal_lineInput>;
};
export type journal_entryCreateWithoutApp_userInput = {
    id?: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    branch: Prisma.branchCreateNestedOneWithoutJournal_entryInput;
    fiscal_period: Prisma.fiscal_periodCreateNestedOneWithoutJournal_entryInput;
    journal_entry?: Prisma.journal_entryCreateNestedOneWithoutOther_journal_entryInput;
    other_journal_entry?: Prisma.journal_entryCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryUncheckedCreateWithoutApp_userInput = {
    id?: bigint | number;
    branch_id: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryCreateOrConnectWithoutApp_userInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutApp_userInput, Prisma.journal_entryUncheckedCreateWithoutApp_userInput>;
};
export type journal_entryCreateManyApp_userInputEnvelope = {
    data: Prisma.journal_entryCreateManyApp_userInput | Prisma.journal_entryCreateManyApp_userInput[];
    skipDuplicates?: boolean;
};
export type journal_entryUpsertWithWhereUniqueWithoutApp_userInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    update: Prisma.XOR<Prisma.journal_entryUpdateWithoutApp_userInput, Prisma.journal_entryUncheckedUpdateWithoutApp_userInput>;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutApp_userInput, Prisma.journal_entryUncheckedCreateWithoutApp_userInput>;
};
export type journal_entryUpdateWithWhereUniqueWithoutApp_userInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateWithoutApp_userInput, Prisma.journal_entryUncheckedUpdateWithoutApp_userInput>;
};
export type journal_entryUpdateManyWithWhereWithoutApp_userInput = {
    where: Prisma.journal_entryScalarWhereInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateManyMutationInput, Prisma.journal_entryUncheckedUpdateManyWithoutApp_userInput>;
};
export type journal_entryScalarWhereInput = {
    AND?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
    OR?: Prisma.journal_entryScalarWhereInput[];
    NOT?: Prisma.journal_entryScalarWhereInput | Prisma.journal_entryScalarWhereInput[];
    id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    tenant_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    branch_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    period_id?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    entry_date?: Prisma.DateTimeFilter<"journal_entry"> | Date | string;
    memo?: Prisma.StringFilter<"journal_entry"> | string;
    status?: Prisma.StringFilter<"journal_entry"> | string;
    created_by?: Prisma.BigIntFilter<"journal_entry"> | bigint | number;
    posted_at?: Prisma.DateTimeNullableFilter<"journal_entry"> | Date | string | null;
    reverses_id?: Prisma.BigIntNullableFilter<"journal_entry"> | bigint | number | null;
};
export type journal_entryCreateWithoutBranchInput = {
    id?: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    app_user: Prisma.app_userCreateNestedOneWithoutJournal_entryInput;
    fiscal_period: Prisma.fiscal_periodCreateNestedOneWithoutJournal_entryInput;
    journal_entry?: Prisma.journal_entryCreateNestedOneWithoutOther_journal_entryInput;
    other_journal_entry?: Prisma.journal_entryCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryUncheckedCreateWithoutBranchInput = {
    id?: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryCreateOrConnectWithoutBranchInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutBranchInput, Prisma.journal_entryUncheckedCreateWithoutBranchInput>;
};
export type journal_entryCreateManyBranchInputEnvelope = {
    data: Prisma.journal_entryCreateManyBranchInput | Prisma.journal_entryCreateManyBranchInput[];
    skipDuplicates?: boolean;
};
export type journal_entryUpsertWithWhereUniqueWithoutBranchInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    update: Prisma.XOR<Prisma.journal_entryUpdateWithoutBranchInput, Prisma.journal_entryUncheckedUpdateWithoutBranchInput>;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutBranchInput, Prisma.journal_entryUncheckedCreateWithoutBranchInput>;
};
export type journal_entryUpdateWithWhereUniqueWithoutBranchInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateWithoutBranchInput, Prisma.journal_entryUncheckedUpdateWithoutBranchInput>;
};
export type journal_entryUpdateManyWithWhereWithoutBranchInput = {
    where: Prisma.journal_entryScalarWhereInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateManyMutationInput, Prisma.journal_entryUncheckedUpdateManyWithoutBranchInput>;
};
export type journal_entryCreateWithoutFiscal_periodInput = {
    id?: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    branch: Prisma.branchCreateNestedOneWithoutJournal_entryInput;
    app_user: Prisma.app_userCreateNestedOneWithoutJournal_entryInput;
    journal_entry?: Prisma.journal_entryCreateNestedOneWithoutOther_journal_entryInput;
    other_journal_entry?: Prisma.journal_entryCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryUncheckedCreateWithoutFiscal_periodInput = {
    id?: bigint | number;
    branch_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryCreateOrConnectWithoutFiscal_periodInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput>;
};
export type journal_entryCreateManyFiscal_periodInputEnvelope = {
    data: Prisma.journal_entryCreateManyFiscal_periodInput | Prisma.journal_entryCreateManyFiscal_periodInput[];
    skipDuplicates?: boolean;
};
export type journal_entryUpsertWithWhereUniqueWithoutFiscal_periodInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    update: Prisma.XOR<Prisma.journal_entryUpdateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedUpdateWithoutFiscal_periodInput>;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedCreateWithoutFiscal_periodInput>;
};
export type journal_entryUpdateWithWhereUniqueWithoutFiscal_periodInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateWithoutFiscal_periodInput, Prisma.journal_entryUncheckedUpdateWithoutFiscal_periodInput>;
};
export type journal_entryUpdateManyWithWhereWithoutFiscal_periodInput = {
    where: Prisma.journal_entryScalarWhereInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateManyMutationInput, Prisma.journal_entryUncheckedUpdateManyWithoutFiscal_periodInput>;
};
export type journal_entryCreateWithoutOther_journal_entryInput = {
    id?: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    branch: Prisma.branchCreateNestedOneWithoutJournal_entryInput;
    app_user: Prisma.app_userCreateNestedOneWithoutJournal_entryInput;
    fiscal_period: Prisma.fiscal_periodCreateNestedOneWithoutJournal_entryInput;
    journal_entry?: Prisma.journal_entryCreateNestedOneWithoutOther_journal_entryInput;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryUncheckedCreateWithoutOther_journal_entryInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    branch_id: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryCreateOrConnectWithoutOther_journal_entryInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutOther_journal_entryInput, Prisma.journal_entryUncheckedCreateWithoutOther_journal_entryInput>;
};
export type journal_entryCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    branch: Prisma.branchCreateNestedOneWithoutJournal_entryInput;
    app_user: Prisma.app_userCreateNestedOneWithoutJournal_entryInput;
    fiscal_period: Prisma.fiscal_periodCreateNestedOneWithoutJournal_entryInput;
    other_journal_entry?: Prisma.journal_entryCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryUncheckedCreateWithoutJournal_entryInput = {
    id?: bigint | number;
    branch_id: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    other_journal_entry?: Prisma.journal_entryUncheckedCreateNestedOneWithoutJournal_entryInput;
    journal_line?: Prisma.journal_lineUncheckedCreateNestedManyWithoutJournal_entryInput;
};
export type journal_entryCreateOrConnectWithoutJournal_entryInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_entryInput, Prisma.journal_entryUncheckedCreateWithoutJournal_entryInput>;
};
export type journal_entryUpsertWithoutOther_journal_entryInput = {
    update: Prisma.XOR<Prisma.journal_entryUpdateWithoutOther_journal_entryInput, Prisma.journal_entryUncheckedUpdateWithoutOther_journal_entryInput>;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutOther_journal_entryInput, Prisma.journal_entryUncheckedCreateWithoutOther_journal_entryInput>;
    where?: Prisma.journal_entryWhereInput;
};
export type journal_entryUpdateToOneWithWhereWithoutOther_journal_entryInput = {
    where?: Prisma.journal_entryWhereInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateWithoutOther_journal_entryInput, Prisma.journal_entryUncheckedUpdateWithoutOther_journal_entryInput>;
};
export type journal_entryUpdateWithoutOther_journal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    branch?: Prisma.branchUpdateOneRequiredWithoutJournal_entryNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutJournal_entryNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateOneRequiredWithoutJournal_entryNestedInput;
    journal_entry?: Prisma.journal_entryUpdateOneWithoutOther_journal_entryNestedInput;
    journal_line?: Prisma.journal_lineUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateWithoutOther_journal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUpsertWithoutJournal_entryInput = {
    update: Prisma.XOR<Prisma.journal_entryUpdateWithoutJournal_entryInput, Prisma.journal_entryUncheckedUpdateWithoutJournal_entryInput>;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_entryInput, Prisma.journal_entryUncheckedCreateWithoutJournal_entryInput>;
    where?: Prisma.journal_entryWhereInput;
};
export type journal_entryUpdateToOneWithWhereWithoutJournal_entryInput = {
    where?: Prisma.journal_entryWhereInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateWithoutJournal_entryInput, Prisma.journal_entryUncheckedUpdateWithoutJournal_entryInput>;
};
export type journal_entryUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    branch?: Prisma.branchUpdateOneRequiredWithoutJournal_entryNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutJournal_entryNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateOneRequiredWithoutJournal_entryNestedInput;
    other_journal_entry?: Prisma.journal_entryUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateWithoutJournal_entryInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    other_journal_entry?: Prisma.journal_entryUncheckedUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryCreateWithoutJournal_lineInput = {
    id?: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    branch: Prisma.branchCreateNestedOneWithoutJournal_entryInput;
    app_user: Prisma.app_userCreateNestedOneWithoutJournal_entryInput;
    fiscal_period: Prisma.fiscal_periodCreateNestedOneWithoutJournal_entryInput;
    journal_entry?: Prisma.journal_entryCreateNestedOneWithoutOther_journal_entryInput;
    other_journal_entry?: Prisma.journal_entryCreateNestedOneWithoutJournal_entryInput;
};
export type journal_entryUncheckedCreateWithoutJournal_lineInput = {
    id?: bigint | number;
    tenant_id: bigint | number;
    branch_id: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedCreateNestedOneWithoutJournal_entryInput;
};
export type journal_entryCreateOrConnectWithoutJournal_lineInput = {
    where: Prisma.journal_entryWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_lineInput, Prisma.journal_entryUncheckedCreateWithoutJournal_lineInput>;
};
export type journal_entryUpsertWithoutJournal_lineInput = {
    update: Prisma.XOR<Prisma.journal_entryUpdateWithoutJournal_lineInput, Prisma.journal_entryUncheckedUpdateWithoutJournal_lineInput>;
    create: Prisma.XOR<Prisma.journal_entryCreateWithoutJournal_lineInput, Prisma.journal_entryUncheckedCreateWithoutJournal_lineInput>;
    where?: Prisma.journal_entryWhereInput;
};
export type journal_entryUpdateToOneWithWhereWithoutJournal_lineInput = {
    where?: Prisma.journal_entryWhereInput;
    data: Prisma.XOR<Prisma.journal_entryUpdateWithoutJournal_lineInput, Prisma.journal_entryUncheckedUpdateWithoutJournal_lineInput>;
};
export type journal_entryUpdateWithoutJournal_lineInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    branch?: Prisma.branchUpdateOneRequiredWithoutJournal_entryNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutJournal_entryNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateOneRequiredWithoutJournal_entryNestedInput;
    journal_entry?: Prisma.journal_entryUpdateOneWithoutOther_journal_entryNestedInput;
    other_journal_entry?: Prisma.journal_entryUpdateOneWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateWithoutJournal_lineInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    tenant_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedUpdateOneWithoutJournal_entryNestedInput;
};
export type journal_entryCreateManyApp_userInput = {
    id?: bigint | number;
    branch_id: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
};
export type journal_entryUpdateWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    branch?: Prisma.branchUpdateOneRequiredWithoutJournal_entryNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateOneRequiredWithoutJournal_entryNestedInput;
    journal_entry?: Prisma.journal_entryUpdateOneWithoutOther_journal_entryNestedInput;
    other_journal_entry?: Prisma.journal_entryUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateManyWithoutApp_userInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
};
export type journal_entryCreateManyBranchInput = {
    id?: bigint | number;
    period_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
};
export type journal_entryUpdateWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutJournal_entryNestedInput;
    fiscal_period?: Prisma.fiscal_periodUpdateOneRequiredWithoutJournal_entryNestedInput;
    journal_entry?: Prisma.journal_entryUpdateOneWithoutOther_journal_entryNestedInput;
    other_journal_entry?: Prisma.journal_entryUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateManyWithoutBranchInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    period_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
};
export type journal_entryCreateManyFiscal_periodInput = {
    id?: bigint | number;
    branch_id: bigint | number;
    entry_date: Date | string;
    memo: string;
    status?: string;
    created_by: bigint | number;
    posted_at?: Date | string | null;
    reverses_id?: bigint | number | null;
};
export type journal_entryUpdateWithoutFiscal_periodInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    branch?: Prisma.branchUpdateOneRequiredWithoutJournal_entryNestedInput;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutJournal_entryNestedInput;
    journal_entry?: Prisma.journal_entryUpdateOneWithoutOther_journal_entryNestedInput;
    other_journal_entry?: Prisma.journal_entryUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateWithoutFiscal_periodInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    other_journal_entry?: Prisma.journal_entryUncheckedUpdateOneWithoutJournal_entryNestedInput;
    journal_line?: Prisma.journal_lineUncheckedUpdateManyWithoutJournal_entryNestedInput;
};
export type journal_entryUncheckedUpdateManyWithoutFiscal_periodInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    branch_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    entry_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    posted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reverses_id?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
};
export type Journal_entryCountOutputType = {
    journal_line: number;
};
export type Journal_entryCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    journal_line?: boolean | Journal_entryCountOutputTypeCountJournal_lineArgs;
};
export type Journal_entryCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Journal_entryCountOutputTypeSelect<ExtArgs> | null;
};
export type Journal_entryCountOutputTypeCountJournal_lineArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_lineWhereInput;
};
export type journal_entrySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    branch_id?: boolean;
    period_id?: boolean;
    entry_date?: boolean;
    memo?: boolean;
    status?: boolean;
    created_by?: boolean;
    posted_at?: boolean;
    reverses_id?: boolean;
    branch?: boolean | Prisma.branchDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.fiscal_periodDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entry$journal_entryArgs<ExtArgs>;
    other_journal_entry?: boolean | Prisma.journal_entry$other_journal_entryArgs<ExtArgs>;
    journal_line?: boolean | Prisma.journal_entry$journal_lineArgs<ExtArgs>;
    _count?: boolean | Prisma.Journal_entryCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["journal_entry"]>;
export type journal_entrySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    branch_id?: boolean;
    period_id?: boolean;
    entry_date?: boolean;
    memo?: boolean;
    status?: boolean;
    created_by?: boolean;
    posted_at?: boolean;
    reverses_id?: boolean;
    branch?: boolean | Prisma.branchDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.fiscal_periodDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entry$journal_entryArgs<ExtArgs>;
}, ExtArgs["result"]["journal_entry"]>;
export type journal_entrySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenant_id?: boolean;
    branch_id?: boolean;
    period_id?: boolean;
    entry_date?: boolean;
    memo?: boolean;
    status?: boolean;
    created_by?: boolean;
    posted_at?: boolean;
    reverses_id?: boolean;
    branch?: boolean | Prisma.branchDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.fiscal_periodDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entry$journal_entryArgs<ExtArgs>;
}, ExtArgs["result"]["journal_entry"]>;
export type journal_entrySelectScalar = {
    id?: boolean;
    tenant_id?: boolean;
    branch_id?: boolean;
    period_id?: boolean;
    entry_date?: boolean;
    memo?: boolean;
    status?: boolean;
    created_by?: boolean;
    posted_at?: boolean;
    reverses_id?: boolean;
};
export type journal_entryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenant_id" | "branch_id" | "period_id" | "entry_date" | "memo" | "status" | "created_by" | "posted_at" | "reverses_id", ExtArgs["result"]["journal_entry"]>;
export type journal_entryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.branchDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.fiscal_periodDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entry$journal_entryArgs<ExtArgs>;
    other_journal_entry?: boolean | Prisma.journal_entry$other_journal_entryArgs<ExtArgs>;
    journal_line?: boolean | Prisma.journal_entry$journal_lineArgs<ExtArgs>;
    _count?: boolean | Prisma.Journal_entryCountOutputTypeDefaultArgs<ExtArgs>;
};
export type journal_entryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.branchDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.fiscal_periodDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entry$journal_entryArgs<ExtArgs>;
};
export type journal_entryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.branchDefaultArgs<ExtArgs>;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
    fiscal_period?: boolean | Prisma.fiscal_periodDefaultArgs<ExtArgs>;
    journal_entry?: boolean | Prisma.journal_entry$journal_entryArgs<ExtArgs>;
};
export type $journal_entryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "journal_entry";
    objects: {
        branch: Prisma.$branchPayload<ExtArgs>;
        app_user: Prisma.$app_userPayload<ExtArgs>;
        fiscal_period: Prisma.$fiscal_periodPayload<ExtArgs>;
        journal_entry: Prisma.$journal_entryPayload<ExtArgs> | null;
        other_journal_entry: Prisma.$journal_entryPayload<ExtArgs> | null;
        journal_line: Prisma.$journal_linePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        tenant_id: bigint;
        branch_id: bigint;
        period_id: bigint;
        entry_date: Date;
        memo: string;
        status: string;
        created_by: bigint;
        posted_at: Date | null;
        reverses_id: bigint | null;
    }, ExtArgs["result"]["journal_entry"]>;
    composites: {};
};
export type journal_entryGetPayload<S extends boolean | null | undefined | journal_entryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$journal_entryPayload, S>;
export type journal_entryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<journal_entryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Journal_entryCountAggregateInputType | true;
};
export interface journal_entryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['journal_entry'];
        meta: {
            name: 'journal_entry';
        };
    };
    findUnique<T extends journal_entryFindUniqueArgs>(args: Prisma.SelectSubset<T, journal_entryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends journal_entryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, journal_entryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends journal_entryFindFirstArgs>(args?: Prisma.SelectSubset<T, journal_entryFindFirstArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends journal_entryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, journal_entryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends journal_entryFindManyArgs>(args?: Prisma.SelectSubset<T, journal_entryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends journal_entryCreateArgs>(args: Prisma.SelectSubset<T, journal_entryCreateArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends journal_entryCreateManyArgs>(args?: Prisma.SelectSubset<T, journal_entryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends journal_entryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, journal_entryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends journal_entryDeleteArgs>(args: Prisma.SelectSubset<T, journal_entryDeleteArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends journal_entryUpdateArgs>(args: Prisma.SelectSubset<T, journal_entryUpdateArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends journal_entryDeleteManyArgs>(args?: Prisma.SelectSubset<T, journal_entryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends journal_entryUpdateManyArgs>(args: Prisma.SelectSubset<T, journal_entryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends journal_entryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, journal_entryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends journal_entryUpsertArgs>(args: Prisma.SelectSubset<T, journal_entryUpsertArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends journal_entryCountArgs>(args?: Prisma.Subset<T, journal_entryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Journal_entryCountAggregateOutputType> : number>;
    aggregate<T extends Journal_entryAggregateArgs>(args: Prisma.Subset<T, Journal_entryAggregateArgs>): Prisma.PrismaPromise<GetJournal_entryAggregateType<T>>;
    groupBy<T extends journal_entryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: journal_entryGroupByArgs['orderBy'];
    } : {
        orderBy?: journal_entryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, journal_entryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJournal_entryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: journal_entryFieldRefs;
}
export interface Prisma__journal_entryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    branch<T extends Prisma.branchDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.branchDefaultArgs<ExtArgs>>): Prisma.Prisma__branchClient<runtime.Types.Result.GetResult<Prisma.$branchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    app_user<T extends Prisma.app_userDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.app_userDefaultArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    fiscal_period<T extends Prisma.fiscal_periodDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.fiscal_periodDefaultArgs<ExtArgs>>): Prisma.Prisma__fiscal_periodClient<runtime.Types.Result.GetResult<Prisma.$fiscal_periodPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    journal_entry<T extends Prisma.journal_entry$journal_entryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.journal_entry$journal_entryArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    other_journal_entry<T extends Prisma.journal_entry$other_journal_entryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.journal_entry$other_journal_entryArgs<ExtArgs>>): Prisma.Prisma__journal_entryClient<runtime.Types.Result.GetResult<Prisma.$journal_entryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    journal_line<T extends Prisma.journal_entry$journal_lineArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.journal_entry$journal_lineArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$journal_linePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface journal_entryFieldRefs {
    readonly id: Prisma.FieldRef<"journal_entry", 'BigInt'>;
    readonly tenant_id: Prisma.FieldRef<"journal_entry", 'BigInt'>;
    readonly branch_id: Prisma.FieldRef<"journal_entry", 'BigInt'>;
    readonly period_id: Prisma.FieldRef<"journal_entry", 'BigInt'>;
    readonly entry_date: Prisma.FieldRef<"journal_entry", 'DateTime'>;
    readonly memo: Prisma.FieldRef<"journal_entry", 'String'>;
    readonly status: Prisma.FieldRef<"journal_entry", 'String'>;
    readonly created_by: Prisma.FieldRef<"journal_entry", 'BigInt'>;
    readonly posted_at: Prisma.FieldRef<"journal_entry", 'DateTime'>;
    readonly reverses_id: Prisma.FieldRef<"journal_entry", 'BigInt'>;
}
export type journal_entryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    where: Prisma.journal_entryWhereUniqueInput;
};
export type journal_entryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    where: Prisma.journal_entryWhereUniqueInput;
};
export type journal_entryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type journal_entryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type journal_entryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type journal_entryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.journal_entryCreateInput, Prisma.journal_entryUncheckedCreateInput>;
};
export type journal_entryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.journal_entryCreateManyInput | Prisma.journal_entryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type journal_entryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    data: Prisma.journal_entryCreateManyInput | Prisma.journal_entryCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.journal_entryIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type journal_entryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.journal_entryUpdateInput, Prisma.journal_entryUncheckedUpdateInput>;
    where: Prisma.journal_entryWhereUniqueInput;
};
export type journal_entryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.journal_entryUpdateManyMutationInput, Prisma.journal_entryUncheckedUpdateManyInput>;
    where?: Prisma.journal_entryWhereInput;
    limit?: number;
};
export type journal_entryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.journal_entryUpdateManyMutationInput, Prisma.journal_entryUncheckedUpdateManyInput>;
    where?: Prisma.journal_entryWhereInput;
    limit?: number;
    include?: Prisma.journal_entryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type journal_entryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    where: Prisma.journal_entryWhereUniqueInput;
    create: Prisma.XOR<Prisma.journal_entryCreateInput, Prisma.journal_entryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.journal_entryUpdateInput, Prisma.journal_entryUncheckedUpdateInput>;
};
export type journal_entryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    where: Prisma.journal_entryWhereUniqueInput;
};
export type journal_entryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.journal_entryWhereInput;
    limit?: number;
};
export type journal_entry$journal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    where?: Prisma.journal_entryWhereInput;
};
export type journal_entry$other_journal_entryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
    where?: Prisma.journal_entryWhereInput;
};
export type journal_entry$journal_lineArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type journal_entryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.journal_entrySelect<ExtArgs> | null;
    omit?: Prisma.journal_entryOmit<ExtArgs> | null;
    include?: Prisma.journal_entryInclude<ExtArgs> | null;
};
