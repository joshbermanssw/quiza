import { Question } from "@/types";

export const utilityTypesQuestions: Question[] = [
  // ── Difficulty 1 ──────────────────────────────────────────────────────────
  {
    id: "utility-types-001",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Partial<T>` do to the properties of type `T`?",
    code: `interface User {
  id: number;
  name: string;
  email: string;
}

type PartialUser = Partial<User>;`,
    options: [
      "Makes all properties optional",
      "Makes all properties required",
      "Makes all properties readonly",
      "Removes all properties"
    ],
    correct: 0,
    explanation: "`Partial<T>` constructs a type with all properties of `T` set to optional. Every property gains a `?` modifier, making the resulting type `{ id?: number; name?: string; email?: string }`."
  },
  {
    id: "utility-types-002",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Required<T>` do?",
    code: `interface Config {
  host?: string;
  port?: number;
  debug?: boolean;
}

type StrictConfig = Required<Config>;`,
    options: [
      "Makes all properties optional",
      "Makes all properties required (removes `?`)",
      "Makes all properties readonly",
      "Picks only required properties"
    ],
    correct: 1,
    explanation: "`Required<T>` is the opposite of `Partial<T>`. It removes the optional modifier (`?`) from every property of `T`, making them all mandatory."
  },
  {
    id: "utility-types-003",
    module: "utility-types",
    difficulty: 1,
    question: "What is the result of `Readonly<T>`?",
    code: `interface Point {
  x: number;
  y: number;
}

const p: Readonly<Point> = { x: 1, y: 2 };
p.x = 10; // ?`,
    options: [
      "Compiles fine; `x` is updated to 10",
      "Compile error: cannot assign to `x` because it is a read-only property",
      "Runtime error only",
      "Compile error: `Readonly` is not a valid utility type"
    ],
    correct: 1,
    explanation: "`Readonly<T>` adds the `readonly` modifier to every property. Attempting to reassign `p.x` causes a compile-time error: \"Cannot assign to 'x' because it is a read-only property.\""
  },
  {
    id: "utility-types-004",
    module: "utility-types",
    difficulty: 1,
    question: "Which utility type creates an object type with specified keys and a uniform value type?",
    code: `type Flags = Record<string, boolean>;

const featureFlags: Flags = {
  darkMode: true,
  betaFeatures: false,
};`,
    options: [
      "Pick",
      "Record",
      "Map",
      "Index"
    ],
    correct: 1,
    explanation: "`Record<K, V>` constructs an object type whose keys are of type `K` and values are of type `V`. It is equivalent to `{ [P in K]: V }`."
  },
  {
    id: "utility-types-005",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Pick<T, K>` produce?",
    code: `interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

type ProductPreview = Pick<Product, 'id' | 'name'>;`,
    options: [
      "A type with all properties except `id` and `name`",
      "A type with only `id` and `name` properties",
      "A type where `id` and `name` are optional",
      "A type where `id` and `name` are readonly"
    ],
    correct: 1,
    explanation: "`Pick<T, K>` constructs a type by picking the set of properties `K` from `T`. `ProductPreview` will be `{ id: number; name: string }`."
  },
  {
    id: "utility-types-006",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Omit<T, K>` produce?",
    code: `interface Article {
  id: number;
  title: string;
  body: string;
  authorId: number;
}

type ArticlePreview = Omit<Article, 'body' | 'authorId'>;`,
    options: [
      "A type containing only `body` and `authorId`",
      "A type containing all properties except `body` and `authorId`",
      "A type where `body` and `authorId` are optional",
      "Compile error: `Omit` does not accept a union for `K`"
    ],
    correct: 1,
    explanation: "`Omit<T, K>` constructs a type by picking all properties from `T` and then removing those in `K`. `ArticlePreview` will be `{ id: number; title: string }`."
  },
  {
    id: "utility-types-007",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Exclude<T, U>` do?",
    code: `type Status = 'active' | 'inactive' | 'pending' | 'deleted';

type LiveStatus = Exclude<Status, 'deleted' | 'inactive'>;`,
    options: [
      "Removes `deleted` and `inactive` from the union",
      "Keeps only `deleted` and `inactive` in the union",
      "Creates a type that extends both `deleted` and `inactive`",
      "Compile error: `Exclude` only works with two members"
    ],
    correct: 0,
    explanation: "`Exclude<T, U>` constructs a type by excluding from `T` all union members that are assignable to `U`. `LiveStatus` becomes `'active' | 'pending'`."
  },
  {
    id: "utility-types-008",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Extract<T, U>` do?",
    code: `type Mixed = string | number | boolean | null;

type Primitives = Extract<Mixed, string | number>;`,
    options: [
      "Removes `string` and `number` from the union",
      "Keeps only members assignable to `string | number`",
      "Extracts the first two members alphabetically",
      "Returns `string & number`"
    ],
    correct: 1,
    explanation: "`Extract<T, U>` constructs a type by extracting from `T` all union members that are assignable to `U`. `Primitives` becomes `string | number`."
  },
  {
    id: "utility-types-009",
    module: "utility-types",
    difficulty: 1,
    question: "What is the type of `result` after applying `NonNullable`?",
    code: `type MaybeString = string | null | undefined;

type Result = NonNullable<MaybeString>;`,
    options: [
      "`string | null | undefined`",
      "`string | null`",
      "`string`",
      "`never`"
    ],
    correct: 2,
    explanation: "`NonNullable<T>` removes `null` and `undefined` from `T`. Applied to `string | null | undefined`, it yields plain `string`."
  },
  {
    id: "utility-types-010",
    module: "utility-types",
    difficulty: 1,
    question: "What does `ReturnType<T>` extract?",
    code: `function getUser() {
  return { id: 1, name: 'Alice' };
}

type UserShape = ReturnType<typeof getUser>;`,
    options: [
      "The parameter types of `getUser`",
      "The return type of `getUser`",
      "The constructor type of `getUser`",
      "The `this` type of `getUser`"
    ],
    correct: 1,
    explanation: "`ReturnType<T>` infers and returns the return type of function type `T`. `UserShape` becomes `{ id: number; name: string }`."
  },
  {
    id: "utility-types-011",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Parameters<T>` produce?",
    code: `function createUser(name: string, age: number, admin: boolean) {}

type CreateUserParams = Parameters<typeof createUser>;`,
    options: [
      "The return type of `createUser`",
      "A tuple of the parameter types: `[string, number, boolean]`",
      "An object with parameter names as keys",
      "The arity (count) of parameters as a number literal type"
    ],
    correct: 1,
    explanation: "`Parameters<T>` constructs a tuple type from the parameter types of function type `T`. For `createUser`, this produces `[name: string, age: number, admin: boolean]`."
  },
  {
    id: "utility-types-012",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Uppercase<S>` do when `S` is a string literal type?",
    code: `type Greeting = 'hello';
type Shouting = Uppercase<Greeting>;`,
    options: [
      "Returns `'hello'` unchanged",
      "Returns `'HELLO'`",
      "Returns `string`",
      "Compile error: `Uppercase` is only for runtime strings"
    ],
    correct: 1,
    explanation: "`Uppercase<S>` is an intrinsic string manipulation type that converts each character of the string literal type to its uppercase equivalent. `Uppercase<'hello'>` is `'HELLO'`."
  },
  {
    id: "utility-types-013",
    module: "utility-types",
    difficulty: 1,
    question: "What is the result of `Lowercase<'WORLD'>`?",
    options: [
      "`'WORLD'`",
      "`'world'`",
      "`string`",
      "`'World'`"
    ],
    correct: 1,
    explanation: "`Lowercase<S>` converts each character of string literal type `S` to lowercase. `Lowercase<'WORLD'>` resolves to `'world'`."
  },
  {
    id: "utility-types-014",
    module: "utility-types",
    difficulty: 1,
    question: "What is the result of `Capitalize<'hello world'>`?",
    options: [
      "`'Hello World'`",
      "`'Hello world'`",
      "`'HELLO WORLD'`",
      "`'hello world'`"
    ],
    correct: 1,
    explanation: "`Capitalize<S>` converts only the first character to uppercase, leaving the rest unchanged. `Capitalize<'hello world'>` becomes `'Hello world'`, not `'Hello World'`."
  },
  {
    id: "utility-types-015",
    module: "utility-types",
    difficulty: 1,
    question: "What is the result of `Uncapitalize<'TypeScript'>`?",
    options: [
      "`'TypeScript'`",
      "`'typescript'`",
      "`'typeScript'`",
      "`'TYPESCRIPT'`"
    ],
    correct: 2,
    explanation: "`Uncapitalize<S>` converts only the first character to lowercase, leaving the rest unchanged. `Uncapitalize<'TypeScript'>` becomes `'typeScript'`."
  },
  {
    id: "utility-types-016",
    module: "utility-types",
    difficulty: 1,
    question: "Which utility type would you use to make a shallow copy of an interface where all fields become optional?",
    options: [
      "`Readonly<T>`",
      "`Partial<T>`",
      "`Required<T>`",
      "`Pick<T, never>`"
    ],
    correct: 1,
    explanation: "`Partial<T>` maps over all properties of `T` and adds the `?` modifier to each, making them all optional. This is the standard way to describe \"all fields optional\" (e.g., for update/patch payloads)."
  },
  {
    id: "utility-types-017",
    module: "utility-types",
    difficulty: 1,
    question: "What is `Record<'a' | 'b' | 'c', number>` equivalent to?",
    options: [
      "`{ a?: number; b?: number; c?: number }`",
      "`{ a: number; b: number; c: number }`",
      "`{ [key: string]: number }`",
      "`Map<'a' | 'b' | 'c', number>`"
    ],
    correct: 1,
    explanation: "`Record<K, V>` creates an object type with exactly the keys in `K`, each with value type `V`. `Record<'a' | 'b' | 'c', number>` is `{ a: number; b: number; c: number }`."
  },
  {
    id: "utility-types-018",
    module: "utility-types",
    difficulty: 1,
    question: "What happens when you apply `Partial` to a nested interface?",
    code: `interface Address {
  street: string;
  city: string;
}

interface User {
  name: string;
  address: Address;
}

type PartialUser = Partial<User>;
// What is the type of PartialUser['address']?`,
    options: [
      "`Address | undefined` — the `address` property becomes optional but its inner type is unchanged",
      "`Partial<Address> | undefined` — nested types are also made partial",
      "`{ street?: string; city?: string }`",
      "Compile error: `Partial` cannot be applied to nested interfaces"
    ],
    correct: 0,
    explanation: "`Partial<T>` is a shallow operation. It makes the `address` property itself optional (`address?: Address`) but does not recursively apply `Partial` to the `Address` type. `PartialUser['address']` is `Address | undefined`."
  },
  {
    id: "utility-types-019",
    module: "utility-types",
    difficulty: 1,
    question: "Is `Omit<T, K>` valid when `K` is not a key of `T`?",
    code: `interface Foo {
  a: string;
  b: number;
}

type Bar = Omit<Foo, 'c'>;`,
    options: [
      "Compile error: `'c'` is not a key of `Foo`",
      "Valid; `Bar` equals `Foo` since `'c'` is not present",
      "Valid; `Bar` equals `{}`",
      "Runtime error only"
    ],
    correct: 1,
    explanation: "Unlike `Pick`, `Omit` does not constrain `K` to `keyof T` in its built-in definition. Omitting a non-existent key is valid and the result type is identical to `T`."
  },
  {
    id: "utility-types-020",
    module: "utility-types",
    difficulty: 1,
    question: "What is `Extract<'a' | 'b' | 'c', 'b' | 'c' | 'd'>`?",
    options: [
      "`'a'`",
      "`'b' | 'c'`",
      "`'a' | 'd'`",
      "`'b' | 'c' | 'd'`"
    ],
    correct: 1,
    explanation: "`Extract<T, U>` keeps members of `T` that are assignable to `U`. From `'a' | 'b' | 'c'`, only `'b'` and `'c'` are assignable to `'b' | 'c' | 'd'`, so the result is `'b' | 'c'`."
  },
  {
    id: "utility-types-021",
    module: "utility-types",
    difficulty: 1,
    question: "What does `NonNullable<null>` resolve to?",
    options: [
      "`null`",
      "`undefined`",
      "`never`",
      "`unknown`"
    ],
    correct: 2,
    explanation: "`NonNullable<T>` removes `null` and `undefined` from `T`. When `T` is solely `null`, the result is `never` because there are no remaining members in the union."
  },
  {
    id: "utility-types-022",
    module: "utility-types",
    difficulty: 1,
    question: "Which best describes the relationship between `Exclude` and `Extract`?",
    options: [
      "They are identical",
      "`Exclude<T, U>` is equivalent to `Extract<U, T>`",
      "`Exclude<T, U>` keeps what `Extract<T, U>` removes, and vice versa",
      "`Extract` works on objects; `Exclude` works on unions"
    ],
    correct: 2,
    explanation: "`Exclude<T, U>` removes from `T` members assignable to `U`, while `Extract<T, U>` keeps only those members. They are complementary: together they partition the union `T` based on assignability to `U`."
  },
  {
    id: "utility-types-023",
    module: "utility-types",
    difficulty: 1,
    question: "Which utility type do you use to get the parameter types of a constructor function?",
    options: [
      "`Parameters<T>`",
      "`ReturnType<T>`",
      "`ConstructorParameters<T>`",
      "`InstanceType<T>`"
    ],
    correct: 2,
    explanation: "`ConstructorParameters<T>` extracts the parameter types from a constructor function type as a tuple. For class constructors you use `typeof MyClass` as the type argument."
  },
  {
    id: "utility-types-024",
    module: "utility-types",
    difficulty: 1,
    question: "What does `InstanceType<T>` return?",
    code: `class Animal {
  name: string = '';
  speak() {}
}

type AnimalInstance = InstanceType<typeof Animal>;`,
    options: [
      "The constructor function type",
      "The type of an instance created by `new Animal()`",
      "The parameter types of `Animal`'s constructor",
      "The return type of `Animal.speak`"
    ],
    correct: 1,
    explanation: "`InstanceType<T>` obtains the instance type of a constructor function type. `InstanceType<typeof Animal>` is equivalent to `Animal` — the type of objects created by `new Animal()`."
  },
  {
    id: "utility-types-025",
    module: "utility-types",
    difficulty: 1,
    question: "What does `Awaited<T>` do?",
    code: `type A = Awaited<Promise<string>>;
type B = Awaited<Promise<Promise<number>>>;`,
    options: [
      "`A` is `Promise<string>`, `B` is `Promise<Promise<number>>`",
      "`A` is `string`, `B` is `Promise<number>`",
      "`A` is `string`, `B` is `number`",
      "`A` is `string | null`, `B` is `number | null`"
    ],
    correct: 2,
    explanation: "`Awaited<T>` recursively unwraps `Promise` types. `Awaited<Promise<string>>` is `string`, and `Awaited<Promise<Promise<number>>>` recursively unwraps to `number`."
  },
  {
    id: "utility-types-026",
    module: "utility-types",
    difficulty: 1,
    question: "What is `Pick<T, never>`?",
    code: `interface User {
  id: number;
  name: string;
}

type Empty = Pick<User, never>;`,
    options: [
      "`User`",
      "`never`",
      "`{}`",
      "Compile error"
    ],
    correct: 2,
    explanation: "`Pick<T, never>` picks zero properties from `T`, resulting in an empty object type `{}`."
  },
  {
    id: "utility-types-027",
    module: "utility-types",
    difficulty: 1,
    question: "What is `Exclude<string | number | boolean, string>`?",
    options: [
      "`string`",
      "`number | boolean`",
      "`boolean`",
      "`never`"
    ],
    correct: 1,
    explanation: "`Exclude<T, U>` removes members of `T` assignable to `U`. `string` is removed from the union, leaving `number | boolean`."
  },
  {
    id: "utility-types-028",
    module: "utility-types",
    difficulty: 1,
    question: "What is the purpose of `Readonly<T>` at the type level?",
    options: [
      "It freezes the object at runtime using `Object.freeze`",
      "It prevents property reassignment at compile time only",
      "It makes properties immutable both at compile time and runtime",
      "It converts mutable arrays to tuples"
    ],
    correct: 1,
    explanation: "`Readonly<T>` is purely a compile-time construct. TypeScript will flag assignments to readonly properties as errors, but the JavaScript output has no runtime enforcement — the object is not frozen."
  },
  {
    id: "utility-types-029",
    module: "utility-types",
    difficulty: 1,
    question: "What is `ReturnType<() => void>`?",
    options: [
      "`undefined`",
      "`void`",
      "`never`",
      "`null`"
    ],
    correct: 1,
    explanation: "`ReturnType` faithfully infers the declared return type. A function declared `() => void` has return type `void`, so `ReturnType<() => void>` is `void`."
  },
  {
    id: "utility-types-030",
    module: "utility-types",
    difficulty: 1,
    question: "Which utility type is the correct one to use when mapping `'get' | 'post' | 'put'` to handler functions?",
    code: `type HttpMethod = 'get' | 'post' | 'put';
type Handler = (req: Request) => Response;

type Router = Record<HttpMethod, Handler>;`,
    options: [
      "`Pick`",
      "`Record`",
      "`Map`",
      "`Partial`"
    ],
    correct: 1,
    explanation: "`Record<K, V>` is designed exactly for creating object types with known keys and a uniform value type. `Record<HttpMethod, Handler>` produces `{ get: Handler; post: Handler; put: Handler }`."
  },
  {
    id: "utility-types-031",
    module: "utility-types",
    difficulty: 1,
    question: "Which statement about `Parameters<T>` is correct?",
    code: `type F = (x: number, y: string) => boolean;
type P = Parameters<F>;`,
    options: [
      "`P` is `{ x: number; y: string }`",
      "`P` is `[number, string]`",
      "`P` is `number | string`",
      "`P` is `[x: number, y: string]` but element access is not supported"
    ],
    correct: 1,
    explanation: "`Parameters<T>` produces a tuple type. For `(x: number, y: string) => boolean`, it produces `[x: number, y: string]`. You can access individual types with `P[0]` (`number`) and `P[1]` (`string`)."
  },
  {
    id: "utility-types-032",
    module: "utility-types",
    difficulty: 1,
    question: "What is `Partial<{}>` ?",
    options: [
      "`never`",
      "`{}`",
      "`unknown`",
      "Compile error"
    ],
    correct: 1,
    explanation: "`Partial<{}>` maps over zero properties, resulting in `{}`. Applying utility types to empty object types is valid and simply produces another empty object type."
  },
  {
    id: "utility-types-033",
    module: "utility-types",
    difficulty: 1,
    question: "What is `Required<{ a?: string; b?: number }>` equal to?",
    options: [
      "`{ a?: string; b?: number }`",
      "`{ a: string; b: number }`",
      "`{ a: string | undefined; b: number | undefined }`",
      "`{}`"
    ],
    correct: 1,
    explanation: "`Required<T>` removes the `?` modifier from every property, making them all mandatory. The result is `{ a: string; b: number }`."
  },

  // ── Difficulty 2 ──────────────────────────────────────────────────────────
  {
    id: "utility-types-034",
    module: "utility-types",
    difficulty: 2,
    question: "What is the inline definition of `Partial<T>` using mapped types?",
    options: [
      "`type Partial<T> = { [P in keyof T]: T[P] }`",
      "`type Partial<T> = { [P in keyof T]?: T[P] }`",
      "`type Partial<T> = { readonly [P in keyof T]: T[P] }`",
      "`type Partial<T> = { [P in keyof T]-?: T[P] }`"
    ],
    correct: 1,
    explanation: "`Partial<T>` is defined as `{ [P in keyof T]?: T[P] }`. The `?` in the mapped type makes every property optional. The `-?` modifier used by `Required<T>` is the opposite."
  },
  {
    id: "utility-types-035",
    module: "utility-types",
    difficulty: 2,
    question: "How is `Required<T>` defined using mapped types?",
    options: [
      "`{ [P in keyof T]?: T[P] }`",
      "`{ [P in keyof T]+?: T[P] }`",
      "`{ [P in keyof T]-?: T[P] }`",
      "`{ readonly [P in keyof T]: T[P] }`"
    ],
    correct: 2,
    explanation: "`Required<T>` uses the `-?` modifier to strip the optional marker from every mapped property: `{ [P in keyof T]-?: T[P] }`. The `-` prefix removes modifiers rather than adding them."
  },
  {
    id: "utility-types-036",
    module: "utility-types",
    difficulty: 2,
    question: "What is the result of this type?",
    code: `type T = Awaited<string | Promise<number>>;`,
    options: [
      "`string | Promise<number>`",
      "`string | number`",
      "`number`",
      "`string`"
    ],
    correct: 1,
    explanation: "`Awaited` is distributive over unions. `Awaited<string>` is `string` (non-thenable types pass through), and `Awaited<Promise<number>>` is `number`. The union result is `string | number`."
  },
  {
    id: "utility-types-037",
    module: "utility-types",
    difficulty: 2,
    question: "What does `ConstructorParameters<typeof Map>` produce?",
    code: `type MapCtorParams = ConstructorParameters<typeof Map>;`,
    options: [
      "`[]`",
      "`[entries?: readonly (readonly [unknown, unknown])[] | null | undefined]`",
      "`[Map]`",
      "`never`"
    ],
    correct: 1,
    explanation: "`ConstructorParameters<typeof Map>` infers the parameter tuple of `Map`'s constructor. `Map` accepts an optional iterable of `[key, value]` entries, so the tuple has one optional parameter."
  },
  {
    id: "utility-types-038",
    module: "utility-types",
    difficulty: 2,
    question: "What is `ThisParameterType<T>` used for?",
    code: `function greet(this: { name: string }, greeting: string) {
  return \`\${greeting}, \${this.name}\`;
}

type ThisT = ThisParameterType<typeof greet>;`,
    options: [
      "It extracts the return type of `greet`",
      "It extracts the type of the explicit `this` parameter of `greet`",
      "It extracts all parameters except `this`",
      "It is only valid on class methods, not standalone functions"
    ],
    correct: 1,
    explanation: "`ThisParameterType<T>` extracts the type of the `this` parameter if it is explicitly declared. For `greet`, `ThisT` becomes `{ name: string }`. If no `this` parameter is declared, the result is `unknown`."
  },
  {
    id: "utility-types-039",
    module: "utility-types",
    difficulty: 2,
    question: "What does `OmitThisParameter<T>` produce?",
    code: `function greet(this: { name: string }, greeting: string): string {
  return \`\${greeting}, \${this.name}\`;
}

type GreetNoThis = OmitThisParameter<typeof greet>;`,
    options: [
      "`(this: { name: string }, greeting: string) => string`",
      "`(greeting: string) => string`",
      "`() => string`",
      "`string`"
    ],
    correct: 1,
    explanation: "`OmitThisParameter<T>` removes the explicit `this` parameter from a function type, producing a new function type with only the regular parameters. `GreetNoThis` is `(greeting: string) => string`."
  },
  {
    id: "utility-types-040",
    module: "utility-types",
    difficulty: 2,
    question: "How would you implement a deep `Readonly` type?",
    code: `type DeepReadonly<T> = {
  readonly [P in keyof T]: /* ??? */;
};`,
    options: [
      "`T[P]`",
      "`Readonly<T[P]>`",
      "`T[P] extends object ? DeepReadonly<T[P]> : T[P]`",
      "`DeepReadonly<T[P]> | T[P]`"
    ],
    correct: 2,
    explanation: "A deep `Readonly` uses a conditional type to check if the property value is an object. If so, it recursively applies `DeepReadonly`; otherwise it returns `T[P]` as-is. This handles nested structures."
  },
  {
    id: "utility-types-041",
    module: "utility-types",
    difficulty: 2,
    question: "What is the result of combining `Pick` and `Partial`?",
    code: `interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

type UserUpdate = Partial<Pick<User, 'name' | 'email'>>;`,
    options: [
      "`{ name: string; email: string }`",
      "`{ name?: string; email?: string }`",
      "`{ name?: string | undefined; email?: string | undefined; id?: number; role?: string }`",
      "`{ id: number; role: string }`"
    ],
    correct: 1,
    explanation: "`Pick<User, 'name' | 'email'>` first produces `{ name: string; email: string }`. Then `Partial` makes both optional: `{ name?: string; email?: string }`."
  },
  {
    id: "utility-types-042",
    module: "utility-types",
    difficulty: 2,
    question: "What is `ReturnType<typeof JSON.parse>`?",
    options: [
      "`object`",
      "`string`",
      "`any`",
      "`unknown`"
    ],
    correct: 2,
    explanation: "`JSON.parse` is typed to return `any` in TypeScript's standard lib. Therefore `ReturnType<typeof JSON.parse>` is `any`."
  },
  {
    id: "utility-types-043",
    module: "utility-types",
    difficulty: 2,
    question: "Which of the following correctly implements a `Mutable<T>` type that removes `readonly` from all properties?",
    options: [
      "`type Mutable<T> = { readonly [P in keyof T]: T[P] }`",
      "`type Mutable<T> = { -readonly [P in keyof T]: T[P] }`",
      "`type Mutable<T> = { +readonly [P in keyof T]: T[P] }`",
      "`type Mutable<T> = { [P in keyof T]-readonly: T[P] }`"
    ],
    correct: 1,
    explanation: "The `-readonly` mapped-type modifier strips the `readonly` flag from each property. `{ -readonly [P in keyof T]: T[P] }` makes all properties writable."
  },
  {
    id: "utility-types-044",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Record<string, unknown>` allow that `{}` does not?",
    code: `const a: {} = { key: 'value' };
const b: Record<string, unknown> = { key: 'value' };

// When accessing a property:
const x = a['anything'];
const y = b['anything'];`,
    options: [
      "`a['anything']` is `any`; `b['anything']` is a compile error",
      "`a['anything']` is a compile error with strict index signatures; `b['anything']` is `unknown`",
      "Both are `unknown`",
      "Both produce compile errors"
    ],
    correct: 1,
    explanation: "With `noUncheckedIndexedAccess` or strict settings, indexing `{}` with an arbitrary string key is an error. `Record<string, unknown>` explicitly declares the index signature, so `b['anything']` is valid and typed as `unknown`."
  },
  {
    id: "utility-types-045",
    module: "utility-types",
    difficulty: 2,
    question: "What is the result of `Exclude<never, string>`?",
    options: [
      "`string`",
      "`never`",
      "`unknown`",
      "Compile error"
    ],
    correct: 1,
    explanation: "`never` is the empty union — it has no members to distribute over. `Exclude<never, string>` is `never` because there are no members to keep or remove."
  },
  {
    id: "utility-types-046",
    module: "utility-types",
    difficulty: 2,
    question: "What does `NoInfer<T>` do in TypeScript 5.4+?",
    code: `function createPair<T>(value: T, fallback: NoInfer<T>): [T, T] {
  return [value, fallback];
}

createPair('hello', 42); // ?`,
    options: [
      "Compiles fine; `T` is inferred as `string | number`",
      "Compile error: `42` is not assignable to `NoInfer<string>`",
      "`NoInfer` is not a standard utility type",
      "Compiles fine; `T` is inferred as `unknown`"
    ],
    correct: 1,
    explanation: "`NoInfer<T>` (added in TS 5.4) prevents a call-site argument from contributing to type inference of `T`. `T` is inferred solely from `value` as `string`, so `42` (not assignable to `string`) causes a compile error."
  },
  {
    id: "utility-types-047",
    module: "utility-types",
    difficulty: 2,
    question: "Which correctly implements `Nullable<T>` — a type that adds `null` and `undefined` to `T`?",
    options: [
      "`type Nullable<T> = NonNullable<T>`",
      "`type Nullable<T> = T | null | undefined`",
      "`type Nullable<T> = Exclude<T, null | undefined>`",
      "`type Nullable<T> = T & (null | undefined)`"
    ],
    correct: 1,
    explanation: "To add nullability you form a union: `type Nullable<T> = T | null | undefined`. `NonNullable` removes nullability, and `Exclude` is for removing union members."
  },
  {
    id: "utility-types-048",
    module: "utility-types",
    difficulty: 2,
    question: "What is the type of `x` in the following snippet?",
    code: `type Keys = 'a' | 'b' | 'c';
const obj: Record<Keys, number> = { a: 1, b: 2, c: 3 };
const x = obj['a'];`,
    options: [
      "`number | undefined`",
      "`number`",
      "`string`",
      "`any`"
    ],
    correct: 1,
    explanation: "When the key type is a finite union literal (not `string`), TypeScript knows every possible key and its value type. `obj['a']` is typed as `number`, not `number | undefined`."
  },
  {
    id: "utility-types-049",
    module: "utility-types",
    difficulty: 2,
    question: "What is `Awaited<never>`?",
    options: [
      "`unknown`",
      "`any`",
      "`never`",
      "`void`"
    ],
    correct: 2,
    explanation: "Because `Awaited` (like all conditional types) distributes over unions and `never` is the empty union, `Awaited<never>` distributes over nothing and resolves to `never`."
  },
  {
    id: "utility-types-050",
    module: "utility-types",
    difficulty: 2,
    question: "What utility type best describes the return type of an async function?",
    code: `async function fetchData(): Promise<string[]> {
  return ['a', 'b'];
}

type FetchResult = Awaited<ReturnType<typeof fetchData>>;`,
    options: [
      "`Promise<string[]>`",
      "`string[]`",
      "`string`",
      "`Promise<string>[]`"
    ],
    correct: 1,
    explanation: "`ReturnType<typeof fetchData>` is `Promise<string[]>`. Wrapping that in `Awaited` unwraps the `Promise`, yielding the resolved value type `string[]`."
  },
  {
    id: "utility-types-051",
    module: "utility-types",
    difficulty: 2,
    question: "How does `Pick<T, K>` constrain its second argument `K`?",
    code: `interface User { id: number; name: string; }
type Bad = Pick<User, 'id' | 'missing'>;`,
    options: [
      "No constraint — any `K` is accepted and missing keys are ignored",
      "Compile error: `'missing'` is not assignable to `keyof User`",
      "`Bad` silently drops `'missing'`",
      "Compile error only in strict mode"
    ],
    correct: 1,
    explanation: "`Pick<T, K>` is defined as `Pick<T, K extends keyof T>`. Because `'missing'` is not a key of `User`, TypeScript raises a compile error when instantiating `Pick<User, 'id' | 'missing'>`."
  },
  {
    id: "utility-types-052",
    module: "utility-types",
    difficulty: 2,
    question: "What is a common pattern using `Omit` to create a \"Create\" DTO from an entity?",
    code: `interface Post {
  id: string;          // server-generated
  createdAt: Date;     // server-generated
  title: string;
  body: string;
}

type CreatePostDto = Omit<Post, 'id' | 'createdAt'>;`,
    options: [
      "Invalid; you must use `Pick` for DTOs",
      "`{ title: string; body: string }` — server-generated fields are excluded",
      "`{ id?: string; createdAt?: Date; title: string; body: string }`",
      "`{ id: string; createdAt: Date }` — only server fields remain"
    ],
    correct: 1,
    explanation: "`Omit<Post, 'id' | 'createdAt'>` removes the server-generated fields, leaving `{ title: string; body: string }`. This is a very common pattern for input/create DTOs."
  },
  {
    id: "utility-types-053",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Parameters<T>[0]` give you?",
    code: `function multiply(a: number, b: number): number {
  return a * b;
}

type FirstParam = Parameters<typeof multiply>[0];`,
    options: [
      "`[number, number]`",
      "`number`",
      "`number | number`",
      "Compile error: tuples don't support index access"
    ],
    correct: 1,
    explanation: "`Parameters<typeof multiply>` is the tuple `[a: number, b: number]`. Accessing index `[0]` on a tuple type returns the type at that position, which is `number`."
  },
  {
    id: "utility-types-054",
    module: "utility-types",
    difficulty: 2,
    question: "What is the difference between `Omit<T, K>` and `Pick<T, Exclude<keyof T, K>>`?",
    code: `interface A {
  x: number;
  y: string;
  z: boolean;
}`,
    options: [
      "They are semantically identical for properties on `T`, but `Omit` is less strict about `K`",
      "`Omit` is always preferred and `Pick + Exclude` is invalid",
      "`Pick<T, Exclude<keyof T, K>>` preserves property modifiers better than `Omit`",
      "They are completely identical in all cases"
    ],
    correct: 0,
    explanation: "Functionally they produce the same result for properties of `T`, but `Omit`'s `K` is not constrained to `keyof T`. The `Pick<T, Exclude<keyof T, K>>` formulation does constrain `K` to `keyof T`, which can be stricter. In most cases the two are interchangeable."
  },
  {
    id: "utility-types-055",
    module: "utility-types",
    difficulty: 2,
    question: "What is `ReturnType<typeof setTimeout>` in a browser/Node environment?",
    options: [
      "`number`",
      "`NodeJS.Timeout` (Node) or `number` (browser) depending on the TypeScript lib",
      "`void`",
      "`Timer`"
    ],
    correct: 1,
    explanation: "The return type differs by environment. In the browser lib (`lib.dom.d.ts`), `setTimeout` returns `number`. In Node's type definitions, it returns `NodeJS.Timeout`. `ReturnType<typeof setTimeout>` picks up whichever definition is in scope."
  },
  {
    id: "utility-types-056",
    module: "utility-types",
    difficulty: 2,
    question: "What does the following type evaluate to?",
    code: `type EventMap = {
  click: MouseEvent;
  keydown: KeyboardEvent;
  focus: FocusEvent;
};

type EventNames = keyof EventMap;`,
    options: [
      "`string`",
      "`'click' | 'keydown' | 'focus'`",
      "`MouseEvent | KeyboardEvent | FocusEvent`",
      "`{ click: MouseEvent; keydown: KeyboardEvent; focus: FocusEvent }`"
    ],
    correct: 1,
    explanation: "`keyof T` produces the union of the string/number/symbol keys of `T`. For `EventMap`, `keyof EventMap` is `'click' | 'keydown' | 'focus'`."
  },
  {
    id: "utility-types-057",
    module: "utility-types",
    difficulty: 2,
    question: "How would you write a `ValueOf<T>` utility type?",
    code: `type Roles = { admin: 1; editor: 2; viewer: 3 };
type RoleValue = ValueOf<Roles>; // should be 1 | 2 | 3`,
    options: [
      "`type ValueOf<T> = keyof T`",
      "`type ValueOf<T> = T[keyof T]`",
      "`type ValueOf<T> = Extract<T, string>`",
      "`type ValueOf<T> = Exclude<T, keyof T>`"
    ],
    correct: 1,
    explanation: "Indexed access `T[keyof T]` produces the union of all value types in `T`. For `Roles`, `Roles[keyof Roles]` is `1 | 2 | 3`."
  },
  {
    id: "utility-types-058",
    module: "utility-types",
    difficulty: 2,
    question: "What does this custom utility type compute?",
    code: `type Flatten<T> = T extends Array<infer Item> ? Item : T;

type A = Flatten<string[]>;
type B = Flatten<number>;`,
    options: [
      "`A` is `string[]`, `B` is `number`",
      "`A` is `string`, `B` is `number`",
      "`A` is `string`, `B` is `never`",
      "`A` is `never`, `B` is `number`"
    ],
    correct: 1,
    explanation: "`Flatten` uses a conditional type with `infer`. If `T` is an array, `Item` is inferred as the element type; otherwise `T` is returned as-is. `Flatten<string[]>` is `string`, and `Flatten<number>` is `number`."
  },
  {
    id: "utility-types-059",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Uppercase` do when applied to a wide `string` type (not a literal)?",
    code: `type T = Uppercase<string>;`,
    options: [
      "`'STRING'`",
      "`string`",
      "`never`",
      "Compile error: `Uppercase` requires a string literal"
    ],
    correct: 1,
    explanation: "When `Uppercase<S>` receives the general `string` type (not a literal), it returns `string`. The intrinsic string utilities only narrow to a literal when given a literal input."
  },
  {
    id: "utility-types-060",
    module: "utility-types",
    difficulty: 2,
    question: "What is the result of `Partial<Required<{ a?: string }>>`?",
    options: [
      "`{ a?: string }`",
      "`{ a: string }`",
      "`{ a: string | undefined }`",
      "`{}`"
    ],
    correct: 0,
    explanation: "`Required<{ a?: string }>` removes the `?` to give `{ a: string }`. Wrapping that in `Partial` re-adds `?`, returning `{ a?: string }`. The two utility types cancel out."
  },
  {
    id: "utility-types-061",
    module: "utility-types",
    difficulty: 2,
    question: "In this context, what does `Omit` produce with inherited properties?",
    code: `interface Base {
  id: number;
  createdAt: Date;
}

interface Extended extends Base {
  name: string;
}

type Result = Omit<Extended, 'id'>;`,
    options: [
      "`{ name: string }` — inherited properties are not included",
      "`{ createdAt: Date; name: string }` — `Omit` works on the full flattened shape",
      "`{ createdAt: Date }` — only inherited properties remain",
      "Compile error: `Omit` does not work with interfaces that use `extends`"
    ],
    correct: 1,
    explanation: "`Omit` operates on the full structural shape of `Extended`, including inherited properties. It removes `id` and keeps `createdAt` (from `Base`) and `name` (own property)."
  },
  {
    id: "utility-types-062",
    module: "utility-types",
    difficulty: 2,
    question: "What is a practical use case for `ThisParameterType`?",
    options: [
      "Extracting the generic type parameter of a class",
      "Typing the bound `this` context when using `.call()` or `.bind()`",
      "Removing parameters from an overloaded function",
      "Inferring the return type of a method"
    ],
    correct: 1,
    explanation: "`ThisParameterType<T>` is useful when you need to know what `this` context a function requires, for example when creating wrappers that call the function with `.call(ctx, ...args)` and need to type `ctx` correctly."
  },
  {
    id: "utility-types-063",
    module: "utility-types",
    difficulty: 2,
    question: "What does `InstanceType<typeof WeakMap>` produce?",
    options: [
      "`WeakMap`",
      "`WeakMap<object, any>`",
      "`typeof WeakMap`",
      "`WeakMap<WeakKey, any>`"
    ],
    correct: 3,
    explanation: "`InstanceType<typeof WeakMap>` is the instance type of the `WeakMap` constructor. In modern TypeScript lib types, `WeakMap` uses `WeakKey` as the key constraint, so the result is `WeakMap<WeakKey, any>`."
  },
  {
    id: "utility-types-064",
    module: "utility-types",
    difficulty: 2,
    question: "What is `Extract<string | number | object, object>`?",
    options: [
      "`object`",
      "`string | number | object`",
      "`string | number`",
      "`never`"
    ],
    correct: 0,
    explanation: "`Extract<T, U>` keeps members of `T` assignable to `U`. Of `string | number | object`, only `object` is assignable to `object` (primitive types are not assignable to `object`). Result: `object`."
  },
  {
    id: "utility-types-065",
    module: "utility-types",
    difficulty: 2,
    question: "What is the output of the following template literal + `Uppercase` combination?",
    code: `type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type ClickEvent = EventName<'click'>;`,
    options: [
      "`'onclick'`",
      "`'onClick'`",
      "`'OnClick'`",
      "`'ONCLICK'`"
    ],
    correct: 1,
    explanation: "`Capitalize<'click'>` is `'Click'`, and the template literal prepends `'on'`, yielding `'onClick'`. This pattern is common when generating event handler name types."
  },
  {
    id: "utility-types-066",
    module: "utility-types",
    difficulty: 2,
    question: "What does `Record<never, string>` produce?",
    options: [
      "`{ [key: string]: string }`",
      "`{}`",
      "`never`",
      "Compile error"
    ],
    correct: 1,
    explanation: "`Record<never, string>` maps over the empty union `never`, producing an empty object type `{}`. No keys are present because `never` has no members."
  },
  {
    id: "utility-types-067",
    module: "utility-types",
    difficulty: 2,
    question: "How would you make a type where all properties are required AND readonly?",
    code: `interface Config {
  host?: string;
  port?: number;
}`,
    options: [
      "`Readonly<Required<Config>>`",
      "`Required<Readonly<Config>>`",
      "Both A and B produce the same result",
      "`ReadonlyRequired<Config>` — a single built-in utility type"
    ],
    correct: 2,
    explanation: "Both `Readonly<Required<Config>>` and `Required<Readonly<Config>>` produce `{ readonly host: string; readonly port: number }`. The two operations — adding `readonly` and removing `?` — are independent and commutative."
  },

  // ── Difficulty 3 ──────────────────────────────────────────────────────────
  {
    id: "utility-types-068",
    module: "utility-types",
    difficulty: 3,
    question: "What does this advanced mapped type produce?",
    code: `type FunctionProperties<T> = {
  [K in keyof T as T[K] extends Function ? K : never]: T[K];
};

interface Obj {
  id: number;
  getName: () => string;
  setName: (n: string) => void;
}

type Methods = FunctionProperties<Obj>;`,
    options: [
      "`{ id: number }`",
      "`{ getName: () => string; setName: (n: string) => void }`",
      "`{ getName: () => string }`",
      "`never`"
    ],
    correct: 1,
    explanation: "This mapped type uses key remapping (`as`). When `T[K]` extends `Function` it keeps the key; otherwise the key remaps to `never` and is filtered out. Only `getName` and `setName` extend `Function`, so `Methods` is `{ getName: () => string; setName: (n: string) => void }`."
  },
  {
    id: "utility-types-069",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of this recursive utility type?",
    code: `type Awaited2<T> =
  T extends null | undefined ? T :
  T extends object & { then(onfulfilled: infer F, ...args: any): any }
    ? F extends (value: infer V, ...args: any) => any
      ? Awaited2<V>
      : never
    : T;

type R = Awaited2<Promise<Promise<string>>>;`,
    options: [
      "`Promise<string>`",
      "`string`",
      "`Promise<Promise<string>>`",
      "`string | null | undefined`"
    ],
    correct: 1,
    explanation: "This is essentially TypeScript's built-in `Awaited` implementation. It recursively unwraps the `then` callback type. `Awaited2<Promise<Promise<string>>>` → `Awaited2<Promise<string>>` → `Awaited2<string>` → `string`."
  },
  {
    id: "utility-types-070",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following type return?",
    code: `type UnionToIntersection<U> =
  (U extends any ? (x: U) => void : never) extends (x: infer I) => void
    ? I
    : never;

type R = UnionToIntersection<{ a: string } | { b: number }>;`,
    options: [
      "`{ a: string } | { b: number }`",
      "`{ a: string } & { b: number }`",
      "`{ a: string; b: number }`",
      "`never`"
    ],
    correct: 1,
    explanation: "This classic trick converts a union to an intersection. The distributive conditional puts each union member into contravariant function position (`(x: U) => void`). Inferring `I` in contravariant position intersects the candidates: `{ a: string } & { b: number }`."
  },
  {
    id: "utility-types-071",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of `Exclude` applied to a discriminated union?",
    code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'triangle'; base: number; height: number };

type NonCircle = Exclude<Shape, { kind: 'circle' }>;`,
    options: [
      "`{ kind: 'square'; side: number } | { kind: 'triangle'; base: number; height: number }`",
      "`{ kind: 'square' | 'triangle' }`",
      "`{ side: number } | { base: number; height: number }`",
      "Compile error: `Exclude` does not work on object unions"
    ],
    correct: 0,
    explanation: "`Exclude` is distributive. It tests each member of `Shape` for assignability to `{ kind: 'circle' }`. Only `{ kind: 'circle'; radius: number }` matches and is removed. The remaining members form the result union."
  },
  {
    id: "utility-types-072",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following produce?",
    code: `type IsNever<T> = [T] extends [never] ? true : false;

type A = IsNever<never>;
type B = IsNever<string>;`,
    options: [
      "`A` is `never`, `B` is `false`",
      "`A` is `true`, `B` is `false`",
      "`A` is `boolean`, `B` is `false`",
      "`A` is `false`, `B` is `false`"
    ],
    correct: 1,
    explanation: "Wrapping in a tuple `[T]` prevents distributivity over the empty union `never`. Without the tuple, `never extends never ? true : false` would distribute and return `never`. With `[never] extends [never]`, it correctly returns `true`."
  },
  {
    id: "utility-types-073",
    module: "utility-types",
    difficulty: 3,
    question: "What does `NoInfer<T>` prevent when used in a default value scenario?",
    code: `function withDefault<T>(value: T | undefined, fallback: NoInfer<T>): T {
  return value ?? fallback;
}

const r = withDefault(undefined, 'hello');`,
    options: [
      "It prevents `T` from being inferred as `string` from `'hello'`",
      "It prevents `T` from being inferred from `value` and forces inference from `fallback`",
      "It widens `T` to `unknown`",
      "Compile error: `undefined` is not assignable to `T | undefined`"
    ],
    correct: 0,
    explanation: "`NoInfer<T>` prevents the `fallback` argument from contributing to the inference of `T`. `T` must be inferred from `value`. Since `value` is `undefined`, `T` cannot be inferred and TypeScript may require explicit annotation or the call produces a type error."
  },
  {
    id: "utility-types-074",
    module: "utility-types",
    difficulty: 3,
    question: "What does this type alias evaluate to?",
    code: `type Spread<A extends object, B extends object> =
  Omit<A, keyof B> & B;

type R = Spread<{ a: string; b: number }, { b: string; c: boolean }>;`,
    options: [
      "`{ a: string; b: number; c: boolean }`",
      "`{ a: string; b: string; c: boolean }`",
      "`{ a: string; b: number | string; c: boolean }`",
      "`{ a: string; c: boolean }`"
    ],
    correct: 1,
    explanation: "`Omit<A, keyof B>` removes `b` from `A`, giving `{ a: string }`. Intersecting with `B` (`{ b: string; c: boolean }`) merges the types. `b` comes from `B`, so it is `string`. Result: `{ a: string; b: string; c: boolean }`."
  },
  {
    id: "utility-types-075",
    module: "utility-types",
    difficulty: 3,
    question: "What is the inferred type of `R`?",
    code: `type Head<T extends any[]> =
  T extends [infer H, ...any[]] ? H : never;

type R = Head<[string, number, boolean]>;`,
    options: [
      "`string | number | boolean`",
      "`string`",
      "`[string]`",
      "`never`"
    ],
    correct: 1,
    explanation: "The conditional type matches the tuple pattern `[infer H, ...any[]]`. For `[string, number, boolean]`, `H` is inferred as `string` (the first element). Result: `string`."
  },
  {
    id: "utility-types-076",
    module: "utility-types",
    difficulty: 3,
    question: "What does this type compute?",
    code: `type Tail<T extends any[]> =
  T extends [any, ...infer Rest] ? Rest : never;

type R = Tail<[1, 2, 3]>;`,
    options: [
      "`[2, 3]`",
      "`[1, 2]`",
      "`[1]`",
      "`2 | 3`"
    ],
    correct: 0,
    explanation: "`...infer Rest` captures all elements after the first. For `[1, 2, 3]`, `Rest` is `[2, 3]`. The result is the tuple `[2, 3]`, not a union."
  },
  {
    id: "utility-types-077",
    module: "utility-types",
    difficulty: 3,
    question: "What is a key difference between `Omit<T, K>` and a manually written mapped type using key filtering?",
    code: `type MyOmit<T, K extends PropertyKey> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};`,
    options: [
      "They are identical in every respect",
      "`MyOmit` (using `as`) preserves optional and readonly modifiers from `T`; the standard `Omit` (built on `Pick`) also preserves them",
      "`MyOmit` preserves modifiers; the built-in `Omit` strips all modifiers",
      "`MyOmit` allows non-`keyof T` keys for `K`; built-in `Omit` does not"
    ],
    correct: 1,
    explanation: "Both the built-in `Omit` (using `Pick<T, Exclude<keyof T, K>>`) and a `as`-based mapped type preserve optional/readonly modifiers. The key distinction is ergonomic: the `as`-based form is more explicit. Modifiers are preserved in both approaches."
  },
  {
    id: "utility-types-078",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following recursive type compute?",
    code: `type Length<T extends any[]> =
  T extends { length: infer L } ? L : never;

type R = Length<[1, 2, 3, 4]>;`,
    options: [
      "`number`",
      "`4`",
      "`[1, 2, 3, 4]`",
      "`1 | 2 | 3 | 4`"
    ],
    correct: 1,
    explanation: "For a tuple type, `T['length']` is a numeric literal type representing the exact number of elements. Inferring `L` from `{ length: infer L }` on a 4-tuple gives the literal type `4`."
  },
  {
    id: "utility-types-079",
    module: "utility-types",
    difficulty: 3,
    question: "What does `ConstructorParameters` return for a class with multiple overloaded constructors?",
    code: `class Overloaded {
  constructor(x: number);
  constructor(x: string, y: number);
  constructor(x: any, y?: any) {}
}

type P = ConstructorParameters<typeof Overloaded>;`,
    options: [
      "`[x: number] | [x: string, y: number]`",
      "The parameters of the last overload signature: `[x: any, y?: any]`",
      "The parameters of the first overload signature: `[x: number]`",
      "Compile error: `ConstructorParameters` does not support overloads"
    ],
    correct: 1,
    explanation: "TypeScript's conditional-type inference for overloaded functions (and constructors) picks the last overload in the list. For `ConstructorParameters`, the implementation signature `(x: any, y?: any)` is the last one resolved, so `P` is `[x: any, y?: any]`."
  },
  {
    id: "utility-types-080",
    module: "utility-types",
    difficulty: 3,
    question: "What does this template literal type evaluate to?",
    code: `type CSSProperty<T extends string> =
  \`--\${Lowercase<T>}\`;

type MyVar = CSSProperty<'BackgroundColor'>;`,
    options: [
      "`'--BackgroundColor'`",
      "`'--backgroundcolor'`",
      "`'--backgroundColor'`",
      "`'--background-color'`"
    ],
    correct: 1,
    explanation: "`Lowercase<'BackgroundColor'>` converts all characters to lowercase, giving `'backgroundcolor'`. The template literal prepends `'--'`, resulting in `'--backgroundcolor'`. No camel-to-kebab conversion happens automatically."
  },
  {
    id: "utility-types-081",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of applying `Capitalize` distributively over a union?",
    code: `type Actions = 'create' | 'update' | 'delete';
type ActionHandlers = \`on\${Capitalize<Actions>}\`;`,
    options: [
      "`'onCreate' | 'onUpdate' | 'onDelete'`",
      "`'onCreateUpdateDelete'`",
      "`'on' | 'Create' | 'Update' | 'Delete'`",
      "`string`"
    ],
    correct: 0,
    explanation: "Template literal types distribute over unions. `Capitalize<Actions>` becomes `'Create' | 'Update' | 'Delete'`. Prepending `'on'` to each yields `'onCreate' | 'onUpdate' | 'onDelete'`."
  },
  {
    id: "utility-types-082",
    module: "utility-types",
    difficulty: 3,
    question: "What is `ReturnType` of an overloaded function?",
    code: `function parse(input: string): number;
function parse(input: number): string;
function parse(input: any): any { return input; }

type R = ReturnType<typeof parse>;`,
    options: [
      "`number | string`",
      "`string`",
      "`any`",
      "`number`"
    ],
    correct: 2,
    explanation: "Like `Parameters`, `ReturnType` resolves against the last overload signature in the declaration. For overloaded functions the last signature is typically the implementation signature (typed `any`), so `R` is `any`."
  },
  {
    id: "utility-types-083",
    module: "utility-types",
    difficulty: 3,
    question: "What does this type compute?",
    code: `type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K];
};

type R = PickByValue<{ a: string; b: number; c: string }, string>;`,
    options: [
      "`{ a: string; b: number; c: string }`",
      "`{ a: string; c: string }`",
      "`{ b: number }`",
      "`string`"
    ],
    correct: 1,
    explanation: "Key remapping with `as` filters keys based on value type. Only keys whose value type extends `string` (`a` and `c`) are kept. Result: `{ a: string; c: string }`."
  },
  {
    id: "utility-types-084",
    module: "utility-types",
    difficulty: 3,
    question: "What is the inferred type `R`?",
    code: `type LastElement<T extends any[]> =
  T extends [...any[], infer Last] ? Last : never;

type R = LastElement<[string, number, boolean]>;`,
    options: [
      "`string`",
      "`boolean`",
      "`string | number | boolean`",
      "`never`"
    ],
    correct: 1,
    explanation: "The pattern `[...any[], infer Last]` matches all elements except the last, which is captured in `Last`. For `[string, number, boolean]`, `Last` is `boolean`."
  },
  {
    id: "utility-types-085",
    module: "utility-types",
    difficulty: 3,
    question: "What does this deep-partial implementation produce?",
    code: `type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

type R = DeepPartial<{ a: { b: { c: string } } }>;`,
    options: [
      "`{ a?: { b?: { c?: string } } }`",
      "`{ a?: { b: { c: string } } }`",
      "`{ a?: { b?: { c: string } } }`",
      "`{ a: { b: { c?: string } } }`"
    ],
    correct: 0,
    explanation: "`DeepPartial` recursively applies `?` and re-applies itself to nested objects. Each level becomes optional and its nested object properties become optional too. Result: `{ a?: { b?: { c?: string } } }`."
  },
  {
    id: "utility-types-086",
    module: "utility-types",
    difficulty: 3,
    question: "What is a limitation of using `Omit` with interfaces that have index signatures?",
    code: `interface Indexed {
  [key: string]: unknown;
  id: number;
}

type WithoutId = Omit<Indexed, 'id'>;`,
    options: [
      "Compile error: `Omit` cannot handle index signatures",
      "`WithoutId` is `{}`, losing the index signature",
      "`WithoutId` is `{ [key: string]: unknown }`, preserving the index signature",
      "`WithoutId` is `{ id: never; [key: string]: unknown }`"
    ],
    correct: 2,
    explanation: "`Omit<T, K>` is implemented as `Pick<T, Exclude<keyof T, K>>`. For interfaces with index signatures, `keyof T` includes the index signature. The picked type preserves the index signature while omitting the named key."
  },
  {
    id: "utility-types-087",
    module: "utility-types",
    difficulty: 3,
    question: "What does this mapped type over a union produce?",
    code: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type R = Getters<{ name: string; age: number }>;`,
    options: [
      "`{ name: () => string; age: () => number }`",
      "`{ getName: () => string; getAge: () => number }`",
      "`{ get_name: () => string; get_age: () => number }`",
      "`{ 'getname': () => string; 'getage': () => number }`"
    ],
    correct: 1,
    explanation: "The `as` clause remaps each key using a template literal. `Capitalize<'name'>` is `'Name'`, so `getName: () => string`. Similarly `getAge: () => number`. `string & K` narrows to exclude symbol keys."
  },
  {
    id: "utility-types-088",
    module: "utility-types",
    difficulty: 3,
    question: "Which correctly models a \"required subset\" — some keys required, others optional?",
    code: `interface Config {
  host: string;
  port: number;
  debug: boolean;
  timeout: number;
}`,
    options: [
      "`Required<Config> & Partial<Omit<Config, 'host' | 'port'>>`",
      "`Pick<Config, 'host' | 'port'> & Partial<Omit<Config, 'host' | 'port'>>`",
      "`Partial<Config> & Required<Pick<Config, 'host' | 'port'>>`",
      "Both B and C produce the same result"
    ],
    correct: 3,
    explanation: "Both B and C produce `{ host: string; port: number } & { debug?: boolean; timeout?: number }`. Option B picks required keys then intersects with optional rest; Option C makes everything optional then intersects with required subset. They are structurally equivalent."
  },
  {
    id: "utility-types-089",
    module: "utility-types",
    difficulty: 3,
    question: "What type does `infer` produce when used inside a distributive conditional type over a union?",
    code: `type ElementType<T> = T extends (infer E)[] ? E : never;

type R = ElementType<string[] | number[] | boolean>;`,
    options: [
      "`string | number | boolean`",
      "`string | number`",
      "`string[] | number[]`",
      "`never`"
    ],
    correct: 1,
    explanation: "The conditional type distributes over the union. `ElementType<string[]>` → `string`, `ElementType<number[]>` → `number`, `ElementType<boolean>` → `never`. The union of results is `string | number | never` = `string | number`."
  },
  {
    id: "utility-types-090",
    module: "utility-types",
    difficulty: 3,
    question: "What does the following type alias produce?",
    code: `type Paths<T, Prefix extends string = ''> = {
  [K in keyof T & string]:
    T[K] extends object
      ? Paths<T[K], \`\${Prefix}\${K}.\`>
      : \`\${Prefix}\${K}\`;
}[keyof T & string];

type R = Paths<{ a: { b: { c: string }; d: number } }>;`,
    options: [
      "`'a' | 'a.b' | 'a.d'`",
      "`'a.b.c' | 'a.d'`",
      "`'a' | 'a.b' | 'a.b.c' | 'a.d'`",
      "`string`"
    ],
    correct: 1,
    explanation: "The recursive type only produces paths to leaf (non-object) values. `a` is an object so it recurses. `a.b` is an object so it recurses further. `a.b.c` is a string leaf and `a.d` is a number leaf. The result is `'a.b.c' | 'a.d'`."
  },
  {
    id: "utility-types-091",
    module: "utility-types",
    difficulty: 3,
    question: "What causes a compile error in the following snippet?",
    code: `type OnlyFunctions<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any ? T[K] : never;
};

interface A { fn: () => void; val: number }
type R = OnlyFunctions<A>;

declare const r: R;
r.fn(); // line A
r.val;  // line B — accessing never-typed property`,
    options: [
      "Line A: `fn` is not callable",
      "Line B: assigning or using a `never`-typed value in most positions, though access itself compiles",
      "Both lines A and B are compile errors",
      "Neither line is a compile error"
    ],
    correct: 1,
    explanation: "`OnlyFunctions<A>` produces `{ fn: () => void; val: never }`. Accessing `r.val` is typed as `never`, which is valid at the type level but assigning it or using it as a non-`never` type will cause errors. The access itself does not error; usage does."
  },
  {
    id: "utility-types-092",
    module: "utility-types",
    difficulty: 3,
    question: "What is the purpose of `[T] extends [never]` vs `T extends never` in conditional types?",
    code: `type A = never extends never ? true : false; // distributive
type B = [never] extends [never] ? true : false; // non-distributive`,
    options: [
      "`A` is `never`, `B` is `true`",
      "`A` is `true`, `B` is `true`",
      "`A` is `never`, `B` is `false`",
      "`A` is `false`, `B` is `true`"
    ],
    correct: 0,
    explanation: "`never extends never ? true : false` is a distributive conditional. When `T` is `never`, the distribution produces `never` (not `true`). Wrapping in a tuple `[never] extends [never]` suppresses distributivity and the condition is literally checked, returning `true`."
  },
  {
    id: "utility-types-093",
    module: "utility-types",
    difficulty: 3,
    question: "What does this utility type compute for a class?",
    code: `class ServiceLocator {
  private services: Map<string, unknown> = new Map();
  register(name: string, service: unknown): void {}
  resolve(name: string): unknown { return null; }
}

type ServiceLocatorMethods = {
  [K in keyof ServiceLocator as ServiceLocator[K] extends Function ? K : never]: ServiceLocator[K];
};`,
    options: [
      "`{ services: Map<string, unknown> }`",
      "`{ register: (name: string, service: unknown) => void; resolve: (name: string) => unknown }`",
      "`ServiceLocator`",
      "Compile error: private members are not accessible in mapped types"
    ],
    correct: 1,
    explanation: "Mapped types over class instances only see the public shape. `services` is private and excluded. Of the public members, `register` and `resolve` extend `Function`. Only they are kept, filtered by the `as` key remapping."
  },
  {
    id: "utility-types-094",
    module: "utility-types",
    difficulty: 3,
    question: "What happens when `NoInfer<T>` is applied inside a generic constraint?",
    code: `function pickKey<T, K extends NoInfer<keyof T>>(obj: T, key: K): T[K] {
  return obj[key];
}`,
    options: [
      "The constraint works normally; `K` is inferred from both `obj` and `key`",
      "`K` cannot be inferred from `key` alone; it must be inferred from `obj` through `T`",
      "Compile error: `NoInfer` cannot appear in constraints",
      "`K` is widened to `string | number | symbol`"
    ],
    correct: 1,
    explanation: "`NoInfer<keyof T>` inside the constraint means `K` can only be inferred through `T` (from `obj`), not independently from `key`. This prevents `key` from driving `T`'s inference, ensuring `T` is resolved first via `obj`."
  },
  {
    id: "utility-types-095",
    module: "utility-types",
    difficulty: 3,
    question: "What is the result of `Extract` when `U` is a supertype of every member of `T`?",
    code: `type T = 1 | 2 | 3;
type R = Extract<T, number>;`,
    options: [
      "`number`",
      "`1 | 2 | 3`",
      "`never`",
      "`number & (1 | 2 | 3)`"
    ],
    correct: 1,
    explanation: "`Extract<T, U>` keeps members of `T` assignable to `U`. `1`, `2`, and `3` are all numeric literals and each is assignable to `number`. All three are kept, returning `1 | 2 | 3` (not the widened `number`)."
  },
  {
    id: "utility-types-096",
    module: "utility-types",
    difficulty: 3,
    question: "What does this type produce and why?",
    code: `type Prettify<T> = { [K in keyof T]: T[K] } & {};

type R = Prettify<Readonly<{ a: string }> & { b: number }>;`,
    options: [
      "`Readonly<{ a: string }> & { b: number }` — unchanged",
      "`{ readonly a: string; b: number }` — intersection is flattened into a single object type",
      "`{ a: string; b: number }` — `readonly` is stripped by the mapped type",
      "`{ a: string; b: number }` — `Prettify` always removes all modifiers"
    ],
    correct: 1,
    explanation: "`Prettify<T>` is a common trick to force TypeScript to display an intersection as a flat object. The mapped type iterates `keyof T`, preserving modifiers. `readonly` on `a` is preserved. The result appears as `{ readonly a: string; b: number }` in IDE hovers."
  },
  {
    id: "utility-types-097",
    module: "utility-types",
    difficulty: 3,
    question: "What is the correct way to implement `Zip<A, B>` for tuples?",
    code: `type Zip<A extends any[], B extends any[]> = {
  [I in keyof A]: [A[I], I extends keyof B ? B[I] : never];
};

type R = Zip<[string, number], [boolean, bigint]>;`,
    options: [
      "`[[string, boolean], [number, bigint]]`",
      "`[string, boolean] | [number, bigint]`",
      "`[[string, number], [boolean, bigint]]`",
      "`[[string, boolean], [number, bigint], ...never[]]`"
    ],
    correct: 0,
    explanation: "Mapping over `keyof A` on a tuple iterates indices `0` and `1`. For each index `I`, it produces `[A[I], B[I]]`. Index `0` gives `[string, boolean]`; index `1` gives `[number, bigint]`. Result: `[[string, boolean], [number, bigint]]`."
  },
  {
    id: "utility-types-098",
    module: "utility-types",
    difficulty: 3,
    question: "What is the output of this higher-order type?",
    code: `type Promisify<T extends Record<string, (...args: any[]) => any>> = {
  [K in keyof T]: (...args: Parameters<T[K]>) => Promise<ReturnType<T[K]>>;
};

type Api = {
  getUser: (id: number) => { name: string };
  listUsers: () => { name: string }[];
};

type AsyncApi = Promisify<Api>;`,
    options: [
      "`{ getUser: (id: number) => { name: string }; listUsers: () => { name: string }[] }`",
      "`{ getUser: (id: number) => Promise<{ name: string }>; listUsers: () => Promise<{ name: string }[]> }`",
      "`{ getUser: Promise<{ name: string }>; listUsers: Promise<{ name: string }[]> }`",
      "`Promise<Api>`"
    ],
    correct: 1,
    explanation: "`Promisify` maps each function, preserving its parameters via `Parameters<T[K]>` and wrapping its return type in `Promise<ReturnType<T[K]>>`. Each method gets an async signature."
  },
  {
    id: "utility-types-099",
    module: "utility-types",
    difficulty: 3,
    question: "What does this recursive type alias compute?",
    code: `type TupleToUnion<T extends any[]> =
  T extends [infer Head, ...infer Tail]
    ? Head | TupleToUnion<Tail>
    : never;

type R = TupleToUnion<[string, number, boolean]>;`,
    options: [
      "`[string, number, boolean]`",
      "`string | number | boolean`",
      "`string & number & boolean`",
      "`never`"
    ],
    correct: 1,
    explanation: "The recursive type peels off each element and unions it with the result of the rest. `string | (number | (boolean | never))` = `string | number | boolean`. This is equivalent to `T[number]` for a tuple but demonstrates recursive inference."
  },
  {
    id: "utility-types-100",
    module: "utility-types",
    difficulty: 3,
    question: "What is the correct implementation and result of a `StrictOmit` that errors when `K` is not in `T`?",
    code: `type StrictOmit<T, K extends keyof T> = Omit<T, K>;

interface User { id: number; name: string }

type A = StrictOmit<User, 'id'>;       // valid
type B = StrictOmit<User, 'missing'>;  // ?`,
    options: [
      "Both `A` and `B` compile; `StrictOmit` is identical to `Omit`",
      "`A` compiles as `{ name: string }`; `B` is a compile error because `'missing'` does not extend `keyof User`",
      "`A` compiles; `B` compiles as `User` because `'missing'` is silently ignored",
      "`A` is a compile error; `StrictOmit` requires all keys to be omitted"
    ],
    correct: 1,
    explanation: "By constraining `K extends keyof T`, `StrictOmit` rejects keys not present in `T`. `'missing' extends keyof User` fails at compile time. The built-in `Omit` does not have this constraint, making `StrictOmit` a stricter alternative."
  },
];
