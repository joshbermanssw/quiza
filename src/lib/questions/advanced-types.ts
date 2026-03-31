import { Question } from "@/types";

export const advancedTypesQuestions: Question[] = [
  // ── Difficulty 1 ──────────────────────────────────────────────────────────

  {
    id: "advanced-types-001",
    module: "advanced-types",
    difficulty: 1,
    question: "What does a mapped type do in TypeScript?",
    code: `type Readonly<T> = {
  readonly [K in keyof T]: T[K];
};`,
    options: [
      "Transforms every property of an existing type by iterating over its keys",
      "Creates a new type from a union of strings",
      "Removes all optional modifiers from a type",
      "Maps runtime values to type-level constants",
    ],
    correct: 0,
    explanation:
      "A mapped type uses the syntax `[K in keyof T]` to iterate over each key of T and produce a new type whose properties are derived from T. Here every property is made `readonly`.",
  },
  {
    id: "advanced-types-002",
    module: "advanced-types",
    difficulty: 1,
    question: "What is the result of `Partial<{ a: string; b: number }>`?",
    options: [
      "{ a?: string; b?: number }",
      "{ a: string | undefined; b: number | undefined }",
      "{ a: string; b: number }",
      "{ readonly a?: string; readonly b?: number }",
    ],
    correct: 0,
    explanation:
      "`Partial<T>` is a built-in mapped type that adds `?` to every property, making them all optional. The resulting type is `{ a?: string; b?: number }`.",
  },
  {
    id: "advanced-types-003",
    module: "advanced-types",
    difficulty: 1,
    question: "Which built-in utility type makes all properties of T required (non-optional)?",
    options: ["Required<T>", "NonNullable<T>", "Readonly<T>", "Definite<T>"],
    correct: 0,
    explanation:
      "`Required<T>` removes the `?` modifier from every property of T, making them all required. `NonNullable` removes `null | undefined` from a type, not optional modifiers.",
  },
  {
    id: "advanced-types-004",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `keyof T` produce?",
    code: `interface User { id: number; name: string; }
type K = keyof User;`,
    options: [
      `"id" | "name"`,
      `{ id: number; name: string }`,
      `["id", "name"]`,
      `number | string`,
    ],
    correct: 0,
    explanation:
      "`keyof T` produces a union of the string (or number/symbol) literal types that are the keys of T. For `User`, that is `\"id\" | \"name\"`.",
  },
  {
    id: "advanced-types-005",
    module: "advanced-types",
    difficulty: 1,
    question: "What is a conditional type?",
    code: `type IsString<T> = T extends string ? true : false;`,
    options: [
      "A type that evaluates to one of two branches depending on whether a type constraint is satisfied",
      "A type that is only included when a compile flag is set",
      "A runtime type guard expressed at the type level",
      "A type alias with a default value",
    ],
    correct: 0,
    explanation:
      "A conditional type uses the syntax `T extends U ? X : Y`. TypeScript evaluates the constraint at compile time and resolves to `X` if T is assignable to U, otherwise `Y`.",
  },
  {
    id: "advanced-types-006",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `Uppercase<'hello'>` evaluate to?",
    options: [`"HELLO"`, `"Hello"`, `string`, `never`],
    correct: 0,
    explanation:
      "`Uppercase<S>` is an intrinsic string manipulation type that converts every character in the string literal type to uppercase. `Uppercase<'hello'>` is `\"HELLO\"`.",
  },
  {
    id: "advanced-types-007",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `Lowercase<'WORLD'>` evaluate to?",
    options: [`"world"`, `"World"`, `string`, `never`],
    correct: 0,
    explanation:
      "`Lowercase<S>` converts every character in the string literal to lowercase, so `Lowercase<'WORLD'>` is `\"world\"`.",
  },
  {
    id: "advanced-types-008",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `Capitalize<'hello'>` evaluate to?",
    options: [`"Hello"`, `"HELLO"`, `"hello"`, `string`],
    correct: 0,
    explanation:
      "`Capitalize<S>` uppercases only the first character of the string literal. `Capitalize<'hello'>` is `\"Hello\"`.",
  },
  {
    id: "advanced-types-009",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `Uncapitalize<'Hello'>` evaluate to?",
    options: [`"hello"`, `"HELLO"`, `"Hello"`, `never`],
    correct: 0,
    explanation:
      "`Uncapitalize<S>` lowercases only the first character. `Uncapitalize<'Hello'>` is `\"hello\"`.",
  },
  {
    id: "advanced-types-010",
    module: "advanced-types",
    difficulty: 1,
    question: "What is the purpose of a template literal type?",
    code: `type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickEvent = EventName<'click'>; // ?`,
    options: [
      "Constructing new string literal types by embedding other string types in a template",
      "Generating runtime string values from type parameters",
      "Validating that a string matches a regex pattern at compile time",
      "Concatenating arrays at the type level",
    ],
    correct: 0,
    explanation:
      "Template literal types let you compose string literal types. `` `on${Capitalize<T>}` `` with `T = 'click'` produces `\"onClick\"`.",
  },
  {
    id: "advanced-types-011",
    module: "advanced-types",
    difficulty: 1,
    question: "What is `Record<'a' | 'b', number>`?",
    options: [
      "{ a: number; b: number }",
      "{ a?: number; b?: number }",
      "Map<'a' | 'b', number>",
      "['a' | 'b', number][]",
    ],
    correct: 0,
    explanation:
      "`Record<K, V>` is a built-in mapped type that creates an object type with keys from K and values of type V. `Record<'a' | 'b', number>` is `{ a: number; b: number }`.",
  },
  {
    id: "advanced-types-012",
    module: "advanced-types",
    difficulty: 1,
    question: "Which built-in utility type picks a subset of properties from T?",
    code: `type Sub = Pick<{ a: number; b: string; c: boolean }, 'a' | 'c'>;`,
    options: [
      "{ a: number; c: boolean }",
      "{ b: string }",
      "{ a: number; b: string; c: boolean }",
      "{ a?: number; c?: boolean }",
    ],
    correct: 0,
    explanation:
      "`Pick<T, K>` constructs a type by selecting only the keys K from T. The result includes only `a` and `c`.",
  },
  {
    id: "advanced-types-013",
    module: "advanced-types",
    difficulty: 1,
    question: "Which built-in utility type omits a subset of properties from T?",
    code: `type Sub = Omit<{ a: number; b: string; c: boolean }, 'b'>;`,
    options: [
      "{ a: number; c: boolean }",
      "{ b: string }",
      "{ a: number; b: string; c: boolean }",
      "never",
    ],
    correct: 0,
    explanation:
      "`Omit<T, K>` is the complement of `Pick`: it keeps every key of T except those in K. Omitting `'b'` leaves `{ a: number; c: boolean }`.",
  },
  {
    id: "advanced-types-014",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `NonNullable<string | null | undefined>` evaluate to?",
    options: ["string", "string | null", "string | undefined", "never"],
    correct: 0,
    explanation:
      "`NonNullable<T>` removes `null` and `undefined` from a union. The result is just `string`.",
  },
  {
    id: "advanced-types-015",
    module: "advanced-types",
    difficulty: 1,
    question: "What does a distributive conditional type do when T is a union?",
    code: `type ToArray<T> = T extends unknown ? T[] : never;
type Result = ToArray<string | number>;`,
    options: [
      "Distributes over each union member, producing string[] | number[]",
      "Applies the condition to the entire union at once, producing (string | number)[]",
      "Always resolves to never when T is a union",
      "Produces string[] because number is assignable to string",
    ],
    correct: 0,
    explanation:
      "When a naked type parameter is used in a conditional type, TypeScript distributes the condition over each union member. `ToArray<string | number>` becomes `string[] | number[]`.",
  },
  {
    id: "advanced-types-016",
    module: "advanced-types",
    difficulty: 1,
    question: "What is the `infer` keyword used for in conditional types?",
    code: `type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;`,
    options: [
      "Declaring a type variable that TypeScript infers when the conditional branch matches",
      "Asserting that a type is assignable to another type",
      "Extracting keys from an object type",
      "Deferring type evaluation until runtime",
    ],
    correct: 0,
    explanation:
      "`infer R` introduces a type variable R that TypeScript binds to the matched portion of the type (here, the return type of the function). It can only appear in the `extends` clause of a conditional type.",
  },
  {
    id: "advanced-types-017",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `Extract<'a' | 'b' | 'c', 'a' | 'c'>` produce?",
    options: [`"a" | "c"`, `"b"`, `"a" | "b" | "c"`, `never`],
    correct: 0,
    explanation:
      "`Extract<T, U>` keeps only the members of T that are assignable to U. From `'a' | 'b' | 'c'`, it keeps `'a'` and `'c'`.",
  },
  {
    id: "advanced-types-018",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `Exclude<'a' | 'b' | 'c', 'a' | 'c'>` produce?",
    options: [`"b"`, `"a" | "c"`, `"a" | "b" | "c"`, `never`],
    correct: 0,
    explanation:
      "`Exclude<T, U>` removes from T all members assignable to U, leaving `'b'`.",
  },
  {
    id: "advanced-types-019",
    module: "advanced-types",
    difficulty: 1,
    question: "What type does this `infer` usage extract?",
    code: `type ElementType<T> = T extends (infer E)[] ? E : never;
type R = ElementType<string[]>;`,
    options: ["string", "string[]", "never", "unknown"],
    correct: 0,
    explanation:
      "`T extends (infer E)[]` matches an array type and binds `E` to the element type. For `string[]`, `E` is `string`.",
  },
  {
    id: "advanced-types-020",
    module: "advanced-types",
    difficulty: 1,
    question: "What is a branded type (also called a nominal type)?",
    code: `type UserId = string & { readonly _brand: 'UserId' };`,
    options: [
      "A type that adds a phantom property to prevent accidental structural compatibility with other types",
      "A type that is branded as deprecated",
      "A string type with a runtime validator attached",
      "A mapped type that adds a prefix to every property key",
    ],
    correct: 0,
    explanation:
      "Branded types use intersection with a unique phantom property to create nominally distinct types even when the underlying structure is identical. TypeScript's type system is structural, so branding is needed to prevent accidental interchangeability.",
  },
  {
    id: "advanced-types-021",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `Parameters<typeof fn>` produce for the following function?",
    code: `function fn(x: number, y: string): boolean { return true; }
type P = Parameters<typeof fn>;`,
    options: [
      "[x: number, y: string]",
      "number | string",
      "{ x: number; y: string }",
      "boolean",
    ],
    correct: 0,
    explanation:
      "`Parameters<T>` extracts the parameter types of a function type as a tuple. For `fn`, the result is `[number, string]` (displayed with labels as `[x: number, y: string]`).",
  },
  {
    id: "advanced-types-022",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `ReturnType<typeof fn>` produce?",
    code: `function fn(): { id: number; name: string } { return { id: 1, name: 'a' }; }
type R = ReturnType<typeof fn>;`,
    options: [
      "{ id: number; name: string }",
      "typeof fn",
      "void",
      "unknown",
    ],
    correct: 0,
    explanation:
      "`ReturnType<T>` uses `infer` internally to extract the return type of T. For `fn`, it produces `{ id: number; name: string }`.",
  },
  {
    id: "advanced-types-023",
    module: "advanced-types",
    difficulty: 1,
    question: "How do you prevent a conditional type from distributing over unions?",
    code: `// Distributive (default):
type D<T> = T extends string ? 'yes' : 'no';
// Non-distributive:
type ND<T> = [T] extends [string] ? 'yes' : 'no';`,
    options: [
      "Wrap both sides of `extends` in a single-element tuple: `[T] extends [string]`",
      "Use `readonly T extends string`",
      "Apply `NoInfer<T>` to the left-hand side",
      "Distribution cannot be prevented",
    ],
    correct: 0,
    explanation:
      "Distribution only triggers when the checked type is a naked type parameter. Wrapping it in a tuple (`[T] extends [string]`) breaks the naked-type-parameter condition and prevents distribution.",
  },
  {
    id: "advanced-types-024",
    module: "advanced-types",
    difficulty: 1,
    question: "What is the `as` clause used for in a mapped type?",
    code: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};`,
    options: [
      "Remapping (renaming) the keys of the mapped type using a template literal or other type expression",
      "Casting the value type of each property",
      "Filtering out keys whose value type is never",
      "Making all mapped properties optional",
    ],
    correct: 0,
    explanation:
      "The `as` clause in a mapped type, introduced in TypeScript 4.1, allows key remapping. Here every key `K` is remapped to `` `get${Capitalize<string & K>}` ``, producing getter method names.",
  },
  {
    id: "advanced-types-025",
    module: "advanced-types",
    difficulty: 1,
    question: "You can filter out keys in a mapped type by remapping them to `never`. What is the result here?",
    code: `type OnlyStrings<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};
type R = OnlyStrings<{ a: string; b: number; c: string }>;`,
    options: [
      "{ a: string; c: string }",
      "{ a: string; b: number; c: string }",
      "{ b: number }",
      "never",
    ],
    correct: 0,
    explanation:
      "When a key is remapped to `never` in a mapped type, that key is dropped from the result. Only `a` and `c` have `string` values, so `b` is filtered out.",
  },
  {
    id: "advanced-types-026",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `ConstructorParameters<typeof Date>` produce?",
    options: [
      "The tuple of parameter types accepted by the Date constructor",
      "The return type of the Date constructor",
      "The instance type of Date",
      "never",
    ],
    correct: 0,
    explanation:
      "`ConstructorParameters<T>` extracts the constructor parameter types as a tuple, analogous to `Parameters` for regular functions.",
  },
  {
    id: "advanced-types-027",
    module: "advanced-types",
    difficulty: 1,
    question: "What does `InstanceType<typeof MyClass>` produce?",
    code: `class MyClass { value = 42; }
type I = InstanceType<typeof MyClass>;`,
    options: [
      "MyClass (the instance type)",
      "typeof MyClass (the constructor type)",
      "{ value: number }",
      "never",
    ],
    correct: 0,
    explanation:
      "`InstanceType<T>` extracts the instance type of a constructor type. It is equivalent to just writing `MyClass` in this case.",
  },

  // ── Difficulty 2 ──────────────────────────────────────────────────────────

  {
    id: "advanced-types-028",
    module: "advanced-types",
    difficulty: 2,
    question: "What is the type of `Result` after this distributive conditional type?",
    code: `type Flatten<T> = T extends Array<infer U> ? U : T;
type Result = Flatten<string[] | number | boolean[]>;`,
    options: [
      "string | number | boolean",
      "string[] | number | boolean[]",
      "(string | boolean)[] | number",
      "never",
    ],
    correct: 0,
    explanation:
      "Distributing `Flatten` over `string[] | number | boolean[]` gives `string | number | boolean` — arrays are unwrapped to their element types, and the non-array `number` passes through.",
  },
  {
    id: "advanced-types-029",
    module: "advanced-types",
    difficulty: 2,
    question: "What does the `+` and `-` prefix on mapped type modifiers do?",
    code: `type Mutable<T> = {
  -readonly [K in keyof T]-?: T[K];
};`,
    options: [
      "`-readonly` removes the readonly modifier; `-?` removes the optional modifier",
      "`-readonly` makes properties write-only; `-?` makes them required",
      "`+readonly` adds readonly; `+?` makes optional — the minus prefix inverts",
      "The prefixes have no effect; they are decorative",
    ],
    correct: 0,
    explanation:
      "In mapped types, `+` adds a modifier (default when no prefix is used) and `-` removes it. `-readonly` removes `readonly` and `-?` removes the optional (`?`) modifier.",
  },
  {
    id: "advanced-types-030",
    module: "advanced-types",
    difficulty: 2,
    question: "What is `DeepReadonly<T>` an example of?",
    code: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};`,
    options: [
      "A recursive mapped type",
      "A distributive conditional type",
      "A template literal type",
      "An opaque type alias",
    ],
    correct: 0,
    explanation:
      "`DeepReadonly<T>` refers to itself in its own definition, making it a recursive type. It applies `readonly` at every level of nesting.",
  },
  {
    id: "advanced-types-031",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `infer` produce when multiple candidates are in contravariant positions?",
    code: `type Params<T> =
  T extends { a: (x: infer U) => void; b: (x: infer U) => void }
    ? U
    : never;
type R = Params<{ a: (x: string) => void; b: (x: number) => void }>;`,
    options: [
      "string & number",
      "string | number",
      "never",
      "string",
    ],
    correct: 0,
    explanation:
      "When `infer` appears in multiple contravariant positions (function parameters), TypeScript intersects the candidates. `string & number` simplifies to `never` in practice, but the spec-level answer is `string & number`.",
  },
  {
    id: "advanced-types-032",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `infer` produce when multiple candidates are in covariant positions?",
    code: `type Values<T> =
  T extends { a: infer U; b: infer U }
    ? U
    : never;
type R = Values<{ a: string; b: number }>;`,
    options: [
      "string | number",
      "string & number",
      "never",
      "unknown",
    ],
    correct: 0,
    explanation:
      "When `infer` appears in multiple covariant positions, TypeScript unions the candidates. Both `a: string` and `b: number` contribute, giving `string | number`.",
  },
  {
    id: "advanced-types-033",
    module: "advanced-types",
    difficulty: 2,
    question: "What does this template literal type produce?",
    code: `type PropEventSource<T> = {
  on<K extends string & keyof T>(
    event: \`\${K}Changed\`,
    cb: (val: T[K]) => void
  ): void;
};
// When T = { firstName: string }
// What is the allowed value for event?`,
    options: [
      `"firstNameChanged"`,
      `"firstName"`,
      `\`\${string}Changed\``,
      `"Changed"`,
    ],
    correct: 0,
    explanation:
      "Template literal types combine type-level string concatenation. `K` is constrained to `'firstName'`, so `` `${K}Changed` `` resolves to `\"firstNameChanged\"`.",
  },
  {
    id: "advanced-types-034",
    module: "advanced-types",
    difficulty: 2,
    question: "What is the result of this recursive type alias?",
    code: `type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };
// Is this valid TypeScript?`,
    options: [
      "Yes — TypeScript allows recursive type aliases when the recursion is inside a data structure like an array or object",
      "No — type aliases cannot be recursive in TypeScript",
      "Only if declared with `interface` instead of `type`",
      "Only if the base case is `never`",
    ],
    correct: 0,
    explanation:
      "TypeScript supports recursive type aliases as long as the recursion is not immediately circular (it must be deferred through an object property, array, or similar indirection). `JSONValue[]` and `{ [key: string]: JSONValue }` both defer the recursion.",
  },
  {
    id: "advanced-types-035",
    module: "advanced-types",
    difficulty: 2,
    question: "What is an opaque type and how does it differ from a branded type?",
    options: [
      "An opaque type hides its internal representation entirely, while a branded type is a structural trick using intersection; both aim for nominal typing but opaque types are a language feature (not yet native in TS, simulated with modules)",
      "An opaque type is a union type; a branded type is an intersection type",
      "They are the same concept with different names",
      "An opaque type uses `declare` while a branded type uses `type`",
    ],
    correct: 0,
    explanation:
      "True opaque types (as in OCaml or Haskell) hide the underlying representation. TypeScript lacks native opaque types, but they are simulated using module-private constructors and exported branded type aliases. The difference is conceptual: branded types are a structural hack; opaque types are a full abstraction barrier.",
  },
  {
    id: "advanced-types-036",
    module: "advanced-types",
    difficulty: 2,
    question: "What does the following conditional type evaluate to when T = never?",
    code: `type IsNever<T> = T extends never ? true : false;
type R = IsNever<never>;`,
    options: [
      "never",
      "true",
      "false",
      "boolean",
    ],
    correct: 0,
    explanation:
      "Due to distribution, when T is `never`, distributing over an empty union produces `never` — not `true`. `never extends never` short-circuits to `never` because there are no union members to distribute over.",
  },
  {
    id: "advanced-types-037",
    module: "advanced-types",
    difficulty: 2,
    question: "How can you correctly check whether T is `never`?",
    code: `type IsNever<T> = [T] extends [never] ? true : false;`,
    options: [
      "Wrap both sides in a tuple to prevent distribution: `[T] extends [never]`",
      "Use `T extends never` directly",
      "Use `T & never`",
      "Use `keyof T extends never`",
    ],
    correct: 0,
    explanation:
      "By wrapping `T` in a tuple, we prevent distribution over an empty union. `[never] extends [never]` evaluates to `true` correctly.",
  },
  {
    id: "advanced-types-038",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `Awaited<Promise<string>>` produce?",
    options: ["string", "Promise<string>", "string | PromiseLike<string>", "unknown"],
    correct: 0,
    explanation:
      "`Awaited<T>` recursively unwraps Promise-like types. `Awaited<Promise<string>>` is `string`.",
  },
  {
    id: "advanced-types-039",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `Awaited<Promise<Promise<number>>>` evaluate to?",
    options: ["number", "Promise<number>", "Promise<Promise<number>>", "unknown"],
    correct: 0,
    explanation:
      "`Awaited` is recursive; it keeps unwrapping until it reaches a non-thenable. `Promise<Promise<number>>` unwraps to `Promise<number>`, then to `number`.",
  },
  {
    id: "advanced-types-040",
    module: "advanced-types",
    difficulty: 2,
    question: "What is key remapping with `as` useful for when the remapped key is `never`?",
    code: `type NonFunctionKeys<T> = {
  [K in keyof T as T[K] extends Function ? never : K]: T[K];
};`,
    options: [
      "Filtering out keys whose value type is a function, effectively removing them from the resulting type",
      "Making function-valued keys optional",
      "Widening function-valued keys to `unknown`",
      "Causing a compile error on function-valued properties",
    ],
    correct: 0,
    explanation:
      "When a key remaps to `never`, it is omitted from the resulting mapped type. This pattern is commonly used to filter object types by their value types.",
  },
  {
    id: "advanced-types-041",
    module: "advanced-types",
    difficulty: 2,
    question: "What is the result of applying `Capitalize` to a union of string literals?",
    code: `type R = Capitalize<'foo' | 'bar' | 'baz'>;`,
    options: [
      `"Foo" | "Bar" | "Baz"`,
      `"FOO" | "BAR" | "BAZ"`,
      `"foo" | "bar" | "baz"`,
      `string`,
    ],
    correct: 0,
    explanation:
      "Intrinsic string manipulation types distribute over unions of string literals. Each member is capitalized independently.",
  },
  {
    id: "advanced-types-042",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `infer` capture in this pattern matching on a tuple?",
    code: `type Head<T extends unknown[]> = T extends [infer H, ...unknown[]] ? H : never;
type R = Head<[string, number, boolean]>;`,
    options: ["string", "number", "boolean", "[string, number, boolean]"],
    correct: 0,
    explanation:
      "`[infer H, ...unknown[]]` matches the first element of a tuple and binds it to `H`. For `[string, number, boolean]`, `H` is `string`.",
  },
  {
    id: "advanced-types-043",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `infer` capture in this tail extraction?",
    code: `type Tail<T extends unknown[]> = T extends [unknown, ...infer Rest] ? Rest : never;
type R = Tail<[string, number, boolean]>;`,
    options: [
      "[number, boolean]",
      "[string, number]",
      "[string, number, boolean]",
      "never",
    ],
    correct: 0,
    explanation:
      "`[unknown, ...infer Rest]` discards the first element and binds the rest to `Rest`. For `[string, number, boolean]`, `Rest` is `[number, boolean]`.",
  },
  {
    id: "advanced-types-044",
    module: "advanced-types",
    difficulty: 2,
    question: "What does this template literal type over a union produce?",
    code: `type Direction = 'top' | 'right' | 'bottom' | 'left';
type CSSProperty = \`margin-\${Direction}\`;`,
    options: [
      `"margin-top" | "margin-right" | "margin-bottom" | "margin-left"`,
      `\`margin-\${string}\``,
      `string`,
      `never`,
    ],
    correct: 0,
    explanation:
      "Template literal types distribute over unions. Each member of `Direction` is concatenated with `\"margin-\"`, producing a union of four string literals.",
  },
  {
    id: "advanced-types-045",
    module: "advanced-types",
    difficulty: 2,
    question: "What is the purpose of `NoInfer<T>` (introduced in TypeScript 5.4)?",
    code: `function createStore<T>(initial: T, fallback: NoInfer<T>): T {
  return initial ?? fallback;
}`,
    options: [
      "Prevents TypeScript from using the marked argument to infer the type parameter, so T is inferred from other arguments only",
      "Removes the ability to infer T entirely, requiring an explicit type argument",
      "Makes T a non-inferrable `unknown` type",
      "Wraps T in a non-distributable tuple",
    ],
    correct: 0,
    explanation:
      "`NoInfer<T>` is a special utility type that tells TypeScript not to consider the wrapped argument when inferring T. This is useful when you want only certain call-site arguments to drive inference.",
  },
  {
    id: "advanced-types-046",
    module: "advanced-types",
    difficulty: 2,
    question: "What type does `T[number]` produce when T is a tuple?",
    code: `type Tuple = [string, number, boolean];
type R = Tuple[number];`,
    options: [
      "string | number | boolean",
      "[string, number, boolean]",
      "string",
      "unknown",
    ],
    correct: 0,
    explanation:
      "Indexing a tuple with `number` produces the union of all its element types. For `[string, number, boolean]`, that is `string | number | boolean`.",
  },
  {
    id: "advanced-types-047",
    module: "advanced-types",
    difficulty: 2,
    question: "What does the following type evaluate to?",
    code: `type Str<T> = T extends { toString(): infer R } ? R : never;
type R = Str<number>;`,
    options: ["string", "number", "never", "unknown"],
    correct: 0,
    explanation:
      "All numbers have a `toString()` method returning `string`. The conditional matches and `R` is inferred as `string`.",
  },
  {
    id: "advanced-types-048",
    module: "advanced-types",
    difficulty: 2,
    question: "When does a conditional type defer evaluation instead of resolving immediately?",
    options: [
      "When the checked type is a free (unresolved) type parameter",
      "When the condition uses `extends never`",
      "When the type is used inside a function body",
      "Conditional types always resolve immediately",
    ],
    correct: 0,
    explanation:
      "TypeScript defers evaluation of conditional types when the checked type is a free type parameter (one that has not yet been substituted). This is what enables deferred distributive behavior inside generic functions.",
  },
  {
    id: "advanced-types-049",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `string & number` evaluate to?",
    options: ["never", "string | number", "unknown", "any"],
    correct: 0,
    explanation:
      "A value cannot be both `string` and `number` simultaneously. The intersection of two incompatible primitive types is `never`.",
  },
  {
    id: "advanced-types-050",
    module: "advanced-types",
    difficulty: 2,
    question: "What is the difference between `type` aliases and `interface` for recursive definitions?",
    options: [
      "Both support recursion, but type aliases require the recursion to be deferred through a property; interfaces can be directly recursive more freely",
      "Only interfaces support recursive definitions",
      "Only type aliases support recursive definitions",
      "There is no difference; they behave identically in all recursive scenarios",
    ],
    correct: 0,
    explanation:
      "Interfaces can be directly recursive (`interface Node { children: Node[] }`) without restriction. Type aliases also support recursion but historically required deferred recursion (e.g. inside an object or array). Modern TypeScript has relaxed this for type aliases as well.",
  },
  {
    id: "advanced-types-051",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `Uppercase` applied to `string` (not a literal) produce?",
    code: `type R = Uppercase<string>;`,
    options: ["string", `Uppercase<string>`, "never", "unknown"],
    correct: 0,
    explanation:
      "When `Uppercase` is applied to the widened `string` type (not a specific literal), the result is simply `string`, because there is no specific casing information to preserve.",
  },
  {
    id: "advanced-types-052",
    module: "advanced-types",
    difficulty: 2,
    question: "What does this recursive `Length` type compute?",
    code: `type Length<T extends unknown[], Acc extends unknown[] = []> =
  T extends [unknown, ...infer Rest]
    ? Length<Rest, [...Acc, unknown]>
    : Acc['length'];
type R = Length<[1, 2, 3]>;`,
    options: ["3", "never", "number", "unknown[]"],
    correct: 0,
    explanation:
      "This is a recursive type-level counter. Each step pops one element from T and pushes one element into Acc. When T is empty, `Acc['length']` is the numeric literal `3`.",
  },
  {
    id: "advanced-types-053",
    module: "advanced-types",
    difficulty: 2,
    question: "What is the `satisfies` operator used for?",
    code: `const palette = {
  red: [255, 0, 0],
  green: '#00ff00',
} satisfies Record<string, string | number[]>;`,
    options: [
      "Validates that a value conforms to a type without widening the inferred type of the expression",
      "Narrows the type of a variable to the specified type",
      "Asserts that a type is a subtype of another at runtime",
      "Works like `as` but throws if the assertion is wrong",
    ],
    correct: 0,
    explanation:
      "`satisfies` checks that the value matches the type but preserves the more specific inferred type. Unlike a type annotation, it doesn't widen; unlike `as`, it actually validates.",
  },
  {
    id: "advanced-types-054",
    module: "advanced-types",
    difficulty: 2,
    question: "What does `infer` in a string template literal conditional extract?",
    code: `type RemovePrefix<S extends string, P extends string> =
  S extends \`\${P}\${infer Rest}\` ? Rest : S;
type R = RemovePrefix<'prefixValue', 'prefix'>;`,
    options: ["'Value'", "'prefix'", "'prefixValue'", "never"],
    correct: 0,
    explanation:
      "Template literal types support `infer` to extract substrings. The pattern `` `${P}${infer Rest}` `` with `P = 'prefix'` matches `'prefixValue'` and binds `Rest` to `'Value'`.",
  },

  // ── Difficulty 3 ──────────────────────────────────────────────────────────

  {
    id: "advanced-types-055",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this type-level `Add` function compute, and what technique does it use?",
    code: `type BuildTuple<N extends number, T extends unknown[] = []> =
  T['length'] extends N ? T : BuildTuple<N, [...T, unknown]>;

type Add<A extends number, B extends number> =
  [...BuildTuple<A>, ...BuildTuple<B>]['length'];

type R = Add<3, 4>;`,
    options: [
      "7 — it uses tuple length as a natural number representation to perform addition",
      "34 — it concatenates the numeric literals as strings",
      "never — recursive types cannot produce numeric literals",
      "number — length is always widened to number",
    ],
    correct: 0,
    explanation:
      "This is type-level arithmetic using tuples. `BuildTuple<N>` constructs a tuple of length N. Spreading both tuples and taking `['length']` yields the sum as a numeric literal type.",
  },
  {
    id: "advanced-types-056",
    module: "advanced-types",
    difficulty: 3,
    question: "What error does TypeScript produce when this branded type is violated?",
    code: `declare const _brand: unique symbol;
type Brand<T, B> = T & { readonly [_brand]: B };
type Meters = Brand<number, 'Meters'>;
type Seconds = Brand<number, 'Seconds'>;

declare const m: Meters;
const s: Seconds = m; // ?`,
    options: [
      "Type error — Meters is not assignable to Seconds because their brand symbols differ",
      "No error — both are just numbers at the type level",
      "Runtime error only",
      "Type error — `unique symbol` cannot be used as a property key in an intersection",
    ],
    correct: 0,
    explanation:
      "Using `unique symbol` for the brand property creates a truly unique type-level identifier. Because `_brand` is unique, `Meters` and `Seconds` have structurally incompatible brand properties, so assignment fails.",
  },
  {
    id: "advanced-types-057",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this `UnionToIntersection` type do?",
    code: `type UnionToIntersection<U> =
  (U extends unknown ? (x: U) => void : never) extends (x: infer I) => void
    ? I
    : never;
type R = UnionToIntersection<{ a: 1 } | { b: 2 }>;`,
    options: [
      "{ a: 1 } & { b: 2 } — it converts a union to an intersection by exploiting contravariant function parameter inference",
      "{ a: 1 } | { b: 2 } — it is a no-op",
      "never — intersecting object types always produces never",
      "{ a: 1; b: 2 } | never",
    ],
    correct: 0,
    explanation:
      "The technique distributes the union into a union of function types, then uses `infer` in a contravariant parameter position. Since multiple candidates in a contravariant position are intersected, the result is `{ a: 1 } & { b: 2 }`.",
  },
  {
    id: "advanced-types-058",
    module: "advanced-types",
    difficulty: 3,
    question: "What does `NoInfer<T>` produce when given a type argument directly (not in a generic function)?",
    code: `type R = NoInfer<string>;`,
    options: [
      "string — NoInfer<T> is transparent outside of inference contexts; it resolves to T",
      "never",
      "unknown",
      "A compile error — NoInfer can only be used as a parameter type",
    ],
    correct: 0,
    explanation:
      "`NoInfer<T>` is only meaningful during type inference; it does not alter the type itself. `NoInfer<string>` is just `string`.",
  },
  {
    id: "advanced-types-059",
    module: "advanced-types",
    difficulty: 3,
    question: "What is the result of this deeply recursive `Flatten` on a nested array?",
    code: `type DeepFlatten<T> =
  T extends ReadonlyArray<infer U>
    ? DeepFlatten<U>
    : T;
type R = DeepFlatten<[[1, [2]], [3]]>;`,
    options: [
      "1 | 2 | 3",
      "[1, 2, 3]",
      "number",
      "never",
    ],
    correct: 0,
    explanation:
      "`DeepFlatten` recursively unwraps arrays until it reaches a non-array type. The nested tuple `[[1, [2]], [3]]` ultimately resolves to the union of numeric literal types `1 | 2 | 3`.",
  },
  {
    id: "advanced-types-060",
    module: "advanced-types",
    difficulty: 3,
    question: "Why does this function produce a type error?",
    code: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const result = getProperty({ a: 1, b: 'hello' }, 'c'); // error?`,
    options: [
      "Yes — 'c' is not assignable to keyof { a: number; b: string }, which is 'a' | 'b'",
      "No — TypeScript widens the key to string",
      "Yes — T[K] is not a valid indexed access when K is a string literal",
      "No — the object is widened to Record<string, unknown>",
    ],
    correct: 0,
    explanation:
      "`K extends keyof T` constrains the key to the known keys of the object. `'c'` is not in `'a' | 'b'`, so TypeScript reports a type error.",
  },
  {
    id: "advanced-types-061",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this `Split` type produce?",
    code: `type Split<S extends string, D extends string> =
  S extends \`\${infer Head}\${D}\${infer Tail}\`
    ? [Head, ...Split<Tail, D>]
    : [S];
type R = Split<'a,b,c', ','>;`,
    options: [
      `["a", "b", "c"]`,
      `["a", "b,c"]`,
      `["a,b,c"]`,
      `string[]`,
    ],
    correct: 0,
    explanation:
      "`Split` recursively finds the delimiter in the string and collects substrings into a tuple. `Split<'a,b,c', ','>` produces `[\"a\", \"b\", \"c\"]`.",
  },
  {
    id: "advanced-types-062",
    module: "advanced-types",
    difficulty: 3,
    question: "What TypeScript feature prevents this from being an infinite type?",
    code: `type Trim<S extends string> =
  S extends \` \${infer R}\` | \`\${infer R} \`
    ? Trim<R>
    : S;`,
    options: [
      "TypeScript's built-in recursion depth limit (around 100 levels) stops evaluation, and the type terminates naturally when no leading/trailing space is found",
      "Template literal `infer` never recurses",
      "Union distribution prevents recursion",
      "TypeScript eagerly evaluates all branches and caches results",
    ],
    correct: 0,
    explanation:
      "TypeScript enforces a recursion depth limit on conditional types. `Trim` naturally terminates when no leading/trailing space remains. If a string had more spaces than the limit, TypeScript would stop and return `string`.",
  },
  {
    id: "advanced-types-063",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this `Permutation` type produce?",
    code: `type Permutation<T, K = T> =
  [T] extends [never]
    ? []
    : K extends K
      ? [K, ...Permutation<Exclude<T, K>>]
      : never;
type R = Permutation<'a' | 'b'>;`,
    options: [
      `["a", "b"] | ["b", "a"]`,
      `["a", "b"]`,
      `["a"] | ["b"]`,
      `never`,
    ],
    correct: 0,
    explanation:
      "This type generates all permutations. `K extends K` is a distributive trigger. For each choice of `K`, the rest of the permutation is `Permutation<Exclude<T, K>>`. With two elements, the result is `[\"a\", \"b\"] | [\"b\", \"a\"]`.",
  },
  {
    id: "advanced-types-064",
    module: "advanced-types",
    difficulty: 3,
    question: "What is the result of this `ZipTuples` type?",
    code: `type ZipTuples<A extends unknown[], B extends unknown[]> =
  A extends [infer AH, ...infer AT]
    ? B extends [infer BH, ...infer BT]
      ? [[AH, BH], ...ZipTuples<AT, BT>]
      : []
    : [];
type R = ZipTuples<[1, 2], ['a', 'b']>;`,
    options: [
      "[[1, 'a'], [2, 'b']]",
      "[[1, 2], ['a', 'b']]",
      "[1, 'a', 2, 'b']",
      "never",
    ],
    correct: 0,
    explanation:
      "`ZipTuples` pairs up elements from both tuples at the same index. The result for `[1, 2]` and `['a', 'b']` is `[[1, 'a'], [2, 'b']]`.",
  },
  {
    id: "advanced-types-065",
    module: "advanced-types",
    difficulty: 3,
    question: "What happens when you use `infer` inside a template literal type to extract a numeric string?",
    code: `type ToNumber<S extends string> =
  S extends \`\${infer N extends number}\` ? N : never;
type R = ToNumber<'42'>;`,
    options: [
      "42 (the numeric literal type)",
      "'42' (the string literal type)",
      "number",
      "never",
    ],
    correct: 0,
    explanation:
      "TypeScript 4.8 added the ability to constrain `infer` type variables with `extends`. `` `${infer N extends number}` `` matches a string that is a valid number and infers `N` as the corresponding numeric literal. `ToNumber<'42'>` is `42`.",
  },
  {
    id: "advanced-types-066",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this path-extraction type produce?",
    code: `type PathKeys<T, K extends keyof T = keyof T> =
  K extends string
    ? T[K] extends Record<string, unknown>
      ? K | \`\${K}.\${PathKeys<T[K]>}\`
      : K
    : never;

type Obj = { a: { b: { c: number } }; d: string };
type R = PathKeys<Obj>;`,
    options: [
      `"a" | "a.b" | "a.b.c" | "d"`,
      `"a" | "d"`,
      `"a.b.c" | "d"`,
      `string`,
    ],
    correct: 0,
    explanation:
      "The type recursively builds dot-notated path strings. For `Obj`, the paths are `\"a\"`, `\"a.b\"`, `\"a.b.c\"`, and `\"d\"`.",
  },
  {
    id: "advanced-types-067",
    module: "advanced-types",
    difficulty: 3,
    question: "What does the following `Memoize`-style type alias demonstrate?",
    code: `type Fib<N extends number, Acc extends number[] = [0, 1]> =
  Acc['length'] extends N
    ? Acc[0]
    : Fib<N, [Acc[1], ...Acc]>;`,
    options: [
      "An attempt at type-level Fibonacci using tuple accumulation, but it is incorrect because it doesn't actually sum elements",
      "A correct type-level Fibonacci using tail recursion",
      "A compile error because recursive generics cannot use spread",
      "A type that always returns 0",
    ],
    correct: 0,
    explanation:
      "The pattern tries to compute Fibonacci at the type level but is structurally incorrect — it shifts elements into the accumulator rather than adding them. True type-level Fibonacci requires tuple-length arithmetic for addition. This question tests recognizing the pattern's flaw.",
  },
  {
    id: "advanced-types-068",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this `TupleToObject` type produce?",
    code: `type TupleToObject<T extends readonly PropertyKey[]> = {
  [K in T[number]]: K;
};
type R = TupleToObject<['foo', 'bar', 'baz']>;`,
    options: [
      "{ foo: 'foo'; bar: 'bar'; baz: 'baz' }",
      "{ foo: string; bar: string; baz: string }",
      "{ 0: 'foo'; 1: 'bar'; 2: 'baz' }",
      "never",
    ],
    correct: 0,
    explanation:
      "`T[number]` produces the union `'foo' | 'bar' | 'baz'`. The mapped type iterates over that union and uses the key itself as the value, producing `{ foo: 'foo'; bar: 'bar'; baz: 'baz' }`.",
  },
  {
    id: "advanced-types-069",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this `StringToUnion` type produce?",
    code: `type StringToUnion<S extends string> =
  S extends \`\${infer C}\${infer Rest}\`
    ? C | StringToUnion<Rest>
    : never;
type R = StringToUnion<'abc'>;`,
    options: [
      `"a" | "b" | "c"`,
      `"abc"`,
      `string`,
      `never`,
    ],
    correct: 0,
    explanation:
      "By recursively splitting off one character at a time and unioning results, `StringToUnion<'abc'>` produces the union of individual character literals: `\"a\" | \"b\" | \"c\"`.",
  },
  {
    id: "advanced-types-070",
    module: "advanced-types",
    difficulty: 3,
    question: "What TypeScript error occurs here and why?",
    code: `type Circular = Circular extends string ? true : false;`,
    options: [
      "Type alias 'Circular' circularly references itself — immediate self-reference in a type alias is not allowed",
      "No error — conditional types allow direct self-reference",
      "The error is a runtime stack overflow, not a compile error",
      "The type resolves to never",
    ],
    correct: 0,
    explanation:
      "TypeScript forbids a type alias from directly referencing itself in its own definition unless the recursion is deferred through an object, array, or other indirection. A top-level self-reference like this is a compile error.",
  },
  {
    id: "advanced-types-071",
    module: "advanced-types",
    difficulty: 3,
    question: "What is the role of `unique symbol` in creating truly nominal branded types?",
    code: `declare const BrandA: unique symbol;
declare const BrandB: unique symbol;
type A = number & { [BrandA]: void };
type B = number & { [BrandB]: void };`,
    options: [
      "Each `unique symbol` declaration is a distinct type, so the brand properties of A and B are structurally incompatible even though both are symbols",
      "`unique symbol` is the same as `symbol` at the type level; it provides no additional uniqueness",
      "`unique symbol` prevents the brand property from being read at runtime",
      "`unique symbol` makes the type recursive",
    ],
    correct: 0,
    explanation:
      "Each `unique symbol` is a singleton type distinct from all other symbols. Using it as a computed property key means the brands are structurally incompatible — no two `unique symbol` types are assignable to each other.",
  },
  {
    id: "advanced-types-072",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this type-level `Reverse` produce?",
    code: `type Reverse<T extends unknown[]> =
  T extends [...infer Init, infer Last]
    ? [Last, ...Reverse<Init>]
    : [];
type R = Reverse<[1, 2, 3]>;`,
    options: [
      "[3, 2, 1]",
      "[1, 2, 3]",
      "never",
      "[3, [2, [1]]]",
    ],
    correct: 0,
    explanation:
      "`[...infer Init, infer Last]` splits off the last element. Reversing `[1, 2, 3]` puts `3` first, then recursively reverses `[1, 2]`, producing `[3, 2, 1]`.",
  },
  {
    id: "advanced-types-073",
    module: "advanced-types",
    difficulty: 3,
    question: "What is the result of applying `UnionToTuple` using the `UnionToIntersection` trick?",
    code: `type UnionToIntersection<U> =
  (U extends unknown ? (x: U) => void : never) extends (x: infer I) => void ? I : never;

type LastOf<T> =
  UnionToIntersection<T extends unknown ? () => T : never> extends () => infer R ? R : never;

type UnionToTuple<T, L = LastOf<T>> =
  [T] extends [never] ? [] : [...UnionToTuple<Exclude<T, L>>, L];

type R = UnionToTuple<'a' | 'b' | 'c'>;`,
    options: [
      `["a", "b", "c"] (though the exact order depends on TypeScript's internal union ordering)`,
      `["c", "b", "a"]`,
      `never`,
      `string[]`,
    ],
    correct: 0,
    explanation:
      "`UnionToTuple` converts a union to a tuple by repeatedly extracting the 'last' member (determined by overload resolution order) and prepending it. The result contains all members, though order follows TypeScript internals.",
  },
  {
    id: "advanced-types-074",
    module: "advanced-types",
    difficulty: 3,
    question: "What does `infer` with `extends` constraint produce here?",
    code: `type OnlyBooleans<T extends unknown[]> =
  T extends [infer H extends boolean, ...infer T]
    ? [H, ...OnlyBooleans<T>]
    : [];
type R = OnlyBooleans<[true, 'hello', false, 42]>;`,
    options: [
      "[true, false]",
      "[true, 'hello', false, 42]",
      "never",
      "[boolean, boolean]",
    ],
    correct: 0,
    explanation:
      "`infer H extends boolean` only matches when the head element is assignable to `boolean`. Non-matching elements fall through to the `[]` base case, so only `true` and `false` are collected.",
  },
  {
    id: "advanced-types-075",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this `Overloads` type extract?",
    code: `type Overloads<T extends (...args: any[]) => any> =
  T extends {
    (...args: infer A1): infer R1;
    (...args: infer A2): infer R2;
  }
    ? [(...args: A1) => R1, (...args: A2) => R2]
    : [T];

declare function f(x: string): number;
declare function f(x: number): string;
type R = Overloads<typeof f>;`,
    options: [
      "A tuple of the last two overload signatures (TypeScript only resolves up to the last few overloads in this pattern)",
      "All overload signatures as a tuple",
      "The merged signature (string | number) => number | string",
      "never",
    ],
    correct: 0,
    explanation:
      "TypeScript's overload resolution in conditional types only sees the last matching overloads. This well-known limitation means `Overloads` reliably extracts at most the last few signatures.",
  },
  {
    id: "advanced-types-076",
    module: "advanced-types",
    difficulty: 3,
    question: "What does the `-?` modifier achieve in this type?",
    code: `type RequiredDeep<T> = {
  [K in keyof T]-?: T[K] extends object ? RequiredDeep<T[K]> : T[K];
};`,
    options: [
      "Removes the optional modifier from every property at every level of nesting",
      "Removes the readonly modifier recursively",
      "Converts optional properties to null instead of undefined",
      "Adds a non-null assertion to every property value",
    ],
    correct: 0,
    explanation:
      "`-?` in a mapped type removes the `?` (optional) modifier. Applied recursively via `RequiredDeep`, it makes all properties required at every nesting level.",
  },
  {
    id: "advanced-types-077",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this type produce and why is it useful?",
    code: `type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};`,
    options: [
      "It produces an equivalent type to T but forces TypeScript's display to expand the type inline rather than showing the alias name, making hover tooltips more readable",
      "It adds an empty object intersection which makes T stricter",
      "It removes all methods from T",
      "It converts T to a plain object type, removing index signatures",
    ],
    correct: 0,
    explanation:
      "`Prettify<T>` is a common utility that uses a mapped type to force TypeScript to eagerly resolve and display the type's properties. The `& {}` is sometimes used for the same eager-resolution effect. The result is structurally identical to T but displays expanded in IDE tooltips.",
  },
  {
    id: "advanced-types-078",
    module: "advanced-types",
    difficulty: 3,
    question: "What is the result of this conditional type with `infer` on a template literal union?",
    code: `type GetterName<T extends string> =
  T extends \`get\${infer P}\` ? Uncapitalize<P> : never;
type R = GetterName<'getName' | 'setAge' | 'getValue'>;`,
    options: [
      `"name" | "value"`,
      `"getName" | "getValue"`,
      `"name" | "setAge" | "value"`,
      `never`,
    ],
    correct: 0,
    explanation:
      "The type distributes over the union. `'getName'` matches `` `get${infer P}` `` giving `Uncapitalize<'Name'>` = `'name'`. `'setAge'` does not match the `get` prefix, so it becomes `never`. `'getValue'` gives `'value'`. Final result: `'name' | 'value'`.",
  },
  {
    id: "advanced-types-079",
    module: "advanced-types",
    difficulty: 3,
    question: "What does the following `IsUnion` type correctly detect?",
    code: `type IsUnion<T, U = T> =
  T extends unknown
    ? [U] extends [T]
      ? false
      : true
    : never;
type R1 = IsUnion<string | number>;
type R2 = IsUnion<string>;`,
    options: [
      "R1 is true and R2 is false — it detects whether T is a union by comparing the distributed T against the original undistributed U",
      "R1 is false and R2 is true",
      "Both are true",
      "Both are false",
    ],
    correct: 0,
    explanation:
      "The outer `T extends unknown` distributes T. Inside, `[U] extends [T]` checks if the full (undistributed) union is assignable to the current (distributed) member. If T is a union, at least one iteration will have a strict subset, so `[U] extends [T]` is false, returning `true`. For a non-union type, `[U] extends [T]` is always `true`, returning `false`.",
  },
  {
    id: "advanced-types-080",
    module: "advanced-types",
    difficulty: 3,
    question: "What does this `OmitNever` type do and what is its result?",
    code: `type OmitNever<T> = {
  [K in keyof T as T[K] extends never ? never : K]: T[K];
};
type R = OmitNever<{ a: string; b: never; c: number }>;`,
    options: [
      "{ a: string; c: number } — it removes all properties whose value type is never",
      "{ a: string; b: never; c: number } — never properties are kept",
      "{ b: never } — it keeps only never properties",
      "never — the whole type collapses",
    ],
    correct: 0,
    explanation:
      "Using key remapping with `as`, any key whose value type is `never` is remapped to `never` and thus dropped. The result retains only `a` and `c`.",
  },
];
