import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type user_sessionModel = runtime.Types.Result.DefaultSelection<Prisma.$user_sessionPayload>;
export type AggregateUser_session = {
    _count: User_sessionCountAggregateOutputType | null;
    _avg: User_sessionAvgAggregateOutputType | null;
    _sum: User_sessionSumAggregateOutputType | null;
    _min: User_sessionMinAggregateOutputType | null;
    _max: User_sessionMaxAggregateOutputType | null;
};
export type User_sessionAvgAggregateOutputType = {
    user_id: number | null;
};
export type User_sessionSumAggregateOutputType = {
    user_id: bigint | null;
};
export type User_sessionMinAggregateOutputType = {
    token_hash: string | null;
    user_id: bigint | null;
    expires_at: Date | null;
    revoked_at: Date | null;
};
export type User_sessionMaxAggregateOutputType = {
    token_hash: string | null;
    user_id: bigint | null;
    expires_at: Date | null;
    revoked_at: Date | null;
};
export type User_sessionCountAggregateOutputType = {
    token_hash: number;
    user_id: number;
    expires_at: number;
    revoked_at: number;
    _all: number;
};
export type User_sessionAvgAggregateInputType = {
    user_id?: true;
};
export type User_sessionSumAggregateInputType = {
    user_id?: true;
};
export type User_sessionMinAggregateInputType = {
    token_hash?: true;
    user_id?: true;
    expires_at?: true;
    revoked_at?: true;
};
export type User_sessionMaxAggregateInputType = {
    token_hash?: true;
    user_id?: true;
    expires_at?: true;
    revoked_at?: true;
};
export type User_sessionCountAggregateInputType = {
    token_hash?: true;
    user_id?: true;
    expires_at?: true;
    revoked_at?: true;
    _all?: true;
};
export type User_sessionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_sessionWhereInput;
    orderBy?: Prisma.user_sessionOrderByWithRelationInput | Prisma.user_sessionOrderByWithRelationInput[];
    cursor?: Prisma.user_sessionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | User_sessionCountAggregateInputType;
    _avg?: User_sessionAvgAggregateInputType;
    _sum?: User_sessionSumAggregateInputType;
    _min?: User_sessionMinAggregateInputType;
    _max?: User_sessionMaxAggregateInputType;
};
export type GetUser_sessionAggregateType<T extends User_sessionAggregateArgs> = {
    [P in keyof T & keyof AggregateUser_session]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser_session[P]> : Prisma.GetScalarType<T[P], AggregateUser_session[P]>;
};
export type user_sessionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_sessionWhereInput;
    orderBy?: Prisma.user_sessionOrderByWithAggregationInput | Prisma.user_sessionOrderByWithAggregationInput[];
    by: Prisma.User_sessionScalarFieldEnum[] | Prisma.User_sessionScalarFieldEnum;
    having?: Prisma.user_sessionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: User_sessionCountAggregateInputType | true;
    _avg?: User_sessionAvgAggregateInputType;
    _sum?: User_sessionSumAggregateInputType;
    _min?: User_sessionMinAggregateInputType;
    _max?: User_sessionMaxAggregateInputType;
};
export type User_sessionGroupByOutputType = {
    token_hash: string;
    user_id: bigint;
    expires_at: Date;
    revoked_at: Date | null;
    _count: User_sessionCountAggregateOutputType | null;
    _avg: User_sessionAvgAggregateOutputType | null;
    _sum: User_sessionSumAggregateOutputType | null;
    _min: User_sessionMinAggregateOutputType | null;
    _max: User_sessionMaxAggregateOutputType | null;
};
export type GetUser_sessionGroupByPayload<T extends user_sessionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<User_sessionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof User_sessionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], User_sessionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], User_sessionGroupByOutputType[P]>;
}>>;
export type user_sessionWhereInput = {
    AND?: Prisma.user_sessionWhereInput | Prisma.user_sessionWhereInput[];
    OR?: Prisma.user_sessionWhereInput[];
    NOT?: Prisma.user_sessionWhereInput | Prisma.user_sessionWhereInput[];
    token_hash?: Prisma.StringFilter<"user_session"> | string;
    user_id?: Prisma.BigIntFilter<"user_session"> | bigint | number;
    expires_at?: Prisma.DateTimeFilter<"user_session"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableFilter<"user_session"> | Date | string | null;
    app_user?: Prisma.XOR<Prisma.App_userScalarRelationFilter, Prisma.app_userWhereInput>;
};
export type user_sessionOrderByWithRelationInput = {
    token_hash?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    app_user?: Prisma.app_userOrderByWithRelationInput;
};
export type user_sessionWhereUniqueInput = Prisma.AtLeast<{
    token_hash?: string;
    AND?: Prisma.user_sessionWhereInput | Prisma.user_sessionWhereInput[];
    OR?: Prisma.user_sessionWhereInput[];
    NOT?: Prisma.user_sessionWhereInput | Prisma.user_sessionWhereInput[];
    user_id?: Prisma.BigIntFilter<"user_session"> | bigint | number;
    expires_at?: Prisma.DateTimeFilter<"user_session"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableFilter<"user_session"> | Date | string | null;
    app_user?: Prisma.XOR<Prisma.App_userScalarRelationFilter, Prisma.app_userWhereInput>;
}, "token_hash">;
export type user_sessionOrderByWithAggregationInput = {
    token_hash?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.user_sessionCountOrderByAggregateInput;
    _avg?: Prisma.user_sessionAvgOrderByAggregateInput;
    _max?: Prisma.user_sessionMaxOrderByAggregateInput;
    _min?: Prisma.user_sessionMinOrderByAggregateInput;
    _sum?: Prisma.user_sessionSumOrderByAggregateInput;
};
export type user_sessionScalarWhereWithAggregatesInput = {
    AND?: Prisma.user_sessionScalarWhereWithAggregatesInput | Prisma.user_sessionScalarWhereWithAggregatesInput[];
    OR?: Prisma.user_sessionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.user_sessionScalarWhereWithAggregatesInput | Prisma.user_sessionScalarWhereWithAggregatesInput[];
    token_hash?: Prisma.StringWithAggregatesFilter<"user_session"> | string;
    user_id?: Prisma.BigIntWithAggregatesFilter<"user_session"> | bigint | number;
    expires_at?: Prisma.DateTimeWithAggregatesFilter<"user_session"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableWithAggregatesFilter<"user_session"> | Date | string | null;
};
export type user_sessionCreateInput = {
    token_hash: string;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    app_user: Prisma.app_userCreateNestedOneWithoutUser_sessionInput;
};
export type user_sessionUncheckedCreateInput = {
    token_hash: string;
    user_id: bigint | number;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
};
export type user_sessionUpdateInput = {
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    app_user?: Prisma.app_userUpdateOneRequiredWithoutUser_sessionNestedInput;
};
export type user_sessionUncheckedUpdateInput = {
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type user_sessionCreateManyInput = {
    token_hash: string;
    user_id: bigint | number;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
};
export type user_sessionUpdateManyMutationInput = {
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type user_sessionUncheckedUpdateManyInput = {
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type User_sessionListRelationFilter = {
    every?: Prisma.user_sessionWhereInput;
    some?: Prisma.user_sessionWhereInput;
    none?: Prisma.user_sessionWhereInput;
};
export type user_sessionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type user_sessionCountOrderByAggregateInput = {
    token_hash?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrder;
};
export type user_sessionAvgOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type user_sessionMaxOrderByAggregateInput = {
    token_hash?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrder;
};
export type user_sessionMinOrderByAggregateInput = {
    token_hash?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrder;
};
export type user_sessionSumOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
};
export type user_sessionCreateNestedManyWithoutApp_userInput = {
    create?: Prisma.XOR<Prisma.user_sessionCreateWithoutApp_userInput, Prisma.user_sessionUncheckedCreateWithoutApp_userInput> | Prisma.user_sessionCreateWithoutApp_userInput[] | Prisma.user_sessionUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_sessionCreateOrConnectWithoutApp_userInput | Prisma.user_sessionCreateOrConnectWithoutApp_userInput[];
    createMany?: Prisma.user_sessionCreateManyApp_userInputEnvelope;
    connect?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
};
export type user_sessionUncheckedCreateNestedManyWithoutApp_userInput = {
    create?: Prisma.XOR<Prisma.user_sessionCreateWithoutApp_userInput, Prisma.user_sessionUncheckedCreateWithoutApp_userInput> | Prisma.user_sessionCreateWithoutApp_userInput[] | Prisma.user_sessionUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_sessionCreateOrConnectWithoutApp_userInput | Prisma.user_sessionCreateOrConnectWithoutApp_userInput[];
    createMany?: Prisma.user_sessionCreateManyApp_userInputEnvelope;
    connect?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
};
export type user_sessionUpdateManyWithoutApp_userNestedInput = {
    create?: Prisma.XOR<Prisma.user_sessionCreateWithoutApp_userInput, Prisma.user_sessionUncheckedCreateWithoutApp_userInput> | Prisma.user_sessionCreateWithoutApp_userInput[] | Prisma.user_sessionUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_sessionCreateOrConnectWithoutApp_userInput | Prisma.user_sessionCreateOrConnectWithoutApp_userInput[];
    upsert?: Prisma.user_sessionUpsertWithWhereUniqueWithoutApp_userInput | Prisma.user_sessionUpsertWithWhereUniqueWithoutApp_userInput[];
    createMany?: Prisma.user_sessionCreateManyApp_userInputEnvelope;
    set?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    disconnect?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    delete?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    connect?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    update?: Prisma.user_sessionUpdateWithWhereUniqueWithoutApp_userInput | Prisma.user_sessionUpdateWithWhereUniqueWithoutApp_userInput[];
    updateMany?: Prisma.user_sessionUpdateManyWithWhereWithoutApp_userInput | Prisma.user_sessionUpdateManyWithWhereWithoutApp_userInput[];
    deleteMany?: Prisma.user_sessionScalarWhereInput | Prisma.user_sessionScalarWhereInput[];
};
export type user_sessionUncheckedUpdateManyWithoutApp_userNestedInput = {
    create?: Prisma.XOR<Prisma.user_sessionCreateWithoutApp_userInput, Prisma.user_sessionUncheckedCreateWithoutApp_userInput> | Prisma.user_sessionCreateWithoutApp_userInput[] | Prisma.user_sessionUncheckedCreateWithoutApp_userInput[];
    connectOrCreate?: Prisma.user_sessionCreateOrConnectWithoutApp_userInput | Prisma.user_sessionCreateOrConnectWithoutApp_userInput[];
    upsert?: Prisma.user_sessionUpsertWithWhereUniqueWithoutApp_userInput | Prisma.user_sessionUpsertWithWhereUniqueWithoutApp_userInput[];
    createMany?: Prisma.user_sessionCreateManyApp_userInputEnvelope;
    set?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    disconnect?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    delete?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    connect?: Prisma.user_sessionWhereUniqueInput | Prisma.user_sessionWhereUniqueInput[];
    update?: Prisma.user_sessionUpdateWithWhereUniqueWithoutApp_userInput | Prisma.user_sessionUpdateWithWhereUniqueWithoutApp_userInput[];
    updateMany?: Prisma.user_sessionUpdateManyWithWhereWithoutApp_userInput | Prisma.user_sessionUpdateManyWithWhereWithoutApp_userInput[];
    deleteMany?: Prisma.user_sessionScalarWhereInput | Prisma.user_sessionScalarWhereInput[];
};
export type user_sessionCreateWithoutApp_userInput = {
    token_hash: string;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
};
export type user_sessionUncheckedCreateWithoutApp_userInput = {
    token_hash: string;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
};
export type user_sessionCreateOrConnectWithoutApp_userInput = {
    where: Prisma.user_sessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_sessionCreateWithoutApp_userInput, Prisma.user_sessionUncheckedCreateWithoutApp_userInput>;
};
export type user_sessionCreateManyApp_userInputEnvelope = {
    data: Prisma.user_sessionCreateManyApp_userInput | Prisma.user_sessionCreateManyApp_userInput[];
    skipDuplicates?: boolean;
};
export type user_sessionUpsertWithWhereUniqueWithoutApp_userInput = {
    where: Prisma.user_sessionWhereUniqueInput;
    update: Prisma.XOR<Prisma.user_sessionUpdateWithoutApp_userInput, Prisma.user_sessionUncheckedUpdateWithoutApp_userInput>;
    create: Prisma.XOR<Prisma.user_sessionCreateWithoutApp_userInput, Prisma.user_sessionUncheckedCreateWithoutApp_userInput>;
};
export type user_sessionUpdateWithWhereUniqueWithoutApp_userInput = {
    where: Prisma.user_sessionWhereUniqueInput;
    data: Prisma.XOR<Prisma.user_sessionUpdateWithoutApp_userInput, Prisma.user_sessionUncheckedUpdateWithoutApp_userInput>;
};
export type user_sessionUpdateManyWithWhereWithoutApp_userInput = {
    where: Prisma.user_sessionScalarWhereInput;
    data: Prisma.XOR<Prisma.user_sessionUpdateManyMutationInput, Prisma.user_sessionUncheckedUpdateManyWithoutApp_userInput>;
};
export type user_sessionScalarWhereInput = {
    AND?: Prisma.user_sessionScalarWhereInput | Prisma.user_sessionScalarWhereInput[];
    OR?: Prisma.user_sessionScalarWhereInput[];
    NOT?: Prisma.user_sessionScalarWhereInput | Prisma.user_sessionScalarWhereInput[];
    token_hash?: Prisma.StringFilter<"user_session"> | string;
    user_id?: Prisma.BigIntFilter<"user_session"> | bigint | number;
    expires_at?: Prisma.DateTimeFilter<"user_session"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableFilter<"user_session"> | Date | string | null;
};
export type user_sessionCreateManyApp_userInput = {
    token_hash: string;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
};
export type user_sessionUpdateWithoutApp_userInput = {
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type user_sessionUncheckedUpdateWithoutApp_userInput = {
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type user_sessionUncheckedUpdateManyWithoutApp_userInput = {
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type user_sessionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    token_hash?: boolean;
    user_id?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_session"]>;
export type user_sessionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    token_hash?: boolean;
    user_id?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_session"]>;
export type user_sessionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    token_hash?: boolean;
    user_id?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_session"]>;
export type user_sessionSelectScalar = {
    token_hash?: boolean;
    user_id?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
};
export type user_sessionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"token_hash" | "user_id" | "expires_at" | "revoked_at", ExtArgs["result"]["user_session"]>;
export type user_sessionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
};
export type user_sessionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
};
export type user_sessionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    app_user?: boolean | Prisma.app_userDefaultArgs<ExtArgs>;
};
export type $user_sessionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "user_session";
    objects: {
        app_user: Prisma.$app_userPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        token_hash: string;
        user_id: bigint;
        expires_at: Date;
        revoked_at: Date | null;
    }, ExtArgs["result"]["user_session"]>;
    composites: {};
};
export type user_sessionGetPayload<S extends boolean | null | undefined | user_sessionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$user_sessionPayload, S>;
export type user_sessionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<user_sessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: User_sessionCountAggregateInputType | true;
};
export interface user_sessionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['user_session'];
        meta: {
            name: 'user_session';
        };
    };
    findUnique<T extends user_sessionFindUniqueArgs>(args: Prisma.SelectSubset<T, user_sessionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends user_sessionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, user_sessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends user_sessionFindFirstArgs>(args?: Prisma.SelectSubset<T, user_sessionFindFirstArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends user_sessionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, user_sessionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends user_sessionFindManyArgs>(args?: Prisma.SelectSubset<T, user_sessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends user_sessionCreateArgs>(args: Prisma.SelectSubset<T, user_sessionCreateArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends user_sessionCreateManyArgs>(args?: Prisma.SelectSubset<T, user_sessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends user_sessionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, user_sessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends user_sessionDeleteArgs>(args: Prisma.SelectSubset<T, user_sessionDeleteArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends user_sessionUpdateArgs>(args: Prisma.SelectSubset<T, user_sessionUpdateArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends user_sessionDeleteManyArgs>(args?: Prisma.SelectSubset<T, user_sessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends user_sessionUpdateManyArgs>(args: Prisma.SelectSubset<T, user_sessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends user_sessionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, user_sessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends user_sessionUpsertArgs>(args: Prisma.SelectSubset<T, user_sessionUpsertArgs<ExtArgs>>): Prisma.Prisma__user_sessionClient<runtime.Types.Result.GetResult<Prisma.$user_sessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends user_sessionCountArgs>(args?: Prisma.Subset<T, user_sessionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], User_sessionCountAggregateOutputType> : number>;
    aggregate<T extends User_sessionAggregateArgs>(args: Prisma.Subset<T, User_sessionAggregateArgs>): Prisma.PrismaPromise<GetUser_sessionAggregateType<T>>;
    groupBy<T extends user_sessionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: user_sessionGroupByArgs['orderBy'];
    } : {
        orderBy?: user_sessionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, user_sessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_sessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: user_sessionFieldRefs;
}
export interface Prisma__user_sessionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    app_user<T extends Prisma.app_userDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.app_userDefaultArgs<ExtArgs>>): Prisma.Prisma__app_userClient<runtime.Types.Result.GetResult<Prisma.$app_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface user_sessionFieldRefs {
    readonly token_hash: Prisma.FieldRef<"user_session", 'String'>;
    readonly user_id: Prisma.FieldRef<"user_session", 'BigInt'>;
    readonly expires_at: Prisma.FieldRef<"user_session", 'DateTime'>;
    readonly revoked_at: Prisma.FieldRef<"user_session", 'DateTime'>;
}
export type user_sessionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
    where: Prisma.user_sessionWhereUniqueInput;
};
export type user_sessionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
    where: Prisma.user_sessionWhereUniqueInput;
};
export type user_sessionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_sessionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_sessionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type user_sessionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_sessionCreateInput, Prisma.user_sessionUncheckedCreateInput>;
};
export type user_sessionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.user_sessionCreateManyInput | Prisma.user_sessionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type user_sessionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    data: Prisma.user_sessionCreateManyInput | Prisma.user_sessionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.user_sessionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type user_sessionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_sessionUpdateInput, Prisma.user_sessionUncheckedUpdateInput>;
    where: Prisma.user_sessionWhereUniqueInput;
};
export type user_sessionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.user_sessionUpdateManyMutationInput, Prisma.user_sessionUncheckedUpdateManyInput>;
    where?: Prisma.user_sessionWhereInput;
    limit?: number;
};
export type user_sessionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.user_sessionUpdateManyMutationInput, Prisma.user_sessionUncheckedUpdateManyInput>;
    where?: Prisma.user_sessionWhereInput;
    limit?: number;
    include?: Prisma.user_sessionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type user_sessionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
    where: Prisma.user_sessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.user_sessionCreateInput, Prisma.user_sessionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.user_sessionUpdateInput, Prisma.user_sessionUncheckedUpdateInput>;
};
export type user_sessionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
    where: Prisma.user_sessionWhereUniqueInput;
};
export type user_sessionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.user_sessionWhereInput;
    limit?: number;
};
export type user_sessionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.user_sessionSelect<ExtArgs> | null;
    omit?: Prisma.user_sessionOmit<ExtArgs> | null;
    include?: Prisma.user_sessionInclude<ExtArgs> | null;
};
