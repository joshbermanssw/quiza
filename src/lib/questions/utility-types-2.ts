import { Question } from "@/types";

export const utilityTypesQuestions2: Question[] = [
  // ── Difficulty 1 ──────────────────────────────────────────────────────────
  {
    id: "utility-types-101",
    module: "utility-types",
    difficulty: 1,
    question: "What does `ReturnType<T>` extract from a function type?",
    code: `function greet(name: string): string {
  return \`Hello, \${name}\`;
}

type R = ReturnType<typeof greet>;`,
    options: [
      "The parameter types of the function",
      "The return type of the function",
      "The function's name as a string literal",
      "The constructor signature of the function"
    ],
    correct: 1,
    explanation: "`ReturnType<T>` infers and extracts the return type of a function type `T`. Here `R` becomes `string` because `greet` returns `string`."
  },
  {
    id: "utility-types-102",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Parameters<T>` produce?",
    code: `function add(a: number, b: number): number {
  return a + b;
}

type P = Parameters<typeof add>;`,
    options: [
      "A union of parameter types: `number | number`",
      "A tuple of parameter types: `[number, number]`",
      "The return type of `add`",
      "An array type `number[]`"
    ],
    correct: 1,
    explanation: "`Parameters<T>` extracts the parameter types of a function as a **tuple**. For `add`, it yields `[a: number, b: number]`, which is `[number, number]`."
  },
  {
    id: "utility-types-103",
    module: "utility-types",
    difficulty: 1,
    question: "Which utility type removes `null` and `undefined` from a type?",
    code: `type MaybeString = string | null | undefined;

type DefiniteString = NonNullable<MaybeString>;`,
    options: [
      "`Exclude<T, null>`",
      "`Required<T>`",
      "`NonNullable<T>`",
      "`Defined<T>`"
    ],
    correct: 2,
    explanation: "`NonNullable<T>` removes `null` and `undefined` from the type union. `DefiniteString` becomes `string`."
  },
  {
    id: "utility-types-104",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Awaited<T>` resolve to for a `Promise<string>`?",
    code: `type A = Awaited<Promise<string>>;`,
    options: [
      "`Promise<string>`",
      "`string`",
      "`string | Promise<string>`",
      "`never`"
    ],
    correct: 1,
    explanation: "`Awaited<T>` recursively unwraps `Promise` types, mirroring the `await` keyword. `Awaited<Promise<string>>` yields `string`."
  },
  {
    id: "utility-types-105",
    module: "utility-types",
    difficulty: 1,
    question: "What is the result of `Record<'a' | 'b', number>`?",
    code: `type R = Record<'a' | 'b', number>;`,
    options: [
      "`{ a?: number; b?: number }`",
      "`{ a: number; b: number }`",
      "`{ [key: string]: number }`",
      "`Map<'a' | 'b', number>`"
    ],
    correct: 1,
    explanation: "`Record<K, V>` constructs an object type whose keys come from `K` and values are `V`. The result is `{ a: number; b: number }`."
  },
  {
    id: "utility-types-106",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Exclude<T, U>` do?",
    code: `type T = Exclude<'a' | 'b' | 'c', 'a' | 'b'>;`,
    options: [
      "Keeps members that are assignable to `U`",
      "Removes members of `T` that are assignable to `U`",
      "Returns the intersection of `T` and `U`",
      "Wraps `T` excluding `U` in `Readonly`"
    ],
    correct: 1,
    explanation: "`Exclude<T, U>` removes from `T` all union members that are assignable to `U`. Here `'a'` and `'b'` are excluded, leaving `'c'`."
  },
  {
    id: "utility-types-107",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Extract<T, U>` return?",
    code: `type T = Extract<'a' | 'b' | 'c', 'a' | 'd'>;`,
    options: [
      "`'a' | 'b' | 'c'`",
      "`'d'`",
      "`'a'`",
      "`never`"
    ],
    correct: 2,
    explanation: "`Extract<T, U>` keeps only the members of `T` that are assignable to `U`. Only `'a'` is in both, so the result is `'a'`."
  },
  {
    id: "utility-types-108",
    module: "utility-types",
    difficulty: 1,
    question: "What type does `InstanceType<T>` extract?",
    code: `class Dog {
  name: string = '';
}

type D = InstanceType<typeof Dog>;`,
    options: [
      "The static side of `Dog`",
      "The constructor parameter types of `Dog`",
      "The instance type produced by `new Dog()`",
      "The prototype of `Dog`"
    ],
    correct: 2,
    explanation: "`InstanceType<T>` extracts the instance type of a constructor function. `InstanceType<typeof Dog>` is equivalent to `Dog` (the instance type)."
  },
  {
    id: "utility-types-109",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Omit<T, K>` produce?",
    code: `interface Person {
  name: string;
  age: number;
  email: string;
}

type WithoutEmail = Omit<Person, 'email'>;`,
    options: [
      "`{ email: string }`",
      "`{ name: string; age: number }`",
      "`{ name?: string; age?: number }`",
      "`{ name: string; age: number; email?: string }`"
    ],
    correct: 1,
    explanation: "`Omit<T, K>` constructs a type by picking all properties from `T` and then removing those in `K`. Removing `'email'` leaves `{ name: string; age: number }`."
  },
  {
    id: "utility-types-110",
    module: "utility-types",
    difficulty: 1,
    question: "What is the type of `T` when `Awaited<Promise<Promise<number>>>` is evaluated?",
    code: `type T = Awaited<Promise<Promise<number>>>;`,
    options: [
      "`Promise<number>`",
      "`number`",
      "`Promise<Promise<number>>`",
      "`unknown`"
    ],
    correct: 1,
    explanation: "`Awaited<T>` recursively unwraps nested `Promise` types. `Awaited<Promise<Promise<number>>>` unwraps twice and yields `number`."
  },
  {
    id: "utility-types-111",
    module: "utility-types",
    difficulty: 1,
    question: "Which utility type constructs a type by picking a set of properties from another type?",
    code: `interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type Preview = Pick<Todo, 'title' | 'completed'>;`,
    options: [
      "`Omit`",
      "`Pick`",
      "`Select`",
      "`Extract`"
    ],
    correct: 1,
    explanation: "`Pick<T, K>` constructs a type by selecting only the properties `K` from `T`. `Preview` is `{ title: string; completed: boolean }`."
  },
  {
    id: "utility-types-112",
    module: "utility-types",
    difficulty: 1,
    question: "What does `ConstructorParameters<T>` extract?",
    code: `class Point {
  constructor(public x: number, public y: number) {}
}

type CP = ConstructorParameters<typeof Point>;`,
    options: [
      "The instance type of `Point`",
      "A tuple `[x: number, y: number]` from the constructor's parameters",
      "The static methods of `Point`",
      "The return type of the constructor"
    ],
    correct: 1,
    explanation: "`ConstructorParameters<T>` extracts the parameter types from a constructor function type as a tuple. Here it yields `[x: number, y: number]`."
  },
  {
    id: "utility-types-113",
    module: "utility-types",
    difficulty: 1,
    question: "What is `ThisType<T>` used for?",
    code: `const obj = {
  data: { value: 42 },
  methods: {
    getValue(this: { data: { value: number } }) {
      return this.data.value;
    }
  } as ThisType<{ data: { value: number } }>
};`,
    options: [
      "It changes the return type of a function",
      "It acts as a marker that specifies the `this` type inside an object literal's methods",
      "It unwraps the `this` parameter from a function",
      "It makes all methods static"
    ],
    correct: 1,
    explanation: "`ThisType<T>` is a marker utility type used with `noImplicitThis`. It does not transform the type; instead it signals to TypeScript what `this` should be within an object literal's methods."
  },
  {
    id: "utility-types-114",
    module: "utility-types",
    difficulty: 1,
    question: "What is the result of `Partial<{ a: number; b: string }>`?",
    code: `type P = Partial<{ a: number; b: string }>;`,
    options: [
      "`{ a: number; b: string }`",
      "`{ a?: number; b?: string }`",
      "`{ a: number | undefined; b: string | undefined }`",
      "`{ readonly a?: number; readonly b?: string }`"
    ],
    correct: 1,
    explanation: "`Partial<T>` adds `?` to every property. The result is `{ a?: number; b?: string }`. Note that `T | undefined` is related but different from `T?` in object types."
  },
  {
    id: "utility-types-115",
    module: "utility-types",
    difficulty: 1,
    question: "When you use `Required<T>`, what happens to a property typed as `string | undefined`?",
    code: `interface Cfg {
  host?: string | undefined;
}

type R = Required<Cfg>;`,
    options: [
      "The property becomes `string` (undefined is removed too)",
      "The property becomes `string | undefined` but is no longer optional",
      "The property is removed from the type",
      "The property stays optional"
    ],
    correct: 1,
    explanation: "`Required<T>` only removes the `?` optional modifier; it does **not** strip `undefined` from the value type. `R` becomes `{ host: string | undefined }`. To also remove `undefined`, use `NonNullable`."
  },
  {
    id: "utility-types-116",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Readonly<T>` prevent at compile time?",
    code: `const point: Readonly<{ x: number; y: number }> = { x: 0, y: 0 };
point.x = 5;`,
    options: [
      "Nothing — `Readonly` is only a runtime guard",
      "Reassignment of the variable `point` itself",
      "Mutation of any property on `point`",
      "Adding new properties to `point`"
    ],
    correct: 2,
    explanation: "`Readonly<T>` adds the `readonly` modifier to every property. TypeScript will raise a compile-time error if you attempt to assign to `point.x` or any other property."
  },
  {
    id: "utility-types-117",
    module: "utility-types",
    difficulty: 1,
    question: "What is the output type of `Record<string, number>`?",
    code: `type R = Record<string, number>;`,
    options: [
      "`Map<string, number>`",
      "`{ [key: string]: number }`",
      "`Array<[string, number]>`",
      "`{ key: string; value: number }`"
    ],
    correct: 1,
    explanation: "`Record<K, V>` when `K` is `string` produces an index signature `{ [key: string]: number }`, allowing any string key whose value is a `number`."
  },
  {
    id: "utility-types-118",
    module: "utility-types",
    difficulty: 1,
    question: "Which built-in utility type is used to get the type of `this` in a method?",
    code: `function toHex(this: number) {
  return this.toString(16);
}

type T = ThisParameterType<typeof toHex>;`,
    options: [
      "`ReturnType`",
      "`Parameters`",
      "`ThisParameterType`",
      "`InstanceType`"
    ],
    correct: 2,
    explanation: "`ThisParameterType<T>` extracts the type of the explicit `this` parameter from a function type. Here `T` is `number`."
  },
  {
    id: "utility-types-119",
    module: "utility-types",
    difficulty: 1,
    question: "What does `OmitThisParameter<T>` produce?",
    code: `function toHex(this: number): string {
  return this.toString(16);
}

type F = OmitThisParameter<typeof toHex>;`,
    options: [
      "A function type `(this: number) => string`",
      "A function type `() => string` with no `this` parameter",
      "The `this` parameter type `number`",
      "A function that returns `number`"
    ],
    correct: 1,
    explanation: "`OmitThisParameter<T>` strips the `this` parameter from a function type. The result is `() => string` — the same function without the explicit `this` annotation."
  },
  {
    id: "utility-types-120",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Exclude<number | string | boolean, string | boolean>` evaluate to?",
    code: `type T = Exclude<number | string | boolean, string | boolean>;`,
    options: [
      "`never`",
      "`number`",
      "`string | boolean`",
      "`number | string | boolean`"
    ],
    correct: 1,
    explanation: "`Exclude` removes from the first union all members assignable to the second. Both `string` and `boolean` are in the second argument, leaving only `number`."
  },
  {
    id: "utility-types-121",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Extract<number | string | boolean, string | boolean>` return?",
    code: `type T = Extract<number | string | boolean, string | boolean>;`,
    options: [
      "`number`",
      "`never`",
      "`string | boolean`",
      "`number | string | boolean`"
    ],
    correct: 2,
    explanation: "`Extract<T, U>` keeps only the members of `T` assignable to `U`. Both `string` and `boolean` are in `U`, so the result is `string | boolean`."
  },
  {
    id: "utility-types-122",
    module: "utility-types",
    difficulty: 1,
    question: "What is `NonNullable<null | undefined | string>` equal to?",
    code: `type T = NonNullable<null | undefined | string>;`,
    options: [
      "`string | null`",
      "`string | undefined`",
      "`string`",
      "`never`"
    ],
    correct: 2,
    explanation: "`NonNullable<T>` removes `null` and `undefined` from the union. The only remaining member is `string`."
  },
  {
    id: "utility-types-123",
    module: "utility-types",
    difficulty: 1,
    question: "How is `Pick<T, K>` different from `Omit<T, K>`?",
    code: `interface A { x: number; y: number; z: number; }

type B = Pick<A, 'x'>;
type C = Omit<A, 'x'>;`,
    options: [
      "`Pick` keeps the listed keys; `Omit` removes the listed keys",
      "`Pick` removes the listed keys; `Omit` keeps the listed keys",
      "They are identical",
      "`Pick` works only with string keys; `Omit` works with any key"
    ],
    correct: 0,
    explanation: "`Pick<T, K>` keeps only the properties in `K`, so `B` is `{ x: number }`. `Omit<T, K>` removes the properties in `K`, so `C` is `{ y: number; z: number }`."
  },
  {
    id: "utility-types-124",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Awaited<T>` do when `T` is not a `Promise`?",
    code: `type A = Awaited<string>;`,
    options: [
      "Returns `never`",
      "Returns `string` unchanged",
      "Returns `Promise<string>`",
      "Raises a compile-time error"
    ],
    correct: 1,
    explanation: "When `T` is not a thenable, `Awaited<T>` simply returns `T` as-is. `Awaited<string>` is just `string`."
  },
  {
    id: "utility-types-125",
    module: "utility-types",
    difficulty: 1,
    question: "What is the correct way to make `Readonly` apply recursively using a custom utility type?",
    code: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};`,
    options: [
      "`Readonly<Readonly<T>>`",
      "Defining a recursive mapped type that applies `readonly` and recurses on object values",
      "`Required<Readonly<T>>`",
      "Using `as const` inside the type definition"
    ],
    correct: 1,
    explanation: "The built-in `Readonly<T>` is shallow. A `DeepReadonly<T>` recursive mapped type applies `readonly` to every level by checking if each value is an object and recursing if so."
  },
  {
    id: "utility-types-126",
    module: "utility-types",
    difficulty: 1,
    question: "What is the type of `x` after the following code?",
    code: `type Awaited1 = Awaited<Promise<Promise<Promise<42>>>>;
const x: Awaited1 = 42;`,
    options: [
      "`Promise<Promise<42>>`",
      "`Promise<42>`",
      "`42`",
      "`number`"
    ],
    correct: 2,
    explanation: "`Awaited` recursively unwraps promises. Three levels deep, the inner type `42` (a literal type) is returned. `x` is typed as the literal `42`."
  },
  {
    id: "utility-types-127",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Omit<T, never>` produce?",
    code: `interface A { x: number; y: string; }
type B = Omit<A, never>;`,
    options: [
      "`{}`",
      "`never`",
      "`{ x: number; y: string }`",
      "A compile error"
    ],
    correct: 2,
    explanation: "`Omit<T, never>` removes no properties (since no key is assignable to `never`), so the result is the same as `T`: `{ x: number; y: string }`."
  },
  {
    id: "utility-types-128",
    module: "utility-types",
    difficulty: 1,
    question: "What is `keyof` used for in the context of utility types?",
    code: `interface User { id: number; name: string; }
type K = keyof User;`,
    options: [
      "It returns the values of the object",
      "It returns a union of all property key types",
      "It returns the type of the first property",
      "It counts the number of properties"
    ],
    correct: 1,
    explanation: "`keyof T` produces a union of the literal types of all public property keys of `T`. `keyof User` is `'id' | 'name'`, which is the foundation for most utility type implementations."
  },
  {
    id: "utility-types-129",
    module: "utility-types",
    difficulty: 1,
    question: "What does `ReturnType<() => void>` evaluate to?",
    code: `type R = ReturnType<() => void>;`,
    options: [
      "`undefined`",
      "`never`",
      "`void`",
      "`unknown`"
    ],
    correct: 2,
    explanation: "`ReturnType` extracts the return type as declared. A function returning `void` has `ReturnType` of `void`, not `undefined`."
  },
  {
    id: "utility-types-130",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Parameters<() => void>` return?",
    code: `type P = Parameters<() => void>;`,
    options: [
      "`void`",
      "`[]`",
      "`[void]`",
      "`never[]`"
    ],
    correct: 1,
    explanation: "A function with no parameters has an empty parameter list. `Parameters<() => void>` is the empty tuple `[]`."
  },
  {
    id: "utility-types-131",
    module: "utility-types",
    difficulty: 1,
    question: "What is the implementation basis for `Partial<T>`?",
    code: `// Built-in equivalent:
type Partial<T> = {
  [P in keyof T]?: T[P];
};`,
    options: [
      "It uses conditional types to check each property",
      "It uses a mapped type that adds the `?` modifier to each property key",
      "It uses `Exclude` to remove required markers",
      "It uses template literal types"
    ],
    correct: 1,
    explanation: "`Partial<T>` is implemented as a mapped type `{ [P in keyof T]?: T[P] }`. The `?` in the mapped type syntax makes each property optional."
  },
  {
    id: "utility-types-132",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Record<never, string>` produce?",
    code: `type R = Record<never, string>;`,
    options: [
      "`{ [key: string]: string }`",
      "`{}`",
      "`never`",
      "A compile error"
    ],
    correct: 1,
    explanation: "`Record<never, string>` produces an empty object type `{}` because the key type is `never`, meaning no keys can exist."
  },
  {
    id: "utility-types-133",
    module: "utility-types",
    difficulty: 1,
    question: "What is `Extract<'a' | 'b', 'c'>` equal to?",
    code: `type T = Extract<'a' | 'b', 'c'>;`,
    options: [
      "`'a' | 'b'`",
      "`'c'`",
      "`never`",
      "`string`"
    ],
    correct: 2,
    explanation: "`Extract<T, U>` keeps members of `T` assignable to `U`. Neither `'a'` nor `'b'` is assignable to `'c'`, so the result is `never`."
  },
  // ── Difficulty 2 ──────────────────────────────────────────────────────────
  {
    id: "utility-types-134",
    module: "utility-types",
    difficulty: 2,
    question: "What does combining `Readonly` and `Required` on a type do?",
    code: `interface Config {
  host?: string;
  port?: number;
}

type StrictConfig = Readonly<Required<Config>>;`,
    options: [
      "Makes all properties optional AND readonly",
      "Makes all properties required AND readonly",
      "Makes all properties required but still mutable",
      "Produces a compile error because the types conflict"
    ],
    correct: 1,
    explanation: "Utility types compose. `Required<Config>` first makes every property mandatory, then `Readonly<...>` adds the `readonly` modifier. The result is `{ readonly host: string; readonly port: number }`."
  },
  {
    id: "utility-types-135",
    module: "utility-types",
    difficulty: 2,
    question: "How do you implement a `Mutable<T>` utility type that removes `readonly` from all properties?",
    code: `type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

interface Frozen {
  readonly x: number;
  readonly y: number;
}

type Thawed = Mutable<Frozen>;`,
    options: [
      "Use `+readonly` in the mapped type",
      "Use `-readonly` in the mapped type",
      "Use `Partial<T>` then `Required<T>`",
      "Use `Required<Readonly<T>>`"
    ],
    correct: 1,
    explanation: "TypeScript mapped type modifiers support `-` (remove) and `+` (add). `-readonly [P in keyof T]: T[P]` removes the `readonly` modifier from each property, making them mutable."
  },
  {
    id: "utility-types-136",
    module: "utility-types",
    difficulty: 2,
    question: "What is the result of `DeepPartial<{ a: { b: number } }>`?",
    code: `type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

type R = DeepPartial<{ a: { b: number } }>;`,
    options: [
      "`{ a: { b: number } }`",
      "`{ a?: { b?: number } }`",
      "`{ a?: { b: number } }`",
      "`{ a: { b?: number } }`"
    ],
    correct: 1,
    explanation: "`DeepPartial` recursively applies `?` at every level. Both `a` and `b` become optional, giving `{ a?: { b?: number } }`."
  },
  {
    id: "utility-types-137",
    module: "utility-types",
    difficulty: 2,
    question: "What does `SetRequired<T, K>` mean as a custom utility type?",
    code: `type SetRequired<T, K extends keyof T> =
  Omit<T, K> & Required<Pick<T, K>>;

interface User {
  name?: string;
  age?: number;
  email?: string;
}

type UserWithRequiredName = SetRequired<User, 'name'>;`,
    options: [
      "Makes only the property `name` optional",
      "Makes only the property `name` required while leaving others unchanged",
      "Makes all properties in `User` required",
      "Removes `name` from `User`"
    ],
    correct: 1,
    explanation: "`SetRequired<T, K>` combines `Omit<T, K>` (all other optional properties) with `Required<Pick<T, K>>` (the specified key made required). `UserWithRequiredName` has `name: string` and `age?: number; email?: string`."
  },
  {
    id: "utility-types-138",
    module: "utility-types",
    difficulty: 2,
    question: "What does `SetOptional<T, K>` produce?",
    code: `type SetOptional<T, K extends keyof T> =
  Omit<T, K> & Partial<Pick<T, K>>;

interface User {
  name: string;
  age: number;
  email: string;
}

type FlexUser = SetOptional<User, 'age' | 'email'>;`,
    options: [
      "`{ name: string; age?: number; email?: string }`",
      "`{ name?: string; age?: number; email?: string }`",
      "`{ name: string; age: number; email: string }`",
      "`{ age?: number; email?: string }`"
    ],
    correct: 0,
    explanation: "`SetOptional` keeps `Omit<T, K>` (here `{ name: string }`) and combines it with `Partial<Pick<T, K>>` (here `{ age?: number; email?: string }`). The intersection yields `{ name: string; age?: number; email?: string }`."
  },
  {
    id: "utility-types-139",
    module: "utility-types",
    difficulty: 2,
    question: "How is `PickByValue<T, V>` typically implemented?",
    code: `type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K];
};

interface Mixed {
  id: number;
  name: string;
  active: boolean;
  count: number;
}

type NumberFields = PickByValue<Mixed, number>;`,
    options: [
      "Using `Pick<T, Extract<keyof T, V>>`",
      "Using key remapping with `as` and a conditional type to filter by value type",
      "Using `Omit<T, Exclude<keyof T, V>>`",
      "Using `Record<V, T>`"
    ],
    correct: 1,
    explanation: "`PickByValue` uses key remapping (`as` clause) combined with a conditional type: if `T[K] extends V` keep the key, otherwise remap to `never` (which omits the property). `NumberFields` is `{ id: number; count: number }`."
  },
  {
    id: "utility-types-140",
    module: "utility-types",
    difficulty: 2,
    question: "What does `OmitByValue<T, V>` produce for the following types?",
    code: `type OmitByValue<T, V> = {
  [K in keyof T as T[K] extends V ? never : K]: T[K];
};

interface Mixed {
  id: number;
  name: string;
  active: boolean;
}

type NoStrings = OmitByValue<Mixed, string>;`,
    options: [
      "`{ name: string }`",
      "`{ id: number; active: boolean }`",
      "`{ id: number; name: string; active: boolean }`",
      "`{}`"
    ],
    correct: 1,
    explanation: "`OmitByValue` is the inverse of `PickByValue`: keys whose value extends `V` are remapped to `never` (dropped). Omitting `string` fields leaves `{ id: number; active: boolean }`."
  },
  {
    id: "utility-types-141",
    module: "utility-types",
    difficulty: 2,
    question: "What is the type of `RequireAtLeastOne<T, K>` designed to enforce?",
    code: `type RequireAtLeastOne<T, K extends keyof T = keyof T> =
  Omit<T, K> & { [P in K]-?: Required<Pick<T, P>> & Partial<Omit<T, P>> }[K];

interface Filters {
  name?: string;
  age?: number;
  email?: string;
}

type AtLeastOneFilter = RequireAtLeastOne<Filters>;`,
    options: [
      "That all properties must be provided",
      "That exactly one property must be provided",
      "That at least one of the specified properties must be provided",
      "That none of the properties can be undefined"
    ],
    correct: 2,
    explanation: "`RequireAtLeastOne<T, K>` creates a union of types where each member makes exactly one key required. The union itself allows any one (or more) of the keys to be present, but at least one must be."
  },
  {
    id: "utility-types-142",
    module: "utility-types",
    difficulty: 2,
    question: "How does `XOR<A, B>` work as a TypeScript utility type?",
    code: `type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };
type XOR<T, U> = (T | U) extends object
  ? (Without<T, U> & U) | (Without<U, T> & T)
  : T | U;

type CreditCard = { cardNumber: string; cvv: string };
type BankAccount = { accountNumber: string; routingNumber: string };

type Payment = XOR<CreditCard, BankAccount>;`,
    options: [
      "It creates a type that allows both `CreditCard` and `BankAccount` properties together",
      "It creates an exclusive-or type: either `CreditCard` OR `BankAccount`, but not both simultaneously",
      "It creates an intersection of `CreditCard` and `BankAccount`",
      "It is equivalent to `CreditCard | BankAccount`"
    ],
    correct: 1,
    explanation: "`XOR<T, U>` uses `Without` to explicitly disallow each type's unique keys when the other type is used. Unlike a plain union, you cannot provide all properties from both — it truly enforces mutual exclusion."
  },
  {
    id: "utility-types-143",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Promisify<T>` do in a custom utility type?",
    code: `type Promisify<T extends (...args: any[]) => any> =
  (...args: Parameters<T>) => Promise<ReturnType<T>>;

function readFile(path: string): string { return ''; }

type AsyncReadFile = Promisify<typeof readFile>;`,
    options: [
      "Wraps every parameter in a `Promise`",
      "Returns the same function type unchanged",
      "Wraps the return type in a `Promise` while keeping the same parameters",
      "Removes all parameters and returns `Promise<void>`"
    ],
    correct: 2,
    explanation: "`Promisify<T>` preserves the parameters via `Parameters<T>` and wraps the original return type in `Promise<>` via `ReturnType<T>`. `AsyncReadFile` becomes `(path: string) => Promise<string>`."
  },
  {
    id: "utility-types-144",
    module: "utility-types",
    difficulty: 2,
    question: "What is the `Paths<T>` utility type useful for?",
    code: `type Paths<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends object
    ? \`\${Prefix}\${K}\` | Paths<T[K], \`\${Prefix}\${K}.\`>
    : \`\${Prefix}\${K}\`;
}[keyof T & string];

interface Config {
  db: { host: string; port: number };
  app: { name: string };
}

type ConfigPaths = Paths<Config>;`,
    options: [
      "It returns only top-level keys of `T`",
      "It generates a union of dot-separated string paths to every leaf property in `T`",
      "It converts a type to a path-like array",
      "It validates that a string is a valid key of `T`"
    ],
    correct: 1,
    explanation: "`Paths<T>` recursively builds dot-notation string paths to every property. For `Config`, this yields `'db' | 'db.host' | 'db.port' | 'app' | 'app.name'` (or similar, depending on implementation)."
  },
  {
    id: "utility-types-145",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Partial<Pick<T, K>> & Omit<T, K>` represent?",
    code: `interface User {
  id: number;
  name: string;
  email: string;
}

type PatchUser = Partial<Pick<User, 'name' | 'email'>> & Omit<User, 'name' | 'email'>;`,
    options: [
      "A type where all fields are optional",
      "A type where `id` is required but `name` and `email` are optional",
      "A type where `name` and `email` are required but `id` is optional",
      "A type identical to `User`"
    ],
    correct: 1,
    explanation: "`Omit<User, 'name' | 'email'>` keeps only `{ id: number }` (required). `Partial<Pick<User, 'name' | 'email'>>` gives `{ name?: string; email?: string }`. Intersecting them yields a type where `id` is required and `name`/`email` are optional — a common patch pattern."
  },
  {
    id: "utility-types-146",
    module: "utility-types",
    difficulty: 2,
    question: "How does `Extract` interact with discriminated unions?",
    code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'triangle'; base: number; height: number };

type Circle = Extract<Shape, { kind: 'circle' }>;`,
    options: [
      "`{ kind: 'circle' }`",
      "`{ kind: 'circle'; radius: number }`",
      "`{ radius: number }`",
      "`never`"
    ],
    correct: 1,
    explanation: "`Extract<T, U>` keeps union members of `T` assignable to `U`. `{ kind: 'circle'; radius: number }` is assignable to `{ kind: 'circle' }`, so the full member (including `radius`) is preserved."
  },
  {
    id: "utility-types-147",
    module: "utility-types",
    difficulty: 2,
    question: "What is the result of `Exclude` on a discriminated union?",
    code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

type NonCircle = Exclude<Shape, { kind: 'circle' }>;`,
    options: [
      "`{ kind: 'circle'; radius: number } | { kind: 'square'; side: number }`",
      "`{ kind: 'square'; side: number }`",
      "`{ side: number }`",
      "`never`"
    ],
    correct: 1,
    explanation: "`Exclude<Shape, { kind: 'circle' }>` removes any union member assignable to `{ kind: 'circle' }`. The circle member is removed, leaving `{ kind: 'square'; side: number }`."
  },
  {
    id: "utility-types-148",
    module: "utility-types",
    difficulty: 2,
    question: "What is a common use of `ReturnType` with `typeof` for factory functions?",
    code: `function createUser() {
  return { id: 1, name: 'Alice', roles: ['admin'] };
}

type User = ReturnType<typeof createUser>;`,
    options: [
      "To get the constructor type of `createUser`",
      "To infer the shape of the returned object without defining an explicit interface",
      "To get the parameter types of `createUser`",
      "To make the return type generic"
    ],
    correct: 1,
    explanation: "Using `ReturnType<typeof createUser>` infers the return type directly from the function implementation. `User` becomes `{ id: number; name: string; roles: string[] }` without needing a separate interface."
  },
  {
    id: "utility-types-149",
    module: "utility-types",
    difficulty: 2,
    question: "What does `DeepRequired<T>` do differently than `Required<T>`?",
    code: `type DeepRequired<T> = {
  [K in keyof T]-?: T[K] extends object | undefined
    ? DeepRequired<NonNullable<T[K]>>
    : T[K];
};

interface Nested {
  a?: { b?: { c?: number } };
}

type R = DeepRequired<Nested>;`,
    options: [
      "It only makes the top-level properties required",
      "It recursively makes all nested optional properties required",
      "It is identical to `Required<T>`",
      "It also removes `readonly` modifiers"
    ],
    correct: 1,
    explanation: "`DeepRequired<T>` uses recursive mapped types with `-?` to strip the optional modifier at every level. `R` becomes `{ a: { b: { c: number } } }` — all levels required."
  },
  {
    id: "utility-types-150",
    module: "utility-types",
    difficulty: 2,
    question: "How does `Partial` behave with function-valued properties?",
    code: `interface Service {
  start: () => void;
  stop: () => void;
  restart: () => void;
}

type PartialService = Partial<Service>;

const s: PartialService = { start: () => console.log('started') };`,
    options: [
      "Only non-function properties become optional",
      "All properties (including functions) become optional",
      "Function properties are removed from the type",
      "A compile error is raised because functions cannot be optional"
    ],
    correct: 1,
    explanation: "`Partial<T>` applies `?` to **every** property regardless of value type, including methods. `PartialService` has `start?: () => void`, `stop?: () => void`, and `restart?: () => void`."
  },
  {
    id: "utility-types-151",
    module: "utility-types",
    difficulty: 2,
    question: "What is `Readonly` combined with `Record` useful for?",
    code: `type ImmutableMap = Readonly<Record<string, number>>;

const map: ImmutableMap = { a: 1, b: 2 };
map.a = 99; // ?`,
    options: [
      "It creates a `Map<string, number>` that cannot be mutated",
      "It creates an index-signature object where properties cannot be reassigned",
      "It prevents new keys from being added at runtime",
      "It has no practical difference from `Record<string, number>`"
    ],
    correct: 1,
    explanation: "`Readonly<Record<string, number>>` adds `readonly` to every key of the index signature. Assigning `map.a = 99` is a compile-time error. Note: it does NOT prevent runtime mutation (TypeScript is structural) but enforces at compile time."
  },
  {
    id: "utility-types-152",
    module: "utility-types",
    difficulty: 2,
    question: "What is the difference between `Omit<T, K>` and `Pick<T, Exclude<keyof T, K>>`?",
    code: `interface A { x: number; y: string; z: boolean }

type B = Omit<A, 'x'>;
type C = Pick<A, Exclude<keyof A, 'x'>>;`,
    options: [
      "They are semantically identical for interfaces but differ for mapped types",
      "They are equivalent: both produce `{ y: string; z: boolean }`",
      "`Omit` preserves JSDoc comments; `Pick<..., Exclude<...>>` does not",
      "`Pick<..., Exclude<...>>` requires the key to be a literal type"
    ],
    correct: 1,
    explanation: "`Omit<T, K>` is implemented internally as `Pick<T, Exclude<keyof T, K>>`. For most purposes they produce identical types. `B` and `C` are both `{ y: string; z: boolean }`."
  },
  {
    id: "utility-types-153",
    module: "utility-types",
    difficulty: 2,
    question: "What does `ReturnType<T>` evaluate to when `T` is an overloaded function?",
    code: `function parse(s: string): number;
function parse(n: number): string;
function parse(x: any): any { return x; }

type R = ReturnType<typeof parse>;`,
    options: [
      "`number | string`",
      "`string`",
      "`number`",
      "`any`"
    ],
    correct: 3,
    explanation: "For overloaded functions, TypeScript resolves `typeof parse` using the implementation signature (the last overload), which returns `any`. Therefore `ReturnType<typeof parse>` is `any`."
  },
  {
    id: "utility-types-154",
    module: "utility-types",
    difficulty: 2,
    question: "How can you implement `RequireExactlyOne<T, K>` in TypeScript?",
    code: `type RequireExactlyOne<T, K extends keyof T = keyof T> = {
  [P in K]: Required<Pick<T, P>> & Partial<Record<Exclude<K, P>, never>> & Omit<T, K>;
}[K];

interface Options {
  byId?: string;
  byName?: string;
  byEmail?: string;
}

type ExactOne = RequireExactlyOne<Options>;`,
    options: [
      "By using `Required<T>`",
      "By creating a union where each member requires exactly one key and explicitly forbids the others",
      "By using `Pick<T, K>` for each key",
      "By using `Exclude<T, K>`"
    ],
    correct: 1,
    explanation: "`RequireExactlyOne` distributes over `K` creating a union. Each member requires exactly one property (via `Required<Pick<T, P>>`) and marks the other keys as `never` (via `Partial<Record<Exclude<K, P>, never>>`), preventing their presence."
  },
  {
    id: "utility-types-155",
    module: "utility-types",
    difficulty: 2,
    question: "What is the output when `Partial` and `Readonly` are combined in the opposite order?",
    code: `interface User { name: string; age: number }

type A = Partial<Readonly<User>>;
type B = Readonly<Partial<User>>;`,
    options: [
      "`A` and `B` are different types",
      "`A` and `B` produce the same type: `{ readonly name?: string; readonly age?: number }`",
      "`A` is `{ readonly name?: string; readonly age?: number }` and `B` is `{ name?: string; age?: number }`",
      "The order causes a compile error"
    ],
    correct: 1,
    explanation: "Both `Partial<Readonly<T>>` and `Readonly<Partial<T>>` produce `{ readonly name?: string; readonly age?: number }`. Since mapped type modifiers are composed, the order does not matter here."
  },
  {
    id: "utility-types-156",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Parameters<T>[0]` access?",
    code: `function connect(host: string, port: number, secure: boolean): void {}

type FirstParam = Parameters<typeof connect>[0];`,
    options: [
      "The return type of `connect`",
      "The type of the first parameter (`string`)",
      "A tuple of all parameters",
      "`number` (the second parameter)"
    ],
    correct: 1,
    explanation: "`Parameters<T>` is a tuple `[string, number, boolean]`. Indexing with `[0]` gives the type of the first element: `string`."
  },
  {
    id: "utility-types-157",
    module: "utility-types",
    difficulty: 2,
    question: "What does `InstanceType<typeof Map>` evaluate to?",
    code: `type M = InstanceType<typeof Map>;`,
    options: [
      "`typeof Map`",
      "`Map<unknown, unknown>`",
      "`Map<any, any>`",
      "`MapConstructor`"
    ],
    correct: 2,
    explanation: "`InstanceType<typeof Map>` extracts what `new Map()` produces. Because `Map` is generic and no type arguments are provided, TypeScript defaults to `Map<any, any>`."
  },
  {
    id: "utility-types-158",
    module: "utility-types",
    difficulty: 2,
    question: "How does key remapping with `as` allow filtering in mapped types?",
    code: `type OnlyMethods<T> = {
  [K in keyof T as T[K] extends Function ? K : never]: T[K];
};

interface MyClass {
  name: string;
  age: number;
  greet(): void;
  toString(): string;
}

type Methods = OnlyMethods<MyClass>;`,
    options: [
      "Remapping a key to `never` removes that property from the resulting type",
      "Remapping a key to `never` makes the property optional",
      "The `as` clause can only rename keys, not filter them",
      "Only literal string keys can be used in `as` clauses"
    ],
    correct: 0,
    explanation: "In mapped types, remapping a key to `never` via the `as` clause causes TypeScript to omit that property entirely. `Methods` contains only `greet` and `toString`."
  },
  {
    id: "utility-types-159",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Awaited` do with a custom thenable?",
    code: `interface MyThenable {
  then<T>(onfulfilled: (value: number) => T): MyThenable;
}

type A = Awaited<MyThenable>;`,
    options: [
      "`MyThenable`",
      "`number`",
      "`unknown`",
      "`never`"
    ],
    correct: 1,
    explanation: "`Awaited<T>` is not limited to `Promise`. It detects any type with a `then` method and extracts the value type passed to `onfulfilled`. For `MyThenable`, that is `number`."
  },
  {
    id: "utility-types-160",
    module: "utility-types",
    difficulty: 2,
    question: "How does composing `Pick` and `Partial` enable a patch/update pattern?",
    code: `interface Article {
  id: number;
  title: string;
  body: string;
  publishedAt: Date;
}

type ArticlePatch = Partial<Omit<Article, 'id'>>;

function updateArticle(id: number, patch: ArticlePatch): void {}`,
    options: [
      "`ArticlePatch` is `{ id?: number; title?: string; body?: string; publishedAt?: Date }`",
      "`ArticlePatch` makes `id` required and everything else optional",
      "`ArticlePatch` is `{ title?: string; body?: string; publishedAt?: Date }` — `id` excluded, rest optional",
      "`ArticlePatch` removes all properties"
    ],
    correct: 2,
    explanation: "`Omit<Article, 'id'>` removes the immutable `id`. Then `Partial<...>` makes the remaining fields optional. The result is a flexible patch type where callers can update any subset of non-id fields."
  },
  {
    id: "utility-types-161",
    module: "utility-types",
    difficulty: 2,
    question: "What does `NonNullable` do when applied to a union with `never`?",
    code: `type T = NonNullable<null | undefined | never | string>;`,
    options: [
      "`string | never`",
      "`string`",
      "`never`",
      "`null | string`"
    ],
    correct: 1,
    explanation: "`NonNullable` removes `null` and `undefined`. `never` disappears naturally when unioned with other types (`string | never` = `string`). The result is just `string`."
  },
  {
    id: "utility-types-162",
    module: "utility-types",
    difficulty: 2,
    question: "What is the purpose of the `-?` modifier in a mapped type?",
    code: `type Required<T> = {
  [P in keyof T]-?: T[P];
};`,
    options: [
      "It removes the property from the resulting type",
      "It removes the optional (`?`) modifier, making the property required",
      "It removes the `readonly` modifier",
      "It negates the type of the property"
    ],
    correct: 1,
    explanation: "The `-?` modifier in a mapped type explicitly removes the optional (`?`) modifier from every property. This is how `Required<T>` is implemented. The `+?` modifier would add it."
  },
  {
    id: "utility-types-163",
    module: "utility-types",
    difficulty: 2,
    question: "What is `ConstructorParameters<typeof Error>`?",
    code: `type P = ConstructorParameters<typeof Error>;`,
    options: [
      "`[message?: string]`",
      "`[message: string]`",
      "`[]`",
      "`[string, string]`"
    ],
    correct: 0,
    explanation: "The `Error` constructor takes an optional string message: `new Error(message?)`. `ConstructorParameters<typeof Error>` extracts this as `[message?: string]`."
  },
  {
    id: "utility-types-164",
    module: "utility-types",
    difficulty: 2,
    question: "How can you use `Extract` to narrow a discriminated union to only async actions?",
    code: `type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; data: string[] }
  | { type: 'FETCH_ERROR'; error: Error }
  | { type: 'RESET' };

type AsyncAction = Extract<Action, { type: \`FETCH_\${string}\` }>;`,
    options: [
      "`{ type: 'FETCH_START' } | { type: 'FETCH_SUCCESS'; data: string[] } | { type: 'FETCH_ERROR'; error: Error }`",
      "`{ type: 'FETCH_START' }`",
      "`{ type: 'RESET' }`",
      "A compile error because template literal types cannot be used with `Extract`"
    ],
    correct: 0,
    explanation: "`Extract` with a template literal pattern `{ type: \\`FETCH_\\${string}\\` }` keeps all union members whose `type` starts with `'FETCH_'`. All three `FETCH_*` members match; `RESET` does not."
  },
  {
    id: "utility-types-165",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Omit<T, keyof U>` produce when used for type subtraction?",
    code: `interface Base { id: number; createdAt: Date; updatedAt: Date }
interface Payload { name: string; description: string }

type CreatePayload = Omit<Base & Payload, keyof Base>;`,
    options: [
      "`Base & Payload`",
      "`{ name: string; description: string }`",
      "`{ id: number; createdAt: Date; updatedAt: Date }`",
      "`{}`"
    ],
    correct: 1,
    explanation: "`Omit<Base & Payload, keyof Base>` removes all keys from `Base` (`id`, `createdAt`, `updatedAt`) from the intersection. Only the `Payload` properties remain: `{ name: string; description: string }`."
  },
  {
    id: "utility-types-166",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Partial<T> & { [K in keyof T]-?: T[K] }` simplify to?",
    code: `type T = Partial<{ a: number }> & { [K in keyof { a: number }]-?: { a: number }[K] };`,
    options: [
      "`{ a?: number }`",
      "`{ a: number }`",
      "`{}`",
      "`never`"
    ],
    correct: 1,
    explanation: "Intersecting `Partial<T>` (which makes `a` optional) with `Required<T>` (the second mapped type removes `?`) results in the intersection requiring `a` to be present. The result is `{ a: number }`."
  },
  // ── Difficulty 3 ──────────────────────────────────────────────────────────
  {
    id: "utility-types-167",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following `PathValue<T, P>` implementation return?",
    code: `type PathValue<T, P extends string> =
  P extends \`\${infer K}.\${infer Rest}\`
    ? K extends keyof T
      ? PathValue<T[K], Rest>
      : never
    : P extends keyof T
      ? T[P]
      : never;

interface Config {
  db: { host: string; port: number };
}

type V = PathValue<Config, 'db.host'>;`,
    options: [
      "`{ host: string; port: number }`",
      "`string`",
      "`number`",
      "`never`"
    ],
    correct: 1,
    explanation: "`PathValue` splits the dot-notation path using template literal inference. `'db.host'` becomes `K='db'` and `Rest='host'`. It recurses into `Config['db']` and then looks up `'host'`, yielding `string`."
  },
  {
    id: "utility-types-168",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of `DeepReadonly` applied to a type containing arrays?",
    code: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends (infer U)[]
    ? ReadonlyArray<DeepReadonly<U>>
    : T[K] extends object
      ? DeepReadonly<T[K]>
      : T[K];
};

type State = DeepReadonly<{ items: { id: number }[] }>;`,
    options: [
      "`{ items: { id: number }[] }`",
      "`{ readonly items: ReadonlyArray<{ readonly id: number }> }`",
      "`{ readonly items: { id: number }[] }`",
      "`{ items: ReadonlyArray<{ id: number }> }`"
    ],
    correct: 1,
    explanation: "The implementation checks for arrays first and wraps them in `ReadonlyArray<DeepReadonly<U>>`. The nested objects also get `readonly` applied. The result is `{ readonly items: ReadonlyArray<{ readonly id: number }> }`."
  },
  {
    id: "utility-types-169",
    module: "utility-types",
    difficulty: 3,
    question: "How does a `Curry<T>` type transform a multi-argument function?",
    code: `type Curry<T extends (...args: any[]) => any> =
  Parameters<T> extends [infer First, ...infer Rest]
    ? Rest extends []
      ? T
      : (arg: First) => Curry<(...args: Rest) => ReturnType<T>>
    : () => ReturnType<T>;

type Add = (a: number, b: number) => number;
type CurriedAdd = Curry<Add>;`,
    options: [
      "`(a: number, b: number) => number`",
      "`(a: number) => (b: number) => number`",
      "`() => () => number`",
      "`(a: number) => number`"
    ],
    correct: 1,
    explanation: "`Curry<Add>` splits `[number, number]` into `First=number` and `Rest=[number]`. Since `Rest` is not empty, it produces `(a: number) => Curry<(b: number) => number>`. The recursion bottoms out at a single argument, giving `(a: number) => (b: number) => number`."
  },
  {
    id: "utility-types-170",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following `UnionToIntersection<U>` utility type do?",
    code: `type UnionToIntersection<U> =
  (U extends any ? (x: U) => void : never) extends (x: infer I) => void
    ? I
    : never;

type T = UnionToIntersection<{ a: number } | { b: string }>;`,
    options: [
      "Returns `{ a: number } | { b: string }`",
      "Returns `{ a: number } & { b: string }`",
      "Returns `never`",
      "Returns `{ a: number } | { b: string } | ({ a: number } & { b: string })`"
    ],
    correct: 1,
    explanation: "The trick exploits contra-variance of function parameters. Distributing over the union creates `((x: A) => void) | ((x: B) => void)`. For this to be assignable to `(x: I) => void`, `I` must be the intersection `A & B`. So `T` is `{ a: number } & { b: string }`."
  },
  {
    id: "utility-types-171",
    module: "utility-types",
    difficulty: 3,
    question: "What does `infer` inside a conditional type allow you to do?",
    code: `type UnpackPromise<T> = T extends Promise<infer U> ? U : T;

type A = UnpackPromise<Promise<number>>;
type B = UnpackPromise<string>;`,
    options: [
      "`infer` names a new generic parameter scoped to the conditional type's branches",
      "`infer` explicitly asserts a type without checking",
      "`infer` works only with tuple types",
      "`infer` creates a runtime variable binding"
    ],
    correct: 0,
    explanation: "`infer U` within a conditional type declares a new type variable `U` that TypeScript fills in based on the match. Here `A` is `number` (U inferred from `Promise<number>`) and `B` is `string` (no match, falls to else branch)."
  },
  {
    id: "utility-types-172",
    module: "utility-types",
    difficulty: 3,
    question: "What does the `IsNever<T>` check return for `never`?",
    code: `type IsNever<T> = [T] extends [never] ? true : false;

type A = IsNever<never>;
type B = IsNever<string>;`,
    options: [
      "`A` is `never`, `B` is `false`",
      "`A` is `true`, `B` is `false`",
      "`A` is `false`, `B` is `true`",
      "`A` is `never`, `B` is `never`"
    ],
    correct: 1,
    explanation: "Wrapping in `[T]` prevents distribution. `[never] extends [never]` is `true`, while `[string] extends [never]` is `false`. This is the canonical pattern for checking if a type is `never`."
  },
  {
    id: "utility-types-173",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following `TupleToUnion<T>` utility type produce?",
    code: `type TupleToUnion<T extends readonly unknown[]> = T[number];

type T = TupleToUnion<[string, number, boolean]>;`,
    options: [
      "`[string, number, boolean]`",
      "`string & number & boolean`",
      "`string | number | boolean`",
      "`unknown`"
    ],
    correct: 2,
    explanation: "Indexing a tuple type with `number` produces a union of all element types. `[string, number, boolean][number]` is `string | number | boolean`."
  },
  {
    id: "utility-types-174",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of `UnionToTuple` and why is it considered unreliable in TypeScript?",
    code: `// UnionToTuple implementations rely on:
type UnionToTuple<T> =
  UnionToIntersection<T extends any ? () => T : never> extends () => infer R
    ? [...UnionToTuple<Exclude<T, R>>, R]
    : [];`,
    options: [
      "It is reliable and produces a deterministic tuple from any union",
      "It works only with number literals",
      "It is unreliable because the order of union members is not guaranteed by TypeScript's type system",
      "It produces an intersection instead of a tuple"
    ],
    correct: 2,
    explanation: "TypeScript does not specify or guarantee the order of union members. While `UnionToTuple` implementations do exist and often work in practice, the result order is an implementation detail that can change between TypeScript versions, making it unreliable for production use."
  },
  {
    id: "utility-types-175",
    module: "utility-types",
    difficulty: 3,
    question: "What does the `Flatten<T>` type produce on a nested array?",
    code: `type Flatten<T> = T extends Array<infer Item> ? Flatten<Item> : T;

type A = Flatten<number[][][]>;`,
    options: [
      "`number[][]`",
      "`number[]`",
      "`number`",
      "`never`"
    ],
    correct: 2,
    explanation: "`Flatten` recursively strips array wrappers. `number[][][]` → `Flatten<number[][]>` → `Flatten<number[]>` → `Flatten<number>` → `number`."
  },
  {
    id: "utility-types-176",
    module: "utility-types",
    difficulty: 3,
    question: "What is the purpose of distributive conditional types and how can you disable distribution?",
    code: `type IsString<T> = T extends string ? 'yes' : 'no';
type Dist = IsString<string | number>;

type NonDist<T> = [T] extends [string] ? 'yes' : 'no';
type NoDist = NonDist<string | number>;`,
    options: [
      "`Dist` is `'yes' | 'no'`; `NoDist` is `'no'`",
      "`Dist` is `'yes'`; `NoDist` is `'yes' | 'no'`",
      "`Dist` and `NoDist` are both `'yes' | 'no'`",
      "`Dist` is `'no'`; `NoDist` is `'yes'`"
    ],
    correct: 0,
    explanation: "When a bare type parameter appears in a conditional type, it distributes over unions: `IsString<string | number>` = `IsString<string> | IsString<number>` = `'yes' | 'no'`. Wrapping in a tuple `[T] extends [string]` disables distribution: `[string | number] extends [string]` is `false`, so `NoDist` is `'no'`."
  },
  {
    id: "utility-types-177",
    module: "utility-types",
    difficulty: 3,
    question: "How does `Pick` interact with index signatures?",
    code: `interface Dict {
  [key: string]: number;
  id: number;
  name: number;
}

type P = Pick<Dict, 'id'>;`,
    options: [
      "`{ [key: string]: number; id: number }`",
      "`{ id: number }` — the index signature is dropped",
      "`{ id: number } & { [key: string]: number }`",
      "A compile error because you cannot `Pick` from an index signature"
    ],
    correct: 1,
    explanation: "`Pick<T, K>` constructs a type with only the specified keys. The index signature from `Dict` is not preserved when picking named properties. `P` is simply `{ id: number }`."
  },
  {
    id: "utility-types-178",
    module: "utility-types",
    difficulty: 3,
    question: "What is the type of `X` in the following snippet using utility type internals?",
    code: `type Head<T extends any[]> = T extends [infer H, ...any[]] ? H : never;

type X = Head<[string, number, boolean]>;`,
    options: [
      "`[string, number, boolean]`",
      "`string`",
      "`number`",
      "`never`"
    ],
    correct: 1,
    explanation: "The conditional type matches a tuple with at least one element and infers the first element as `H`. For `[string, number, boolean]`, `H` is `string`."
  },
  {
    id: "utility-types-179",
    module: "utility-types",
    difficulty: 3,
    question: "What does `Tail<T>` produce for a tuple type?",
    code: `type Tail<T extends any[]> = T extends [any, ...infer Rest] ? Rest : never;

type T = Tail<[string, number, boolean]>;`,
    options: [
      "`[string, number]`",
      "`[number, boolean]`",
      "`[string]`",
      "`boolean`"
    ],
    correct: 1,
    explanation: "The rest element `...infer Rest` captures everything after the first element. For `[string, number, boolean]`, `Rest` is `[number, boolean]`."
  },
  {
    id: "utility-types-180",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following `Zip<A, B>` type compute?",
    code: `type Zip<A extends any[], B extends any[]> =
  A extends [infer AHead, ...infer ATail]
    ? B extends [infer BHead, ...infer BTail]
      ? [[AHead, BHead], ...Zip<ATail, BTail>]
      : []
    : [];

type Z = Zip<[1, 2, 3], ['a', 'b', 'c']>;`,
    options: [
      "`[1, 'a'] | [2, 'b'] | [3, 'c']`",
      "`[[1, 'a'], [2, 'b'], [3, 'c']]`",
      "`[1, 2, 3, 'a', 'b', 'c']`",
      "`[[1, 2, 3], ['a', 'b', 'c']]`"
    ],
    correct: 1,
    explanation: "`Zip` pairs corresponding elements recursively. The result is a tuple of pairs: `[[1, 'a'], [2, 'b'], [3, 'c']]`."
  },
  {
    id: "utility-types-181",
    module: "utility-types",
    difficulty: 3,
    question: "What does `DeepReadonly` return for a type containing `Function` values?",
    code: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends Function
    ? T[K]
    : T[K] extends object
      ? DeepReadonly<T[K]>
      : T[K];
};

type Obj = DeepReadonly<{ fn: () => void; data: { x: number } }>;`,
    options: [
      "Functions are made `readonly` and wrapped in `DeepReadonly`",
      "Functions are left unchanged; only plain object properties recurse",
      "Functions are removed from the resulting type",
      "A compile error is raised for function-valued properties"
    ],
    correct: 1,
    explanation: "A well-crafted `DeepReadonly` checks for `Function` first and returns it unchanged (since functions cannot be deeply immutabilized meaningfully). Only plain object values recurse. `Obj` has `readonly fn: () => void` and `readonly data: { readonly x: number }`."
  },
  {
    id: "utility-types-182",
    module: "utility-types",
    difficulty: 3,
    question: "How does `Uncurry<T>` transform a curried function type?",
    code: `type Uncurry<T> =
  T extends (a: infer A) => infer R
    ? R extends (b: infer B) => infer S
      ? (a: A, b: B) => S
      : (a: A) => R
    : never;

type CurriedAdd = (a: number) => (b: number) => number;
type Uncurried = Uncurry<CurriedAdd>;`,
    options: [
      "`(a: number) => (b: number) => number`",
      "`(a: number, b: number) => number`",
      "`(a: number) => number`",
      "`() => number`"
    ],
    correct: 1,
    explanation: "`Uncurry` matches `(a: A) => R`, then checks if `R` is itself a function `(b: B) => S`. Finding both levels, it merges them into `(a: A, b: B) => S`. For `CurriedAdd`, the result is `(a: number, b: number) => number`."
  },
  {
    id: "utility-types-183",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of applying `Exclude` with a complex conditional type as the second argument?",
    code: `type Primitive = string | number | boolean | bigint | symbol | null | undefined;

type ExcludePrimitive<T> = Exclude<T, Primitive>;

type T = ExcludePrimitive<string | number | { id: number } | null | (() => void)>;`,
    options: [
      "`{ id: number } | (() => void)`",
      "`string | number | null`",
      "`{ id: number }`",
      "`() => void`"
    ],
    correct: 0,
    explanation: "`Exclude<T, Primitive>` removes all union members that are assignable to any primitive type. `string`, `number`, and `null` are primitives and are removed. `{ id: number }` and `() => void` are not primitive, so they remain."
  },
  {
    id: "utility-types-184",
    module: "utility-types",
    difficulty: 3,
    question: "What does the `StringKeys<T>` type extract from an interface with mixed key types?",
    code: `type StringKeys<T> = {
  [K in keyof T]: K extends string ? K : never;
}[keyof T];

interface Mixed {
  name: string;
  [index: number]: boolean;
  [sym: symbol]: number;
}

type SK = StringKeys<Mixed>;`,
    options: [
      "`string | number | symbol`",
      "`'name'`",
      "`string`",
      "`number | symbol`"
    ],
    correct: 1,
    explanation: "The mapped type creates a type with values equal to the key if the key is a `string`, or `never` otherwise. Indexing with `[keyof T]` unions all values. Only `'name'` is a string key; number and symbol indices yield `never`, which disappears from the union."
  },
  {
    id: "utility-types-185",
    module: "utility-types",
    difficulty: 3,
    question: "What is the difference between `Awaited<T>` and a simple `T extends Promise<infer U> ? U : T`?",
    code: `type Simple<T> = T extends Promise<infer U> ? U : T;

type A = Simple<Promise<Promise<number>>>;
type B = Awaited<Promise<Promise<number>>>;`,
    options: [
      "They are identical; both produce `number`",
      "`A` is `Promise<number>`; `B` is `number`",
      "`A` is `number`; `B` is `Promise<number>`",
      "Both produce `Promise<number>`"
    ],
    correct: 1,
    explanation: "The simple version only unwraps one level: `Promise<Promise<number>>` → `Promise<number>`. `Awaited<T>` is recursive and unwraps all levels: `Promise<Promise<number>>` → `number`."
  },
  {
    id: "utility-types-186",
    module: "utility-types",
    difficulty: 3,
    question: "How does the `MergeDeep<T, U>` custom utility type work?",
    code: `type MergeDeep<T, U> = {
  [K in keyof T | keyof U]:
    K extends keyof U
      ? K extends keyof T
        ? T[K] extends object
          ? U[K] extends object
            ? MergeDeep<T[K], U[K]>
            : U[K]
          : U[K]
        : U[K]
      : K extends keyof T
        ? T[K]
        : never;
};

type Base = { a: { x: number; y: number }; b: string };
type Override = { a: { y: number; z: number }; c: boolean };
type Merged = MergeDeep<Base, Override>;`,
    options: [
      "`{ a: { y: number; z: number }; b: string; c: boolean }`",
      "`{ a: { x: number; y: number; z: number }; b: string; c: boolean }`",
      "`{ a: { x: number; y: number } & { y: number; z: number }; b: string; c: boolean }`",
      "`Base & Override`"
    ],
    correct: 1,
    explanation: "`MergeDeep` recurses into nested objects instead of replacing them. For key `a`, both `T[a]` and `U[a]` are objects, so they merge: `{ x: number; y: number }` + `{ y: number; z: number }` = `{ x: number; y: number; z: number }`. Keys unique to `T` (`b`) and `U` (`c`) are also preserved."
  },
  {
    id: "utility-types-187",
    module: "utility-types",
    difficulty: 3,
    question: "What does `infer` combined with template literal types allow?",
    code: `type GetEventName<T extends string> =
  T extends \`on\${infer Event}\` ? Event : never;

type A = GetEventName<'onClick'>;
type B = GetEventName<'onChange'>;
type C = GetEventName<'value'>;`,
    options: [
      "`A` = `'Click'`, `B` = `'Change'`, `C` = `'value'`",
      "`A` = `'onClick'`, `B` = `'onChange'`, `C` = `never`",
      "`A` = `'Click'`, `B` = `'Change'`, `C` = `never`",
      "`A` = `'click'`, `B` = `'change'`, `C` = `never`"
    ],
    correct: 2,
    explanation: "`infer Event` captures everything after `'on'` in the template literal. `'onClick'` → `Event = 'Click'` (capital C preserved). `'onChange'` → `'Change'`. `'value'` doesn't match `on${...}`, so `C` is `never`."
  },
  {
    id: "utility-types-188",
    module: "utility-types",
    difficulty: 3,
    question: "What does the `Prettify<T>` utility type do and why is it useful?",
    code: `type Prettify<T> = { [K in keyof T]: T[K] } & {};

type A = Omit<{ a: number; b: string; c: boolean }, 'c'> & { d: number };
type B = Prettify<A>;`,
    options: [
      "It converts `T` to a string representation",
      "It forces TypeScript to eagerly evaluate and expand an intersection type into a single readable object type",
      "It removes readonly modifiers from the type",
      "It is identical to `Required<T>`"
    ],
    correct: 1,
    explanation: "`Prettify<T>` maps over `keyof T` to create a fresh object type with the same shape, causing TypeScript's language server to display it as a flat object type rather than a complex intersection, improving readability in IDEs and error messages."
  },
  {
    id: "utility-types-189",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following type-level `Reverse<T>` for tuples produce?",
    code: `type Reverse<T extends any[]> =
  T extends [infer First, ...infer Rest]
    ? [...Reverse<Rest>, First]
    : [];

type R = Reverse<[1, 2, 3]>;`,
    options: [
      "`[1, 2, 3]`",
      "`[3, 2, 1]`",
      "`[2, 1, 3]`",
      "`[]`"
    ],
    correct: 1,
    explanation: "`Reverse` recurses: `[1,2,3]` → `[...Reverse<[2,3]>, 1]` → `[...Reverse<[3]>, 2, 1]` → `[...Reverse<[]>, 3, 2, 1]` → `[3, 2, 1]`."
  },
  {
    id: "utility-types-190",
    module: "utility-types",
    difficulty: 3,
    question: "How does the `Split<S, D>` template-literal utility type work?",
    code: `type Split<S extends string, D extends string> =
  S extends \`\${infer Head}\${D}\${infer Tail}\`
    ? [Head, ...Split<Tail, D>]
    : [S];

type T = Split<'a.b.c', '.'>;`,
    options: [
      "`['a.b.c']`",
      "`['a', 'b', 'c']`",
      "`['a', 'b.c']`",
      "`['a' | 'b' | 'c']`"
    ],
    correct: 1,
    explanation: "`Split` uses template literal inference to split on the delimiter recursively. `'a.b.c'` → `['a', ...Split<'b.c', '.'>]` → `['a', 'b', ...Split<'c', '.'>]` → `['a', 'b', 'c']`."
  },
  {
    id: "utility-types-191",
    module: "utility-types",
    difficulty: 3,
    question: "What does `{ [K in keyof T as K extends string ? `get${Capitalize<K>}` : never]: () => T[K] }` produce?",
    code: `interface User {
  name: string;
  age: number;
}

type Getters = {
  [K in keyof User as \`get\${Capitalize<K>}\`]: () => User[K];
};`,
    options: [
      "`{ getName: () => string; getAge: () => number }`",
      "`{ name: () => string; age: () => number }`",
      "`{ get_name: () => string; get_age: () => number }`",
      "`{ getName: string; getAge: number }`"
    ],
    correct: 0,
    explanation: "Key remapping with template literals and intrinsic string manipulation types (`Capitalize`) renames each key `K` to `get${Capitalize<K>}`. `name` → `getName`, `age` → `getAge`. The value type is `() => T[K]`."
  },
  {
    id: "utility-types-192",
    module: "utility-types",
    difficulty: 3,
    question: "What does the `NoInfer<T>` utility type (available from TypeScript 5.4) accomplish?",
    code: `function createSignal<T>(initialValue: T, onChange?: (value: NoInfer<T>) => void) {
  // ...
}

createSignal(0, (v) => v.toFixed()); // v should be inferred as number`,
    options: [
      "It prevents `T` from being used as a return type",
      "It blocks TypeScript from using a specific usage site to infer `T`, forcing inference from other positions",
      "It removes the type parameter entirely",
      "It is equivalent to `never`"
    ],
    correct: 1,
    explanation: "`NoInfer<T>` (TS 5.4+) marks a position as non-inferrable. TypeScript will infer `T` from `initialValue` only and treat `onChange`'s parameter as downstream. This prevents the callback parameter from widening the inferred type."
  },
  {
    id: "utility-types-193",
    module: "utility-types",
    difficulty: 3,
    question: "What is the type of `Last<T>` for a tuple?",
    code: `type Last<T extends any[]> = T extends [...any[], infer L] ? L : never;

type A = Last<[string, number, boolean]>;`,
    options: [
      "`string`",
      "`number`",
      "`boolean`",
      "`never`"
    ],
    correct: 2,
    explanation: "The variadic rest element `[...any[]]` captures all but the last element. `infer L` captures the last. For `[string, number, boolean]`, `L` is `boolean`."
  },
  {
    id: "utility-types-194",
    module: "utility-types",
    difficulty: 3,
    question: "What does `Concat<A, B>` produce for two tuple types?",
    code: `type Concat<A extends any[], B extends any[]> = [...A, ...B];

type C = Concat<[1, 2], [3, 4]>;`,
    options: [
      "`[1, 2] | [3, 4]`",
      "`[1, 2, 3, 4]`",
      "`[1, 2] & [3, 4]`",
      "`[[1, 2], [3, 4]]`"
    ],
    correct: 1,
    explanation: "Variadic tuple spread `[...A, ...B]` concatenates two tuple types. `Concat<[1, 2], [3, 4]>` is `[1, 2, 3, 4]`."
  },
  {
    id: "utility-types-195",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of `Readonly` applied to a tuple?",
    code: `type T = Readonly<[string, number, boolean]>;
const t: T = ['hello', 42, true];
t[0] = 'world'; // ?`,
    options: [
      "Compiles fine; `Readonly` only affects object properties",
      "A compile error: cannot assign to `0` because it is a read-only index",
      "A runtime error",
      "`Readonly` on a tuple is a no-op"
    ],
    correct: 1,
    explanation: "`Readonly<[string, number, boolean]>` applies `readonly` to all tuple indices, producing `readonly [string, number, boolean]`. Attempting to assign `t[0]` is a compile-time error."
  },
  {
    id: "utility-types-196",
    module: "utility-types",
    difficulty: 3,
    question: "What does the `Expand<T>` / `Id<T>` trick accomplish in TypeScript?",
    code: `type Expand<T> = T extends infer O ? { [K in keyof O]: O[K] } : never;

type A = { x: number } & { y: string };
type B = Expand<A>;`,
    options: [
      "It widens `T` to its base type",
      "It resolves an intersection type into a single flat object type representation",
      "It removes all optional modifiers",
      "It converts `T` to a union type"
    ],
    correct: 1,
    explanation: "`T extends infer O` captures the type as `O`, then the mapped type re-creates the same shape. This forces TypeScript to evaluate and merge the intersection, displaying `B` as `{ x: number; y: string }` rather than `{ x: number } & { y: string }`."
  },
  {
    id: "utility-types-197",
    module: "utility-types",
    difficulty: 3,
    question: "How does `ReturnType` handle async generator functions?",
    code: `async function* generate(): AsyncGenerator<number> {
  yield 1;
  yield 2;
}

type R = ReturnType<typeof generate>;`,
    options: [
      "`number`",
      "`AsyncGenerator<number, void, unknown>`",
      "`Promise<number>`",
      "`Generator<number>`"
    ],
    correct: 1,
    explanation: "`ReturnType` extracts the declared return type of the function. An async generator function explicitly returns `AsyncGenerator<number>` (which TypeScript expands to `AsyncGenerator<number, void, unknown>`), and `ReturnType` reflects that exactly."
  },
  {
    id: "utility-types-198",
    module: "utility-types",
    difficulty: 3,
    question: "What does the `Intersection<T>` utility compute when `T` is a union of object types?",
    code: `type UnionToIntersection<U> =
  (U extends any ? (x: U) => void : never) extends (x: infer I) => void
    ? I
    : never;

type T = UnionToIntersection<
  { a: number } | { b: string } | { c: boolean }
>;`,
    options: [
      "`{ a: number } | { b: string } | { c: boolean }`",
      "`never`",
      "`{ a: number } & { b: string } & { c: boolean }`",
      "`{ a: number; b: string; c: boolean } | never`"
    ],
    correct: 2,
    explanation: "`UnionToIntersection` uses function parameter contra-variance. The result of converting three-member union to intersection is `{ a: number } & { b: string } & { c: boolean }`, meaning a value must satisfy all three shapes simultaneously."
  },
  {
    id: "utility-types-199",
    module: "utility-types",
    difficulty: 3,
    question: "What happens when you apply `Parameters` to a generic function?",
    code: `function identity<T>(value: T): T {
  return value;
}

type P = Parameters<typeof identity>;`,
    options: [
      "`[value: unknown]`",
      "`[value: T]` — the generic is preserved",
      "`[value: never]`",
      "A compile error because generic functions are not supported"
    ],
    correct: 0,
    explanation: "When `typeof identity` is used outside of a generic context, TypeScript must instantiate the generic. Without a specific `T`, it defaults to `unknown`. So `Parameters<typeof identity>` is `[value: unknown]`."
  },
  {
    id: "utility-types-200",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following `ReadonlyDeep` implementation produce for class instances?",
    code: `type ReadonlyDeep<T> = T extends (...args: any[]) => any
  ? T
  : T extends object
    ? { readonly [K in keyof T]: ReadonlyDeep<T[K]> }
    : T;

class Counter {
  count: number = 0;
  increment() { this.count++; }
}

type FrozenCounter = ReadonlyDeep<Counter>;`,
    options: [
      "`Counter` (class instances are excluded from `ReadonlyDeep`)",
      "`{ readonly count: number; readonly increment: () => void }`",
      "`{ count: number; increment: () => void }`",
      "A compile error because `ReadonlyDeep` cannot handle class types"
    ],
    correct: 1,
    explanation: "`ReadonlyDeep` treats class instances as objects (they pass `extends object`). All enumerable properties — including `increment` (which is a function and hits the function branch, staying unchanged) and `count` — get `readonly`. The result is `{ readonly count: number; readonly increment: () => void }`."
  },
];
