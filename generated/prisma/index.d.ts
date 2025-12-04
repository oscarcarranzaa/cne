
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model candidatos
 * 
 */
export type candidatos = $Result.DefaultSelection<Prisma.$candidatosPayload>
/**
 * Model historial_votos
 * 
 */
export type historial_votos = $Result.DefaultSelection<Prisma.$historial_votosPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Candidatos
 * const candidatos = await prisma.candidatos.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Candidatos
   * const candidatos = await prisma.candidatos.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.candidatos`: Exposes CRUD operations for the **candidatos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Candidatos
    * const candidatos = await prisma.candidatos.findMany()
    * ```
    */
  get candidatos(): Prisma.candidatosDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.historial_votos`: Exposes CRUD operations for the **historial_votos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Historial_votos
    * const historial_votos = await prisma.historial_votos.findMany()
    * ```
    */
  get historial_votos(): Prisma.historial_votosDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.1.0
   * Query Engine version: ab635e6b9d606fa5c8fb8b1a7f909c3c3c1c98ba
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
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

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    candidatos: 'candidatos',
    historial_votos: 'historial_votos'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "candidatos" | "historial_votos"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      candidatos: {
        payload: Prisma.$candidatosPayload<ExtArgs>
        fields: Prisma.candidatosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.candidatosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.candidatosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>
          }
          findFirst: {
            args: Prisma.candidatosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.candidatosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>
          }
          findMany: {
            args: Prisma.candidatosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>[]
          }
          create: {
            args: Prisma.candidatosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>
          }
          createMany: {
            args: Prisma.candidatosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.candidatosCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>[]
          }
          delete: {
            args: Prisma.candidatosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>
          }
          update: {
            args: Prisma.candidatosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>
          }
          deleteMany: {
            args: Prisma.candidatosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.candidatosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.candidatosUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>[]
          }
          upsert: {
            args: Prisma.candidatosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$candidatosPayload>
          }
          aggregate: {
            args: Prisma.CandidatosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidatos>
          }
          groupBy: {
            args: Prisma.candidatosGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidatosGroupByOutputType>[]
          }
          count: {
            args: Prisma.candidatosCountArgs<ExtArgs>
            result: $Utils.Optional<CandidatosCountAggregateOutputType> | number
          }
        }
      }
      historial_votos: {
        payload: Prisma.$historial_votosPayload<ExtArgs>
        fields: Prisma.historial_votosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.historial_votosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.historial_votosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>
          }
          findFirst: {
            args: Prisma.historial_votosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.historial_votosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>
          }
          findMany: {
            args: Prisma.historial_votosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>[]
          }
          create: {
            args: Prisma.historial_votosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>
          }
          createMany: {
            args: Prisma.historial_votosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.historial_votosCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>[]
          }
          delete: {
            args: Prisma.historial_votosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>
          }
          update: {
            args: Prisma.historial_votosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>
          }
          deleteMany: {
            args: Prisma.historial_votosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.historial_votosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.historial_votosUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>[]
          }
          upsert: {
            args: Prisma.historial_votosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$historial_votosPayload>
          }
          aggregate: {
            args: Prisma.Historial_votosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHistorial_votos>
          }
          groupBy: {
            args: Prisma.historial_votosGroupByArgs<ExtArgs>
            result: $Utils.Optional<Historial_votosGroupByOutputType>[]
          }
          count: {
            args: Prisma.historial_votosCountArgs<ExtArgs>
            result: $Utils.Optional<Historial_votosCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    candidatos?: candidatosOmit
    historial_votos?: historial_votosOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model candidatos
   */

  export type AggregateCandidatos = {
    _count: CandidatosCountAggregateOutputType | null
    _avg: CandidatosAvgAggregateOutputType | null
    _sum: CandidatosSumAggregateOutputType | null
    _min: CandidatosMinAggregateOutputType | null
    _max: CandidatosMaxAggregateOutputType | null
  }

  export type CandidatosAvgAggregateOutputType = {
    id: number | null
    votos: number | null
  }

  export type CandidatosSumAggregateOutputType = {
    id: number | null
    votos: number | null
  }

  export type CandidatosMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    partido: string | null
    imagen: string | null
    votos: number | null
  }

  export type CandidatosMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    partido: string | null
    imagen: string | null
    votos: number | null
  }

  export type CandidatosCountAggregateOutputType = {
    id: number
    nombre: number
    partido: number
    imagen: number
    votos: number
    _all: number
  }


  export type CandidatosAvgAggregateInputType = {
    id?: true
    votos?: true
  }

  export type CandidatosSumAggregateInputType = {
    id?: true
    votos?: true
  }

  export type CandidatosMinAggregateInputType = {
    id?: true
    nombre?: true
    partido?: true
    imagen?: true
    votos?: true
  }

  export type CandidatosMaxAggregateInputType = {
    id?: true
    nombre?: true
    partido?: true
    imagen?: true
    votos?: true
  }

  export type CandidatosCountAggregateInputType = {
    id?: true
    nombre?: true
    partido?: true
    imagen?: true
    votos?: true
    _all?: true
  }

  export type CandidatosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which candidatos to aggregate.
     */
    where?: candidatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of candidatos to fetch.
     */
    orderBy?: candidatosOrderByWithRelationInput | candidatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: candidatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` candidatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` candidatos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned candidatos
    **/
    _count?: true | CandidatosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CandidatosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CandidatosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidatosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidatosMaxAggregateInputType
  }

  export type GetCandidatosAggregateType<T extends CandidatosAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidatos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidatos[P]>
      : GetScalarType<T[P], AggregateCandidatos[P]>
  }




  export type candidatosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: candidatosWhereInput
    orderBy?: candidatosOrderByWithAggregationInput | candidatosOrderByWithAggregationInput[]
    by: CandidatosScalarFieldEnum[] | CandidatosScalarFieldEnum
    having?: candidatosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidatosCountAggregateInputType | true
    _avg?: CandidatosAvgAggregateInputType
    _sum?: CandidatosSumAggregateInputType
    _min?: CandidatosMinAggregateInputType
    _max?: CandidatosMaxAggregateInputType
  }

  export type CandidatosGroupByOutputType = {
    id: number
    nombre: string
    partido: string
    imagen: string | null
    votos: number
    _count: CandidatosCountAggregateOutputType | null
    _avg: CandidatosAvgAggregateOutputType | null
    _sum: CandidatosSumAggregateOutputType | null
    _min: CandidatosMinAggregateOutputType | null
    _max: CandidatosMaxAggregateOutputType | null
  }

  type GetCandidatosGroupByPayload<T extends candidatosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidatosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidatosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidatosGroupByOutputType[P]>
            : GetScalarType<T[P], CandidatosGroupByOutputType[P]>
        }
      >
    >


  export type candidatosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    partido?: boolean
    imagen?: boolean
    votos?: boolean
  }, ExtArgs["result"]["candidatos"]>

  export type candidatosSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    partido?: boolean
    imagen?: boolean
    votos?: boolean
  }, ExtArgs["result"]["candidatos"]>

  export type candidatosSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    partido?: boolean
    imagen?: boolean
    votos?: boolean
  }, ExtArgs["result"]["candidatos"]>

  export type candidatosSelectScalar = {
    id?: boolean
    nombre?: boolean
    partido?: boolean
    imagen?: boolean
    votos?: boolean
  }

  export type candidatosOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "partido" | "imagen" | "votos", ExtArgs["result"]["candidatos"]>

  export type $candidatosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "candidatos"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      partido: string
      imagen: string | null
      votos: number
    }, ExtArgs["result"]["candidatos"]>
    composites: {}
  }

  type candidatosGetPayload<S extends boolean | null | undefined | candidatosDefaultArgs> = $Result.GetResult<Prisma.$candidatosPayload, S>

  type candidatosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<candidatosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidatosCountAggregateInputType | true
    }

  export interface candidatosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['candidatos'], meta: { name: 'candidatos' } }
    /**
     * Find zero or one Candidatos that matches the filter.
     * @param {candidatosFindUniqueArgs} args - Arguments to find a Candidatos
     * @example
     * // Get one Candidatos
     * const candidatos = await prisma.candidatos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends candidatosFindUniqueArgs>(args: SelectSubset<T, candidatosFindUniqueArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Candidatos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {candidatosFindUniqueOrThrowArgs} args - Arguments to find a Candidatos
     * @example
     * // Get one Candidatos
     * const candidatos = await prisma.candidatos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends candidatosFindUniqueOrThrowArgs>(args: SelectSubset<T, candidatosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidatos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {candidatosFindFirstArgs} args - Arguments to find a Candidatos
     * @example
     * // Get one Candidatos
     * const candidatos = await prisma.candidatos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends candidatosFindFirstArgs>(args?: SelectSubset<T, candidatosFindFirstArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidatos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {candidatosFindFirstOrThrowArgs} args - Arguments to find a Candidatos
     * @example
     * // Get one Candidatos
     * const candidatos = await prisma.candidatos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends candidatosFindFirstOrThrowArgs>(args?: SelectSubset<T, candidatosFindFirstOrThrowArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Candidatos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {candidatosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Candidatos
     * const candidatos = await prisma.candidatos.findMany()
     * 
     * // Get first 10 Candidatos
     * const candidatos = await prisma.candidatos.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidatosWithIdOnly = await prisma.candidatos.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends candidatosFindManyArgs>(args?: SelectSubset<T, candidatosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Candidatos.
     * @param {candidatosCreateArgs} args - Arguments to create a Candidatos.
     * @example
     * // Create one Candidatos
     * const Candidatos = await prisma.candidatos.create({
     *   data: {
     *     // ... data to create a Candidatos
     *   }
     * })
     * 
     */
    create<T extends candidatosCreateArgs>(args: SelectSubset<T, candidatosCreateArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Candidatos.
     * @param {candidatosCreateManyArgs} args - Arguments to create many Candidatos.
     * @example
     * // Create many Candidatos
     * const candidatos = await prisma.candidatos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends candidatosCreateManyArgs>(args?: SelectSubset<T, candidatosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Candidatos and returns the data saved in the database.
     * @param {candidatosCreateManyAndReturnArgs} args - Arguments to create many Candidatos.
     * @example
     * // Create many Candidatos
     * const candidatos = await prisma.candidatos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Candidatos and only return the `id`
     * const candidatosWithIdOnly = await prisma.candidatos.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends candidatosCreateManyAndReturnArgs>(args?: SelectSubset<T, candidatosCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Candidatos.
     * @param {candidatosDeleteArgs} args - Arguments to delete one Candidatos.
     * @example
     * // Delete one Candidatos
     * const Candidatos = await prisma.candidatos.delete({
     *   where: {
     *     // ... filter to delete one Candidatos
     *   }
     * })
     * 
     */
    delete<T extends candidatosDeleteArgs>(args: SelectSubset<T, candidatosDeleteArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Candidatos.
     * @param {candidatosUpdateArgs} args - Arguments to update one Candidatos.
     * @example
     * // Update one Candidatos
     * const candidatos = await prisma.candidatos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends candidatosUpdateArgs>(args: SelectSubset<T, candidatosUpdateArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Candidatos.
     * @param {candidatosDeleteManyArgs} args - Arguments to filter Candidatos to delete.
     * @example
     * // Delete a few Candidatos
     * const { count } = await prisma.candidatos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends candidatosDeleteManyArgs>(args?: SelectSubset<T, candidatosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {candidatosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Candidatos
     * const candidatos = await prisma.candidatos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends candidatosUpdateManyArgs>(args: SelectSubset<T, candidatosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidatos and returns the data updated in the database.
     * @param {candidatosUpdateManyAndReturnArgs} args - Arguments to update many Candidatos.
     * @example
     * // Update many Candidatos
     * const candidatos = await prisma.candidatos.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Candidatos and only return the `id`
     * const candidatosWithIdOnly = await prisma.candidatos.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends candidatosUpdateManyAndReturnArgs>(args: SelectSubset<T, candidatosUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Candidatos.
     * @param {candidatosUpsertArgs} args - Arguments to update or create a Candidatos.
     * @example
     * // Update or create a Candidatos
     * const candidatos = await prisma.candidatos.upsert({
     *   create: {
     *     // ... data to create a Candidatos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Candidatos we want to update
     *   }
     * })
     */
    upsert<T extends candidatosUpsertArgs>(args: SelectSubset<T, candidatosUpsertArgs<ExtArgs>>): Prisma__candidatosClient<$Result.GetResult<Prisma.$candidatosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Candidatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {candidatosCountArgs} args - Arguments to filter Candidatos to count.
     * @example
     * // Count the number of Candidatos
     * const count = await prisma.candidatos.count({
     *   where: {
     *     // ... the filter for the Candidatos we want to count
     *   }
     * })
    **/
    count<T extends candidatosCountArgs>(
      args?: Subset<T, candidatosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidatosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Candidatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidatosAggregateArgs>(args: Subset<T, CandidatosAggregateArgs>): Prisma.PrismaPromise<GetCandidatosAggregateType<T>>

    /**
     * Group by Candidatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {candidatosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends candidatosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: candidatosGroupByArgs['orderBy'] }
        : { orderBy?: candidatosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, candidatosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidatosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the candidatos model
   */
  readonly fields: candidatosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for candidatos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__candidatosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the candidatos model
   */
  interface candidatosFieldRefs {
    readonly id: FieldRef<"candidatos", 'Int'>
    readonly nombre: FieldRef<"candidatos", 'String'>
    readonly partido: FieldRef<"candidatos", 'String'>
    readonly imagen: FieldRef<"candidatos", 'String'>
    readonly votos: FieldRef<"candidatos", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * candidatos findUnique
   */
  export type candidatosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * Filter, which candidatos to fetch.
     */
    where: candidatosWhereUniqueInput
  }

  /**
   * candidatos findUniqueOrThrow
   */
  export type candidatosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * Filter, which candidatos to fetch.
     */
    where: candidatosWhereUniqueInput
  }

  /**
   * candidatos findFirst
   */
  export type candidatosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * Filter, which candidatos to fetch.
     */
    where?: candidatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of candidatos to fetch.
     */
    orderBy?: candidatosOrderByWithRelationInput | candidatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for candidatos.
     */
    cursor?: candidatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` candidatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` candidatos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of candidatos.
     */
    distinct?: CandidatosScalarFieldEnum | CandidatosScalarFieldEnum[]
  }

  /**
   * candidatos findFirstOrThrow
   */
  export type candidatosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * Filter, which candidatos to fetch.
     */
    where?: candidatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of candidatos to fetch.
     */
    orderBy?: candidatosOrderByWithRelationInput | candidatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for candidatos.
     */
    cursor?: candidatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` candidatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` candidatos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of candidatos.
     */
    distinct?: CandidatosScalarFieldEnum | CandidatosScalarFieldEnum[]
  }

  /**
   * candidatos findMany
   */
  export type candidatosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * Filter, which candidatos to fetch.
     */
    where?: candidatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of candidatos to fetch.
     */
    orderBy?: candidatosOrderByWithRelationInput | candidatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing candidatos.
     */
    cursor?: candidatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` candidatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` candidatos.
     */
    skip?: number
    distinct?: CandidatosScalarFieldEnum | CandidatosScalarFieldEnum[]
  }

  /**
   * candidatos create
   */
  export type candidatosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * The data needed to create a candidatos.
     */
    data: XOR<candidatosCreateInput, candidatosUncheckedCreateInput>
  }

  /**
   * candidatos createMany
   */
  export type candidatosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many candidatos.
     */
    data: candidatosCreateManyInput | candidatosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * candidatos createManyAndReturn
   */
  export type candidatosCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * The data used to create many candidatos.
     */
    data: candidatosCreateManyInput | candidatosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * candidatos update
   */
  export type candidatosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * The data needed to update a candidatos.
     */
    data: XOR<candidatosUpdateInput, candidatosUncheckedUpdateInput>
    /**
     * Choose, which candidatos to update.
     */
    where: candidatosWhereUniqueInput
  }

  /**
   * candidatos updateMany
   */
  export type candidatosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update candidatos.
     */
    data: XOR<candidatosUpdateManyMutationInput, candidatosUncheckedUpdateManyInput>
    /**
     * Filter which candidatos to update
     */
    where?: candidatosWhereInput
    /**
     * Limit how many candidatos to update.
     */
    limit?: number
  }

  /**
   * candidatos updateManyAndReturn
   */
  export type candidatosUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * The data used to update candidatos.
     */
    data: XOR<candidatosUpdateManyMutationInput, candidatosUncheckedUpdateManyInput>
    /**
     * Filter which candidatos to update
     */
    where?: candidatosWhereInput
    /**
     * Limit how many candidatos to update.
     */
    limit?: number
  }

  /**
   * candidatos upsert
   */
  export type candidatosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * The filter to search for the candidatos to update in case it exists.
     */
    where: candidatosWhereUniqueInput
    /**
     * In case the candidatos found by the `where` argument doesn't exist, create a new candidatos with this data.
     */
    create: XOR<candidatosCreateInput, candidatosUncheckedCreateInput>
    /**
     * In case the candidatos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<candidatosUpdateInput, candidatosUncheckedUpdateInput>
  }

  /**
   * candidatos delete
   */
  export type candidatosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
    /**
     * Filter which candidatos to delete.
     */
    where: candidatosWhereUniqueInput
  }

  /**
   * candidatos deleteMany
   */
  export type candidatosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which candidatos to delete
     */
    where?: candidatosWhereInput
    /**
     * Limit how many candidatos to delete.
     */
    limit?: number
  }

  /**
   * candidatos without action
   */
  export type candidatosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the candidatos
     */
    select?: candidatosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the candidatos
     */
    omit?: candidatosOmit<ExtArgs> | null
  }


  /**
   * Model historial_votos
   */

  export type AggregateHistorial_votos = {
    _count: Historial_votosCountAggregateOutputType | null
    _avg: Historial_votosAvgAggregateOutputType | null
    _sum: Historial_votosSumAggregateOutputType | null
    _min: Historial_votosMinAggregateOutputType | null
    _max: Historial_votosMaxAggregateOutputType | null
  }

  export type Historial_votosAvgAggregateOutputType = {
    id: number | null
    candidato_id: number | null
    votos_actuales: number | null
    votos_anteriores: number | null
    votos_diferencia: number | null
    porcentaje_cambio: number | null
    porcentaje_total: number | null
    porcentaje_anteriores: number | null
  }

  export type Historial_votosSumAggregateOutputType = {
    id: number | null
    candidato_id: number | null
    votos_actuales: number | null
    votos_anteriores: number | null
    votos_diferencia: number | null
    porcentaje_cambio: number | null
    porcentaje_total: number | null
    porcentaje_anteriores: number | null
  }

  export type Historial_votosMinAggregateOutputType = {
    id: number | null
    candidato_id: number | null
    fecha: Date | null
    votos_actuales: number | null
    votos_anteriores: number | null
    votos_diferencia: number | null
    porcentaje_cambio: number | null
    porcentaje_total: number | null
    porcentaje_anteriores: number | null
  }

  export type Historial_votosMaxAggregateOutputType = {
    id: number | null
    candidato_id: number | null
    fecha: Date | null
    votos_actuales: number | null
    votos_anteriores: number | null
    votos_diferencia: number | null
    porcentaje_cambio: number | null
    porcentaje_total: number | null
    porcentaje_anteriores: number | null
  }

  export type Historial_votosCountAggregateOutputType = {
    id: number
    candidato_id: number
    fecha: number
    votos_actuales: number
    votos_anteriores: number
    votos_diferencia: number
    porcentaje_cambio: number
    porcentaje_total: number
    porcentaje_anteriores: number
    _all: number
  }


  export type Historial_votosAvgAggregateInputType = {
    id?: true
    candidato_id?: true
    votos_actuales?: true
    votos_anteriores?: true
    votos_diferencia?: true
    porcentaje_cambio?: true
    porcentaje_total?: true
    porcentaje_anteriores?: true
  }

  export type Historial_votosSumAggregateInputType = {
    id?: true
    candidato_id?: true
    votos_actuales?: true
    votos_anteriores?: true
    votos_diferencia?: true
    porcentaje_cambio?: true
    porcentaje_total?: true
    porcentaje_anteriores?: true
  }

  export type Historial_votosMinAggregateInputType = {
    id?: true
    candidato_id?: true
    fecha?: true
    votos_actuales?: true
    votos_anteriores?: true
    votos_diferencia?: true
    porcentaje_cambio?: true
    porcentaje_total?: true
    porcentaje_anteriores?: true
  }

  export type Historial_votosMaxAggregateInputType = {
    id?: true
    candidato_id?: true
    fecha?: true
    votos_actuales?: true
    votos_anteriores?: true
    votos_diferencia?: true
    porcentaje_cambio?: true
    porcentaje_total?: true
    porcentaje_anteriores?: true
  }

  export type Historial_votosCountAggregateInputType = {
    id?: true
    candidato_id?: true
    fecha?: true
    votos_actuales?: true
    votos_anteriores?: true
    votos_diferencia?: true
    porcentaje_cambio?: true
    porcentaje_total?: true
    porcentaje_anteriores?: true
    _all?: true
  }

  export type Historial_votosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which historial_votos to aggregate.
     */
    where?: historial_votosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of historial_votos to fetch.
     */
    orderBy?: historial_votosOrderByWithRelationInput | historial_votosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: historial_votosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` historial_votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` historial_votos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned historial_votos
    **/
    _count?: true | Historial_votosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Historial_votosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Historial_votosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Historial_votosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Historial_votosMaxAggregateInputType
  }

  export type GetHistorial_votosAggregateType<T extends Historial_votosAggregateArgs> = {
        [P in keyof T & keyof AggregateHistorial_votos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHistorial_votos[P]>
      : GetScalarType<T[P], AggregateHistorial_votos[P]>
  }




  export type historial_votosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: historial_votosWhereInput
    orderBy?: historial_votosOrderByWithAggregationInput | historial_votosOrderByWithAggregationInput[]
    by: Historial_votosScalarFieldEnum[] | Historial_votosScalarFieldEnum
    having?: historial_votosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Historial_votosCountAggregateInputType | true
    _avg?: Historial_votosAvgAggregateInputType
    _sum?: Historial_votosSumAggregateInputType
    _min?: Historial_votosMinAggregateInputType
    _max?: Historial_votosMaxAggregateInputType
  }

  export type Historial_votosGroupByOutputType = {
    id: number
    candidato_id: number
    fecha: Date
    votos_actuales: number
    votos_anteriores: number
    votos_diferencia: number
    porcentaje_cambio: number
    porcentaje_total: number
    porcentaje_anteriores: number
    _count: Historial_votosCountAggregateOutputType | null
    _avg: Historial_votosAvgAggregateOutputType | null
    _sum: Historial_votosSumAggregateOutputType | null
    _min: Historial_votosMinAggregateOutputType | null
    _max: Historial_votosMaxAggregateOutputType | null
  }

  type GetHistorial_votosGroupByPayload<T extends historial_votosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Historial_votosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Historial_votosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Historial_votosGroupByOutputType[P]>
            : GetScalarType<T[P], Historial_votosGroupByOutputType[P]>
        }
      >
    >


  export type historial_votosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    candidato_id?: boolean
    fecha?: boolean
    votos_actuales?: boolean
    votos_anteriores?: boolean
    votos_diferencia?: boolean
    porcentaje_cambio?: boolean
    porcentaje_total?: boolean
    porcentaje_anteriores?: boolean
  }, ExtArgs["result"]["historial_votos"]>

  export type historial_votosSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    candidato_id?: boolean
    fecha?: boolean
    votos_actuales?: boolean
    votos_anteriores?: boolean
    votos_diferencia?: boolean
    porcentaje_cambio?: boolean
    porcentaje_total?: boolean
    porcentaje_anteriores?: boolean
  }, ExtArgs["result"]["historial_votos"]>

  export type historial_votosSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    candidato_id?: boolean
    fecha?: boolean
    votos_actuales?: boolean
    votos_anteriores?: boolean
    votos_diferencia?: boolean
    porcentaje_cambio?: boolean
    porcentaje_total?: boolean
    porcentaje_anteriores?: boolean
  }, ExtArgs["result"]["historial_votos"]>

  export type historial_votosSelectScalar = {
    id?: boolean
    candidato_id?: boolean
    fecha?: boolean
    votos_actuales?: boolean
    votos_anteriores?: boolean
    votos_diferencia?: boolean
    porcentaje_cambio?: boolean
    porcentaje_total?: boolean
    porcentaje_anteriores?: boolean
  }

  export type historial_votosOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "candidato_id" | "fecha" | "votos_actuales" | "votos_anteriores" | "votos_diferencia" | "porcentaje_cambio" | "porcentaje_total" | "porcentaje_anteriores", ExtArgs["result"]["historial_votos"]>

  export type $historial_votosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "historial_votos"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      candidato_id: number
      fecha: Date
      votos_actuales: number
      votos_anteriores: number
      votos_diferencia: number
      porcentaje_cambio: number
      porcentaje_total: number
      porcentaje_anteriores: number
    }, ExtArgs["result"]["historial_votos"]>
    composites: {}
  }

  type historial_votosGetPayload<S extends boolean | null | undefined | historial_votosDefaultArgs> = $Result.GetResult<Prisma.$historial_votosPayload, S>

  type historial_votosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<historial_votosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Historial_votosCountAggregateInputType | true
    }

  export interface historial_votosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['historial_votos'], meta: { name: 'historial_votos' } }
    /**
     * Find zero or one Historial_votos that matches the filter.
     * @param {historial_votosFindUniqueArgs} args - Arguments to find a Historial_votos
     * @example
     * // Get one Historial_votos
     * const historial_votos = await prisma.historial_votos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends historial_votosFindUniqueArgs>(args: SelectSubset<T, historial_votosFindUniqueArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Historial_votos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {historial_votosFindUniqueOrThrowArgs} args - Arguments to find a Historial_votos
     * @example
     * // Get one Historial_votos
     * const historial_votos = await prisma.historial_votos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends historial_votosFindUniqueOrThrowArgs>(args: SelectSubset<T, historial_votosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Historial_votos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {historial_votosFindFirstArgs} args - Arguments to find a Historial_votos
     * @example
     * // Get one Historial_votos
     * const historial_votos = await prisma.historial_votos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends historial_votosFindFirstArgs>(args?: SelectSubset<T, historial_votosFindFirstArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Historial_votos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {historial_votosFindFirstOrThrowArgs} args - Arguments to find a Historial_votos
     * @example
     * // Get one Historial_votos
     * const historial_votos = await prisma.historial_votos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends historial_votosFindFirstOrThrowArgs>(args?: SelectSubset<T, historial_votosFindFirstOrThrowArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Historial_votos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {historial_votosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Historial_votos
     * const historial_votos = await prisma.historial_votos.findMany()
     * 
     * // Get first 10 Historial_votos
     * const historial_votos = await prisma.historial_votos.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const historial_votosWithIdOnly = await prisma.historial_votos.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends historial_votosFindManyArgs>(args?: SelectSubset<T, historial_votosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Historial_votos.
     * @param {historial_votosCreateArgs} args - Arguments to create a Historial_votos.
     * @example
     * // Create one Historial_votos
     * const Historial_votos = await prisma.historial_votos.create({
     *   data: {
     *     // ... data to create a Historial_votos
     *   }
     * })
     * 
     */
    create<T extends historial_votosCreateArgs>(args: SelectSubset<T, historial_votosCreateArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Historial_votos.
     * @param {historial_votosCreateManyArgs} args - Arguments to create many Historial_votos.
     * @example
     * // Create many Historial_votos
     * const historial_votos = await prisma.historial_votos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends historial_votosCreateManyArgs>(args?: SelectSubset<T, historial_votosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Historial_votos and returns the data saved in the database.
     * @param {historial_votosCreateManyAndReturnArgs} args - Arguments to create many Historial_votos.
     * @example
     * // Create many Historial_votos
     * const historial_votos = await prisma.historial_votos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Historial_votos and only return the `id`
     * const historial_votosWithIdOnly = await prisma.historial_votos.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends historial_votosCreateManyAndReturnArgs>(args?: SelectSubset<T, historial_votosCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Historial_votos.
     * @param {historial_votosDeleteArgs} args - Arguments to delete one Historial_votos.
     * @example
     * // Delete one Historial_votos
     * const Historial_votos = await prisma.historial_votos.delete({
     *   where: {
     *     // ... filter to delete one Historial_votos
     *   }
     * })
     * 
     */
    delete<T extends historial_votosDeleteArgs>(args: SelectSubset<T, historial_votosDeleteArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Historial_votos.
     * @param {historial_votosUpdateArgs} args - Arguments to update one Historial_votos.
     * @example
     * // Update one Historial_votos
     * const historial_votos = await prisma.historial_votos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends historial_votosUpdateArgs>(args: SelectSubset<T, historial_votosUpdateArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Historial_votos.
     * @param {historial_votosDeleteManyArgs} args - Arguments to filter Historial_votos to delete.
     * @example
     * // Delete a few Historial_votos
     * const { count } = await prisma.historial_votos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends historial_votosDeleteManyArgs>(args?: SelectSubset<T, historial_votosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Historial_votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {historial_votosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Historial_votos
     * const historial_votos = await prisma.historial_votos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends historial_votosUpdateManyArgs>(args: SelectSubset<T, historial_votosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Historial_votos and returns the data updated in the database.
     * @param {historial_votosUpdateManyAndReturnArgs} args - Arguments to update many Historial_votos.
     * @example
     * // Update many Historial_votos
     * const historial_votos = await prisma.historial_votos.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Historial_votos and only return the `id`
     * const historial_votosWithIdOnly = await prisma.historial_votos.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends historial_votosUpdateManyAndReturnArgs>(args: SelectSubset<T, historial_votosUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Historial_votos.
     * @param {historial_votosUpsertArgs} args - Arguments to update or create a Historial_votos.
     * @example
     * // Update or create a Historial_votos
     * const historial_votos = await prisma.historial_votos.upsert({
     *   create: {
     *     // ... data to create a Historial_votos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Historial_votos we want to update
     *   }
     * })
     */
    upsert<T extends historial_votosUpsertArgs>(args: SelectSubset<T, historial_votosUpsertArgs<ExtArgs>>): Prisma__historial_votosClient<$Result.GetResult<Prisma.$historial_votosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Historial_votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {historial_votosCountArgs} args - Arguments to filter Historial_votos to count.
     * @example
     * // Count the number of Historial_votos
     * const count = await prisma.historial_votos.count({
     *   where: {
     *     // ... the filter for the Historial_votos we want to count
     *   }
     * })
    **/
    count<T extends historial_votosCountArgs>(
      args?: Subset<T, historial_votosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Historial_votosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Historial_votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Historial_votosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Historial_votosAggregateArgs>(args: Subset<T, Historial_votosAggregateArgs>): Prisma.PrismaPromise<GetHistorial_votosAggregateType<T>>

    /**
     * Group by Historial_votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {historial_votosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends historial_votosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: historial_votosGroupByArgs['orderBy'] }
        : { orderBy?: historial_votosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, historial_votosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHistorial_votosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the historial_votos model
   */
  readonly fields: historial_votosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for historial_votos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__historial_votosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the historial_votos model
   */
  interface historial_votosFieldRefs {
    readonly id: FieldRef<"historial_votos", 'Int'>
    readonly candidato_id: FieldRef<"historial_votos", 'Int'>
    readonly fecha: FieldRef<"historial_votos", 'DateTime'>
    readonly votos_actuales: FieldRef<"historial_votos", 'Int'>
    readonly votos_anteriores: FieldRef<"historial_votos", 'Int'>
    readonly votos_diferencia: FieldRef<"historial_votos", 'Int'>
    readonly porcentaje_cambio: FieldRef<"historial_votos", 'Float'>
    readonly porcentaje_total: FieldRef<"historial_votos", 'Float'>
    readonly porcentaje_anteriores: FieldRef<"historial_votos", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * historial_votos findUnique
   */
  export type historial_votosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * Filter, which historial_votos to fetch.
     */
    where: historial_votosWhereUniqueInput
  }

  /**
   * historial_votos findUniqueOrThrow
   */
  export type historial_votosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * Filter, which historial_votos to fetch.
     */
    where: historial_votosWhereUniqueInput
  }

  /**
   * historial_votos findFirst
   */
  export type historial_votosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * Filter, which historial_votos to fetch.
     */
    where?: historial_votosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of historial_votos to fetch.
     */
    orderBy?: historial_votosOrderByWithRelationInput | historial_votosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for historial_votos.
     */
    cursor?: historial_votosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` historial_votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` historial_votos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of historial_votos.
     */
    distinct?: Historial_votosScalarFieldEnum | Historial_votosScalarFieldEnum[]
  }

  /**
   * historial_votos findFirstOrThrow
   */
  export type historial_votosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * Filter, which historial_votos to fetch.
     */
    where?: historial_votosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of historial_votos to fetch.
     */
    orderBy?: historial_votosOrderByWithRelationInput | historial_votosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for historial_votos.
     */
    cursor?: historial_votosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` historial_votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` historial_votos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of historial_votos.
     */
    distinct?: Historial_votosScalarFieldEnum | Historial_votosScalarFieldEnum[]
  }

  /**
   * historial_votos findMany
   */
  export type historial_votosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * Filter, which historial_votos to fetch.
     */
    where?: historial_votosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of historial_votos to fetch.
     */
    orderBy?: historial_votosOrderByWithRelationInput | historial_votosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing historial_votos.
     */
    cursor?: historial_votosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` historial_votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` historial_votos.
     */
    skip?: number
    distinct?: Historial_votosScalarFieldEnum | Historial_votosScalarFieldEnum[]
  }

  /**
   * historial_votos create
   */
  export type historial_votosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * The data needed to create a historial_votos.
     */
    data: XOR<historial_votosCreateInput, historial_votosUncheckedCreateInput>
  }

  /**
   * historial_votos createMany
   */
  export type historial_votosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many historial_votos.
     */
    data: historial_votosCreateManyInput | historial_votosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * historial_votos createManyAndReturn
   */
  export type historial_votosCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * The data used to create many historial_votos.
     */
    data: historial_votosCreateManyInput | historial_votosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * historial_votos update
   */
  export type historial_votosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * The data needed to update a historial_votos.
     */
    data: XOR<historial_votosUpdateInput, historial_votosUncheckedUpdateInput>
    /**
     * Choose, which historial_votos to update.
     */
    where: historial_votosWhereUniqueInput
  }

  /**
   * historial_votos updateMany
   */
  export type historial_votosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update historial_votos.
     */
    data: XOR<historial_votosUpdateManyMutationInput, historial_votosUncheckedUpdateManyInput>
    /**
     * Filter which historial_votos to update
     */
    where?: historial_votosWhereInput
    /**
     * Limit how many historial_votos to update.
     */
    limit?: number
  }

  /**
   * historial_votos updateManyAndReturn
   */
  export type historial_votosUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * The data used to update historial_votos.
     */
    data: XOR<historial_votosUpdateManyMutationInput, historial_votosUncheckedUpdateManyInput>
    /**
     * Filter which historial_votos to update
     */
    where?: historial_votosWhereInput
    /**
     * Limit how many historial_votos to update.
     */
    limit?: number
  }

  /**
   * historial_votos upsert
   */
  export type historial_votosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * The filter to search for the historial_votos to update in case it exists.
     */
    where: historial_votosWhereUniqueInput
    /**
     * In case the historial_votos found by the `where` argument doesn't exist, create a new historial_votos with this data.
     */
    create: XOR<historial_votosCreateInput, historial_votosUncheckedCreateInput>
    /**
     * In case the historial_votos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<historial_votosUpdateInput, historial_votosUncheckedUpdateInput>
  }

  /**
   * historial_votos delete
   */
  export type historial_votosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
    /**
     * Filter which historial_votos to delete.
     */
    where: historial_votosWhereUniqueInput
  }

  /**
   * historial_votos deleteMany
   */
  export type historial_votosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which historial_votos to delete
     */
    where?: historial_votosWhereInput
    /**
     * Limit how many historial_votos to delete.
     */
    limit?: number
  }

  /**
   * historial_votos without action
   */
  export type historial_votosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the historial_votos
     */
    select?: historial_votosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the historial_votos
     */
    omit?: historial_votosOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CandidatosScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    partido: 'partido',
    imagen: 'imagen',
    votos: 'votos'
  };

  export type CandidatosScalarFieldEnum = (typeof CandidatosScalarFieldEnum)[keyof typeof CandidatosScalarFieldEnum]


  export const Historial_votosScalarFieldEnum: {
    id: 'id',
    candidato_id: 'candidato_id',
    fecha: 'fecha',
    votos_actuales: 'votos_actuales',
    votos_anteriores: 'votos_anteriores',
    votos_diferencia: 'votos_diferencia',
    porcentaje_cambio: 'porcentaje_cambio',
    porcentaje_total: 'porcentaje_total',
    porcentaje_anteriores: 'porcentaje_anteriores'
  };

  export type Historial_votosScalarFieldEnum = (typeof Historial_votosScalarFieldEnum)[keyof typeof Historial_votosScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type candidatosWhereInput = {
    AND?: candidatosWhereInput | candidatosWhereInput[]
    OR?: candidatosWhereInput[]
    NOT?: candidatosWhereInput | candidatosWhereInput[]
    id?: IntFilter<"candidatos"> | number
    nombre?: StringFilter<"candidatos"> | string
    partido?: StringFilter<"candidatos"> | string
    imagen?: StringNullableFilter<"candidatos"> | string | null
    votos?: IntFilter<"candidatos"> | number
  }

  export type candidatosOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    partido?: SortOrder
    imagen?: SortOrderInput | SortOrder
    votos?: SortOrder
  }

  export type candidatosWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: candidatosWhereInput | candidatosWhereInput[]
    OR?: candidatosWhereInput[]
    NOT?: candidatosWhereInput | candidatosWhereInput[]
    nombre?: StringFilter<"candidatos"> | string
    partido?: StringFilter<"candidatos"> | string
    imagen?: StringNullableFilter<"candidatos"> | string | null
    votos?: IntFilter<"candidatos"> | number
  }, "id">

  export type candidatosOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    partido?: SortOrder
    imagen?: SortOrderInput | SortOrder
    votos?: SortOrder
    _count?: candidatosCountOrderByAggregateInput
    _avg?: candidatosAvgOrderByAggregateInput
    _max?: candidatosMaxOrderByAggregateInput
    _min?: candidatosMinOrderByAggregateInput
    _sum?: candidatosSumOrderByAggregateInput
  }

  export type candidatosScalarWhereWithAggregatesInput = {
    AND?: candidatosScalarWhereWithAggregatesInput | candidatosScalarWhereWithAggregatesInput[]
    OR?: candidatosScalarWhereWithAggregatesInput[]
    NOT?: candidatosScalarWhereWithAggregatesInput | candidatosScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"candidatos"> | number
    nombre?: StringWithAggregatesFilter<"candidatos"> | string
    partido?: StringWithAggregatesFilter<"candidatos"> | string
    imagen?: StringNullableWithAggregatesFilter<"candidatos"> | string | null
    votos?: IntWithAggregatesFilter<"candidatos"> | number
  }

  export type historial_votosWhereInput = {
    AND?: historial_votosWhereInput | historial_votosWhereInput[]
    OR?: historial_votosWhereInput[]
    NOT?: historial_votosWhereInput | historial_votosWhereInput[]
    id?: IntFilter<"historial_votos"> | number
    candidato_id?: IntFilter<"historial_votos"> | number
    fecha?: DateTimeFilter<"historial_votos"> | Date | string
    votos_actuales?: IntFilter<"historial_votos"> | number
    votos_anteriores?: IntFilter<"historial_votos"> | number
    votos_diferencia?: IntFilter<"historial_votos"> | number
    porcentaje_cambio?: FloatFilter<"historial_votos"> | number
    porcentaje_total?: FloatFilter<"historial_votos"> | number
    porcentaje_anteriores?: FloatFilter<"historial_votos"> | number
  }

  export type historial_votosOrderByWithRelationInput = {
    id?: SortOrder
    candidato_id?: SortOrder
    fecha?: SortOrder
    votos_actuales?: SortOrder
    votos_anteriores?: SortOrder
    votos_diferencia?: SortOrder
    porcentaje_cambio?: SortOrder
    porcentaje_total?: SortOrder
    porcentaje_anteriores?: SortOrder
  }

  export type historial_votosWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: historial_votosWhereInput | historial_votosWhereInput[]
    OR?: historial_votosWhereInput[]
    NOT?: historial_votosWhereInput | historial_votosWhereInput[]
    candidato_id?: IntFilter<"historial_votos"> | number
    fecha?: DateTimeFilter<"historial_votos"> | Date | string
    votos_actuales?: IntFilter<"historial_votos"> | number
    votos_anteriores?: IntFilter<"historial_votos"> | number
    votos_diferencia?: IntFilter<"historial_votos"> | number
    porcentaje_cambio?: FloatFilter<"historial_votos"> | number
    porcentaje_total?: FloatFilter<"historial_votos"> | number
    porcentaje_anteriores?: FloatFilter<"historial_votos"> | number
  }, "id">

  export type historial_votosOrderByWithAggregationInput = {
    id?: SortOrder
    candidato_id?: SortOrder
    fecha?: SortOrder
    votos_actuales?: SortOrder
    votos_anteriores?: SortOrder
    votos_diferencia?: SortOrder
    porcentaje_cambio?: SortOrder
    porcentaje_total?: SortOrder
    porcentaje_anteriores?: SortOrder
    _count?: historial_votosCountOrderByAggregateInput
    _avg?: historial_votosAvgOrderByAggregateInput
    _max?: historial_votosMaxOrderByAggregateInput
    _min?: historial_votosMinOrderByAggregateInput
    _sum?: historial_votosSumOrderByAggregateInput
  }

  export type historial_votosScalarWhereWithAggregatesInput = {
    AND?: historial_votosScalarWhereWithAggregatesInput | historial_votosScalarWhereWithAggregatesInput[]
    OR?: historial_votosScalarWhereWithAggregatesInput[]
    NOT?: historial_votosScalarWhereWithAggregatesInput | historial_votosScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"historial_votos"> | number
    candidato_id?: IntWithAggregatesFilter<"historial_votos"> | number
    fecha?: DateTimeWithAggregatesFilter<"historial_votos"> | Date | string
    votos_actuales?: IntWithAggregatesFilter<"historial_votos"> | number
    votos_anteriores?: IntWithAggregatesFilter<"historial_votos"> | number
    votos_diferencia?: IntWithAggregatesFilter<"historial_votos"> | number
    porcentaje_cambio?: FloatWithAggregatesFilter<"historial_votos"> | number
    porcentaje_total?: FloatWithAggregatesFilter<"historial_votos"> | number
    porcentaje_anteriores?: FloatWithAggregatesFilter<"historial_votos"> | number
  }

  export type candidatosCreateInput = {
    nombre: string
    partido: string
    imagen?: string | null
    votos?: number
  }

  export type candidatosUncheckedCreateInput = {
    id?: number
    nombre: string
    partido: string
    imagen?: string | null
    votos?: number
  }

  export type candidatosUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    partido?: StringFieldUpdateOperationsInput | string
    imagen?: NullableStringFieldUpdateOperationsInput | string | null
    votos?: IntFieldUpdateOperationsInput | number
  }

  export type candidatosUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    partido?: StringFieldUpdateOperationsInput | string
    imagen?: NullableStringFieldUpdateOperationsInput | string | null
    votos?: IntFieldUpdateOperationsInput | number
  }

  export type candidatosCreateManyInput = {
    id?: number
    nombre: string
    partido: string
    imagen?: string | null
    votos?: number
  }

  export type candidatosUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    partido?: StringFieldUpdateOperationsInput | string
    imagen?: NullableStringFieldUpdateOperationsInput | string | null
    votos?: IntFieldUpdateOperationsInput | number
  }

  export type candidatosUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    partido?: StringFieldUpdateOperationsInput | string
    imagen?: NullableStringFieldUpdateOperationsInput | string | null
    votos?: IntFieldUpdateOperationsInput | number
  }

  export type historial_votosCreateInput = {
    candidato_id: number
    fecha?: Date | string
    votos_actuales: number
    votos_anteriores: number
    votos_diferencia: number
    porcentaje_cambio: number
    porcentaje_total: number
    porcentaje_anteriores: number
  }

  export type historial_votosUncheckedCreateInput = {
    id?: number
    candidato_id: number
    fecha?: Date | string
    votos_actuales: number
    votos_anteriores: number
    votos_diferencia: number
    porcentaje_cambio: number
    porcentaje_total: number
    porcentaje_anteriores: number
  }

  export type historial_votosUpdateInput = {
    candidato_id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    votos_actuales?: IntFieldUpdateOperationsInput | number
    votos_anteriores?: IntFieldUpdateOperationsInput | number
    votos_diferencia?: IntFieldUpdateOperationsInput | number
    porcentaje_cambio?: FloatFieldUpdateOperationsInput | number
    porcentaje_total?: FloatFieldUpdateOperationsInput | number
    porcentaje_anteriores?: FloatFieldUpdateOperationsInput | number
  }

  export type historial_votosUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidato_id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    votos_actuales?: IntFieldUpdateOperationsInput | number
    votos_anteriores?: IntFieldUpdateOperationsInput | number
    votos_diferencia?: IntFieldUpdateOperationsInput | number
    porcentaje_cambio?: FloatFieldUpdateOperationsInput | number
    porcentaje_total?: FloatFieldUpdateOperationsInput | number
    porcentaje_anteriores?: FloatFieldUpdateOperationsInput | number
  }

  export type historial_votosCreateManyInput = {
    id?: number
    candidato_id: number
    fecha?: Date | string
    votos_actuales: number
    votos_anteriores: number
    votos_diferencia: number
    porcentaje_cambio: number
    porcentaje_total: number
    porcentaje_anteriores: number
  }

  export type historial_votosUpdateManyMutationInput = {
    candidato_id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    votos_actuales?: IntFieldUpdateOperationsInput | number
    votos_anteriores?: IntFieldUpdateOperationsInput | number
    votos_diferencia?: IntFieldUpdateOperationsInput | number
    porcentaje_cambio?: FloatFieldUpdateOperationsInput | number
    porcentaje_total?: FloatFieldUpdateOperationsInput | number
    porcentaje_anteriores?: FloatFieldUpdateOperationsInput | number
  }

  export type historial_votosUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidato_id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    votos_actuales?: IntFieldUpdateOperationsInput | number
    votos_anteriores?: IntFieldUpdateOperationsInput | number
    votos_diferencia?: IntFieldUpdateOperationsInput | number
    porcentaje_cambio?: FloatFieldUpdateOperationsInput | number
    porcentaje_total?: FloatFieldUpdateOperationsInput | number
    porcentaje_anteriores?: FloatFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type candidatosCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    partido?: SortOrder
    imagen?: SortOrder
    votos?: SortOrder
  }

  export type candidatosAvgOrderByAggregateInput = {
    id?: SortOrder
    votos?: SortOrder
  }

  export type candidatosMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    partido?: SortOrder
    imagen?: SortOrder
    votos?: SortOrder
  }

  export type candidatosMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    partido?: SortOrder
    imagen?: SortOrder
    votos?: SortOrder
  }

  export type candidatosSumOrderByAggregateInput = {
    id?: SortOrder
    votos?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type historial_votosCountOrderByAggregateInput = {
    id?: SortOrder
    candidato_id?: SortOrder
    fecha?: SortOrder
    votos_actuales?: SortOrder
    votos_anteriores?: SortOrder
    votos_diferencia?: SortOrder
    porcentaje_cambio?: SortOrder
    porcentaje_total?: SortOrder
    porcentaje_anteriores?: SortOrder
  }

  export type historial_votosAvgOrderByAggregateInput = {
    id?: SortOrder
    candidato_id?: SortOrder
    votos_actuales?: SortOrder
    votos_anteriores?: SortOrder
    votos_diferencia?: SortOrder
    porcentaje_cambio?: SortOrder
    porcentaje_total?: SortOrder
    porcentaje_anteriores?: SortOrder
  }

  export type historial_votosMaxOrderByAggregateInput = {
    id?: SortOrder
    candidato_id?: SortOrder
    fecha?: SortOrder
    votos_actuales?: SortOrder
    votos_anteriores?: SortOrder
    votos_diferencia?: SortOrder
    porcentaje_cambio?: SortOrder
    porcentaje_total?: SortOrder
    porcentaje_anteriores?: SortOrder
  }

  export type historial_votosMinOrderByAggregateInput = {
    id?: SortOrder
    candidato_id?: SortOrder
    fecha?: SortOrder
    votos_actuales?: SortOrder
    votos_anteriores?: SortOrder
    votos_diferencia?: SortOrder
    porcentaje_cambio?: SortOrder
    porcentaje_total?: SortOrder
    porcentaje_anteriores?: SortOrder
  }

  export type historial_votosSumOrderByAggregateInput = {
    id?: SortOrder
    candidato_id?: SortOrder
    votos_actuales?: SortOrder
    votos_anteriores?: SortOrder
    votos_diferencia?: SortOrder
    porcentaje_cambio?: SortOrder
    porcentaje_total?: SortOrder
    porcentaje_anteriores?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}