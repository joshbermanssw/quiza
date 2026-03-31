import { Question } from "@/types";

export const basicTypesQuestions2: Question[] = [
  // ─── Difficulty 1 (questions 061–080) ────────────────────────────────────────
  {
    id: "basic-types-061",
    module: "basic-types",
    difficulty: 1,
    question: "What does the `typeof` operator return at runtime for a `symbol` value?",
    code: `const s = Symbol("id");
console.log(typeof s);`,
    options: ['"symbol"', '"object"', '"string"', '"unique symbol"'],
    correct: 0,
    explanation:
      '`typeof` applied to a symbol value returns the string `"symbol"` at runtime. This is one of the seven primitive typeof strings in JavaScript/TypeScript.',
  },
  {
    id: "basic-types-062",
    module: "basic-types",
    difficulty: 1,
    question: "Which of the following correctly declares a `bigint` variable?",
    options: [
      "const n: bigint = 100;",
      "const n: bigint = 100n;",
      "const n: BigInt = 100n;",
      "const n = BigInt(100n);",
    ],
    correct: 1,
    explanation:
      "The `bigint` type (lowercase) is the TypeScript primitive. `bigint` values use the `n` suffix. `BigInt` (uppercase) refers to the wrapper object type, analogous to `Number` vs `number`.",
  },
  {
    id: "basic-types-063",
    module: "basic-types",
    difficulty: 1,
    question: "What is the type of `x` inferred by TypeScript here?",
    code: `let x: any = 42;`,
    options: ["number", "42", "any", "unknown"],
    correct: 2,
    explanation:
      "When a variable is explicitly annotated as `any`, TypeScript reports its type as `any` — regardless of the assigned value. The initializer is not used to narrow an explicit annotation.",
  },
  {
    id: "basic-types-064",
    module: "basic-types",
    difficulty: 1,
    question: "Which statement about `void` as a variable type is correct?",
    code: `let v: void;`,
    options: [
      "v can hold any value",
      "v can only hold undefined",
      "v can hold null or undefined",
      "void cannot be used as a variable type",
    ],
    correct: 1,
    explanation:
      "When `void` is used as a variable type with `strictNullChecks` enabled, the only assignable value is `undefined`. `null` is not assignable to `void` under strict mode.",
  },
  {
    id: "basic-types-065",
    module: "basic-types",
    difficulty: 1,
    question: "What does the `typeof` operator return at runtime for `null`?",
    code: `console.log(typeof null);`,
    options: ['"null"', '"undefined"', '"object"', '"never"'],
    correct: 2,
    explanation:
      'This is a well-known JavaScript quirk: `typeof null` returns `"object"`, not `"null"`. This is a legacy bug in JavaScript that TypeScript inherits.',
  },
  {
    id: "basic-types-066",
    module: "basic-types",
    difficulty: 1,
    question: "Which of the following values can be assigned to type `unknown`?",
    options: [
      "Only string values",
      "Only primitive values",
      "Any value whatsoever",
      "Only object values",
    ],
    correct: 2,
    explanation:
      "`unknown` is the type-safe top type. Every value in TypeScript is assignable to `unknown`, making it a safe alternative to `any` when the type is genuinely not known.",
  },
  {
    id: "basic-types-067",
    module: "basic-types",
    difficulty: 1,
    question: "What does `typeof` return at runtime for a function?",
    code: `function greet() {}
console.log(typeof greet);`,
    options: ['"object"', '"callable"', '"function"', '"undefined"'],
    correct: 2,
    explanation:
      '`typeof` returns `"function"` for function values. Functions are objects in JavaScript, but `typeof` distinguishes them with their own string.',
  },
  {
    id: "basic-types-068",
    module: "basic-types",
    difficulty: 1,
    question: "Which numeric literal is valid TypeScript?",
    options: ["0x1F", "0o8", "0b12", "1_000_000.0.0"],
    correct: 0,
    explanation:
      "`0x1F` is a valid hexadecimal literal (31 in decimal). `0o8` is invalid (octal digits are 0-7), `0b12` is invalid (binary digits are 0-1), and `1_000_000.0.0` has two decimal points.",
  },
  {
    id: "basic-types-069",
    module: "basic-types",
    difficulty: 1,
    question: "What type does TypeScript assign to an uninitialized `let` variable with no annotation?",
    code: `let x;`,
    options: ["undefined", "null", "any", "unknown"],
    correct: 2,
    explanation:
      "A `let` variable with no type annotation and no initializer is implicitly typed as `any`. TypeScript cannot infer a more specific type when no information is available.",
  },
  {
    id: "basic-types-070",
    module: "basic-types",
    difficulty: 1,
    question: "Which template literal expression produces a `string` type?",
    code: 'const n = 42;\nconst s = `Value: ${n}`;',
    options: [
      "string",
      "template literal",
      '`Value: ${number}`',
      "string | number",
    ],
    correct: 0,
    explanation:
      "Template literals that interpolate runtime values produce type `string`. TypeScript widens the result to `string` because the interpolated expression could change at runtime.",
  },
  {
    id: "basic-types-071",
    module: "basic-types",
    difficulty: 1,
    question: "Can you call a method on a value typed as `unknown` without any narrowing?",
    code: `function process(val: unknown) {
  val.toString(); // is this valid?
}`,
    options: [
      "Yes, because all values have toString()",
      "No, TypeScript errors: Object is of type 'unknown'",
      "Yes, but only for built-in methods",
      "Yes, because unknown is like any",
    ],
    correct: 1,
    explanation:
      "TypeScript does not allow any property access or method calls on `unknown` without first narrowing the type. The error is: `Object is of type 'unknown'`.",
  },
  {
    id: "basic-types-072",
    module: "basic-types",
    difficulty: 1,
    question: "What is the correct way to declare a numeric literal type?",
    options: [
      'let x: "42" = 42;',
      "let x: 42 = 42;",
      "let x: number(42) = 42;",
      "let x: literal<42> = 42;",
    ],
    correct: 1,
    explanation:
      "Numeric literal types are written directly as the number value in the type position: `let x: 42 = 42`. The value must exactly match the literal type.",
  },
  {
    id: "basic-types-073",
    module: "basic-types",
    difficulty: 1,
    question: "What type does TypeScript infer for a `const` initialized with `null`?",
    code: `const x = null;`,
    options: ["null", "undefined", "any", "object"],
    correct: 0,
    explanation:
      "A `const` initialized with `null` is inferred as type `null`. Because `const` cannot be reassigned, there is no reason to widen the type.",
  },
  {
    id: "basic-types-074",
    module: "basic-types",
    difficulty: 1,
    question: "Which statement is true about `undefined` in TypeScript with strict mode?",
    options: [
      "undefined is assignable to all types",
      "undefined is only assignable to undefined and void",
      "undefined is the same as null",
      "undefined cannot be used as a value",
    ],
    correct: 1,
    explanation:
      "With `strictNullChecks` enabled, `undefined` is only assignable to types that explicitly include it: `undefined`, `void`, or a union like `string | undefined`.",
  },
  {
    id: "basic-types-075",
    module: "basic-types",
    difficulty: 1,
    question: "What does TypeScript infer for the type of `x` in this code?",
    code: `let x = undefined;`,
    options: ["undefined", "void", "any", "null | undefined"],
    correct: 0,
    explanation:
      "A `let` variable initialized with `undefined` is inferred as type `undefined` when `strictNullChecks` is enabled.",
  },
  {
    id: "basic-types-076",
    module: "basic-types",
    difficulty: 1,
    question: "What is the `typeof` type operator used for in TypeScript (distinct from the runtime operator)?",
    code: `const user = { name: "Alice", age: 30 };
type UserType = typeof user;`,
    options: [
      "It returns a string describing the type at runtime",
      "It creates a type that mirrors the shape of an existing value",
      "It checks whether a value is a certain type at runtime",
      "It converts a value to its primitive type",
    ],
    correct: 1,
    explanation:
      "In a type position, `typeof` is the TypeScript type operator that extracts the type of a variable or property. `typeof user` produces `{ name: string; age: number }` as a type.",
  },
  {
    id: "basic-types-077",
    module: "basic-types",
    difficulty: 1,
    question: "Which of the following is NOT a valid `typeof` result string at runtime?",
    options: ['"bigint"', '"symbol"', '"null"', '"undefined"'],
    correct: 2,
    explanation:
      '`typeof null` returns `"object"`, not `"null"`. There is no `"null"` string in the set of values returned by the `typeof` operator.',
  },
  {
    id: "basic-types-078",
    module: "basic-types",
    difficulty: 1,
    question: "What does TypeScript infer as the type of `x` here?",
    code: `const x = 3.14;`,
    options: ["number", "float", "3.14", "decimal"],
    correct: 2,
    explanation:
      "A `const` initialized with a numeric literal is inferred as the literal type `3.14`, not the broad `number` type, because `const` values cannot change.",
  },
  {
    id: "basic-types-079",
    module: "basic-types",
    difficulty: 1,
    question: "Which keyword narrows a union type inside a conditional block?",
    code: `function fn(x: string | number) {
  if (typeof x === "string") {
    // x is string here
  }
}`,
    options: ["instanceof", "typeof", "keyof", "infer"],
    correct: 1,
    explanation:
      "`typeof` used in a condition is a type guard that narrows union types. Inside the `if` block TypeScript knows `x` can only be `string`.",
  },
  {
    id: "basic-types-080",
    module: "basic-types",
    difficulty: 1,
    question: "What does TypeScript infer as the type of `result` here?",
    code: `const result = true ? "yes" : "no";`,
    options: ['"yes" | "no"', "string", '"yes"', "boolean"],
    correct: 2,
    explanation:
      "When the condition is a literal `true`, TypeScript evaluates the ternary statically and infers the type of the always-taken branch: `\"yes\"`.",
  },

  // ─── Difficulty 2 (questions 081–100) ────────────────────────────────────────
  {
    id: "basic-types-081",
    module: "basic-types",
    difficulty: 2,
    question: "What happens when you assign a value typed `any` to a variable typed `unknown`?",
    code: `const a: any = "hello";
const b: unknown = a;`,
    options: [
      "Type error: any is not assignable to unknown",
      "Valid: any is assignable to unknown",
      "Valid: but b becomes any",
      "Type error: unknown requires explicit casting",
    ],
    correct: 1,
    explanation:
      "`any` is assignable to every type, including `unknown`. The resulting variable `b` is typed as `unknown`, not `any`, so the stricter `unknown` constraints apply from that point forward.",
  },
  {
    id: "basic-types-082",
    module: "basic-types",
    difficulty: 2,
    question: "What happens when you assign a value typed `unknown` to a variable typed `any`?",
    code: `const a: unknown = "hello";
const b: any = a;`,
    options: [
      "Type error: unknown is not assignable to any",
      "Valid: unknown is assignable to any",
      "Valid: but b becomes unknown",
      "Type error: requires as any cast",
    ],
    correct: 1,
    explanation:
      "`unknown` is assignable to `any` and to `unknown` itself — those are the only two types it is assignable to without narrowing. Assigning to `any` is therefore valid.",
  },
  {
    id: "basic-types-083",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following correctly narrows an `unknown` value to `string` before use?",
    code: `function greet(name: unknown) {
  // narrowing here
  console.log(name.toUpperCase());
}`,
    options: [
      'if (name instanceof string) {',
      'if (typeof name === "string") {',
      'if (name as string) {',
      'if (name satisfies string) {',
    ],
    correct: 1,
    explanation:
      '`typeof name === "string"` is the correct type guard for narrowing `unknown` to `string`. `instanceof` does not work with primitives, and `as string` is an assertion, not a guard.',
  },
  {
    id: "basic-types-084",
    module: "basic-types",
    difficulty: 2,
    question: "What is the result of adding `never` to a union type?",
    code: `type T = string | number | never;`,
    options: ["string | number | never", "string | number", "never", "unknown"],
    correct: 1,
    explanation:
      "`never` is the bottom type — it contributes no values to a union. `string | number | never` simplifies to `string | number`.",
  },
  {
    id: "basic-types-085",
    module: "basic-types",
    difficulty: 2,
    question: "What is the result of intersecting a type with `never`?",
    code: `type T = string & never;`,
    options: ["string", "never", "unknown", "any"],
    correct: 1,
    explanation:
      "Intersecting any type with `never` always produces `never`. Because `never` has no values, there are no values that satisfy both `string` and `never` simultaneously.",
  },
  {
    id: "basic-types-086",
    module: "basic-types",
    difficulty: 2,
    question: "What is the inferred type of `x` at the marked point?",
    code: `function fn(x: string | number) {
  if (typeof x === "string") return;
  // x here?
}`,
    options: ["string | number", "string", "number", "never"],
    correct: 2,
    explanation:
      "After the early return in the `string` branch, control flow analysis narrows `x` to `number` for the rest of the function body.",
  },
  {
    id: "basic-types-087",
    module: "basic-types",
    difficulty: 2,
    question: "Which template literal type is produced by this code?",
    code: `type Greeting = \`Hello, \${"world" | "TypeScript"}\`;`,
    options: [
      "string",
      '"Hello, world" | "Hello, TypeScript"',
      '"Hello, world | TypeScript"',
      "template literal",
    ],
    correct: 1,
    explanation:
      "TypeScript distributes template literal types over union members. `\\`Hello, ${\"world\" | \"TypeScript\"}\\`` produces the union `\"Hello, world\" | \"Hello, TypeScript\"`.",
  },
  {
    id: "basic-types-088",
    module: "basic-types",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `key` here?",
    code: `const obj = { a: 1, b: 2 } as const;
type Key = typeof obj;`,
    options: [
      '{ a: number; b: number }',
      '{ readonly a: 1; readonly b: 2 }',
      '"a" | "b"',
      '{ a: 1; b: 2 }',
    ],
    correct: 1,
    explanation:
      "`as const` makes all properties `readonly` and narrows values to their literal types. `typeof obj` therefore yields `{ readonly a: 1; readonly b: 2 }`.",
  },
  {
    id: "basic-types-089",
    module: "basic-types",
    difficulty: 2,
    question: "What is the practical difference between `null` and `undefined` in TypeScript?",
    options: [
      "There is no difference; they are interchangeable",
      "`null` means intentional absence; `undefined` means not yet assigned or missing",
      "`undefined` means intentional absence; `null` means not yet assigned",
      "`null` is a subtype of `undefined`",
    ],
    correct: 1,
    explanation:
      "By convention, `null` represents an intentional empty value (the developer set it explicitly), while `undefined` indicates a value that has not been assigned or a missing optional property.",
  },
  {
    id: "basic-types-090",
    module: "basic-types",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `n` here?",
    code: `const n = 1_000_000;`,
    options: ["number", "1000000", "1_000_000", "integer"],
    correct: 1,
    explanation:
      "Numeric separators (`_`) are syntactic sugar for readability and are stripped by the compiler. `const n = 1_000_000` infers the literal type `1000000`.",
  },
  {
    id: "basic-types-091",
    module: "basic-types",
    difficulty: 2,
    question: "Which operation is NOT allowed on a `bigint` value?",
    code: `const n = 100n;
const result = ???;`,
    options: [
      "n + 200n",
      "n * 2n",
      "n ** 2n",
      "n + 1",
    ],
    correct: 3,
    explanation:
      "`bigint` cannot be mixed with `number` in arithmetic. `n + 1` causes a TypeScript error because `1` is a `number`. You must use `n + 1n` instead.",
  },
  {
    id: "basic-types-092",
    module: "basic-types",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `val` inside the block?",
    code: `function check(val: unknown) {
  if (typeof val === "number" && val > 0) {
    // type of val?
  }
}`,
    options: ["unknown", "number", "number & positive", "any"],
    correct: 1,
    explanation:
      "The `typeof val === \"number\"` guard narrows `val` to `number`. The `val > 0` condition does not further narrow the type — TypeScript does not have a `positive number` type.",
  },
  {
    id: "basic-types-093",
    module: "basic-types",
    difficulty: 2,
    question: "What is the type of `x` after this code, and why?",
    code: `let x = "hello";
x = 42;`,
    options: [
      "string | number, because of the reassignment",
      "TypeScript error: 42 is not assignable to string",
      "number, because the last assignment wins",
      "any, because the type changed",
    ],
    correct: 1,
    explanation:
      "TypeScript infers `x` as `string` from the initializer. Attempting to assign `42` (a `number`) to a `string`-typed variable is a compile error.",
  },
  {
    id: "basic-types-094",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following correctly uses the `typeof` type operator to reuse a variable's type?",
    code: `const config = { host: "localhost", port: 8080 };
function connect(opts: ???) {}`,
    options: [
      "typeof config",
      "type config",
      "keyof config",
      "instanceof config",
    ],
    correct: 0,
    explanation:
      "`typeof config` in a type position extracts the type of the `config` variable. The function parameter `opts` would have type `{ host: string; port: number }`.",
  },
  {
    id: "basic-types-095",
    module: "basic-types",
    difficulty: 2,
    question: "What is the widening behavior of `null` when assigned to a `let` variable?",
    code: `let x = null;
x = "hello";`,
    options: [
      "Valid: x is widened to null | string automatically",
      "TypeError: null is not assignable to string",
      "TypeError: string is not assignable to null",
      "Valid: null is widened to any",
    ],
    correct: 2,
    explanation:
      "TypeScript infers `x` as `null` from `let x = null`. Assigning `\"hello\"` (a `string`) to a `null`-typed variable produces: `Type 'string' is not assignable to type 'null'`.",
  },
  {
    id: "basic-types-096",
    module: "basic-types",
    difficulty: 2,
    question: "What does `unique symbol` require that plain `symbol` does not?",
    code: `const s1: unique symbol = Symbol();
let s2: unique symbol = Symbol();`,
    options: [
      "Nothing; they are equivalent annotations",
      "A `const` declaration — `unique symbol` is not allowed on `let`",
      "A specific symbol description string",
      "An explicit type assertion",
    ],
    correct: 1,
    explanation:
      "`unique symbol` can only be used with `const` declarations (or `readonly` class properties). Using it on a `let` variable is a TypeScript error because a mutable variable could be reassigned.",
  },
  {
    id: "basic-types-097",
    module: "basic-types",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `s` here?",
    code: `const s = Symbol("id");`,
    options: [
      "symbol",
      "unique symbol",
      '"id"',
      "Symbol",
    ],
    correct: 1,
    explanation:
      "TypeScript automatically infers `unique symbol` for `const` declarations assigned `Symbol()`. This lets the compiler distinguish `s` from any other symbol at the type level.",
  },
  {
    id: "basic-types-098",
    module: "basic-types",
    difficulty: 2,
    question: "What is the type of `ret` as inferred by TypeScript?",
    code: `function fn(): void {
  return undefined;
}
const ret = fn();`,
    options: ["undefined", "void", "null", "never"],
    correct: 1,
    explanation:
      "A function declared to return `void` has its call expression typed as `void`, not `undefined`. Even though `undefined` is the runtime value, the static type is `void`.",
  },
  {
    id: "basic-types-099",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following template literal types is valid TypeScript syntax?",
    options: [
      'type T = `${string}-id`;',
      'type T = `${any}-id`;',
      'type T = `${object}-id`;',
      'type T = `${void}-id`;',
    ],
    correct: 0,
    explanation:
      "In a template literal type, the interpolated slot accepts `string`, `number`, `bigint`, `boolean`, `null`, or `undefined`. `string` is a valid interpolation. `any`, `object`, and `void` are not allowed in template literal type slots.",
  },
  {
    id: "basic-types-100",
    module: "basic-types",
    difficulty: 2,
    question: "What does TypeScript infer for `result` here?",
    code: `const a = "hello" as const;
const b = "world" as const;
type Result = typeof a | typeof b;`,
    options: [
      "string",
      '"hello" | "world"',
      "string | string",
      '"hello" & "world"',
    ],
    correct: 1,
    explanation:
      "`as const` gives `a` the type `\"hello\"` and `b` the type `\"world\"`. `typeof a | typeof b` is therefore `\"hello\" | \"world\"`.",
  },

  // ─── Difficulty 3 (questions 101–120) ────────────────────────────────────────
  {
    id: "basic-types-101",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `x` at the marked line?",
    code: `function fn(x: string | number | null) {
  if (x == null) return; // loose equality
  // x here?
}`,
    options: ["string | number | null", "string | number", "string | number | undefined", "never"],
    correct: 1,
    explanation:
      "Loose equality `x == null` is true for both `null` and `undefined`. After the early return, TypeScript narrows `x` to `string | number` — both `null` and `undefined` are excluded from the remaining type.",
  },
  {
    id: "basic-types-102",
    module: "basic-types",
    difficulty: 3,
    question: "Why does this code compile without error even though the function body clearly returns a value?",
    code: `type VoidFn = () => void;
const fn: VoidFn = () => {
  return "hello";
};`,
    options: [
      "It does not compile; this is a type error",
      "Contextual void return type allows implementations to return values; the value is discarded",
      "TypeScript infers the type as () => string and ignores the annotation",
      "void and string are compatible types",
    ],
    correct: 1,
    explanation:
      "When a function is contextually typed with `() => void`, TypeScript permits implementations that return a value. This is intentional and enables patterns like passing `[].push` to `forEach`. The return value is simply ignored by the caller.",
  },
  {
    id: "basic-types-103",
    module: "basic-types",
    difficulty: 3,
    question: "What is the type of `x` inside each branch?",
    code: `function process(x: string | number | boolean) {
  if (typeof x === "string") {
    // A: x is?
  } else if (typeof x === "number") {
    // B: x is?
  } else {
    // C: x is?
  }
}`,
    options: [
      "A: string, B: number, C: boolean",
      "A: string, B: number | boolean, C: boolean",
      "A: string | number | boolean, B: number, C: boolean",
      "A: string, B: number, C: never",
    ],
    correct: 0,
    explanation:
      "Each `typeof` guard narrows progressively. In branch A, `x` is `string`. In branch B, `string` has been eliminated so `x` is `number`. In the final `else`, both `string` and `number` are eliminated, leaving `boolean`.",
  },
  {
    id: "basic-types-104",
    module: "basic-types",
    difficulty: 3,
    question: "What type does `x` have after both checks in this code?",
    code: `function fn(x: unknown) {
  if (typeof x === "object" && x !== null) {
    // x here?
  }
}`,
    options: ["object", "unknown", "Record<string, unknown>", "{}"],
    correct: 0,
    explanation:
      "`typeof x === \"object\"` narrows `unknown` to `object | null`. The subsequent `x !== null` guard removes `null`, leaving `object`.",
  },
  {
    id: "basic-types-105",
    module: "basic-types",
    difficulty: 3,
    question: "Which of the following correctly uses a `unique symbol` as an object key?",
    code: `const KEY: unique symbol = Symbol("key");
const obj = {
  [KEY]: "value"
};
// How do you access it?`,
    options: [
      'obj["key"]',
      'obj[Symbol("key")]',
      "obj[KEY]",
      'obj["unique symbol"]',
    ],
    correct: 2,
    explanation:
      "A `unique symbol` is a distinct type tied to a specific `const`. You must use the exact same `const` binding (`KEY`) to access the property. `Symbol(\"key\")` creates a new, different symbol each time.",
  },
  {
    id: "basic-types-106",
    module: "basic-types",
    difficulty: 3,
    question: "What is the TypeScript type error in this code?",
    code: `function divide(a: bigint, b: bigint): bigint {
  return a / b;
}
divide(10n, 0n);`,
    options: [
      "BigInt division by zero is a type error",
      "No type error; division by zero is a runtime concern, not a compile-time one",
      "bigint does not support the / operator",
      "The return type should be number, not bigint",
    ],
    correct: 1,
    explanation:
      "TypeScript does not check for division-by-zero mathematically. The code is type-correct — `bigint / bigint` returns `bigint`. Division by zero for `bigint` throws a `RangeError` at runtime.",
  },
  {
    id: "basic-types-107",
    module: "basic-types",
    difficulty: 3,
    question: "What is the inferred type of `y` here, and why?",
    code: `let x: any = "hello";
let y = x;`,
    options: [
      "string, because TypeScript inspects the runtime value",
      "any, because any spreads to variables assigned from it",
      "unknown, because assignment from any is unsafe",
      "never, because the type is indeterminate",
    ],
    correct: 1,
    explanation:
      "Assigning an `any`-typed variable to another variable propagates the `any` type. TypeScript does not inspect the runtime value — it only has the declared type `any` to work with.",
  },
  {
    id: "basic-types-108",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of the template literal `t`?",
    code: `const lang = "TypeScript" as const;
const t = \`Hello, \${lang}!\`;`,
    options: [
      "string",
      '"Hello, TypeScript!"',
      '`Hello, ${string}!`',
      '"Hello, " | "TypeScript" | "!"',
    ],
    correct: 1,
    explanation:
      "When all interpolations are string literal types (here `\"TypeScript\"` via `as const`), TypeScript resolves the template literal to a concrete string literal type: `\"Hello, TypeScript!\"`.",
  },
  {
    id: "basic-types-109",
    module: "basic-types",
    difficulty: 3,
    question: "What happens to the type of `x` when control flow exits a `never`-returning function?",
    code: `function fail(msg: string): never {
  throw new Error(msg);
}

function example(x: string | null): string {
  if (x === null) fail("null not allowed");
  return x;
}`,
    options: [
      "TypeScript errors: x is still string | null after fail()",
      "Valid: after fail(), x is narrowed to string because never removes the null branch",
      "Valid only if fail() is inlined",
      "TypeScript errors: never cannot be used as a guard",
    ],
    correct: 1,
    explanation:
      "A call to a `never`-returning function is treated as unreachable code for the branches that follow. After `fail(\"null not allowed\")`, TypeScript narrows `x` to `string` because the `null` branch can never continue.",
  },
  {
    id: "basic-types-110",
    module: "basic-types",
    difficulty: 3,
    question: "What is the type of `x` in the intersection `string & { length: 5 }`?",
    options: [
      "A string constrained to length 5",
      "An object with a length property of 5",
      "never — TypeScript cannot verify the constraint",
      "string, because the object part is ignored",
    ],
    correct: 0,
    explanation:
      "`string & { length: 5 }` is technically valid — it represents a string value whose `length` property must be the literal `5`. TypeScript does not reduce it to `never`. However, such a constraint is rarely useful in practice and cannot be satisfied by typical string literals.",
  },
  {
    id: "basic-types-111",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript report as the type of `z`?",
    code: `const x: unique symbol = Symbol();
const y: unique symbol = Symbol();
type Z = typeof x | typeof y;`,
    options: [
      "symbol",
      "unique symbol",
      "typeof x | typeof y",
      "never",
    ],
    correct: 2,
    explanation:
      "Each `unique symbol` is its own distinct type. `typeof x` and `typeof y` are different types and do not simplify to a common base. The union is expressed as `typeof x | typeof y`.",
  },
  {
    id: "basic-types-112",
    module: "basic-types",
    difficulty: 3,
    question: "What is the difference between these two function signatures regarding `never`?",
    code: `function a(): void { throw new Error(); }
function b(): never { throw new Error(); }`,
    options: [
      "No difference: both represent functions that throw",
      "b() can be used in positions requiring never; a() cannot because void is not assignable to never",
      "a() is the correct form; never as a return type is invalid",
      "b() causes a compile error because it has no explicit return",
    ],
    correct: 1,
    explanation:
      "A `void` function technically could return normally. A `never` function makes a type-level promise that it will never return. Only a `never` return type can satisfy a `never` requirement (e.g., as a branch in an exhaustiveness check).",
  },
  {
    id: "basic-types-113",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `result`?",
    code: `const a = 1 as const;
const b = 2 as const;
type Result = \`\${typeof a}-\${typeof b}\`;`,
    options: [
      "string",
      '"1-2"',
      '`${1}-${2}`',
      "number",
    ],
    correct: 1,
    explanation:
      "`typeof a` is `1` and `typeof b` is `2`. Template literal types with numeric literal interpolations produce a concrete string literal type: `\"1-2\"`.",
  },
  {
    id: "basic-types-114",
    module: "basic-types",
    difficulty: 3,
    question: "What is the compile-time behavior of assigning `any` to `unknown` and then using the `unknown` value?",
    code: `const a: any = getUntrustedData();
const b: unknown = a;
b.toString(); // line 3`,
    options: [
      "Line 3 compiles fine because the value came from any",
      "Line 3 is a type error: Object is of type 'unknown'",
      "Line 3 compiles fine because toString() exists on all types",
      "Line 3 is a type error only if strict mode is disabled",
    ],
    correct: 1,
    explanation:
      "Once a value is typed as `unknown`, the stricter `unknown` rules apply regardless of its origin. Property access and method calls on `unknown` require narrowing first.",
  },
  {
    id: "basic-types-115",
    module: "basic-types",
    difficulty: 3,
    question: "Why does this code produce a type error?",
    code: `type Flag = 0 | 1;
const f: Flag = 0;
const g: Flag = f + 1;`,
    options: [
      "Arithmetic on literal types is not allowed",
      "f + 1 produces type number, which is not assignable to Flag (0 | 1)",
      "1 is not assignable to Flag",
      "No error: f + 1 evaluates to 1 which is in Flag",
    ],
    correct: 1,
    explanation:
      "The `+` operator on `0 | 1` and `1` produces the type `number`, not `0 | 1 | 2`. TypeScript widens arithmetic results to `number`. Assigning `number` to the literal union `0 | 1` is a type error.",
  },
  {
    id: "basic-types-116",
    module: "basic-types",
    difficulty: 3,
    question: "What is the inferred type of `x` here?",
    code: `declare function identity<T>(x: T): T;
const x = identity(null);`,
    options: ["null", "any", "undefined", "object"],
    correct: 0,
    explanation:
      "TypeScript infers `T` as `null` from the argument. The return type is therefore `null`. This demonstrates that `null` is a valid type argument and is not widened in this context.",
  },
  {
    id: "basic-types-117",
    module: "basic-types",
    difficulty: 3,
    question: "What is the TypeScript error on line 3?",
    code: `const x = 10n;
const y = 20;
const z = x + y; // line 3`,
    options: [
      "Operator '+' cannot be applied to types 'bigint' and 'number'",
      "bigint overflow",
      "number is not assignable to bigint",
      "No error: JavaScript coerces the types",
    ],
    correct: 0,
    explanation:
      "TypeScript explicitly forbids mixing `bigint` and `number` in arithmetic. The error is: `Operator '+' cannot be applied to types 'bigint' and 'number'`.",
  },
  {
    id: "basic-types-118",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `entries`?",
    code: `const config = { host: "localhost", port: 8080 } as const;
type Entries = typeof config;`,
    options: [
      "{ host: string; port: number }",
      "{ readonly host: string; readonly port: number }",
      '{ readonly host: "localhost"; readonly port: 8080 }',
      "Record<string, string | number>",
    ],
    correct: 2,
    explanation:
      "`as const` narrows all property values to their literal types and marks all properties `readonly`. The resulting type is `{ readonly host: \"localhost\"; readonly port: 8080 }`.",
  },
  {
    id: "basic-types-119",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer for the type of `result` in this code?",
    code: `type Status = "active" | "inactive";
type PrefixedStatus = \`status-\${Status}\`;`,
    options: [
      "string",
      '"status-active" | "status-inactive"',
      '"status-active | status-inactive"',
      'status-${Status}',
    ],
    correct: 1,
    explanation:
      "TypeScript distributes template literal types over union members. `\\`status-${Status}\\`` expands to the union `\"status-active\" | \"status-inactive\"`.",
  },
  {
    id: "basic-types-120",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript report as the type of `val` inside the `if` block?",
    code: `function check(val: string | number | null | undefined) {
  if (val !== null && val !== undefined) {
    // val here?
  }
}`,
    options: [
      "string | number | null | undefined",
      "string | number",
      "NonNullable<string | number | null | undefined>",
      "Both B and C — they are the same type",
    ],
    correct: 3,
    explanation:
      "After excluding `null` and `undefined` via strict inequality guards, TypeScript narrows `val` to `string | number`. `NonNullable<string | number | null | undefined>` also evaluates to `string | number`, so options B and C describe the same type.",
  },
];
