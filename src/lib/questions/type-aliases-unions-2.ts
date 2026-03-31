import { Question } from "@/types";

export const typeAliasesUnionsQuestions2: Question[] = [
  // --- Difficulty 1 (071–093) ---
  {
    id: "type-aliases-unions-071",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which methods can you safely call on a value of type `string | number` without narrowing?",
    code: `type Val = string | number;
function test(v: Val) {
  v.toString();   // (A)
  v.toFixed(2);   // (B)
  v.toUpperCase(); // (C)
}`,
    options: [
      "Only (A) — toString exists on both string and number",
      "Only (B) — toFixed exists on both",
      "Only (C) — toUpperCase exists on both",
      "(A) and (C) — both exist on string and number"
    ],
    correct: 0,
    explanation: "`toString()` exists on both `string` and `number`, so TypeScript allows it without narrowing. `toFixed` is only on `number`, and `toUpperCase` is only on `string`, so accessing either without narrowing is a compiler error."
  },
  {
    id: "type-aliases-unions-072",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the result of intersecting a type with `never`?",
    code: `type A = string & never;`,
    options: [
      "string",
      "never",
      "unknown",
      "Compiler error"
    ],
    correct: 1,
    explanation: "`never` is the bottom type. Intersecting any type `T` with `never` yields `never`, because no value can simultaneously satisfy `T` and `never` (there are no values of type `never`)."
  },
  {
    id: "type-aliases-unions-073",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the type of `result` here?",
    code: `type A = { kind: \"cat\"; meow: () => void };
type B = { kind: \"dog\"; bark: () => void };
type Pet = A | B;

declare const p: Pet;
const result = p.kind;`,
    options: [
      "string",
      "\"cat\" | \"dog\"",
      "\"cat\"",
      "Compiler error"
    ],
    correct: 1,
    explanation: "Both members of the `Pet` union share the `kind` property. TypeScript resolves `p.kind` as the union of each member's `kind` type: `\"cat\" | \"dog\"`."
  },
  {
    id: "type-aliases-unions-074",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is a discriminant property in a tagged union?",
    options: [
      "A property whose type is `never`",
      "A shared property with a unique literal type in each union member",
      "A property that must be declared `readonly`",
      "A property inherited from a base interface"
    ],
    correct: 1,
    explanation: "A discriminant (or tag) is a shared property whose value is a unique literal type for each union member. TypeScript uses it to narrow the union to a single member in type guards and switch statements."
  },
  {
    id: "type-aliases-unions-075",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the type of `x` inside the `case \"b\"` branch?",
    code: `type T = { tag: \"a\"; val: number } | { tag: \"b\"; val: string };
declare const x: T;

switch (x.tag) {
  case "b":
    // x is ???
    break;
}`,
    options: [
      "T",
      "{ tag: \"b\"; val: string }",
      "{ tag: \"a\"; val: number } | { tag: \"b\"; val: string }",
      "string"
    ],
    correct: 1,
    explanation: "Inside `case \"b\"`, TypeScript narrows `x` to the union member where `tag` is `\"b\"`, which is `{ tag: \"b\"; val: string }`."
  },
  {
    id: "type-aliases-unions-076",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What does `never` in the default branch of an exhaustive switch indicate?",
    code: `type Shape = \"circle\" | \"square\";

function area(s: Shape): number {
  switch (s) {
    case "circle": return 1;
    case "square": return 2;
    default:
      const _: never = s;
      throw new Error("unhandled");
  }
}`,
    options: [
      "That the default branch always runs",
      "That TypeScript has narrowed s to never, confirming all cases are handled",
      "That s is undefined in the default branch",
      "A compiler error because never cannot be assigned"
    ],
    correct: 1,
    explanation: "Assigning `s` to a variable typed as `never` in the default branch is an exhaustiveness check. If all union members are handled in earlier cases, `s` is narrowed to `never` and the assignment compiles. If a new member is added to `Shape`, the default branch would cause a type error."
  },
  {
    id: "type-aliases-unions-077",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the union of `string | string`?",
    options: [
      "string[]",
      "string",
      "string | string (kept as-is)",
      "Compiler error: duplicate union members"
    ],
    correct: 1,
    explanation: "TypeScript deduplicates union members. `string | string` is simplified to `string`. Duplicate members in a union are redundant and are collapsed into one."
  },
  {
    id: "type-aliases-unions-078",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Can a type alias reference itself recursively?",
    code: `type Tree = {
  value: number;
  children: Tree[];
};`,
    options: [
      "Yes, recursive type aliases are supported",
      "No, only interfaces can be recursive",
      "No, recursive types always cause a compiler error",
      "Yes, but only with the `infer` keyword"
    ],
    correct: 0,
    explanation: "TypeScript supports recursive type aliases as long as the recursion is not directly circular (i.e., `type A = A` is invalid). Object types like `Tree` can safely reference themselves through a property."
  },
  {
    id: "type-aliases-unions-079",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What does `A & B` mean when `A` and `B` are object types?",
    code: `type A = { x: number };
type B = { y: string };
type C = A & B;`,
    options: [
      "A value that can be either A or B",
      "A value that must have both x and y properties",
      "A value that has only the common properties of A and B",
      "A compiler error because A and B don't overlap"
    ],
    correct: 1,
    explanation: "An intersection type `A & B` requires a value to satisfy both `A` and `B` simultaneously. For object types, this means the value must have all properties from both — here, both `x: number` and `y: string`."
  },
  {
    id: "type-aliases-unions-080",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is printed?",
    code: `type State = \"idle\" | \"loading\" | \"done\";

function label(s: State): string {
  if (s === \"idle\") return \"Idle\";
  if (s === \"loading\") return \"Loading...\";
  return \"Done\";
}

console.log(label(\"loading\"));`,
    options: ["idle", "Loading...", "Done", "Compiler error"],
    correct: 1,
    explanation: "The function returns `\"Loading...\"` when `s === \"loading\"`. TypeScript allows the call because `\"loading\"` is a valid member of the `State` union."
  },
  {
    id: "type-aliases-unions-081",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which of these is an example of a branded type?",
    options: [
      `type UserId = string & { readonly __brand: "UserId" };`,
      `type UserId = string | number;`,
      `type UserId = { id: string };`,
      `type UserId = keyof string;`
    ],
    correct: 0,
    explanation: "A branded (opaque) type uses an intersection with an object containing a phantom property (like `__brand`) to make the type nominally distinct from its base type. This prevents accidental mixing of e.g. `UserId` and `OrderId` even though both are strings."
  },
  {
    id: "type-aliases-unions-082",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What happens when you assign a plain `string` to a branded `UserId` type?",
    code: `type UserId = string & { readonly __brand: "UserId" };
const id: UserId = "abc-123";`,
    options: [
      "It compiles fine",
      "Compiler error: string is not assignable to UserId",
      "Runtime error",
      "The string is automatically branded"
    ],
    correct: 1,
    explanation: "A branded type requires the phantom property `__brand` in addition to being a string. A plain string literal does not have that property, so TypeScript rejects the assignment without an explicit cast."
  },
  {
    id: "type-aliases-unions-083",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the type of `val.length` when `val: string | number[]`?",
    code: `declare const val: string | number[];
const len = val.length;`,
    options: [
      "Compiler error",
      "number",
      "string | number",
      "number | undefined"
    ],
    correct: 1,
    explanation: "Both `string` and `number[]` have a `length` property of type `number`. TypeScript therefore allows the access and infers `len` as `number` without any narrowing needed."
  },
  {
    id: "type-aliases-unions-084",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is `keyof (A & B)` equivalent to?",
    code: `type A = { x: number };
type B = { y: string };
type K = keyof (A & B);`,
    options: [
      "never",
      "\"x\" | \"y\"",
      "\"x\" & \"y\"",
      "keyof A | keyof B"
    ],
    correct: 1,
    explanation: "`keyof (A & B)` equals `keyof A | keyof B`, which simplifies to `\"x\" | \"y\"`. The intersection of the objects means all keys from both are present, so `keyof` yields the union of all keys."
  },
  {
    id: "type-aliases-unions-085",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is `keyof (A | B)` equivalent to?",
    code: `type A = { x: number; z: boolean };
type B = { y: string; z: boolean };
type K = keyof (A | B);`,
    options: [
      "\"x\" | \"y\" | \"z\"",
      "\"z\"",
      "never",
      "\"x\" | \"y\""
    ],
    correct: 1,
    explanation: "`keyof (A | B)` equals `keyof A & keyof B` — only keys that exist on ALL members of the union. Since `\"z\"` is the only key present in both `A` and `B`, the result is `\"z\"`."
  },
  {
    id: "type-aliases-unions-086",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What does TypeScript infer as the return type of this function?",
    code: `function respond(ok: boolean) {
  if (ok) return { status: 200, body: "OK" };
  return { status: 404, body: "Not Found" };
}`,
    options: [
      "{ status: number; body: string }",
      "{ status: 200; body: \"OK\" } | { status: 404; body: \"Not Found\" }",
      "object",
      "{ status: 200 | 404; body: string }"
    ],
    correct: 0,
    explanation: "TypeScript widens the literal types for function return values by default. Each branch returns an object with `status: number` and `body: string`, so the inferred return type is their common widened shape `{ status: number; body: string }`. (With `as const` or explicit literal return types, you'd get a tagged union.)"
  },
  {
    id: "type-aliases-unions-087",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which of these type aliases is NOT legal TypeScript?",
    options: [
      "type Fn = (x: number) => string;",
      "type Pair = [string, number];",
      "type extends = string | number;",
      "type Maybe<T> = T | null;"
    ],
    correct: 2,
    explanation: "`extends` is a reserved keyword in TypeScript and cannot be used as a type alias name. The other options are all valid type alias forms."
  },
  {
    id: "type-aliases-unions-088",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the result of the union `never | string`?",
    options: [
      "never",
      "string",
      "string | never",
      "unknown"
    ],
    correct: 1,
    explanation: "`never` is the identity element for union types. `never | T` simplifies to `T` for any type `T`, because `never` adds no possible values to the union."
  },
  {
    id: "type-aliases-unions-089",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the result of the intersection `unknown & string`?",
    options: [
      "unknown",
      "string",
      "never",
      "Compiler error"
    ],
    correct: 1,
    explanation: "`unknown` is the top type. Intersecting it with any type `T` yields `T`, because the set of values satisfying both `unknown` (all values) and `T` is exactly `T`."
  },
  {
    id: "type-aliases-unions-090",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "A tagged union uses literal types as discriminants. Which property is the discriminant here?",
    code: `type Msg =
  | { type: "ADD"; payload: number }
  | { type: "REMOVE"; id: string }
  | { type: "CLEAR" };`,
    options: ["payload", "id", "type", "Msg"],
    correct: 2,
    explanation: "The `type` property holds a unique string literal value for each union member (`\"ADD\"`, `\"REMOVE\"`, `\"CLEAR\"`), making it the discriminant. TypeScript uses it to narrow the union."
  },
  {
    id: "type-aliases-unions-091",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What does this code output?",
    code: `type AB = \"a\" | \"b\";
const values: AB[] = [\"a\", \"b\", \"a\"];
console.log(values.length);`,
    options: ["2", "3", "Compiler error", "undefined"],
    correct: 1,
    explanation: "`values` is an array of `AB` values. It has three elements, so `values.length` is `3`. All values are valid members of the `AB` union."
  },
  {
    id: "type-aliases-unions-092",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Can a union type include `null` and `undefined`?",
    code: `type Nullable = string | null | undefined;`,
    options: [
      "Yes, null and undefined are valid union members",
      "No, null and undefined can only be used with the ? modifier",
      "No, they require strictNullChecks to be disabled",
      "Yes, but only undefined — null is not a type"
    ],
    correct: 0,
    explanation: "With `strictNullChecks` enabled (the default in strict mode), `null` and `undefined` are distinct types and can be included in a union. `string | null | undefined` explicitly allows all three values."
  },
  {
    id: "type-aliases-unions-093",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the widened type of the string literal `\"hello\"`?",
    options: [
      "\"hello\"",
      "string",
      "string | undefined",
      "readonly \"hello\""
    ],
    correct: 1,
    explanation: "When TypeScript widens a string literal type (e.g. when assigned to a `let` variable), it becomes `string`. The literal type `\"hello\"` is only preserved when the variable is declared with `const` or explicitly annotated."
  },

  // --- Difficulty 2 (094–116) ---
  {
    id: "type-aliases-unions-094",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the result of distributing a conditional type over a union?",
    code: `type IsString<T> = T extends string ? "yes" : "no";
type Result = IsString<string | number>;`,
    options: [
      "\"yes\"",
      "\"no\"",
      "\"yes\" | \"no\"",
      "boolean"
    ],
    correct: 2,
    explanation: "When a generic conditional type is applied to a union, TypeScript distributes it over each member. `IsString<string | number>` becomes `IsString<string> | IsString<number>` = `\"yes\" | \"no\"`."
  },
  {
    id: "type-aliases-unions-095",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "How do you prevent a conditional type from distributing over a union?",
    code: `type IsString<T> = T extends string ? "yes" : "no";
// How to make IsString<string | number> return "no" instead of "yes" | "no"?`,
    options: [
      "Wrap T in a tuple: [T] extends [string] ? \"yes\" : \"no\"",
      "Use `never extends T ? ...`",
      "Add `readonly` to T",
      "Use `T & {} extends string ? ...`"
    ],
    correct: 0,
    explanation: "Wrapping both sides in a tuple `[T] extends [string]` prevents distribution. Now `[string | number] extends [string]` is `false`, so the result is `\"no\"` rather than distributing over each union member."
  },
  {
    id: "type-aliases-unions-096",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does this utility type produce?",
    code: `type ToUnion<T extends readonly unknown[]> =
  T[number];

type R = ToUnion<[\"a\", \"b\", \"c\"]>;`,
    options: [
      "string",
      "\"a\" | \"b\" | \"c\"",
      "[\"a\", \"b\", \"c\"]",
      "number"
    ],
    correct: 1,
    explanation: "Indexing a tuple type with `number` yields a union of all element types. For `[\"a\", \"b\", \"c\"]`, `T[number]` produces `\"a\" | \"b\" | \"c\"`."
  },
  {
    id: "type-aliases-unions-097",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the type of `handler` after narrowing in the `\"click\"` case?",
    code: `type Events =
  | { type: "click"; x: number; y: number }
  | { type: "keydown"; key: string }
  | { type: "resize"; width: number; height: number };

declare const e: Events;

if (e.type === "click") {
  const handler = e;
}`,
    options: [
      "Events",
      "{ type: \"click\"; x: number; y: number }",
      "{ x: number; y: number }",
      "{ type: string; x: number; y: number }"
    ],
    correct: 1,
    explanation: "After `e.type === \"click\"`, TypeScript narrows `e` to the sole union member with `type: \"click\"`, giving the full shape `{ type: \"click\"; x: number; y: number }`."
  },
  {
    id: "type-aliases-unions-098",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "Which template literal type correctly generates the union `\"get\" | \"post\" | \"put\" | \"delete\"`?",
    code: `type Method = ???;`,
    options: [
      "`type Method = \"get\" | \"post\" | \"put\" | \"delete\";`",
      "`type Method = `${'get' | 'post' | 'put' | 'delete'}`;`",
      "`type Method = template(\"get\", \"post\", \"put\", \"delete\");`",
      "Both A and B produce the same result"
    ],
    correct: 3,
    explanation: "Both options produce the union `\"get\" | \"post\" | \"put\" | \"delete\"`. A template literal type that wraps a union in a template literal expands each member, so `` `${'get' | 'post'}` `` produces `\"get\" | \"post\"`. When there is no prefix or suffix, it equals the explicit union."
  },
  {
    id: "type-aliases-unions-099",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What union does this template literal type expand to?",
    code: `type Axis = "x" | "y";
type Prop = \`on\${Capitalize<Axis>}Change\`;`,
    options: [
      "\"onxChange\" | \"onyChange\"",
      "\"onXChange\" | \"onYChange\"",
      "\"onChange\"",
      "string"
    ],
    correct: 1,
    explanation: "`Capitalize<\"x\">` is `\"X\"` and `Capitalize<\"y\">` is `\"Y\"`. The template literal then combines them: `\"onXChange\" | \"onYChange\"`."
  },
  {
    id: "type-aliases-unions-100",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does this union-to-intersection conversion produce?",
    code: `type UnionToIntersection<U> =
  (U extends any ? (x: U) => void : never) extends
  (x: infer I) => void ? I : never;

type R = UnionToIntersection<{ a: 1 } | { b: 2 }>;`,
    options: [
      "{ a: 1 } | { b: 2 }",
      "{ a: 1 } & { b: 2 }",
      "never",
      "{ a: 1; b: 2 }"
    ],
    correct: 1,
    explanation: "The `UnionToIntersection` trick wraps each union member as a contra-variant function parameter. TypeScript infers the intersection of all parameter types via contra-variance, yielding `{ a: 1 } & { b: 2 }`."
  },
  {
    id: "type-aliases-unions-101",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the type of `result` after this exhaustive switch?",
    code: `type Color = \"red\" | \"green\" | \"blue\";

function hex(c: Color): string {
  switch (c) {
    case \"red\": return \"#f00\";
    case \"green\": return \"#0f0\";
    case \"blue\": return \"#00f\";
    default:
      const _exhaustive: never = c;
      return _exhaustive;
  }
}

const result = hex(\"red\");`,
    options: [
      "never",
      "string",
      "\"#f00\"",
      "Compiler error"
    ],
    correct: 1,
    explanation: "The return type annotation on `hex` is `string`. `result` is inferred as `string`. The `never` in the default branch is an exhaustiveness check; it never actually runs and `_exhaustive` has type `never`, but the function's declared return type governs `result`."
  },
  {
    id: "type-aliases-unions-102",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the type of `state` in the `\"loading\"` arm of this state-machine union?",
    code: `type AppState =
  | { status: \"idle\" }
  | { status: \"loading\"; requestId: string }
  | { status: \"success\"; data: unknown }
  | { status: \"error\"; error: Error };

declare const state: AppState;

if (state.status === \"loading\") {
  state.requestId; // What is the type of state here?
}`,
    options: [
      "AppState",
      "{ status: \"loading\" }",
      "{ status: \"loading\"; requestId: string }",
      "{ requestId: string }"
    ],
    correct: 2,
    explanation: "After narrowing on `state.status === \"loading\"`, TypeScript resolves `state` to the full member `{ status: \"loading\"; requestId: string }`, giving access to `requestId`."
  },
  {
    id: "type-aliases-unions-103",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does this code demonstrate about intersection with incompatible primitive types?",
    code: `type Impossible = string & number;
declare const x: Impossible;`,
    options: [
      "x has type string at runtime",
      "x has type number at runtime",
      "Impossible is never — no value can satisfy both string and number",
      "TypeScript compiles it as unknown"
    ],
    correct: 2,
    explanation: "`string` and `number` have no overlapping values. Their intersection `string & number` reduces to `never`. A variable of type `never` can never be constructed at runtime."
  },
  {
    id: "type-aliases-unions-104",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the purpose of the `__brand` property in a branded type, at runtime?",
    code: `type OrderId = string & { readonly __brand: \"OrderId\" };
function makeOrderId(s: string): OrderId {
  return s as OrderId;
}`,
    options: [
      "It adds a __brand property to the string at runtime",
      "It exists only at the type level — no runtime effect",
      "It prevents the string from being modified",
      "It registers the type in a global type registry"
    ],
    correct: 1,
    explanation: "The `__brand` property is a phantom property. It only exists in the type system to distinguish the branded type from its base. At runtime, the value is still a plain `string` — no extra property is added."
  },
  {
    id: "type-aliases-unions-105",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does `Extract<string | number | boolean, string | boolean>` produce?",
    options: [
      "string | number | boolean",
      "string | boolean",
      "number",
      "never"
    ],
    correct: 1,
    explanation: "`Extract<T, U>` keeps only members of `T` that are assignable to `U`. From `string | number | boolean`, `string` and `boolean` are assignable to `string | boolean`, so the result is `string | boolean`."
  },
  {
    id: "type-aliases-unions-106",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does `Exclude<string | number | boolean, string | boolean>` produce?",
    options: [
      "string | boolean",
      "number",
      "never",
      "string | number | boolean"
    ],
    correct: 1,
    explanation: "`Exclude<T, U>` removes from `T` all members assignable to `U`. `string` and `boolean` are excluded, leaving only `number`."
  },
  {
    id: "type-aliases-unions-107",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the result of this distributive type?",
    code: `type Nullable<T> = T extends any ? T | null : never;
type R = Nullable<string | number>;`,
    options: [
      "string | number | null",
      "(string | null) | (number | null)",
      "null",
      "string | number"
    ],
    correct: 0,
    explanation: "Distribution over `string | number` gives `(string | null) | (number | null)`, which TypeScript simplifies to `string | number | null`. Both answers A and B describe the same type."
  },
  {
    id: "type-aliases-unions-108",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does TypeScript infer when you use `in` narrowing on a tagged union?",
    code: `type A = { x: number };
type B = { y: string };

declare const v: A | B;

if ("x" in v) {
  // v is ???
}`,
    options: [
      "A | B",
      "A",
      "{ x: number } & { y: string }",
      "{ x: number } | { y: string }"
    ],
    correct: 1,
    explanation: "The `in` operator narrows `v` to the union members that are known to have the property `\"x\"`. Only type `A` has `x`, so `v` is narrowed to `A` in the if-branch."
  },
  {
    id: "type-aliases-unions-109",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "Which template literal union is produced?",
    code: `type Size = \"sm\" | \"md\" | \"lg\";
type Color = \"red\" | \"blue\";
type Token = \`\${Color}-\${Size}\`;`,
    options: [
      "\"red-sm\" | \"red-md\" | \"red-lg\" | \"blue-sm\" | \"blue-md\" | \"blue-lg\"",
      "\"red\" | \"blue\" | \"sm\" | \"md\" | \"lg\"",
      "string",
      "\"red-sm\" | \"blue-lg\""
    ],
    correct: 0,
    explanation: "TypeScript expands template literal types with union interpolations by computing the Cartesian product. Two colors × three sizes = six combinations: `\"red-sm\" | \"red-md\" | \"red-lg\" | \"blue-sm\" | \"blue-md\" | \"blue-lg\"`."
  },
  {
    id: "type-aliases-unions-110",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What causes this code to fail, and how is it fixed?",
    code: `type UserId = string & { __brand: \"UserId\" };
type PostId = string & { __brand: \"PostId\" };

function getUser(id: UserId): void {}

declare const postId: PostId;
getUser(postId); // Error?`,
    options: [
      "No error — both are strings so they're compatible",
      "Error — PostId and UserId are distinct branded types; pass a UserId instead",
      "Error — __brand must be readonly",
      "Error — intersection types cannot be used as function parameters"
    ],
    correct: 1,
    explanation: "The `__brand` property distinguishes `UserId` from `PostId` at the type level. Even though both are strings, TypeScript sees them as incompatible because their `__brand` literals differ. You must pass a `UserId`."
  },
  {
    id: "type-aliases-unions-111",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the result type of this state-machine reducer?",
    code: `type State = { status: \"on\" } | { status: \"off\" };
type Action = { type: \"TOGGLE\" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case \"TOGGLE\":
      return state.status === \"on\"
        ? { status: \"off\" }
        : { status: \"on\" };
  }
}`,
    options: [
      "{ status: \"on\" } | { status: \"off\" }",
      "State",
      "void",
      "Compiler error: not all code paths return a value"
    ],
    correct: 0,
    explanation: "The return type is explicitly annotated as `State`, which is `{ status: \"on\" } | { status: \"off\" }`. Both returned objects match this type. The switch covers all `Action` cases (only `\"TOGGLE\"`), so TypeScript does not warn about missing returns."
  },
  {
    id: "type-aliases-unions-112",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `msg` in the following narrowed else branch?",
    code: `type Result =
  | { ok: true; value: string }
  | { ok: false; error: Error };

declare const r: Result;

if (r.ok) {
  const msg = r.value;
} else {
  const msg = r.error;
}`,
    options: [
      "string in if; Error in else",
      "string | Error in both branches",
      "string in if; string | Error in else",
      "Compiler error"
    ],
    correct: 0,
    explanation: "In the `if (r.ok)` branch, `r` is narrowed to `{ ok: true; value: string }`, so `r.value` is `string`. In the else branch, `r` is narrowed to `{ ok: false; error: Error }`, so `r.error` is `Error`."
  },
  {
    id: "type-aliases-unions-113",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is `type AllKeys = keyof ({ a: 1 } | { b: 2 })`?",
    options: [
      "\"a\" | \"b\"",
      "never",
      "\"a\" & \"b\"",
      "string"
    ],
    correct: 1,
    explanation: "`keyof (A | B)` is `keyof A & keyof B`. The keys of `{ a: 1 }` are `\"a\"` and the keys of `{ b: 2 }` are `\"b\"`. Their intersection `\"a\" & \"b\"` is `never` because no string is simultaneously `\"a\"` and `\"b\"`."
  },
  {
    id: "type-aliases-unions-114",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does the `NonNullable<T>` utility type do under the hood?",
    options: [
      "It is implemented as `T extends null | undefined ? never : T`",
      "It is implemented as `T & (null | undefined)`",
      "It removes `undefined` but keeps `null`",
      "It is implemented as `Exclude<T, null>`"
    ],
    correct: 0,
    explanation: "`NonNullable<T>` distributes over the union and removes `null` and `undefined` members using the conditional type `T extends null | undefined ? never : T`. This is equivalent to `Exclude<T, null | undefined>`."
  },
  {
    id: "type-aliases-unions-115",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "Which construct creates a type-safe state machine that exhaustively handles all transitions?",
    code: `type TrafficLight = \"red\" | \"yellow\" | \"green\";

function next(light: TrafficLight): TrafficLight {
  switch (light) {
    case \"red\":    return \"green\";
    case \"green\":  return \"yellow\";
    case \"yellow\": return \"red\";
    default:
      const _: never = light;
      return _;
  }
}`,
    options: [
      "The switch with a never-typed default branch",
      "A series of if/else statements",
      "A lookup object without type annotations",
      "An enum with numeric values"
    ],
    correct: 0,
    explanation: "Using a `switch` over a discriminated union with a `never`-typed default branch is the idiomatic way to achieve exhaustiveness. If `TrafficLight` gains a new member, the default branch produces a compile error."
  },
  {
    id: "type-aliases-unions-116",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does the following distributive conditional type compute?",
    code: `type Flatten<T> = T extends Array<infer Item> ? Item : T;
type R = Flatten<string[] | number | boolean[]>;`,
    options: [
      "string | number | boolean",
      "string[] | number | boolean[]",
      "Array<string | number | boolean>",
      "never"
    ],
    correct: 0,
    explanation: "Distribution applies `Flatten` to each member: `string[]` → `string`, `number` → `number` (not an array), `boolean[]` → `boolean`. The result is `string | number | boolean`."
  },

  // --- Difficulty 3 (117–140) ---
  {
    id: "type-aliases-unions-117",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this union-to-intersection helper produce for a function overload union?",
    code: `type UnionToIntersection<U> =
  (U extends any ? (k: U) => void : never) extends
  ((k: infer I) => void) ? I : never;

type Overloads = ((x: string) => void) | ((x: number) => void);
type R = UnionToIntersection<Overloads>;`,
    options: [
      "((x: string) => void) | ((x: number) => void)",
      "((x: string) => void) & ((x: number) => void)",
      "((x: string | number) => void)",
      "never"
    ],
    correct: 1,
    explanation: "The contra-variant `UnionToIntersection` trick converts a union of functions to an intersection, which is the TypeScript representation of an overloaded function: `((x: string) => void) & ((x: number) => void)`."
  },
  {
    id: "type-aliases-unions-118",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the last overload signature selected when calling an intersection of function types?",
    code: `type F = ((x: string) => \"a\") & ((x: number) => \"b\");
declare const f: F;
const r = f(42);`,
    options: [
      "\"a\"",
      "\"b\"",
      "\"a\" | \"b\"",
      "Compiler error: ambiguous overload"
    ],
    correct: 1,
    explanation: "When calling an intersection of function types (overloads), TypeScript selects the last matching signature. `f(42)` matches `(x: number) => \"b\"`, so `r` is `\"b\"`."
  },
  {
    id: "type-aliases-unions-119",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this deeply distributive type resolve to?",
    code: `type DeepReadonly<T> =
  T extends (infer U)[]
    ? DeepReadonly<U>[]
    : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

type R = DeepReadonly<string | number>;`,
    options: [
      "readonly string | readonly number",
      "string | number",
      "never",
      "{ readonly [K in keyof string]: DeepReadonly<string[K]> } | number"
    ],
    correct: 1,
    explanation: "`string` and `number` are primitives — neither extends `(infer U)[]` nor `object`, so both fall through to the `T` branch. Distribution gives `string | number` unchanged."
  },
  {
    id: "type-aliases-unions-120",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the result of applying `NoDistribute` vs the plain conditional type?",
    code: `type IsNever<T> = T extends never ? true : false;
type NoDistribute<T> = [T] extends [never] ? true : false;

type A = IsNever<never>;
type B = NoDistribute<never>;`,
    options: [
      "A = true, B = true",
      "A = never, B = true",
      "A = true, B = never",
      "A = never, B = never"
    ],
    correct: 1,
    explanation: "`IsNever<never>` distributes over the empty union `never`, producing `never` (not `true`). `NoDistribute<never>` uses tuple wrapping to prevent distribution; `[never] extends [never]` is `true`."
  },
  {
    id: "type-aliases-unions-121",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this opaque-type pattern enforce?",
    code: `declare const __brand: unique symbol;

type Brand<T, B> = T & { readonly [__brand]: B };
type Meters = Brand<number, \"Meters\">;
type Seconds = Brand<number, \"Seconds\">;

declare const dist: Meters;
declare const time: Seconds;

const speed = dist / time; // What is the type of speed?`,
    options: [
      "Meters",
      "Seconds",
      "number",
      "Meters & Seconds"
    ],
    correct: 2,
    explanation: "Arithmetic operators on branded `number` types return plain `number`, not the branded type. The brand is only a compile-time label. `dist / time` produces `number`, losing both brands."
  },
  {
    id: "type-aliases-unions-122",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does `unique symbol` add when used as a brand compared to a plain string literal?",
    code: `declare const _brand: unique symbol;
type Id = string & { readonly [_brand]: void };`,
    options: [
      "It makes the brand property globally unique, preventing accidental structural matching from another module",
      "It makes the type a runtime symbol",
      "It allows the type to be used as a Map key",
      "It has no advantage over a string literal brand"
    ],
    correct: 0,
    explanation: "A `unique symbol` is module-scoped and cannot be duplicated. Two different modules declaring `declare const _brand: unique symbol` produce distinct symbols. This means you cannot accidentally create a structurally identical branded type in another file — unlike a plain string literal brand."
  },
  {
    id: "type-aliases-unions-123",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "Which utility correctly converts a union of string literals to a tuple of those literals?",
    code: `// UnionToTuple should work like:
// UnionToTuple<\"a\" | \"b\" | \"c\"> => [\"a\", \"b\", \"c\"]`,
    options: [
      "It can be approximated using UnionToIntersection of overloaded function types, but the order is not guaranteed",
      "`type UnionToTuple<U> = U[];`",
      "`type UnionToTuple<U> = [U]`",
      "It is directly built into TypeScript's standard library"
    ],
    correct: 0,
    explanation: "There is no direct built-in utility for this. The common technique chains `UnionToIntersection` to build intersected overloads, then uses `infer` in a recursive conditional type to peel off one member at a time — but the resulting order of members is not specification-guaranteed."
  },
  {
    id: "type-aliases-unions-124",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What type does TypeScript assign to `x` after this control flow?",
    code: `type T = string | number | null;

function process(x: T) {
  if (x === null) return;
  if (typeof x === \"string\") {
    x; // (A)
    return;
  }
  x; // (B)
}`,
    options: [
      "(A) string | number, (B) number",
      "(A) string, (B) number",
      "(A) string, (B) string | number",
      "(A) T, (B) T"
    ],
    correct: 1,
    explanation: "After the null guard, `x: string | number`. In the `typeof x === \"string\"` branch (A), `x` is `string`. After that branch returns, the remaining type is `number` (B)."
  },
  {
    id: "type-aliases-unions-125",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What will this exhaustive check fail to catch?",
    code: `type Shape = \"circle\" | \"square\";

function area(s: Shape): number {
  if (s === \"circle\") return 3.14;
  if (s === \"square\") return 1;
  return 0; // no never check
}

// Later, someone adds:
// type Shape = \"circle\" | \"square\" | \"triangle\";`,
    options: [
      "Nothing — the code handles all cases correctly",
      "After adding \"triangle\", the function silently returns 0 without a compile error",
      "A compile error is thrown at the return 0 line",
      "A runtime exception is thrown for \"triangle\""
    ],
    correct: 1,
    explanation: "Without a `never` exhaustiveness check, TypeScript won't error when `Shape` gains a new member. The function silently falls through to `return 0` for `\"triangle\"` at runtime, a logic bug with no compile-time warning."
  },
  {
    id: "type-aliases-unions-126",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the result of this recursive conditional type on a union?",
    code: `type UnwrapPromise<T> =
  T extends Promise<infer U> ? UnwrapPromise<U> : T;

type R = UnwrapPromise<Promise<Promise<string>> | number>;`,
    options: [
      "string | number",
      "Promise<string> | number",
      "string",
      "Promise<Promise<string>> | number"
    ],
    correct: 0,
    explanation: "Distribution applies `UnwrapPromise` to each member. `Promise<Promise<string>>` recursively unwraps to `string`. `number` is not a `Promise`, so it stays as `number`. Result: `string | number`."
  },
  {
    id: "type-aliases-unions-127",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "In a state machine modeled as a union, why is it better to use `never` in unreachable branches than to return a default value?",
    options: [
      "Because `never` improves runtime performance",
      "Because assigning to `never` turns future type-system additions into compile errors, preventing silent logic bugs",
      "Because `never` can be serialized to JSON",
      "Because TypeScript requires it for all switch statements"
    ],
    correct: 1,
    explanation: "A `never` check is a compile-time safeguard: if the union grows, the previously `never`-typed variable no longer has type `never`, causing a compile error. Returning a default value silently handles unknown states, hiding bugs."
  },
  {
    id: "type-aliases-unions-128",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does the following type compute?",
    code: `type UnionKeys<T> = T extends any ? keyof T : never;
type R = UnionKeys<{ a: 1; b: 2 } | { b: 3; c: 4 }>;`,
    options: [
      "\"b\"",
      "\"a\" | \"b\" | \"c\"",
      "never",
      "\"a\" | \"c\""
    ],
    correct: 1,
    explanation: "Distribution applies `keyof` to each member: `keyof { a: 1; b: 2 }` = `\"a\" | \"b\"`, and `keyof { b: 3; c: 4 }` = `\"b\" | \"c\"`. The union of all keys is `\"a\" | \"b\" | \"c\"`."
  },
  {
    id: "type-aliases-unions-129",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this type produce and why?",
    code: `type Spread<U> =
  (U extends any ? (k: U) => void : never) extends
  ((k: infer I) => void) ? I : never;

type R = Spread<\"x\" | \"y\" | \"z\">;`,
    options: [
      "\"x\" | \"y\" | \"z\"",
      "\"x\" & \"y\" & \"z\"",
      "never",
      "string"
    ],
    correct: 1,
    explanation: "This is `UnionToIntersection` applied to string literals. Contra-variance forces the inferred `I` to be the intersection of all types used as function parameters. `\"x\" & \"y\" & \"z\"` is `never` since no string can be all three simultaneously — but TypeScript reports `\"x\" & \"y\" & \"z\"` as the structural form before reducing."
  },
  {
    id: "type-aliases-unions-130",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the difference between these two conditional types?",
    code: `type A<T> = T extends string | number ? \"primitive\" : \"other\";
type B<T> = T extends string ? \"primitive\" : T extends number ? \"primitive\" : \"other\";

type RA = A<string | boolean>;
type RB = B<string | boolean>;`,
    options: [
      "RA = \"primitive\" | \"other\", RB = \"primitive\" | \"other\" — identical results",
      "RA = \"primitive\", RB = \"primitive\" | \"other\"",
      "RA = \"primitive\" | \"other\", RB = \"primitive\"",
      "Both produce \"primitive\""
    ],
    correct: 0,
    explanation: "Both are distributive conditional types and both produce the same result. Distribution over `string | boolean`: `string` → `\"primitive\"` (matches `string | number`), `boolean` → `\"other\"` (doesn't match). `RA` = `RB` = `\"primitive\" | \"other\"`."
  },
  {
    id: "type-aliases-unions-131",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this mapped type over a union produce?",
    code: `type Handlers<T extends string> = {
  [K in T]: (event: K) => void;
};

type R = Handlers<\"click\" | \"focus\" | \"blur\">;`,
    options: [
      "{ click: (event: string) => void; focus: (event: string) => void; blur: (event: string) => void }",
      "{ click: (event: \"click\") => void; focus: (event: \"focus\") => void; blur: (event: \"blur\") => void }",
      "{ [K in \"click\" | \"focus\" | \"blur\"]: (event: K) => void }",
      "Both B and C describe the same type"
    ],
    correct: 3,
    explanation: "Options B and C describe the same type. A mapped type `[K in T]` iterates over each string literal in the union, binding `K` to each literal. The parameter `event: K` is typed with the specific literal for each key. B is the expanded form of C."
  },
  {
    id: "type-aliases-unions-132",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What compile-time behavior does this produce?",
    code: `type RequireOne<T, K extends keyof T = keyof T> =
  K extends keyof T
    ? T & Required<Pick<T, K>> & Partial<Omit<T, K>>
    : never;

type Config = { host?: string; port?: number; timeout?: number };
type R = RequireOne<Config, \"host\">;`,
    options: [
      "{ host: string; port?: number; timeout?: number }",
      "{ host?: string; port?: number; timeout?: number }",
      "{ host: string; port: number; timeout: number }",
      "Compiler error: RequireOne is not valid"
    ],
    correct: 0,
    explanation: "`RequireOne<Config, \"host\">` intersects `Config` with `Required<Pick<Config, \"host\">>` (making `host` required) and `Partial<Omit<Config, \"host\">>` (keeping the rest optional). The result is `{ host: string; port?: number; timeout?: number }`."
  },
  {
    id: "type-aliases-unions-133",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "Why does TypeScript sometimes widen a union type when it is passed through a generic function?",
    code: `function identity<T>(x: T): T { return x; }
const a = identity(\"hello\" as const);  // type: "hello"
const b = identity(\"hello\");           // type: string`,
    options: [
      "Generic functions always widen their input",
      "Without `as const`, the argument is widened to string before being bound to T",
      "identity has a built-in widen transform",
      "TypeScript cannot infer literal types"
    ],
    correct: 1,
    explanation: "Without `as const`, the string literal `\"hello\"` is widened to `string` during inference for `T`. With `as const`, the literal type `\"hello\"` is preserved. TypeScript infers `T = string` in the non-const case."
  },
  {
    id: "type-aliases-unions-134",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the result of this conditional type applied to a union with `never`?",
    code: `type Wrap<T> = T extends string ? { s: T } : { n: T };
type R = Wrap<string | never>;`,
    options: [
      "{ s: string } | { n: never }",
      "{ s: string }",
      "never",
      "{ s: string | never }"
    ],
    correct: 1,
    explanation: "`string | never` simplifies to `string`. Distribution then applies `Wrap<string>`: `string extends string` is true, so the result is `{ s: string }`."
  },
  {
    id: "type-aliases-unions-135",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this intersection of a union with an object type do?",
    code: `type Tagged<T extends string> = { _tag: T };
type NamedString = string & Tagged<\"NamedString\">;

declare const ns: NamedString;
const s: string = ns; // OK?`,
    options: [
      "Compiler error — NamedString is not assignable to string",
      "OK — NamedString extends string so it is assignable",
      "Compiler error — intersection types cannot include primitives",
      "Runtime error — string does not have _tag"
    ],
    correct: 1,
    explanation: "`NamedString = string & Tagged<\"NamedString\">`. Since `NamedString` is a subtype of `string`, it is assignable to `string`. The phantom `_tag` property only exists at the type level."
  },
  {
    id: "type-aliases-unions-136",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the type of `merged` in this intersection usage?",
    code: `type A = { x: number; z: string };
type B = { y: boolean; z: string };
type C = A & B;

declare const merged: C;
const z = merged.z;`,
    options: [
      "string | string (union of both z types)",
      "string (intersection of identical types is the same type)",
      "never (conflicting z definitions)",
      "Compiler error"
    ],
    correct: 1,
    explanation: "Both `A` and `B` define `z: string`. The intersection requires `z` to satisfy both — but since both are `string`, the intersection is `string & string = string`. No conflict arises."
  },
  {
    id: "type-aliases-unions-137",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the type of `merged.z` when the two intersection members disagree on the type of `z`?",
    code: `type A = { z: string };
type B = { z: number };
type C = A & B;

declare const c: C;
const z = c.z;`,
    options: [
      "string | number",
      "string & number",
      "never",
      "Compiler error at intersection declaration"
    ],
    correct: 2,
    explanation: "`C` requires `z` to satisfy both `string` and `number`. `string & number` is `never` because no value is simultaneously a string and a number. The type compiles, but `c.z` has type `never`, making it unusable."
  },
  {
    id: "type-aliases-unions-138",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this higher-kinded-style distributive type produce?",
    code: `type Apply<F extends (x: any) => any, T> =
  T extends any ? F extends (x: infer _) => infer R ? R : never : never;

type Double = (x: number) => number;
type R = Apply<Double, 1 | 2 | 3>;`,
    options: [
      "number",
      "1 | 2 | 3",
      "never",
      "Compiler error: generic constraint mismatch"
    ],
    correct: 0,
    explanation: "`Apply` distributes over `1 | 2 | 3` but for each member it infers `R` from `Double`'s return type, which is `number`. So the result is `number | number | number` = `number`."
  },
  {
    id: "type-aliases-unions-139",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this code reveal about how TypeScript handles `never` in a discriminated union?",
    code: `type Action =
  | { type: \"A\"; payload: string }
  | { type: \"B\"; payload: number }
  | never;

function handle(a: Action): void {
  switch (a.type) {
    case \"A\": break;
    case \"B\": break;
    default:
      const _: never = a;
  }
}`,
    options: [
      "never adds a third arm that is always reachable",
      "never is a union identity — the union simplifies to the two-member union; the default is unreachable",
      "Compiler error: never cannot appear in a union",
      "The default branch is typed as unknown"
    ],
    correct: 1,
    explanation: "`never` is the identity of union types — `A | B | never` = `A | B`. The `Action` type has only two real members. After handling both, `a` is narrowed to `never` in the default, confirming exhaustiveness. The default is dead code."
  },
  {
    id: "type-aliases-unions-140",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the most precise return type TypeScript infers for this function?",
    code: `function makeAction<T extends string, P>(type: T, payload: P) {
  return { type, payload } as const;
}

const a = makeAction(\"INCREMENT\", 1);`,
    options: [
      "{ type: string; payload: number }",
      "{ readonly type: \"INCREMENT\"; readonly payload: 1 }",
      "{ type: \"INCREMENT\"; payload: number }",
      "{ type: string; payload: 1 }"
    ],
    correct: 1,
    explanation: "`as const` on the returned object literal makes all properties `readonly` and preserves literal types. Combined with the generic `T` inferring `\"INCREMENT\"` and `P` inferring `1` (numeric literal), the return type is `{ readonly type: \"INCREMENT\"; readonly payload: 1 }`."
  },
];
