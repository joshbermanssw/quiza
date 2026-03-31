import { Question } from "@/types";

export const typeGuardsNarrowingQuestions2: Question[] = [
  // ── Difficulty 1 ──────────────────────────────────────────────────────────
  {
    id: "type-guards-narrowing-071",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does optional chaining (`?.`) return when the left-hand side is `null` or `undefined`?",
    code: `const user: { name: string } | null = null;
const result = user?.name;
// typeof result at runtime?`,
    options: ["null", "undefined", "throws a TypeError", "\"\""],
    correct: 1,
    explanation: "Optional chaining short-circuits to `undefined` (not `null`) when the left-hand side is `null` or `undefined`. TypeScript widens the type of `result` to `string | undefined`."
  },
  {
    id: "type-guards-narrowing-072",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `value` inside the `if` block below?",
    code: `function f(value: string | null) {
  if (value !== null) {
    // value is ?
    console.log(value.length);
  }
}`,
    options: ["string | null", "string", "null", "unknown"],
    correct: 1,
    explanation: "The explicit `!== null` check narrows `value` from `string | null` to `string` inside the block."
  },
  {
    id: "type-guards-narrowing-073",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does the nullish coalescing operator (`??`) fall back to?",
    code: `const input: string | null | undefined = null;
const result = input ?? "default";`,
    options: [
      "Any falsy value triggers the fallback",
      "Only null triggers the fallback",
      "Only undefined triggers the fallback",
      "Only null and undefined trigger the fallback"
    ],
    correct: 3,
    explanation: "`??` only falls back when the left side is `null` or `undefined`. An empty string or `0` would NOT trigger the fallback, unlike `||`."
  },
  {
    id: "type-guards-narrowing-074",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the inferred type of `x` after this check?",
    code: `function process(x: number | undefined) {
  if (x === undefined) {
    return;
  }
  // x is ?
}`,
    options: ["number | undefined", "undefined", "number", "never"],
    correct: 2,
    explanation: "After a `return` in the branch where `x === undefined`, TypeScript knows `x` can no longer be `undefined` in the rest of the function — it is narrowed to `number`."
  },
  {
    id: "type-guards-narrowing-075",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Which keyword is used to write a custom type predicate return type?",
    code: `function isString(val: unknown): ??? {
  return typeof val === "string";
}`,
    options: ["val is string", "type string", "asserts string", "string guard"],
    correct: 0,
    explanation: "A user-defined type guard uses the syntax `paramName is Type` as its return type annotation. This tells TypeScript to narrow the parameter to `Type` when the function returns `true`."
  },
  {
    id: "type-guards-narrowing-076",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What type does TypeScript assign to `x` in the `catch` block?",
    code: `try {
  JSON.parse("bad");
} catch (x) {
  // x is ?
}`,
    options: ["Error", "string", "unknown", "any"],
    correct: 2,
    explanation: "Since TypeScript 4.0 with `useUnknownInCatchVariables` (enabled by default in strict mode), caught errors are typed as `unknown`, not `any`. You must narrow before using them."
  },
  {
    id: "type-guards-narrowing-077",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `result` after this nullish coalescing expression?",
    code: `function getLabel(label: string | undefined): string {
  const result = label ?? "unknown";
  return result;
}`,
    options: ["string | undefined", "string | null", "string", "undefined"],
    correct: 2,
    explanation: "The `??` operator narrows the result to `string` because the fallback `\"unknown\"` is always a `string`, and `label` is `string | undefined`. TypeScript infers `result` as `string`."
  },
  {
    id: "type-guards-narrowing-078",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Which `in` operator pattern correctly narrows a type?",
    code: `type Cat = { meow(): void };
type Dog = { bark(): void };

function speak(animal: Cat | Dog) {
  if ("meow" in animal) {
    animal.meow(); // valid?
  }
}`,
    options: [
      "No — `in` does not narrow union types",
      "Yes — `in` narrows to types that have that property",
      "Only if the property is a method",
      "Only if the union members are classes"
    ],
    correct: 1,
    explanation: "The `in` operator narrows a union to only those members that contain the specified property. Inside the `if`, `animal` is narrowed to `Cat`."
  },
  {
    id: "type-guards-narrowing-079",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `s` after this assignment?",
    code: `let s: string | number = "hello";
s = 42;
// type of s now?`,
    options: ["string | number", "number", "string", "42"],
    correct: 1,
    explanation: "After the assignment `s = 42`, TypeScript narrows `s` to `number` based on control flow analysis. The declared type is still `string | number`, but at this point in the code the narrowed type is `number`."
  },
  {
    id: "type-guards-narrowing-080",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `animal` in the `else` branch?",
    code: `type Fish = { swim(): void };
type Bird = { fly(): void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    // Fish
  } else {
    // animal is ?
  }
}`,
    options: ["Fish | Bird", "Fish", "Bird", "never"],
    correct: 2,
    explanation: "In the `else` branch, TypeScript removes `Fish` from the union (since it has `swim`), leaving `Bird`."
  },
  {
    id: "type-guards-narrowing-081",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `val` at the point marked below?",
    code: `function f(val: string | number | boolean) {
  if (typeof val === "string") return;
  if (typeof val === "number") return;
  // val is ?
}`,
    options: ["string | number | boolean", "boolean", "never", "unknown"],
    correct: 1,
    explanation: "Each early return eliminates a type from the union. After eliminating `string` and `number`, only `boolean` remains."
  },
  {
    id: "type-guards-narrowing-082",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Does a type predicate function GUARANTEE the runtime type is correct?",
    code: `function isString(val: unknown): val is string {
  return true; // always returns true!
}`,
    options: [
      "Yes — TypeScript validates the implementation",
      "No — the predicate is trusted at compile time only; wrong implementations cause runtime bugs",
      "No — TypeScript will raise a type error",
      "Yes — TypeScript runs the function at compile time"
    ],
    correct: 1,
    explanation: "TypeScript trusts the declared return type of a type predicate at compile time but does NOT verify the implementation. A buggy predicate compiles fine but causes incorrect runtime behavior."
  },
  {
    id: "type-guards-narrowing-083",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the narrowed type of `x` inside the `if` block?",
    code: `function f(x: boolean | string | null) {
  if (typeof x === "boolean") {
    // x is ?
  }
}`,
    options: ["boolean | string | null", "boolean", "string | null", "true | false"],
    correct: 1,
    explanation: "`typeof x === \"boolean\"` narrows `x` to `boolean` inside the block. Note that `boolean` and `true | false` are equivalent, but TypeScript displays the type as `boolean`."
  },
  {
    id: "type-guards-narrowing-084",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What type does `x` have after the logical AND short-circuit below?",
    code: `function f(x: string | null) {
  const len = x && x.length;
  // type of len?
}`,
    options: ["number", "string | number | null", "number | null", "false | number | null"],
    correct: 2,
    explanation: "`x && x.length` evaluates to `null` (when `x` is `null`) or `number` (when `x` is a non-empty string) or `\"\"` — actually TypeScript infers `len` as `string | number | null` because a falsy `x` returns `x` itself (which is `null` or `\"\"`). The correct inferred type is `string | number | null`.",
  },
  {
    id: "type-guards-narrowing-085",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "After a `switch` exhaustiveness check, what type does `x` have in the `default` branch when all union members are handled?",
    code: `type Shape = "circle" | "square";
function f(x: Shape) {
  switch (x) {
    case "circle": return 1;
    case "square": return 2;
    default:
      // x is ?
      const _: never = x;
  }
}`,
    options: ["Shape", "string", "never", "undefined"],
    correct: 2,
    explanation: "When all members of a union are handled in `case` branches, the `default` branch has type `never` — there are no values left. Assigning to `never` is a common exhaustiveness pattern."
  },
  {
    id: "type-guards-narrowing-086",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What happens when you use a non-null assertion (`!`) on a nullable value?",
    code: `function f(x: string | null): string {
  return x!;
}`,
    options: [
      "TypeScript throws a compile error if x is null",
      "TypeScript removes null from the type without a runtime check",
      "TypeScript adds a runtime null check",
      "TypeScript widens the type to unknown"
    ],
    correct: 1,
    explanation: "The non-null assertion operator (`!`) tells TypeScript to remove `null` and `undefined` from the type. It does NOT add any runtime check — if `x` is actually `null`, you get a runtime error."
  },
  {
    id: "type-guards-narrowing-087",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `value` inside the `if` block?",
    code: `function f(value: unknown) {
  if (value instanceof Error) {
    // value is ?
    console.log(value.message);
  }
}`,
    options: ["unknown", "Error", "object", "any"],
    correct: 1,
    explanation: "`instanceof Error` narrows `value` from `unknown` to `Error`, making `.message` accessible."
  },
  {
    id: "type-guards-narrowing-088",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Which of the following correctly narrows a `string | number` to just `number` using equality?",
    options: [
      `if (typeof x === "number")`,
      `if (x == null)`,
      `if (x instanceof Number)`,
      `if (Number(x))`
    ],
    correct: 0,
    explanation: "`typeof x === \"number\"` is the standard way to narrow a primitive union to `number`. `instanceof Number` only works for boxed Number objects, not primitives."
  },
  {
    id: "type-guards-narrowing-089",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` at the end of the function?",
    code: `function f(x: string | null | undefined) {
  if (x == null) return;
  // x is ?
}`,
    options: ["string | null | undefined", "string | null", "string", "null | undefined"],
    correct: 2,
    explanation: "`x == null` is a loose equality check that matches both `null` and `undefined`. After the early return, TypeScript knows `x` is neither, so it narrows to `string`."
  },
  {
    id: "type-guards-narrowing-090",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the inferred type of `result` below?",
    code: `const x = Math.random() > 0.5 ? "yes" : 42;
// type of x?`,
    options: ["string | number", "\"yes\" | 42", "string | 42", "\"yes\" | number"],
    correct: 1,
    explanation: "TypeScript infers the narrowest type for the ternary: `\"yes\"` (string literal) and `42` (numeric literal), giving `\"yes\" | 42`."
  },
  {
    id: "type-guards-narrowing-091",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does TypeScript infer as the type of `x` after this check?",
    code: `function f(x: string | number | null) {
  if (x === null) {
    // x is null, handled
    return;
  }
  // x here is ?
}`,
    options: ["string | number | null", "string | number", "null", "string"],
    correct: 1,
    explanation: "After eliminating `null` via the early return, `x` is narrowed to `string | number` for the rest of the function."
  },
  {
    id: "type-guards-narrowing-092",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` in the block below?",
    code: `type A = { kind: "a"; value: number };
type B = { kind: "b"; value: string };

function f(x: A | B) {
  if (x.kind === "a") {
    // x is ?
  }
}`,
    options: ["A | B", "A", "B", "{ kind: \"a\" }"],
    correct: 1,
    explanation: "Checking `x.kind === \"a\"` is a discriminated union check. TypeScript narrows `x` to `A` because it is the only member with `kind: \"a\"`."
  },
  {
    id: "type-guards-narrowing-093",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` inside the `if` when checking a literal union?",
    code: `type Direction = "north" | "south" | "east" | "west";

function f(x: Direction) {
  if (x === "north" || x === "south") {
    // x is ?
  }
}`,
    options: ["Direction", "\"north\" | \"south\"", "\"east\" | \"west\"", "string"],
    correct: 1,
    explanation: "TypeScript narrows `x` to the union of the matched literals: `\"north\" | \"south\"`."
  },

  // ── Difficulty 2 ──────────────────────────────────────────────────────────
  {
    id: "type-guards-narrowing-094",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Why does narrowing inside a callback not always persist outside it?",
    code: `let x: string | null = "hello";

setTimeout(() => {
  if (x !== null) {
    console.log(x.toUpperCase()); // safe?
  }
}, 1000);`,
    options: [
      "It is always safe; TypeScript tracks narrowing through closures",
      "TypeScript considers that `x` could be reassigned before the callback runs, so it does not guarantee narrowing across async boundaries",
      "TypeScript errors because `x` is used inside a callback",
      "The narrowing persists only if `x` is declared with `const`"
    ],
    correct: 1,
    explanation: "TypeScript's control-flow analysis is aware that `let` variables can be reassigned between the narrowing check and the callback execution. If `x` is `let`, TypeScript may widen the type inside the callback. Using `const` or a local variable preserves the narrowing."
  },
  {
    id: "type-guards-narrowing-095",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `name` inside the callback?",
    code: `let name: string | null = "Alice";

function doWork(cb: () => void) { cb(); }

doWork(() => {
  if (name !== null) {
    // name is reassignable between here and usage
    console.log(name.toUpperCase()); // name type here?
  }
});`,
    options: ["string", "string | null", "null", "never"],
    correct: 0,
    explanation: "Inside the `if (name !== null)` block within the callback, TypeScript narrows `name` to `string`. Even though `name` is `let`, the narrowing applies within the block — TypeScript does narrow inside callbacks, just not across asynchronous gaps without a re-check."
  },
  {
    id: "type-guards-narrowing-096",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the narrowed type of `x` in the `finally` block?",
    code: `function f(x: string | number) {
  try {
    if (typeof x === "string") throw new Error();
  } catch (e) {
    // ...
  } finally {
    // x is ?
  }
}`,
    options: ["string", "number", "string | number", "never"],
    correct: 2,
    explanation: "In the `finally` block, TypeScript cannot assume which branch was taken (the `try` might or might not have thrown), so the type reverts to the full union `string | number`."
  },
  {
    id: "type-guards-narrowing-097",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What does an `asserts` return type on a function do?",
    code: `function assertIsString(val: unknown): asserts val is string {
  if (typeof val !== "string") {
    throw new Error("Not a string!");
  }
}

function process(x: unknown) {
  assertIsString(x);
  // x is ?
}`,
    options: [
      "Acts like a regular type guard returning boolean",
      "Narrows x to string after the call, asserting it at runtime",
      "Has no effect on the type of x",
      "Returns a boolean that must be used in an `if`"
    ],
    correct: 1,
    explanation: "An assertion function with `asserts val is string` tells TypeScript that if the function returns normally (does not throw), then `val` is `string`. The narrowing applies after the call site, not inside an `if`."
  },
  {
    id: "type-guards-narrowing-098",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` after the assertion function call?",
    code: `function assertDefined<T>(val: T | null | undefined): asserts val is T {
  if (val == null) throw new Error("undefined!");
}

let x: string | null = "hi";
assertDefined(x);
// x is ?`,
    options: ["string | null", "string", "null", "T"],
    correct: 1,
    explanation: "After calling `assertDefined(x)`, TypeScript narrows `x` to `string` because the generic `T` resolves to `string` and the assertion removes `null`."
  },
  {
    id: "type-guards-narrowing-099",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the narrowed type of `val` inside the `if`?",
    code: `function isNonEmpty<T>(arr: T[]): arr is [T, ...T[]] {
  return arr.length > 0;
}

const nums: number[] = [1, 2, 3];
if (isNonEmpty(nums)) {
  // nums is ?
}`,
    options: ["number[]", "[number, ...number[]]", "never", "[number]"],
    correct: 1,
    explanation: "The type predicate `arr is [T, ...T[]]` narrows `nums` to a non-empty tuple type `[number, ...number[]]` inside the `if`, guaranteeing at least one element."
  },
  {
    id: "type-guards-narrowing-100",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the result type of the optional chain expression?",
    code: `type User = { address?: { city?: string } };

function getCity(user: User): string | undefined {
  return user.address?.city;
}`,
    options: ["string", "string | undefined", "string | null", "undefined"],
    correct: 1,
    explanation: "`user.address?.city` short-circuits to `undefined` if `address` is absent, and then accesses `city` which is `string | undefined`. The overall result is `string | undefined`."
  },
  {
    id: "type-guards-narrowing-101",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Which statement correctly describes how TypeScript narrows in a `catch` clause before TypeScript 4.0?",
    options: [
      "The error was typed as `unknown` and required narrowing",
      "The error was typed as `any`, allowing property access without narrowing",
      "The error was typed as `Error`, automatically narrowing",
      "Catch clauses did not exist in TypeScript before 4.0"
    ],
    correct: 1,
    explanation: "Before TypeScript 4.0 (or when `useUnknownInCatchVariables` is disabled), caught values are typed as `any`, so you could access any property without a compile error — but this was unsafe."
  },
  {
    id: "type-guards-narrowing-102",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` at the marked point?",
    code: `function f(x: string | number) {
  const isStr = typeof x === "string";
  if (isStr) {
    // x is ?
  }
}`,
    options: ["string", "number", "string | number", "boolean"],
    correct: 2,
    explanation: "Storing the result of `typeof x === \"string\"` in a variable `isStr` breaks the direct control-flow analysis. TypeScript does NOT narrow through intermediate boolean variables (in most cases). Inside the `if (isStr)`, `x` remains `string | number`."
  },
  {
    id: "type-guards-narrowing-103",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "A discriminated union has multiple discriminant properties. What must be true for TypeScript to narrow correctly?",
    code: `type A = { kind: "a"; version: 1; data: number };
type B = { kind: "a"; version: 2; data: string };
type C = { kind: "b"; version: 1; data: boolean };

function f(x: A | B | C) {
  if (x.kind === "a" && x.version === 1) {
    // x is ?
  }
}`,
    options: [
      "The combination of checks must uniquely identify one member",
      "Only the first discriminant matters",
      "Multiple discriminants are not supported",
      "All discriminants must be checked in a single `switch`"
    ],
    correct: 0,
    explanation: "When multiple discriminants are checked together (e.g., `x.kind === \"a\" && x.version === 1`), TypeScript narrows to the intersection of matching members — in this case, `A`. Each check further reduces the union."
  },
  {
    id: "type-guards-narrowing-104",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` inside the nested `if`?",
    code: `type A = { kind: "a"; version: 1; data: number };
type B = { kind: "a"; version: 2; data: string };
type C = { kind: "b"; version: 1; data: boolean };

function f(x: A | B | C) {
  if (x.kind === "a" && x.version === 1) {
    // x is ?
  }
}`,
    options: ["A | B", "A", "B", "A | B | C"],
    correct: 1,
    explanation: "`kind === \"a\"` reduces to `A | B`. Then `version === 1` further reduces to `A` (the only member with both `kind: \"a\"` and `version: 1`)."
  },
  {
    id: "type-guards-narrowing-105",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` after the property access check?",
    code: `type A = { foo: string };
type B = { bar: number };

function f(x: A | B) {
  if ("foo" in x) {
    x.foo; // x is ?
  }
}`,
    options: ["A | B", "A", "B", "{ foo: string }"],
    correct: 1,
    explanation: "`\"foo\" in x` narrows `x` to `A` because only `A` has the `foo` property in the union."
  },
  {
    id: "type-guards-narrowing-106",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "How does TypeScript narrow a type when you use optional chaining followed by a nullish check?",
    code: `type Config = { timeout?: number };

function f(config: Config) {
  const t = config.timeout ?? 3000;
  // type of t?
}`,
    options: ["number | undefined", "number", "undefined", "number | null"],
    correct: 1,
    explanation: "`config.timeout` is `number | undefined`. The `?? 3000` replaces `undefined` with `3000` (a `number`), so `t` is narrowed to `number`."
  },
  {
    id: "type-guards-narrowing-107",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the issue with the following type guard composition?",
    code: `function isString(x: unknown): x is string {
  return typeof x === "string";
}
function isNumber(x: unknown): x is number {
  return typeof x === "number";
}
function isStringOrNumber(x: unknown): x is string | number {
  return isString(x) || isNumber(x);
}`,
    options: [
      "This is invalid TypeScript syntax",
      "No issue — this is a valid composition of type guards",
      "The return type should be boolean, not x is string | number",
      "isString and isNumber cannot be called from another type guard"
    ],
    correct: 1,
    explanation: "Composing type predicates by calling other type guard functions and returning their result is valid TypeScript. The composed predicate `x is string | number` is correctly inferred from the `||` of the two guards."
  },
  {
    id: "type-guards-narrowing-108",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `result` at the end?",
    code: `function f(x: string | number | null): string {
  const result = x ?? "fallback";
  return result;
}`,
    options: ["string | number | null", "string | number", "string", "number | string"],
    correct: 1,
    explanation: "`x ?? \"fallback\"` replaces `null` with `\"fallback\"` (a `string`). The result is `string | number` — `null` is replaced by `string` but `number` remains in the union. The function return type annotation forces a compile error unless widened; with `string | number`, it would error. But TypeScript infers `result` as `string | number`."
  },
  {
    id: "type-guards-narrowing-109",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` inside the `if` block when checking a property on `unknown`?",
    code: `function f(x: unknown) {
  if (
    typeof x === "object" &&
    x !== null &&
    "message" in x
  ) {
    // x is ?
  }
}`,
    options: [
      "unknown",
      "object",
      "object & { message: unknown }",
      "{ message: unknown }"
    ],
    correct: 2,
    explanation: "After `typeof x === \"object\" && x !== null`, `x` is narrowed to `object`. The `in` check further intersects with `{ message: unknown }`, giving `object & { message: unknown }`."
  },
  {
    id: "type-guards-narrowing-110",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What type does TypeScript assign to `x` after the assignment in the `try` block succeeds?",
    code: `let x: string | null = null;
try {
  x = getValue(); // returns string
} catch {
  // x might still be null
}
// x is ?`,
    options: ["string", "null", "string | null", "never"],
    correct: 2,
    explanation: "After a `try/catch`, TypeScript cannot guarantee whether the assignment in `try` completed successfully. Therefore `x` retains its full type `string | null` after the block."
  },
  {
    id: "type-guards-narrowing-111",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What happens to `x` in the else branch of a type-narrowing `if`?",
    code: `function f(x: string | number | boolean) {
  if (typeof x === "string" || typeof x === "number") {
    // string | number
  } else {
    // x is ?
  }
}`,
    options: ["string | number | boolean", "boolean", "never", "string"],
    correct: 1,
    explanation: "The `||` condition handles `string` and `number`. The `else` branch gets what's left: `boolean`."
  },
  {
    id: "type-guards-narrowing-112",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What does TypeScript infer as the return type of this function?",
    code: `function wrapError(x: unknown): Error {
  if (x instanceof Error) return x;
  return new Error(String(x));
}`,
    options: ["Error | unknown", "Error", "unknown", "string | Error"],
    correct: 1,
    explanation: "Both branches return `Error`. TypeScript infers (and the annotation confirms) the return type as `Error`."
  },
  {
    id: "type-guards-narrowing-113",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x.value` after this discriminated union check?",
    code: `type Result =
  | { status: "ok"; value: number }
  | { status: "error"; value: string };

function f(x: Result) {
  if (x.status === "ok") {
    return x.value; // type?
  }
}`,
    options: ["number | string", "number", "string", "unknown"],
    correct: 1,
    explanation: "After narrowing `x` to the `{ status: \"ok\" }` variant, `x.value` is `number`."
  },
  {
    id: "type-guards-narrowing-114",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` at the point marked below?",
    code: `function f(x: string | null) {
  const y = x;
  if (y !== null) {
    // y is string here
  }
  // x is ?
}`,
    options: ["string", "string | null", "null", "never"],
    correct: 1,
    explanation: "Narrowing `y` does not retroactively narrow `x`. `x` is a separate binding; at the point after the `if`, `x` remains `string | null`."
  },
  {
    id: "type-guards-narrowing-115",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "How can you narrow an `unknown` value to a specific object shape safely?",
    code: `function isPoint(val: unknown): val is { x: number; y: number } {
  return (
    typeof val === "object" &&
    val !== null &&
    typeof (val as any).x === "number" &&
    typeof (val as any).y === "number"
  );
}`,
    options: [
      "This approach is unsafe — only `instanceof` should be used",
      "This is a valid technique using combined typeof and property checks",
      "You must use a schema library; manual checks are always wrong",
      "The cast to `any` makes this compile-only, not a real guard"
    ],
    correct: 1,
    explanation: "Manual narrowing with `typeof` checks and property access via `as any` (or `as Record<string,unknown>`) is a common and valid pattern for validating unknown shapes at runtime."
  },
  {
    id: "type-guards-narrowing-116",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` inside the callback passed to `filter`?",
    code: `const arr: (string | null)[] = ["a", null, "b"];
const strings = arr.filter((x): x is string => x !== null);
// type of strings?`,
    options: ["(string | null)[]", "string[]", "null[]", "never[]"],
    correct: 1,
    explanation: "Using a type predicate `(x): x is string` in `Array.filter` causes TypeScript to infer the return type as `string[]`, filtering out the `null` elements at the type level."
  },

  // ── Difficulty 3 ──────────────────────────────────────────────────────────
  {
    id: "type-guards-narrowing-117",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` after the assignment inside the `if`?",
    code: `let x: string | number = "start";

function f() {
  if (typeof x === "string") {
    x = 42;
    // x is ?
  }
}`,
    options: ["string", "number", "string | number", "42"],
    correct: 1,
    explanation: "After `x = 42` inside the `if`, TypeScript re-narrows `x` based on the assigned value `42`, which is of type `number`. The control-flow narrowing is updated by assignments."
  },
  {
    id: "type-guards-narrowing-118",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "Why does this code produce a TypeScript error?",
    code: `let maybeString: string | null = "hello";

function process() {
  if (maybeString !== null) {
    setTimeout(() => {
      console.log(maybeString.toUpperCase()); // error?
    }, 0);
  }
}`,
    options: [
      "No error — closures capture the narrowed type",
      "Error — TypeScript widens `maybeString` inside the async callback because it could be reassigned before the callback runs",
      "Error — `setTimeout` callbacks are not typed",
      "Error — `toUpperCase` does not exist on `string | null`"
    ],
    correct: 1,
    explanation: "TypeScript recognizes that `maybeString` is a `let` variable that could be reassigned between the narrowing check and when the `setTimeout` callback fires. Inside the callback, TypeScript widens the type back to `string | null`."
  },
  {
    id: "type-guards-narrowing-119",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What type predicate pattern is required for a class method to act as a type guard for `this`?",
    code: `class Shape {
  isCircle(): this is Circle {
    return this instanceof Circle;
  }
}
class Circle extends Shape {
  radius = 5;
}

const s: Shape = new Circle();
if (s.isCircle()) {
  // s is ?
}`,
    options: [
      "Shape",
      "Circle",
      "Shape & Circle",
      "this"
    ],
    correct: 1,
    explanation: "`this is Circle` is a polymorphic type predicate. When `isCircle()` returns `true`, TypeScript narrows the receiver (`s`) to `Circle`."
  },
  {
    id: "type-guards-narrowing-120",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the narrowed type of `x` at each marked point?",
    code: `function f(x: string | number | null) {
  if (x === null) return;       // ① x here?
  if (typeof x === "number") {
    return x * 2;               // ② x here?
  }
  // ③ x here?
}`,
    options: [
      "① null, ② number, ③ string",
      "① null, ② string | number, ③ string",
      "① never, ② number, ③ string",
      "① string | number | null, ② number, ③ string"
    ],
    correct: 0,
    explanation: "① Inside the `if (x === null)` block, `x` is `null`. ② After eliminating `null` and entering the number branch, `x` is `number`. ③ After both eliminations, only `string` remains."
  },
  {
    id: "type-guards-narrowing-121",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the compile-time behavior of using `asserts` without `is`?",
    code: `function assertTruthy(val: unknown): asserts val {
  if (!val) throw new Error("falsy!");
}

let x: string | null = null;
assertTruthy(x);
// x is ?`,
    options: [
      "x is string",
      "x is string | null — asserts val without is does not narrow",
      "x is NonNullable<string | null> which is string",
      "Compile error — asserts requires is"
    ],
    correct: 2,
    explanation: "`asserts val` (without `is`) asserts that `val` is truthy. TypeScript narrows by removing falsy types — for `string | null`, it removes `null` and empty string, resulting in `string` (since TypeScript treats `string` as the non-empty version after the assertion)."
  },
  {
    id: "type-guards-narrowing-122",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "When using a generic type predicate, what constraint applies?",
    code: `function isArray<T>(val: T | T[]): val is T[] {
  return Array.isArray(val);
}

const x: string | string[] = ["a", "b"];
if (isArray(x)) {
  // x is ?
}`,
    options: ["string | string[]", "string[]", "string", "T[]"],
    correct: 1,
    explanation: "The generic `T` is inferred as `string`, so `val is T[]` becomes `val is string[]`. Inside the `if`, `x` is narrowed to `string[]`."
  },
  {
    id: "type-guards-narrowing-123",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the issue with this narrowing attempt?",
    code: `type AdminUser = { role: "admin"; permissions: string[] };
type GuestUser = { role: "guest" };

function f(user: AdminUser | GuestUser) {
  if (user.role === "admin") {
    console.log(user.permissions.join(", ")); // valid?
  }
}`,
    options: [
      "Error — `role` is not a discriminant because both types have it",
      "Valid — TypeScript narrows to AdminUser based on the literal type check",
      "Error — you must use `instanceof` for object types",
      "Error — `permissions` does not exist on GuestUser"
    ],
    correct: 1,
    explanation: "Both `AdminUser` and `GuestUser` have a `role` property with different literal types, making `role` a discriminant. After `user.role === \"admin\"`, TypeScript narrows to `AdminUser`, where `permissions` is valid."
  },
  {
    id: "type-guards-narrowing-124",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the narrowed type of `x` after this double negation?",
    code: `function f(x: string | 0 | false | null | undefined) {
  const truthy = !!x;
  if (truthy) {
    // x is ?
  }
}`,
    options: ["string", "string | 0 | false | null | undefined", "string | 0 | false", "never"],
    correct: 1,
    explanation: "Storing `!!x` in a variable and then checking it does NOT propagate narrowing back to `x`. TypeScript does not track the relationship between `truthy` and `x`, so `x` remains the full union inside the `if`."
  },
  {
    id: "type-guards-narrowing-125",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What does TypeScript infer as the type inside the `switch` default case?",
    code: `type Status = "pending" | "fulfilled" | "rejected";

function handle(s: Status): string {
  switch (s) {
    case "pending": return "waiting";
    case "fulfilled": return "done";
    case "rejected": return "failed";
    default:
      const _exhaustive: never = s;
      return _exhaustive;
  }
}`,
    options: ["Status", "string", "never", "undefined"],
    correct: 2,
    explanation: "All members of the `Status` union are handled. In the `default` case, `s` is `never`. Assigning to `never` confirms exhaustiveness — if a new member is added to `Status`, this line will produce a compile error."
  },
  {
    id: "type-guards-narrowing-126",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `data` in the block below?",
    code: `type Event =
  | { type: "click"; target: HTMLElement }
  | { type: "keydown"; key: string }
  | { type: "scroll"; delta: number };

function handleEvent(e: Event) {
  if (e.type === "click" || e.type === "keydown") {
    // e is ?
  }
}`,
    options: [
      "Event",
      "{ type: \"click\"; target: HTMLElement } | { type: \"keydown\"; key: string }",
      "{ type: \"click\" } | { type: \"keydown\" }",
      "{ type: \"scroll\"; delta: number }"
    ],
    correct: 1,
    explanation: "Narrowing with `||` on discriminant values produces the union of the matching members. The full object types are preserved."
  },
  {
    id: "type-guards-narrowing-127",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` after the control flow below?",
    code: `function f(x: string | number | null): string {
  if (x === null) throw new Error("null!");
  if (typeof x === "number") x = String(x);
  return x;
}`,
    options: ["string | number", "string", "null", "number"],
    correct: 1,
    explanation: "After the `null` throw, `x` is `string | number`. After `x = String(x)` in the `number` branch (which reassigns `x` to a `string`), control flow merges and TypeScript narrows `x` to `string` at the `return`."
  },
  {
    id: "type-guards-narrowing-128",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "How does TypeScript treat narrowing for a `readonly` property used as a discriminant?",
    code: `type A = { readonly kind: "a"; val: number };
type B = { readonly kind: "b"; val: string };

function f(x: A | B) {
  if (x.kind === "a") {
    // x is ?
  }
}`,
    options: [
      "A — readonly does not affect discriminant narrowing",
      "A | B — readonly prevents narrowing",
      "Error — readonly properties cannot be used as discriminants",
      "{ readonly kind: \"a\" }"
    ],
    correct: 0,
    explanation: "`readonly` has no effect on discriminant-based narrowing. TypeScript still narrows `x` to `A` inside the block."
  },
  {
    id: "type-guards-narrowing-129",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `result` in each branch?",
    code: `type Loaded<T> = { state: "loaded"; data: T };
type Loading = { state: "loading" };
type Failed = { state: "failed"; error: Error };

type AsyncState<T> = Loaded<T> | Loading | Failed;

function getMessage(s: AsyncState<string>) {
  switch (s.state) {
    case "loaded":   return s.data;    // type?
    case "loading":  return "...";
    case "failed":   return s.error.message; // type?
  }
}`,
    options: [
      "data: string | undefined, error: Error | undefined",
      "data: string, error: Error (via narrowing)",
      "data: unknown, error: unknown",
      "data: string | Error, error: string | Error"
    ],
    correct: 1,
    explanation: "Discriminated union narrowing in the `switch` produces `Loaded<string>` in the `\"loaded\"` case (so `s.data` is `string`) and `Failed` in the `\"failed\"` case (so `s.error` is `Error`)."
  },
  {
    id: "type-guards-narrowing-130",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the compile-time effect of this pattern?",
    code: `function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

const input: unknown = { foo: 1 };
if (isRecord(input)) {
  const v = input["foo"]; // type of v?
}`,
    options: ["unknown", "number", "any", "string"],
    correct: 0,
    explanation: "After narrowing to `Record<string, unknown>`, index access returns `unknown` — not `number` or `any`. You'd need a further narrowing step to use `v` as a specific type."
  },
  {
    id: "type-guards-narrowing-131",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the end of this function?",
    code: `function f(x: string | number): string {
  while (typeof x !== "string") {
    x = String(x);
  }
  return x;
}`,
    options: ["string | number", "string", "number", "never"],
    correct: 1,
    explanation: "The `while` loop condition `typeof x !== \"string\"` combined with `x = String(x)` inside the loop means after the loop TypeScript knows the condition was false — `typeof x === \"string\"`, so `x` is `string`."
  },
  {
    id: "type-guards-narrowing-132",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the effect of using a type predicate that returns `false`?",
    code: `function isNotNull<T>(val: T | null): val is T {
  return val !== null;
}

let x: string | null = null;
if (!isNotNull(x)) {
  // x is ?
}`,
    options: ["string", "null", "string | null", "never"],
    correct: 1,
    explanation: "When a type predicate is negated (`!`), TypeScript narrows to the complement. If `val is T` is false, then `val` is the remaining type — `null` in this case."
  },
  {
    id: "type-guards-narrowing-133",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the narrowed type of `x` inside the `if`?",
    code: `type StringOrStringArray = string | string[];

function isStringArray(x: StringOrStringArray): x is string[] {
  return Array.isArray(x);
}

function f(x: StringOrStringArray) {
  if (!isStringArray(x)) {
    // x is ?
  }
}`,
    options: ["string | string[]", "string", "string[]", "never"],
    correct: 1,
    explanation: "Negating `x is string[]` narrows `x` to `string` (the non-array branch of the union)."
  },
  {
    id: "type-guards-narrowing-134",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the inferred type of `y` in the `else` branch when using a tagged union with optional variant fields?",
    code: `type Msg =
  | { tag: "text"; text: string }
  | { tag: "image"; url: string; alt?: string };

function render(msg: Msg) {
  if (msg.tag === "text") {
    return msg.text;
  } else {
    return msg.url; // msg is?
  }
}`,
    options: ["Msg", "{ tag: \"image\"; url: string; alt?: string }", "{ tag: \"text\"; text: string }", "{ url: string }"],
    correct: 1,
    explanation: "In the `else` branch, TypeScript eliminates `{ tag: \"text\" }`, leaving the full `{ tag: \"image\"; url: string; alt?: string }` type — including optional fields."
  },
  {
    id: "type-guards-narrowing-135",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` after the ternary narrowing assignment?",
    code: `function f(x: string | number | null) {
  const safe = x !== null ? x : "default";
  // type of safe?
}`,
    options: ["string | number | null", "string | number", "string", "null"],
    correct: 1,
    explanation: "In the true branch `x` is `string | number` (null excluded). In the false branch the literal `\"default\"` is `string`. The union of both branches is `string | number`."
  },
  {
    id: "type-guards-narrowing-136",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the compile-time type of `x` after the chained optional call?",
    code: `type Plugin = { transform?: (s: string) => string };

function run(p: Plugin, input: string) {
  const result = p.transform?.(input);
  // type of result?
}`,
    options: ["string", "string | undefined", "string | null", "undefined"],
    correct: 1,
    explanation: "`p.transform?.(input)` short-circuits to `undefined` if `transform` is absent. When present it returns `string`. TypeScript infers `result` as `string | undefined`."
  },
  {
    id: "type-guards-narrowing-137",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the narrowed type of `err` after the `instanceof` chain?",
    code: `function handle(err: unknown): string {
  if (err instanceof TypeError) {
    return err.message;
  } else if (err instanceof RangeError) {
    return err.message;
  } else if (err instanceof Error) {
    return err.message;
  }
  return String(err);
}`,
    options: [
      "The final else branch type is `Error`",
      "The final else branch type is `unknown`",
      "The final else branch type is `never`",
      "The final else branch type is `string`"
    ],
    correct: 1,
    explanation: "After all `instanceof` branches, the remaining type is still `unknown` — TypeScript has only excluded `TypeError`, `RangeError`, and `Error` instances. `unknown` minus those classes is still `unknown`."
  },
  {
    id: "type-guards-narrowing-138",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the point marked, given this class hierarchy?",
    code: `class Animal {}
class Dog extends Animal { bark() {} }
class Cat extends Animal { meow() {} }

function f(x: Dog | Cat) {
  if (x instanceof Dog) {
    // x is Dog
  } else {
    // x is ?
  }
}`,
    options: ["Animal", "Cat", "Dog | Cat", "never"],
    correct: 1,
    explanation: "After the `instanceof Dog` check fails in the `else`, TypeScript removes `Dog` from `Dog | Cat`, leaving `Cat`."
  },
  {
    id: "type-guards-narrowing-139",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "Which pattern correctly uses an assertion function inside a class method to narrow `this`?",
    code: `class Connection {
  private socket: WebSocket | null = null;

  assertConnected(): asserts this is this & { socket: WebSocket } {
    if (!this.socket) throw new Error("Not connected");
  }

  send(data: string) {
    this.assertConnected();
    this.socket.send(data); // valid?
  }
}`,
    options: [
      "Valid — `asserts this is` narrows `this` after the call",
      "Invalid — assertion functions cannot narrow `this`",
      "Invalid — `asserts this is` requires a type guard return",
      "Valid only if the method is `static`"
    ],
    correct: 0,
    explanation: "`asserts this is this & { socket: WebSocket }` is a valid assertion function signature on a method. After calling `this.assertConnected()`, TypeScript knows `this.socket` is `WebSocket` (non-null), so `this.socket.send(data)` is valid."
  },
  {
    id: "type-guards-narrowing-140",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the narrowed type of `x` at the end of the function when all branches assign to `x`?",
    code: `function f(condition: boolean): string {
  let x: string | number;
  if (condition) {
    x = "hello";
  } else {
    x = 42;
  }
  // x is?
  return typeof x === "string" ? x : String(x);
}`,
    options: ["string | number", "string", "number", "string | 42"],
    correct: 0,
    explanation: "After the `if/else` both branches assign to `x`, TypeScript merges the types from both branches: `string` (from the true branch) and `number` (from the false branch), giving `string | number`."
  },
];
