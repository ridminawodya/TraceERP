import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly account: "account";
    readonly app_user: "app_user";
    readonly audit_log: "audit_log";
    readonly branch: "branch";
    readonly fiscal_period: "fiscal_period";
    readonly journal_entry: "journal_entry";
    readonly journal_line: "journal_line";
    readonly permission: "permission";
    readonly role: "role";
    readonly role_permission: "role_permission";
    readonly supplier: "supplier";
    readonly tenant: "tenant";
    readonly user_role: "user_role";
    readonly user_session: "user_session";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "account" | "app_user" | "audit_log" | "branch" | "fiscal_period" | "journal_entry" | "journal_line" | "permission" | "role" | "role_permission" | "supplier" | "tenant" | "user_role" | "user_session";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        account: {
            payload: Prisma.$accountPayload<ExtArgs>;
            fields: Prisma.accountFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.accountFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.accountFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>;
                };
                findFirst: {
                    args: Prisma.accountFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.accountFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>;
                };
                findMany: {
                    args: Prisma.accountFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>[];
                };
                create: {
                    args: Prisma.accountCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>;
                };
                createMany: {
                    args: Prisma.accountCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.accountCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>[];
                };
                delete: {
                    args: Prisma.accountDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>;
                };
                update: {
                    args: Prisma.accountUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>;
                };
                deleteMany: {
                    args: Prisma.accountDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.accountUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.accountUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>[];
                };
                upsert: {
                    args: Prisma.accountUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$accountPayload>;
                };
                aggregate: {
                    args: Prisma.AccountAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAccount>;
                };
                groupBy: {
                    args: Prisma.accountGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AccountGroupByOutputType>[];
                };
                count: {
                    args: Prisma.accountCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AccountCountAggregateOutputType> | number;
                };
            };
        };
        app_user: {
            payload: Prisma.$app_userPayload<ExtArgs>;
            fields: Prisma.app_userFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.app_userFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.app_userFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>;
                };
                findFirst: {
                    args: Prisma.app_userFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.app_userFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>;
                };
                findMany: {
                    args: Prisma.app_userFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>[];
                };
                create: {
                    args: Prisma.app_userCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>;
                };
                createMany: {
                    args: Prisma.app_userCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.app_userCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>[];
                };
                delete: {
                    args: Prisma.app_userDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>;
                };
                update: {
                    args: Prisma.app_userUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>;
                };
                deleteMany: {
                    args: Prisma.app_userDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.app_userUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.app_userUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>[];
                };
                upsert: {
                    args: Prisma.app_userUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$app_userPayload>;
                };
                aggregate: {
                    args: Prisma.App_userAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateApp_user>;
                };
                groupBy: {
                    args: Prisma.app_userGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.App_userGroupByOutputType>[];
                };
                count: {
                    args: Prisma.app_userCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.App_userCountAggregateOutputType> | number;
                };
            };
        };
        audit_log: {
            payload: Prisma.$audit_logPayload<ExtArgs>;
            fields: Prisma.audit_logFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.audit_logFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.audit_logFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>;
                };
                findFirst: {
                    args: Prisma.audit_logFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.audit_logFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>;
                };
                findMany: {
                    args: Prisma.audit_logFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>[];
                };
                create: {
                    args: Prisma.audit_logCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>;
                };
                createMany: {
                    args: Prisma.audit_logCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.audit_logCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>[];
                };
                delete: {
                    args: Prisma.audit_logDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>;
                };
                update: {
                    args: Prisma.audit_logUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>;
                };
                deleteMany: {
                    args: Prisma.audit_logDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.audit_logUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.audit_logUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>[];
                };
                upsert: {
                    args: Prisma.audit_logUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$audit_logPayload>;
                };
                aggregate: {
                    args: Prisma.Audit_logAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAudit_log>;
                };
                groupBy: {
                    args: Prisma.audit_logGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Audit_logGroupByOutputType>[];
                };
                count: {
                    args: Prisma.audit_logCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Audit_logCountAggregateOutputType> | number;
                };
            };
        };
        branch: {
            payload: Prisma.$branchPayload<ExtArgs>;
            fields: Prisma.branchFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.branchFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.branchFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>;
                };
                findFirst: {
                    args: Prisma.branchFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.branchFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>;
                };
                findMany: {
                    args: Prisma.branchFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>[];
                };
                create: {
                    args: Prisma.branchCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>;
                };
                createMany: {
                    args: Prisma.branchCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.branchCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>[];
                };
                delete: {
                    args: Prisma.branchDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>;
                };
                update: {
                    args: Prisma.branchUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>;
                };
                deleteMany: {
                    args: Prisma.branchDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.branchUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.branchUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>[];
                };
                upsert: {
                    args: Prisma.branchUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$branchPayload>;
                };
                aggregate: {
                    args: Prisma.BranchAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBranch>;
                };
                groupBy: {
                    args: Prisma.branchGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BranchGroupByOutputType>[];
                };
                count: {
                    args: Prisma.branchCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BranchCountAggregateOutputType> | number;
                };
            };
        };
        fiscal_period: {
            payload: Prisma.$fiscal_periodPayload<ExtArgs>;
            fields: Prisma.fiscal_periodFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.fiscal_periodFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.fiscal_periodFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>;
                };
                findFirst: {
                    args: Prisma.fiscal_periodFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.fiscal_periodFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>;
                };
                findMany: {
                    args: Prisma.fiscal_periodFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>[];
                };
                create: {
                    args: Prisma.fiscal_periodCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>;
                };
                createMany: {
                    args: Prisma.fiscal_periodCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.fiscal_periodCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>[];
                };
                delete: {
                    args: Prisma.fiscal_periodDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>;
                };
                update: {
                    args: Prisma.fiscal_periodUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>;
                };
                deleteMany: {
                    args: Prisma.fiscal_periodDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.fiscal_periodUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.fiscal_periodUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>[];
                };
                upsert: {
                    args: Prisma.fiscal_periodUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fiscal_periodPayload>;
                };
                aggregate: {
                    args: Prisma.Fiscal_periodAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFiscal_period>;
                };
                groupBy: {
                    args: Prisma.fiscal_periodGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Fiscal_periodGroupByOutputType>[];
                };
                count: {
                    args: Prisma.fiscal_periodCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Fiscal_periodCountAggregateOutputType> | number;
                };
            };
        };
        journal_entry: {
            payload: Prisma.$journal_entryPayload<ExtArgs>;
            fields: Prisma.journal_entryFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.journal_entryFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.journal_entryFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>;
                };
                findFirst: {
                    args: Prisma.journal_entryFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.journal_entryFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>;
                };
                findMany: {
                    args: Prisma.journal_entryFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>[];
                };
                create: {
                    args: Prisma.journal_entryCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>;
                };
                createMany: {
                    args: Prisma.journal_entryCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.journal_entryCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>[];
                };
                delete: {
                    args: Prisma.journal_entryDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>;
                };
                update: {
                    args: Prisma.journal_entryUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>;
                };
                deleteMany: {
                    args: Prisma.journal_entryDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.journal_entryUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.journal_entryUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>[];
                };
                upsert: {
                    args: Prisma.journal_entryUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_entryPayload>;
                };
                aggregate: {
                    args: Prisma.Journal_entryAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateJournal_entry>;
                };
                groupBy: {
                    args: Prisma.journal_entryGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Journal_entryGroupByOutputType>[];
                };
                count: {
                    args: Prisma.journal_entryCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Journal_entryCountAggregateOutputType> | number;
                };
            };
        };
        journal_line: {
            payload: Prisma.$journal_linePayload<ExtArgs>;
            fields: Prisma.journal_lineFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.journal_lineFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.journal_lineFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>;
                };
                findFirst: {
                    args: Prisma.journal_lineFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.journal_lineFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>;
                };
                findMany: {
                    args: Prisma.journal_lineFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>[];
                };
                create: {
                    args: Prisma.journal_lineCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>;
                };
                createMany: {
                    args: Prisma.journal_lineCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.journal_lineCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>[];
                };
                delete: {
                    args: Prisma.journal_lineDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>;
                };
                update: {
                    args: Prisma.journal_lineUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>;
                };
                deleteMany: {
                    args: Prisma.journal_lineDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.journal_lineUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.journal_lineUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>[];
                };
                upsert: {
                    args: Prisma.journal_lineUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$journal_linePayload>;
                };
                aggregate: {
                    args: Prisma.Journal_lineAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateJournal_line>;
                };
                groupBy: {
                    args: Prisma.journal_lineGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Journal_lineGroupByOutputType>[];
                };
                count: {
                    args: Prisma.journal_lineCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Journal_lineCountAggregateOutputType> | number;
                };
            };
        };
        permission: {
            payload: Prisma.$permissionPayload<ExtArgs>;
            fields: Prisma.permissionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.permissionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.permissionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>;
                };
                findFirst: {
                    args: Prisma.permissionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.permissionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>;
                };
                findMany: {
                    args: Prisma.permissionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>[];
                };
                create: {
                    args: Prisma.permissionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>;
                };
                createMany: {
                    args: Prisma.permissionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.permissionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>[];
                };
                delete: {
                    args: Prisma.permissionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>;
                };
                update: {
                    args: Prisma.permissionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>;
                };
                deleteMany: {
                    args: Prisma.permissionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.permissionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.permissionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>[];
                };
                upsert: {
                    args: Prisma.permissionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$permissionPayload>;
                };
                aggregate: {
                    args: Prisma.PermissionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePermission>;
                };
                groupBy: {
                    args: Prisma.permissionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermissionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.permissionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermissionCountAggregateOutputType> | number;
                };
            };
        };
        role: {
            payload: Prisma.$rolePayload<ExtArgs>;
            fields: Prisma.roleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.roleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.roleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>;
                };
                findFirst: {
                    args: Prisma.roleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.roleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>;
                };
                findMany: {
                    args: Prisma.roleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>[];
                };
                create: {
                    args: Prisma.roleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>;
                };
                createMany: {
                    args: Prisma.roleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.roleCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>[];
                };
                delete: {
                    args: Prisma.roleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>;
                };
                update: {
                    args: Prisma.roleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>;
                };
                deleteMany: {
                    args: Prisma.roleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.roleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.roleUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>[];
                };
                upsert: {
                    args: Prisma.roleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolePayload>;
                };
                aggregate: {
                    args: Prisma.RoleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRole>;
                };
                groupBy: {
                    args: Prisma.roleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.roleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoleCountAggregateOutputType> | number;
                };
            };
        };
        role_permission: {
            payload: Prisma.$role_permissionPayload<ExtArgs>;
            fields: Prisma.role_permissionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.role_permissionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.role_permissionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>;
                };
                findFirst: {
                    args: Prisma.role_permissionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.role_permissionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>;
                };
                findMany: {
                    args: Prisma.role_permissionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>[];
                };
                create: {
                    args: Prisma.role_permissionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>;
                };
                createMany: {
                    args: Prisma.role_permissionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.role_permissionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>[];
                };
                delete: {
                    args: Prisma.role_permissionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>;
                };
                update: {
                    args: Prisma.role_permissionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>;
                };
                deleteMany: {
                    args: Prisma.role_permissionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.role_permissionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.role_permissionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>[];
                };
                upsert: {
                    args: Prisma.role_permissionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$role_permissionPayload>;
                };
                aggregate: {
                    args: Prisma.Role_permissionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRole_permission>;
                };
                groupBy: {
                    args: Prisma.role_permissionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Role_permissionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.role_permissionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Role_permissionCountAggregateOutputType> | number;
                };
            };
        };
        supplier: {
            payload: Prisma.$supplierPayload<ExtArgs>;
            fields: Prisma.supplierFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.supplierFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.supplierFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>;
                };
                findFirst: {
                    args: Prisma.supplierFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.supplierFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>;
                };
                findMany: {
                    args: Prisma.supplierFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>[];
                };
                create: {
                    args: Prisma.supplierCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>;
                };
                createMany: {
                    args: Prisma.supplierCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.supplierCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>[];
                };
                delete: {
                    args: Prisma.supplierDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>;
                };
                update: {
                    args: Prisma.supplierUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>;
                };
                deleteMany: {
                    args: Prisma.supplierDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.supplierUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.supplierUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>[];
                };
                upsert: {
                    args: Prisma.supplierUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$supplierPayload>;
                };
                aggregate: {
                    args: Prisma.SupplierAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSupplier>;
                };
                groupBy: {
                    args: Prisma.supplierGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SupplierGroupByOutputType>[];
                };
                count: {
                    args: Prisma.supplierCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SupplierCountAggregateOutputType> | number;
                };
            };
        };
        tenant: {
            payload: Prisma.$tenantPayload<ExtArgs>;
            fields: Prisma.tenantFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.tenantFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.tenantFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>;
                };
                findFirst: {
                    args: Prisma.tenantFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.tenantFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>;
                };
                findMany: {
                    args: Prisma.tenantFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>[];
                };
                create: {
                    args: Prisma.tenantCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>;
                };
                createMany: {
                    args: Prisma.tenantCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.tenantCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>[];
                };
                delete: {
                    args: Prisma.tenantDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>;
                };
                update: {
                    args: Prisma.tenantUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>;
                };
                deleteMany: {
                    args: Prisma.tenantDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.tenantUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.tenantUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>[];
                };
                upsert: {
                    args: Prisma.tenantUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tenantPayload>;
                };
                aggregate: {
                    args: Prisma.TenantAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTenant>;
                };
                groupBy: {
                    args: Prisma.tenantGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantGroupByOutputType>[];
                };
                count: {
                    args: Prisma.tenantCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TenantCountAggregateOutputType> | number;
                };
            };
        };
        user_role: {
            payload: Prisma.$user_rolePayload<ExtArgs>;
            fields: Prisma.user_roleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.user_roleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.user_roleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>;
                };
                findFirst: {
                    args: Prisma.user_roleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.user_roleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>;
                };
                findMany: {
                    args: Prisma.user_roleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>[];
                };
                create: {
                    args: Prisma.user_roleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>;
                };
                createMany: {
                    args: Prisma.user_roleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.user_roleCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>[];
                };
                delete: {
                    args: Prisma.user_roleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>;
                };
                update: {
                    args: Prisma.user_roleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>;
                };
                deleteMany: {
                    args: Prisma.user_roleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.user_roleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.user_roleUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>[];
                };
                upsert: {
                    args: Prisma.user_roleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolePayload>;
                };
                aggregate: {
                    args: Prisma.User_roleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser_role>;
                };
                groupBy: {
                    args: Prisma.user_roleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_roleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.user_roleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_roleCountAggregateOutputType> | number;
                };
            };
        };
        user_session: {
            payload: Prisma.$user_sessionPayload<ExtArgs>;
            fields: Prisma.user_sessionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.user_sessionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.user_sessionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>;
                };
                findFirst: {
                    args: Prisma.user_sessionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.user_sessionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>;
                };
                findMany: {
                    args: Prisma.user_sessionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>[];
                };
                create: {
                    args: Prisma.user_sessionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>;
                };
                createMany: {
                    args: Prisma.user_sessionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.user_sessionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>[];
                };
                delete: {
                    args: Prisma.user_sessionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>;
                };
                update: {
                    args: Prisma.user_sessionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>;
                };
                deleteMany: {
                    args: Prisma.user_sessionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.user_sessionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.user_sessionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>[];
                };
                upsert: {
                    args: Prisma.user_sessionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_sessionPayload>;
                };
                aggregate: {
                    args: Prisma.User_sessionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser_session>;
                };
                groupBy: {
                    args: Prisma.user_sessionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_sessionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.user_sessionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_sessionCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const AccountScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly code: "code";
    readonly name: "name";
    readonly type: "type";
};
export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum];
export declare const App_userScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly email: "email";
    readonly password_hash: "password_hash";
    readonly is_active: "is_active";
};
export type App_userScalarFieldEnum = (typeof App_userScalarFieldEnum)[keyof typeof App_userScalarFieldEnum];
export declare const Audit_logScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly user_id: "user_id";
    readonly action: "action";
    readonly entity: "entity";
    readonly entity_id: "entity_id";
    readonly old_value: "old_value";
    readonly new_value: "new_value";
    readonly created_at: "created_at";
};
export type Audit_logScalarFieldEnum = (typeof Audit_logScalarFieldEnum)[keyof typeof Audit_logScalarFieldEnum];
export declare const BranchScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly code: "code";
    readonly name: "name";
};
export type BranchScalarFieldEnum = (typeof BranchScalarFieldEnum)[keyof typeof BranchScalarFieldEnum];
export declare const Fiscal_periodScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly start_date: "start_date";
    readonly end_date: "end_date";
    readonly is_closed: "is_closed";
};
export type Fiscal_periodScalarFieldEnum = (typeof Fiscal_periodScalarFieldEnum)[keyof typeof Fiscal_periodScalarFieldEnum];
export declare const Journal_entryScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly branch_id: "branch_id";
    readonly period_id: "period_id";
    readonly entry_date: "entry_date";
    readonly memo: "memo";
    readonly status: "status";
    readonly created_by: "created_by";
    readonly posted_at: "posted_at";
    readonly reverses_id: "reverses_id";
};
export type Journal_entryScalarFieldEnum = (typeof Journal_entryScalarFieldEnum)[keyof typeof Journal_entryScalarFieldEnum];
export declare const Journal_lineScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly entry_id: "entry_id";
    readonly account_id: "account_id";
    readonly debit: "debit";
    readonly credit: "credit";
};
export type Journal_lineScalarFieldEnum = (typeof Journal_lineScalarFieldEnum)[keyof typeof Journal_lineScalarFieldEnum];
export declare const PermissionScalarFieldEnum: {
    readonly code: "code";
    readonly description: "description";
};
export type PermissionScalarFieldEnum = (typeof PermissionScalarFieldEnum)[keyof typeof PermissionScalarFieldEnum];
export declare const RoleScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly name: "name";
};
export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum];
export declare const Role_permissionScalarFieldEnum: {
    readonly role_id: "role_id";
    readonly permission_code: "permission_code";
};
export type Role_permissionScalarFieldEnum = (typeof Role_permissionScalarFieldEnum)[keyof typeof Role_permissionScalarFieldEnum];
export declare const SupplierScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly name: "name";
};
export type SupplierScalarFieldEnum = (typeof SupplierScalarFieldEnum)[keyof typeof SupplierScalarFieldEnum];
export declare const TenantScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly base_currency: "base_currency";
};
export type TenantScalarFieldEnum = (typeof TenantScalarFieldEnum)[keyof typeof TenantScalarFieldEnum];
export declare const User_roleScalarFieldEnum: {
    readonly id: "id";
    readonly tenant_id: "tenant_id";
    readonly user_id: "user_id";
    readonly role_id: "role_id";
    readonly branch_id: "branch_id";
    readonly approval_limit: "approval_limit";
};
export type User_roleScalarFieldEnum = (typeof User_roleScalarFieldEnum)[keyof typeof User_roleScalarFieldEnum];
export declare const User_sessionScalarFieldEnum: {
    readonly token_hash: "token_hash";
    readonly user_id: "user_id";
    readonly expires_at: "expires_at";
    readonly revoked_at: "revoked_at";
};
export type User_sessionScalarFieldEnum = (typeof User_sessionScalarFieldEnum)[keyof typeof User_sessionScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>;
export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>;
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    account?: Prisma.accountOmit;
    app_user?: Prisma.app_userOmit;
    audit_log?: Prisma.audit_logOmit;
    branch?: Prisma.branchOmit;
    fiscal_period?: Prisma.fiscal_periodOmit;
    journal_entry?: Prisma.journal_entryOmit;
    journal_line?: Prisma.journal_lineOmit;
    permission?: Prisma.permissionOmit;
    role?: Prisma.roleOmit;
    role_permission?: Prisma.role_permissionOmit;
    supplier?: Prisma.supplierOmit;
    tenant?: Prisma.tenantOmit;
    user_role?: Prisma.user_roleOmit;
    user_session?: Prisma.user_sessionOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
