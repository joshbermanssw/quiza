import { Question } from "@/types";

export const basicTypesQuestions: Question[] = [
  // ─── Difficulty 1 (questions 001–020) ────────────────────────────────────────
  {
    id: "basic-types-001",
    module: "basic-types",
    difficulty: 1,
    question: "Which of the following correctly annotates a variable as a number?",
    code: `let age: number = 30;`,
    options: [
      "let age: number = 30;",
      "let age = number(30);",
      "number let age = 30;",
      "let age as number = 30;",
    ],
    correct: 0,
    explanation:
      "TypeScript uses colon syntax for type annotations: `variable: type`. The other forms are not valid TypeScript.",
  },
  {
    id: "basic-types-002",
    module: "basic-types",
    difficulty: 1,
    question: "What type does TypeScript infer for the variable `x` here?",
    code: `let x = "hello";`,
    options: ["string", "any", "unknown", "object"],
    correct: 0,
    explanation:
      "TypeScript infers the type from the initializer. Because `\"hello\"` is a string literal, `x` is inferred as `string`.",
  },
  {
    id: "basic-types-003",
    module: "basic-types",
    difficulty: 1,
    question: "Which keyword is used to declare a variable whose type is explicitly unknown at the time of declaration?",
    options: ["any", "unknown", "void", "never"],
    correct: 1,
    explanation:
      "`unknown` is the type-safe counterpart to `any`. You must narrow the type before performing most operations on an `unknown` value.",
  },
  {
    id: "basic-types-004",
    module: "basic-types",
    difficulty: 1,
    question: "What is the return type of a function that never returns a value (i.e., has no `return` statement)?",
    code: `function greet(): ??? {
  console.log("hi");
}`,
    options: ["null", "undefined", "void", "never"],
    correct: 2,
    explanation:
      "`void` is the conventional return type for functions that do not return a meaningful value. `never` is reserved for functions that never complete (e.g., they throw or loop infinitely).",
  },
  {
    id: "basic-types-005",
    module: "basic-types",
    difficulty: 1,
    question: "Which of the following is NOT a TypeScript primitive type?",
    options: ["string", "boolean", "float", "symbol"],
    correct: 2,
    explanation:
      "TypeScript does not have a `float` type. Floating-point numbers are represented by the `number` type, which covers both integers and floats.",
  },
  {
    id: "basic-types-006",
    module: "basic-types",
    difficulty: 1,
    question: "What does TypeScript infer as the type of `flag` in the following code?",
    code: `let flag = true;`,
    options: ["boolean", "true", "any", "number"],
    correct: 0,
    explanation:
      "When a `let` variable is initialised with `true`, TypeScript widens the type to `boolean`. (A `const` would give the literal type `true`.)",
  },
  {
    id: "basic-types-007",
    module: "basic-types",
    difficulty: 1,
    question: "Which annotation correctly marks a parameter as optional in a function?",
    code: `function log(message?: string) {}`,
    options: [
      "message?: string",
      "message: string?",
      "optional message: string",
      "message: string | void",
    ],
    correct: 0,
    explanation:
      "TypeScript uses a `?` immediately after the parameter name to mark it optional. The type becomes `string | undefined` internally.",
  },
  {
    id: "basic-types-008",
    module: "basic-types",
    difficulty: 1,
    question: "What does the `any` type allow that most other types do not?",
    options: [
      "Declaring variables without an initializer",
      "Bypassing all type checks for that value",
      "Using a value as both a number and a string simultaneously",
      "Making a variable read-only",
    ],
    correct: 1,
    explanation:
      "`any` opts out of type checking entirely. You can call arbitrary methods, assign it to any type, and assign any type to it — all without a compiler error.",
  },
  {
    id: "basic-types-009",
    module: "basic-types",
    difficulty: 1,
    question: "Which of the following is a valid boolean literal assignment?",
    code: `const isReady: boolean = ???;`,
    options: ["1", "\"true\"", "false", "Boolean"],
    correct: 2,
    explanation:
      "Only `true` and `false` are valid boolean values. `1`, `\"true\"`, and `Boolean` (the constructor) are not assignable to `boolean`.",
  },
  {
    id: "basic-types-010",
    module: "basic-types",
    difficulty: 1,
    question: "What is the type of `value` after this declaration?",
    code: `const value = 42;`,
    options: ["number", "42", "integer", "any"],
    correct: 1,
    explanation:
      "When you use `const`, TypeScript infers the narrowest possible type — the numeric literal type `42` — rather than the broad `number` type.",
  },
  {
    id: "basic-types-011",
    module: "basic-types",
    difficulty: 1,
    question: "How do you annotate a variable that can hold either a string or a number?",
    code: `let id: ??? = \"abc\";`,
    options: ["string | number", "string & number", "string or number", "(string, number)"],
    correct: 0,
    explanation:
      "The union type `string | number` means the variable can hold a value of either type. `&` creates an intersection, not a union.",
  },
  {
    id: "basic-types-012",
    module: "basic-types",
    difficulty: 1,
    question: "What does TypeScript infer as the type of `items`?",
    code: `const items = [1, 2, 3];`,
    options: ["number[]", "[number, number, number]", "any[]", "Array"],
    correct: 0,
    explanation:
      "TypeScript infers `number[]` (an array of numbers) from an array literal containing only number values.",
  },
  {
    id: "basic-types-013",
    module: "basic-types",
    difficulty: 1,
    question: "Which statement about `null` and `undefined` is correct in strict TypeScript?",
    options: [
      "They are interchangeable types",
      "A variable typed `string` can also hold `null`",
      "`null` and `undefined` are their own distinct types",
      "`undefined` is a subtype of `null`",
    ],
    correct: 2,
    explanation:
      "With `strictNullChecks` enabled (the default in strict mode), `null` and `undefined` are distinct types and are not assignable to other types without an explicit union.",
  },
  {
    id: "basic-types-014",
    module: "basic-types",
    difficulty: 1,
    question: "What is the correct way to annotate a string variable and immediately assign it?",
    options: [
      "string name = \"Alice\";",
      "let name: string = \"Alice\";",
      "let string name = \"Alice\";",
      "let name as string = \"Alice\";",
    ],
    correct: 1,
    explanation:
      "TypeScript annotation syntax places the type after the variable name, separated by a colon: `let name: string = \"Alice\";`.",
  },
  {
    id: "basic-types-015",
    module: "basic-types",
    difficulty: 1,
    question: "What does the `void` type represent?",
    options: [
      "A value that can be anything",
      "The absence of a return value",
      "A nullable value",
      "An empty object",
    ],
    correct: 1,
    explanation:
      "`void` represents the absence of a return value, most commonly used as the return type of functions that only produce side effects.",
  },
  {
    id: "basic-types-016",
    module: "basic-types",
    difficulty: 1,
    question: "Which of the following will cause a TypeScript compiler error?",
    code: `let score: number = \"ten\";`,
    options: [
      "It is valid because JavaScript is dynamically typed",
      "It is valid because \"ten\" can be converted to a number",
      "It causes an error: Type 'string' is not assignable to type 'number'",
      "It causes an error only at runtime",
    ],
    correct: 2,
    explanation:
      "TypeScript enforces types at compile time. Assigning a string to a `number`-annotated variable produces a type error.",
  },
  {
    id: "basic-types-017",
    module: "basic-types",
    difficulty: 1,
    question: "What is a string literal type in TypeScript?",
    options: [
      "A type that represents any string value",
      "A type that represents exactly one specific string value",
      "A type alias for the built-in String object",
      "A type used only in template literals",
    ],
    correct: 1,
    explanation:
      "A string literal type (e.g. `\"hello\"`) restricts the variable to hold only that exact string value, enabling precise type checking.",
  },
  {
    id: "basic-types-018",
    module: "basic-types",
    difficulty: 1,
    question: "What type is inferred for `direction` here?",
    code: `const direction = \"north\";`,
    options: ["string", "\"north\"", "any", "Direction"],
    correct: 1,
    explanation:
      "`const` declarations are narrowed to their literal type. Because `direction` can never change, TypeScript infers the string literal type `\"north\"`.",
  },
  {
    id: "basic-types-019",
    module: "basic-types",
    difficulty: 1,
    question: "Which of these values is NOT assignable to type `string`?",
    options: ["\"hello\"", "`world`", "String(123)", "123"],
    correct: 3,
    explanation:
      "The number `123` is not a string. `\"hello\"`, a template literal, and `String(123)` all produce string values.",
  },
  {
    id: "basic-types-020",
    module: "basic-types",
    difficulty: 1,
    question: "Which annotation declares an array of strings?",
    options: ["string[]", "Array(string)", "string{}", "[string]"],
    correct: 0,
    explanation:
      "`string[]` is the shorthand syntax for an array of strings. The equivalent generic form is `Array<string>`.",
  },

  // ─── Difficulty 2 (questions 021–040) ────────────────────────────────────────
  {
    id: "basic-types-021",
    module: "basic-types",
    difficulty: 2,
    question: "What does TypeScript infer as the return type of this function?",
    code: `function add(a: number, b: number) {
  return a + b;
}`,
    options: ["number", "any", "string | number", "void"],
    correct: 0,
    explanation:
      "TypeScript infers the return type from the `return` statement. Since `a + b` where both operands are `number` yields `number`, the return type is inferred as `number`.",
  },
  {
    id: "basic-types-022",
    module: "basic-types",
    difficulty: 2,
    question: "What is the difference between `unknown` and `any`?",
    options: [
      "There is no difference; they are aliases",
      "You can perform any operation on `any`, but you must narrow `unknown` first",
      "You can narrow `any`, but not `unknown`",
      "`unknown` disables all type checks; `any` does not",
    ],
    correct: 1,
    explanation:
      "`any` completely bypasses the type system. `unknown` requires you to narrow the type (e.g. with `typeof` or a type guard) before you can use the value in type-sensitive ways.",
  },
  {
    id: "basic-types-023",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following correctly assigns a `bigint` literal?",
    options: ["const big = 9007199254740993;", "const big = 9007199254740993n;", "const big: bigint = BigInt(\"large\");", "const big = bigint(9007199254740993);"],
    correct: 1,
    explanation:
      "`bigint` literals use the `n` suffix. `BigInt(\"large\")` would throw at runtime because `\"large\"` is not a valid integer string. There is no `bigint()` function.",
  },
  {
    id: "basic-types-024",
    module: "basic-types",
    difficulty: 2,
    question: "What happens when you try to add a `number` and a `bigint` directly?",
    code: `const a = 10n;
const b = 5;
const c = a + b;`,
    options: [
      "c is 15n",
      "c is 15",
      "TypeScript emits a type error",
      "The result is silently converted to number",
    ],
    correct: 2,
    explanation:
      "TypeScript does not allow mixing `bigint` and `number` in arithmetic operations. You must explicitly convert one to the other.",
  },
  {
    id: "basic-types-025",
    module: "basic-types",
    difficulty: 2,
    question: "What does the `never` type represent?",
    options: [
      "A function that returns nothing",
      "A value that can never occur",
      "A variable that is never used",
      "An empty union type alias",
    ],
    correct: 1,
    explanation:
      "`never` represents a value that can never exist — typically the return type of a function that always throws or loops forever, or the result of an exhausted union in type narrowing.",
  },
  {
    id: "basic-types-026",
    module: "basic-types",
    difficulty: 2,
    question: "What is the inferred type of `x` after this narrowing block?",
    code: `let x: string | number = getData();
if (typeof x === "string") {
  // what is x here?
}`,
    options: ["string | number", "string", "number", "unknown"],
    correct: 1,
    explanation:
      "Inside the `if` block, TypeScript narrows `x` to `string` because the `typeof` guard has already established it cannot be `number` in that branch.",
  },
  {
    id: "basic-types-027",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following is a valid `symbol` declaration?",
    options: [
      "const s: symbol = Symbol(\"id\");",
      "const s: symbol = symbol(\"id\");",
      "const s = new Symbol(\"id\");",
      "const s: Symbol = symbol(\"id\");",
    ],
    correct: 0,
    explanation:
      "`Symbol` (capital S) is a function, not a constructor — calling `new Symbol()` throws. The lowercase `symbol` type annotation is correct. `Symbol(\"id\")` creates a unique symbol value.",
  },
  {
    id: "basic-types-028",
    module: "basic-types",
    difficulty: 2,
    question: "What is the key difference between `symbol` and `unique symbol` in TypeScript?",
    options: [
      "They are identical; `unique symbol` is just an alias",
      "`unique symbol` is a subtype of `symbol` that represents a single specific symbol value",
      "`symbol` can only be used as an object key; `unique symbol` can be used anywhere",
      "`unique symbol` allows two symbols to be equal",
    ],
    correct: 1,
    explanation:
      "`unique symbol` is a distinct subtype tied to a specific `const` declaration, allowing TypeScript to distinguish one symbol from another at the type level.",
  },
  {
    id: "basic-types-029",
    module: "basic-types",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `result`?",
    code: `const result = Math.random() > 0.5 ? "yes" : 42;`,
    options: ["string | number", "string | 42", "\"yes\" | 42", "any"],
    correct: 2,
    explanation:
      "Because both branches of the ternary are `const`-like expressions, TypeScript infers the union of their literal types: `\"yes\" | 42`.",
  },
  {
    id: "basic-types-030",
    module: "basic-types",
    difficulty: 2,
    question: "What error does this code produce?",
    code: `function fail(): never {
  return "oops";
}`,
    options: [
      "No error; the function returns 'oops'",
      "Type 'string' is not assignable to type 'never'",
      "A function returning never cannot have a return statement",
      "Runtime error: never is not a valid return type",
    ],
    correct: 1,
    explanation:
      "A function declared to return `never` must never actually return. Returning a `string` value violates that contract and produces a type error.",
  },
  {
    id: "basic-types-031",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following demonstrates correct type narrowing with `null`?",
    code: `function process(value: string | null) {
  ???
  console.log(value.toUpperCase());
}`,
    options: [
      "if (value !== null) {",
      "if (typeof value !== null) {",
      "if (value != undefined) {",
      "if (value) { // always safe",
    ],
    correct: 0,
    explanation:
      "`value !== null` is the strict equality check that narrows `string | null` to `string`. `typeof value !== null` is incorrect because `typeof` returns a string and null is not a valid typeof result to compare against. Loose `!= undefined` would also exclude `undefined` but is less explicit.",
  },
  {
    id: "basic-types-032",
    module: "basic-types",
    difficulty: 2,
    question: "What is the type of `x` after this assignment?",
    code: `let x: unknown = \"hello\";
let y = x as string;`,
    options: ["unknown", "string", "any", "never"],
    correct: 1,
    explanation:
      "The `as string` type assertion tells the compiler to treat `x` as `string`. The resulting type of `y` is `string`. Note that type assertions do not perform runtime checks.",
  },
  {
    id: "basic-types-033",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following correctly uses a numeric literal type?",
    code: `let status: 0 | 1 | 2 = ???;`,
    options: ["3", "\"1\"", "1", "true"],
    correct: 2,
    explanation:
      "Only the values `0`, `1`, or `2` are valid for the union literal type `0 | 1 | 2`. `3` is outside the set, and `\"1\"` is a string.",
  },
  {
    id: "basic-types-034",
    module: "basic-types",
    difficulty: 2,
    question: "What does this code output, and what does TypeScript infer?",
    code: `const a = 1 + 2;`,
    options: [
      "Output: 3, inferred type: 3",
      "Output: 3, inferred type: number",
      "Output: \"12\", inferred type: string",
      "Output: 3, inferred type: 1 | 2",
    ],
    correct: 1,
    explanation:
      "Even though both operands are literal types, the result of `+` on numbers is widened to `number`, not to the literal `3`.",
  },
  {
    id: "basic-types-035",
    module: "basic-types",
    difficulty: 2,
    question: "Which is the correct way to widen a `const` literal type to its base type?",
    code: `const direction = "north" as ???;`,
    options: ["string", "any", "unknown", "literal"],
    correct: 0,
    explanation:
      "Using `as string` (or annotating `: string`) widens the inferred literal type `\"north\"` to the broader `string` type.",
  },
  {
    id: "basic-types-036",
    module: "basic-types",
    difficulty: 2,
    question: "What happens when you assign `undefined` to a `void`-typed variable?",
    code: `let v: void = undefined;`,
    options: [
      "TypeScript error: undefined is not void",
      "Valid; undefined is assignable to void",
      "Valid, but only in strict mode",
      "TypeScript error: void cannot be used as a variable type",
    ],
    correct: 1,
    explanation:
      "`undefined` is assignable to `void`. In fact, `void` and `undefined` overlap: a function returning `undefined` satisfies a `() => void` type.",
  },
  {
    id: "basic-types-037",
    module: "basic-types",
    difficulty: 2,
    question: "Which statement correctly describes type inference for `let` vs `const`?",
    options: [
      "`let` infers literal types; `const` infers base types",
      "`const` infers literal types; `let` infers base types",
      "Both always infer the same type",
      "Neither performs type inference",
    ],
    correct: 1,
    explanation:
      "`const` variables can never be reassigned, so TypeScript infers the narrowest (literal) type. `let` variables can change, so TypeScript infers the wider base type to accommodate future assignments.",
  },
  {
    id: "basic-types-038",
    module: "basic-types",
    difficulty: 2,
    question: "What is the type of `mixed` here?",
    code: `let mixed: any = 5;
mixed = \"hello\";
mixed = true;`,
    options: [
      "number | string | boolean",
      "any",
      "unknown",
      "TypeScript error on reassignment",
    ],
    correct: 1,
    explanation:
      "A variable typed `any` remains `any` regardless of what value is assigned to it. All operations on `any` are permitted without error.",
  },
  {
    id: "basic-types-039",
    module: "basic-types",
    difficulty: 2,
    question: "What does the `satisfies` operator do (TypeScript 4.9+)?",
    code: `const palette = {
  red: [255, 0, 0],
  green: \"#00ff00\",
} satisfies Record<string, string | number[]>;`,
    options: [
      "Casts `palette` to `Record<string, string | number[]>`, losing specific types",
      "Validates that `palette` matches the type but preserves the inferred literal types of each property",
      "Creates a new type alias for `palette`",
      "Is equivalent to `as Record<string, string | number[]>`",
    ],
    correct: 1,
    explanation:
      "`satisfies` checks that the value conforms to the given type without widening it. Unlike `as`, it does not lose the specific inferred types of each property.",
  },
  {
    id: "basic-types-040",
    module: "basic-types",
    difficulty: 2,
    question: "Which of the following correctly declares a tuple type with a string and a number?",
    options: [
      "let pair: [string, number] = [\"Alice\", 30];",
      "let pair: (string, number) = [\"Alice\", 30];",
      "let pair: string | number[] = [\"Alice\", 30];",
      "let pair: {string, number} = [\"Alice\", 30];",
    ],
    correct: 0,
    explanation:
      "Tuples are declared with bracket notation: `[string, number]` means an array with exactly a string at index 0 and a number at index 1.",
  },

  // ─── Difficulty 3 (questions 041–060) ────────────────────────────────────────
  {
    id: "basic-types-041",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `x` at the point marked `// here`?",
    code: `function example(x: string | number | boolean) {
  if (typeof x === "string") return;
  if (typeof x === "number") return;
  // here
}`,
    options: ["string | number | boolean", "boolean", "never", "unknown"],
    correct: 1,
    explanation:
      "After the two early returns, the `string` and `number` branches have been exhausted. TypeScript narrows the remaining type to `boolean`.",
  },
  {
    id: "basic-types-042",
    module: "basic-types",
    difficulty: 3,
    question: "What is the type of `x` in the `default` branch here?",
    code: `type Shape = { kind: \"circle\" } | { kind: \"square\" };

function area(s: Shape) {
  switch (s.kind) {
    case "circle": return 1;
    case "square": return 2;
    default:
      const x = s; // exhaustiveness check
  }
}`,
    options: ["Shape", "never", "{ kind: string }", "unknown"],
    correct: 1,
    explanation:
      "TypeScript has narrowed away all members of the `Shape` union in the prior cases. In the `default` branch, `s` has type `never`, which is the standard exhaustiveness check pattern.",
  },
  {
    id: "basic-types-043",
    module: "basic-types",
    difficulty: 3,
    question: "What does `as const` do to an array literal?",
    code: `const arr = [1, 2, 3] as const;`,
    options: [
      "Infers arr as number[]",
      "Infers arr as readonly [1, 2, 3]",
      "Infers arr as [number, number, number]",
      "Prevents the array from being used at runtime",
    ],
    correct: 1,
    explanation:
      "`as const` makes every value in the array a literal type and marks the tuple `readonly`. The inferred type is `readonly [1, 2, 3]`.",
  },
  {
    id: "basic-types-044",
    module: "basic-types",
    difficulty: 3,
    question: "Why does this code produce a TypeScript error?",
    code: `const obj = { x: 10, y: 20 } as const;
obj.x = 5;`,
    options: [
      "obj is not a valid object type",
      "Cannot assign to 'x' because it is a read-only property",
      "5 is not assignable to type 10",
      "Both B and C are correct",
    ],
    correct: 3,
    explanation:
      "`as const` makes all properties `readonly` AND narrows `x` to the literal type `10`. Assigning `5` violates both constraints.",
  },
  {
    id: "basic-types-045",
    module: "basic-types",
    difficulty: 3,
    question: "What is the type of `result` after this expression?",
    code: `const result = (null ?? \"default\");`,
    options: ["string | null", "\"default\"", "null | \"default\"", "string"],
    correct: 1,
    explanation:
      "The nullish coalescing operator `??` returns the right-hand side when the left-hand side is `null` or `undefined`. Since the left side is the literal `null`, TypeScript infers the type as `\"default\"`.",
  },
  {
    id: "basic-types-046",
    module: "basic-types",
    difficulty: 3,
    question: "Which of the following is a `unique symbol` and why?",
    code: `const s1 = Symbol("a");
const s2: unique symbol = Symbol("a");
let s3 = Symbol("a");`,
    options: [
      "Only s2 — because it uses an explicit `unique symbol` annotation",
      "Both s1 and s2 — `const` declarations of Symbol() are always unique symbols",
      "All three — all Symbol() calls produce unique symbols",
      "Only s1 — inference always produces `unique symbol` for const",
    ],
    correct: 1,
    explanation:
      "TypeScript infers `unique symbol` for `const` declarations assigned `Symbol()`. `s2` explicitly annotates it. `s3` uses `let` so it is inferred as `symbol` (the base type), not `unique symbol`.",
  },
  {
    id: "basic-types-047",
    module: "basic-types",
    difficulty: 3,
    question: "What is the inferred return type of this function?",
    code: `function parse(input: string): string | never {
  if (!input) throw new Error("empty");
  return input.trim();
}`,
    options: ["string | never", "string", "never", "string | undefined"],
    correct: 1,
    explanation:
      "`never` is a bottom type — it is a subtype of every type. `string | never` simplifies to `string` because `never` contributes no additional values to the union.",
  },
  {
    id: "basic-types-048",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `value` inside the `if` block?",
    code: `function test(value: unknown) {
  if (typeof value === "bigint") {
    // type of value here?
  }
}`,
    options: ["unknown", "bigint", "number | bigint", "any"],
    correct: 1,
    explanation:
      "`typeof value === \"bigint\"` is a valid type guard. TypeScript narrows `value` to `bigint` inside the `if` block.",
  },
  {
    id: "basic-types-049",
    module: "basic-types",
    difficulty: 3,
    question: "Which of the following is the correct way to assert a value is non-null/non-undefined?",
    code: `const el = document.getElementById(\"app\")???;`,
    options: [
      "as HTMLElement",
      "!",
      "?? null",
      "as NonNullable<HTMLElement>",
    ],
    correct: 1,
    explanation:
      "The non-null assertion operator `!` appended after an expression tells TypeScript the value is definitely not `null` or `undefined`. `as HTMLElement` also works but is a broader cast.",
  },
  {
    id: "basic-types-050",
    module: "basic-types",
    difficulty: 3,
    question: "What is the type of `x` after this double assertion, and is it safe?",
    code: `const x = \"hello\" as unknown as number;`,
    options: [
      "string — the double assertion is ignored",
      "number — TypeScript allows this, but it bypasses safety",
      "never — conflicting types produce never",
      "unknown — the intermediate cast dominates",
    ],
    correct: 1,
    explanation:
      "Casting first to `unknown` then to any target type is a well-known escape hatch. TypeScript accepts it and reports the type as `number`, but there is no runtime conversion — it is unsafe.",
  },
  {
    id: "basic-types-051",
    module: "basic-types",
    difficulty: 3,
    question: "What is wrong with this code?",
    code: `function identity<T>(arg: T): T {
  return arg;
}
const result: number = identity<string>(\"hi\");`,
    options: [
      "Generic functions cannot have explicit type arguments",
      "Type 'string' is not assignable to type 'number'",
      "identity must return void",
      "Nothing is wrong; TypeScript coerces the types",
    ],
    correct: 1,
    explanation:
      "`identity<string>(\"hi\")` returns type `string`. Assigning a `string` to a `number`-typed variable produces: `Type 'string' is not assignable to type 'number'`.",
  },
  {
    id: "basic-types-052",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `obj.value` here?",
    code: `const obj = { value: \"hello\" } as const;`,
    options: ["string", "\"hello\"", "readonly string", "const string"],
    correct: 1,
    explanation:
      "`as const` narrows all property values to their literal types. `obj.value` is inferred as the string literal type `\"hello\"`, not `string`.",
  },
  {
    id: "basic-types-053",
    module: "basic-types",
    difficulty: 3,
    question: "What is the result of intersecting `string` and `number`?",
    code: `type Impossible = string & number;`,
    options: ["string", "number", "never", "unknown"],
    correct: 2,
    explanation:
      "No value can simultaneously be both `string` and `number`. The intersection of two incompatible primitive types resolves to `never`.",
  },
  {
    id: "basic-types-054",
    module: "basic-types",
    difficulty: 3,
    question: "Which of the following correctly declares a readonly tuple?",
    options: [
      "const t: readonly [string, number] = [\"a\", 1];",
      "const t: [readonly string, readonly number] = [\"a\", 1];",
      "const t: [string, number] as const = [\"a\", 1];",
      "const t: Readonly<[string, number]> = [\"a\", 1];",
    ],
    correct: 0,
    explanation:
      "Prefixing the tuple type with `readonly` makes the entire tuple immutable. Option D (`Readonly<[string, number]>`) also works but is less idiomatic for tuples. Options B and C are not valid syntax.",
  },
  {
    id: "basic-types-055",
    module: "basic-types",
    difficulty: 3,
    question: "Given `strictNullChecks: true`, which assignment causes a type error?",
    code: `let a: string = undefined;
let b: string | undefined = undefined;
let c: string | null = null;
let d: null = undefined;`,
    options: ["b", "c", "a and d", "All of them"],
    correct: 2,
    explanation:
      "With strict null checks, `undefined` is not assignable to `string` (error for `a`), and `undefined` is not assignable to `null` (error for `d`). `b` and `c` are correctly typed to allow their respective nullish values.",
  },
  {
    id: "basic-types-056",
    module: "basic-types",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `x` at the comment?",
    code: `let x: string | undefined;
x = \"hello\";
x = undefined;
// type of x here?`,
    options: ["string", "undefined", "string | undefined", "never"],
    correct: 2,
    explanation:
      "Flow analysis does not permanently narrow `let` variables after multiple assignments — the declared type `string | undefined` is retained. At the comment, `x` is still typed as `string | undefined`.",
  },
  {
    id: "basic-types-057",
    module: "basic-types",
    difficulty: 3,
    question: "Which of the following correctly uses a `bigint` in a conditional check?",
    code: `const n = 100n;
if (typeof n === ???) {
  // n is bigint here
}`,
    options: ["\"bigint\"", "\"number\"", "bigint", "BigInt"],
    correct: 0,
    explanation:
      "`typeof` returns the string `\"bigint\"` for `bigint` values. This is one of the valid `typeof` strings alongside `\"number\"`, `\"string\"`, `\"boolean\"`, `\"symbol\"`, `\"object\"`, `\"function\"`, and `\"undefined\"`.",
  },
  {
    id: "basic-types-058",
    module: "basic-types",
    difficulty: 3,
    question: "What does the following code demonstrate about `void` as a return type constraint?",
    code: `type Callback = () => void;
const cb: Callback = () => 42;`,
    options: [
      "A type error: () => number is not assignable to () => void",
      "Valid: contextual void return type allows any return value; it is just ignored",
      "Valid only if 42 is the literal type passed through",
      "A runtime error when cb is called",
    ],
    correct: 1,
    explanation:
      "When a function type has a `void` return type in a callback position, TypeScript allows the implementation to return a value — the value is simply discarded. This enables methods like `Array.prototype.forEach` to accept callbacks that happen to return values.",
  },
  {
    id: "basic-types-059",
    module: "basic-types",
    difficulty: 3,
    question: "What is the widened type of `x` after `let x = null`?",
    code: `let x = null;`,
    options: ["null", "undefined", "any", "null | undefined"],
    correct: 0,
    explanation:
      "TypeScript infers `null` for a `let` initialised with `null` when `strictNullChecks` is enabled. Without strict null checks it would widen to `any`, but under modern defaults the inferred type is `null`.",
  },
  {
    id: "basic-types-060",
    module: "basic-types",
    difficulty: 3,
    question: "What does this exhaustive check pattern rely on, and why does it work?",
    code: `function assertNever(x: never): never {
  throw new Error("Unexpected value: " + x);
}

type Direction = "north" | "south" | "east" | "west";

function describe(d: Direction): string {
  switch (d) {
    case "north": return "up";
    case "south": return "down";
    case "east":  return "right";
    case "west":  return "left";
    default: return assertNever(d);
  }
}`,
    options: [
      "It relies on runtime reflection to enumerate union members",
      "It relies on `never` being assignable to no type, so passing a non-exhausted value is a compile error",
      "It relies on `throw` coercing the argument to `never`",
      "It relies on the switch statement guaranteeing all cases are handled",
    ],
    correct: 1,
    explanation:
      "After all union members are handled in the `case` clauses, TypeScript narrows `d` to `never` in the `default` branch. Because nothing is assignable to `never`, adding a new member to `Direction` without adding a `case` causes a compile-time error when `d` is passed to `assertNever`.",
  },
];
