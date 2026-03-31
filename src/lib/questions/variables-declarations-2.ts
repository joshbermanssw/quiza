import { Question } from "@/types";

export const variablesDeclarationsQuestions2: Question[] = [
  // ── Difficulty 1 ─────────────────────────────────────────────────────────────
  {
    id: "variables-declarations-051",
    module: "variables-declarations",
    difficulty: 1,
    question: "What type does TypeScript infer for `color` here?",
    code: `const color = "red" as const;`,
    options: [`"red"`, "string", "const", "readonly string"],
    correct: 0,
    explanation:
      "`as const` on a string literal asserts the narrowest possible type. `color` gets the literal type `\"red\"`, not the wider `string`.",
  },
  {
    id: "variables-declarations-052",
    module: "variables-declarations",
    difficulty: 1,
    question: "What is the value of `b` after this destructuring?",
    code: `const [, b] = [10, 20, 30];
console.log(b);`,
    options: ["10", "20", "30", "undefined"],
    correct: 1,
    explanation:
      "A comma with no variable name skips that element. The first element (10) is skipped, so `b` is assigned the second element, `20`.",
  },
  {
    id: "variables-declarations-053",
    module: "variables-declarations",
    difficulty: 1,
    question: "What is printed?",
    code: `let x = 5;
{
  let x = 10;
  console.log(x);
}
console.log(x);`,
    options: ["10 10", "5 5", "10 5", "5 10"],
    correct: 2,
    explanation:
      "`let` is block-scoped. The inner `let x = 10` creates a new binding that shadows the outer `x` only inside the block. Outside the block, `x` is still `5`.",
  },
  {
    id: "variables-declarations-054",
    module: "variables-declarations",
    difficulty: 1,
    question: "What default value is used when the destructured property is `undefined`?",
    code: `const { name = "Anonymous" } = {};
console.log(name);`,
    options: ["undefined", `""`, "Anonymous", "null"],
    correct: 2,
    explanation:
      "The default value `= \"Anonymous\"` kicks in when the extracted property is `undefined` (including when it is absent). The result is `\"Anonymous\"`.",
  },
  {
    id: "variables-declarations-055",
    module: "variables-declarations",
    difficulty: 1,
    question: "Which of the following is a valid `const` declaration?",
    options: [
      "const x;",
      "const x = undefined;",
      "const;",
      "const 1x = 5;",
    ],
    correct: 1,
    explanation:
      "`const` requires an initializer. `const x = undefined` is valid — `x` is declared and assigned `undefined`. `const x;` would be a syntax error because it lacks an initializer.",
  },
  {
    id: "variables-declarations-056",
    module: "variables-declarations",
    difficulty: 1,
    question: "What is the type of `items` after this declaration?",
    code: `let items = [1, 2, 3];`,
    options: ["[1, 2, 3]", "number[]", "readonly number[]", "Array<1 | 2 | 3>"],
    correct: 1,
    explanation:
      "Arrays declared with `let` (or `const` without `as const`) are widened to `number[]`. No literal types or readonly modifier is applied.",
  },
  {
    id: "variables-declarations-057",
    module: "variables-declarations",
    difficulty: 1,
    question: "What does this swap pattern do?",
    code: `let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);`,
    options: ["1 2", "2 1", "undefined undefined", "SyntaxError"],
    correct: 1,
    explanation:
      "Array destructuring can swap two variables without a temporary. The right-hand side `[b, a]` evaluates to `[2, 1]`, which is then destructured into `a` and `b`.",
  },
  {
    id: "variables-declarations-058",
    module: "variables-declarations",
    difficulty: 1,
    question: "What is the output?",
    code: `const obj = { a: 1 };
const { a } = obj;
console.log(a);`,
    options: ["{ a: 1 }", "1", "undefined", "obj.a"],
    correct: 1,
    explanation:
      "Object destructuring extracts the value of the named property. `a` is assigned `obj.a`, which is `1`.",
  },
  {
    id: "variables-declarations-059",
    module: "variables-declarations",
    difficulty: 1,
    question: "What type does TypeScript infer for `flag` here?",
    code: `const flag = false;`,
    options: ["boolean", "false", "Boolean", "0"],
    correct: 1,
    explanation:
      "`const` with a boolean literal infers the literal type. `flag` has type `false`, not the wider `boolean`.",
  },
  {
    id: "variables-declarations-060",
    module: "variables-declarations",
    difficulty: 1,
    question: "What does this computed property name evaluate to?",
    code: `const key = "name";
const obj = { [key]: "Alice" };
console.log(obj.name);`,
    options: ["undefined", "key", "Alice", "SyntaxError"],
    correct: 2,
    explanation:
      "Computed property names `[expression]` use the evaluated expression as the key. `[key]` becomes `[\"name\"]`, so `obj.name` is `\"Alice\"`.",
  },
  {
    id: "variables-declarations-061",
    module: "variables-declarations",
    difficulty: 1,
    question: "What is the value of `z` here?",
    code: `const { x = 10, y = 20, z = 30 } = { x: 1, y: 2 };
console.log(z);`,
    options: ["undefined", "0", "30", "null"],
    correct: 2,
    explanation:
      "`z` is not present in the source object, so it is `undefined` there. The default value `30` applies, making `z` equal to `30`.",
  },
  {
    id: "variables-declarations-062",
    module: "variables-declarations",
    difficulty: 1,
    question: "Which statement about `const` and objects is correct?",
    code: `const person = { name: "Alice" };
person.name = "Bob";`,
    options: [
      "TypeError: cannot modify a const object",
      "TypeScript error: cannot assign to 'name' because the object is const",
      "No error — const only prevents reassignment of the binding, not mutation of the object's properties",
      "person.name remains 'Alice'",
    ],
    correct: 2,
    explanation:
      "`const` prevents reassigning the variable binding (e.g., `person = something`), but the object itself is still mutable. Modifying `person.name` is perfectly valid.",
  },
  {
    id: "variables-declarations-063",
    module: "variables-declarations",
    difficulty: 1,
    question: "What is the output?",
    code: `const [a = 5, b = 7] = [1];
console.log(a, b);`,
    options: ["1 7", "5 7", "1 undefined", "5 undefined"],
    correct: 0,
    explanation:
      "`a` is assigned `1` from the array (default not needed). `b` is not present in the array, so it defaults to `7`.",
  },
  {
    id: "variables-declarations-064",
    module: "variables-declarations",
    difficulty: 1,
    question: "What type does TypeScript infer for `n`?",
    code: `let n: number;`,
    options: [
      "undefined",
      "number",
      "number | undefined",
      "TypeScript error: must initialize",
    ],
    correct: 1,
    explanation:
      "A `let` variable with an explicit type annotation has exactly that type, regardless of initialization. `n` has type `number`. It is undefined at runtime until assigned, but TypeScript tracks definite assignment separately.",
  },
  {
    id: "variables-declarations-065",
    module: "variables-declarations",
    difficulty: 1,
    question: "Which syntax correctly uses a computed property name in destructuring?",
    options: [
      `const { key } = obj;`,
      `const { [key]: value } = obj;`,
      `const { key: [value] } = obj;`,
      `const { ...key } = obj;`,
    ],
    correct: 1,
    explanation:
      "Computed property names in destructuring follow the pattern `{ [expression]: localName }`. This evaluates the expression and uses the result as the property to extract.",
  },
  {
    id: "variables-declarations-066",
    module: "variables-declarations",
    difficulty: 1,
    question: "What is the type of `rest` in this array destructuring?",
    code: `const [first, second, ...rest] = [1, 2, 3, 4, 5];`,
    options: ["number[]", "[3, 4, 5]", "readonly number[]", "number"],
    correct: 0,
    explanation:
      "The rest element `...rest` in array destructuring collects remaining elements into a regular (mutable) array. Its type is `number[]`.",
  },
  {
    id: "variables-declarations-067",
    module: "variables-declarations",
    difficulty: 1,
    question: "What does `var` scoping inside a function look like?",
    code: `function foo() {
  if (true) {
    var x = 10;
  }
  console.log(x);
}
foo();`,
    options: [
      "ReferenceError: x is not defined",
      "undefined",
      "10",
      "TypeError",
    ],
    correct: 2,
    explanation:
      "`var` is function-scoped, not block-scoped. Even though `x` is declared inside an `if` block, it is accessible throughout the entire function. `console.log(x)` prints `10`.",
  },
  // ── Difficulty 2 ─────────────────────────────────────────────────────────────
  {
    id: "variables-declarations-068",
    module: "variables-declarations",
    difficulty: 2,
    question: "What type does TypeScript infer for `point` with `as const`?",
    code: `const point = { x: 10, y: 20 } as const;`,
    options: [
      "{ x: number; y: number }",
      "{ readonly x: 10; readonly y: 20 }",
      "{ x: 10; y: 20 }",
      "readonly { x: number; y: number }",
    ],
    correct: 1,
    explanation:
      "`as const` makes all properties `readonly` and narrows them to their literal types. The inferred type is `{ readonly x: 10; readonly y: 20 }`.",
  },
  {
    id: "variables-declarations-069",
    module: "variables-declarations",
    difficulty: 2,
    question: "What happens when you use `satisfies` with a union type?",
    code: `type Shape = { kind: "circle"; radius: number } | { kind: "square"; side: number };
const s = { kind: "circle", radius: 5 } satisfies Shape;
console.log(s.radius);`,
    options: [
      "TypeScript error: property 'radius' does not exist on type 'Shape'",
      "5 — `satisfies` preserves the full inferred type so `radius` is accessible",
      "undefined",
      "TypeScript error: satisfies does not work with unions",
    ],
    correct: 1,
    explanation:
      "`satisfies` validates that the expression matches `Shape` but preserves the full inferred type `{ kind: \"circle\"; radius: number }`. So `s.radius` is accessible without a type error.",
  },
  {
    id: "variables-declarations-070",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the output of this shadowing example?",
    code: `var x = "outer";
function test() {
  console.log(x);
  var x = "inner";
}
test();`,
    options: ["outer", "inner", "undefined", "ReferenceError"],
    correct: 2,
    explanation:
      "`var` declarations are hoisted to the top of their function. Inside `test`, the local `var x` is hoisted, so `console.log(x)` reads the local `x` before it is assigned — which is `undefined`.",
  },
  {
    id: "variables-declarations-071",
    module: "variables-declarations",
    difficulty: 2,
    question: "What type does TypeScript infer for `val` here?",
    code: `const condition = true;
const val = condition ? 1 : "one";`,
    options: ["1 | \"one\"", "number | string", "1", "string | number"],
    correct: 0,
    explanation:
      "Because `condition` is the literal type `true`, TypeScript can statically determine that only the truthy branch is reachable. `val` gets type `1` — wait, actually TypeScript does NOT narrow `const condition = true` in a ternary condition in this scenario; it infers `1 | \"one\"` as the union of both branch types regardless. The inferred type is `1 | \"one\"`.",
  },
  {
    id: "variables-declarations-072",
    module: "variables-declarations",
    difficulty: 2,
    question: "What does this nested destructuring produce?",
    code: `const { a: { b: { c } } } = { a: { b: { c: 42 } } };
console.log(c);`,
    options: ["{ b: { c: 42 } }", "{ c: 42 }", "42", "undefined"],
    correct: 2,
    explanation:
      "Deeply nested destructuring drills through each level. Only the final binding `c` is created as a variable. It gets the value `42`.",
  },
  {
    id: "variables-declarations-073",
    module: "variables-declarations",
    difficulty: 2,
    question: "What error occurs when you try to destructure `null`?",
    code: `const { name } = null;`,
    options: [
      "name is undefined",
      "TypeError: Cannot destructure property 'name' of 'null' as it is null",
      "TypeScript error: type 'null' has no properties",
      "name is null",
    ],
    correct: 1,
    explanation:
      "Destructuring `null` or `undefined` throws a `TypeError` at runtime because the engine cannot read properties off `null`. TypeScript also flags this as a compile error.",
  },
  {
    id: "variables-declarations-074",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the type of `value` after this computed destructuring?",
    code: `const prop = "x" as const;
const { [prop]: value } = { x: 42 };`,
    options: ["number", "42", "string", "unknown"],
    correct: 0,
    explanation:
      "Computed property destructuring with a string key extracts the property. TypeScript infers the type of `value` based on the source object's property type. `{ x: 42 }.x` is `number`, so `value` is `number`.",
  },
  {
    id: "variables-declarations-075",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is printed?",
    code: `let a = 1;
let b = 2;
let c = 3;
[a, b, c] = [b, c, a];
console.log(a, b, c);`,
    options: ["1 2 3", "2 3 1", "3 1 2", "3 2 1"],
    correct: 1,
    explanation:
      "The right-hand side `[b, c, a]` evaluates to `[2, 3, 1]` before any assignment. Then `a` gets `2`, `b` gets `3`, and `c` gets `1`. The output is `2 3 1`.",
  },
  {
    id: "variables-declarations-076",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the inferred type of `palette` here?",
    code: `const palette = {
  red: [255, 0, 0],
  green: [0, 255, 0],
} as const;`,
    options: [
      "{ red: number[]; green: number[] }",
      "{ readonly red: readonly [255, 0, 0]; readonly green: readonly [0, 255, 0] }",
      "{ red: [255, 0, 0]; green: [0, 255, 0] }",
      "{ readonly red: number[]; readonly green: number[] }",
    ],
    correct: 1,
    explanation:
      "`as const` recursively applies to nested values. Each array becomes a `readonly` tuple with literal element types, and each property becomes `readonly`.",
  },
  {
    id: "variables-declarations-077",
    module: "variables-declarations",
    difficulty: 2,
    question: "What does variable shadowing mean in TypeScript?",
    code: `const x = 10;
function inner() {
  const x = 20; // shadows outer x
  return x;
}
console.log(inner(), x);`,
    options: [
      "20 20 — the inner x overwrites the outer x",
      "20 10 — the inner x is a separate binding that shadows the outer x only within inner()",
      "TypeScript error: 'x' is already declared",
      "10 10 — const cannot be shadowed",
    ],
    correct: 1,
    explanation:
      "Shadowing creates a new binding with the same name in an inner scope. The outer `x` remains `10`; `inner()` returns its own `x` which is `20`.",
  },
  {
    id: "variables-declarations-078",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the inferred type of `status` after using `satisfies`?",
    code: `const config = {
  status: "active",
} satisfies { status: "active" | "inactive" };
type T = typeof config.status;`,
    options: [`"active" | "inactive"`, `"active"`, "string", "unknown"],
    correct: 1,
    explanation:
      "`satisfies` preserves the full inferred type. `config.status` is inferred as the literal `\"active\"` (from the object literal), not widened to the constraint `\"active\" | \"inactive\"`.",
  },
  {
    id: "variables-declarations-079",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the type of `tuple` after this declaration?",
    code: `const tuple: readonly [string, number] = ["hello", 42];`,
    options: [
      "[string, number]",
      "readonly [string, number]",
      "string | number[]",
      "(string | number)[]",
    ],
    correct: 1,
    explanation:
      "The explicit type annotation `readonly [string, number]` is a readonly tuple. Mutable methods like `push` are not available on this type.",
  },
  {
    id: "variables-declarations-080",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the output of this function-parameter destructuring?",
    code: `function display({ title, count = 0 }: { title: string; count?: number }) {
  console.log(title, count);
}
display({ title: "Items" });`,
    options: [
      "Items undefined",
      "Items 0",
      "TypeScript error: count is required",
      "undefined 0",
    ],
    correct: 1,
    explanation:
      "The parameter default `count = 0` applies when `count` is not supplied or is `undefined`. Calling `display({ title: \"Items\" })` omits `count`, so it defaults to `0`.",
  },
  {
    id: "variables-declarations-081",
    module: "variables-declarations",
    difficulty: 2,
    question: "What type is inferred for `x` by this ternary assignment?",
    code: `const flag = Math.random() > 0.5;
const x = flag ? 100 : null;`,
    options: ["number | null", "100 | null", "number", "null"],
    correct: 0,
    explanation:
      "The ternary branches are `100` (type `number`) and `null` (type `null`). TypeScript infers the union `number | null`. Because `flag` is `boolean` (not a literal), both branches are possible.",
  },
  {
    id: "variables-declarations-082",
    module: "variables-declarations",
    difficulty: 2,
    question: "What does an ambient declaration with `declare var` do?",
    code: `declare var __VERSION__: string;`,
    options: [
      "Creates a global variable at runtime",
      "Tells TypeScript that a global variable `__VERSION__` of type `string` exists, without emitting any JavaScript",
      "Throws a ReferenceError if `__VERSION__` is not defined",
      "Declares a module-level variable that cannot be used outside its file",
    ],
    correct: 1,
    explanation:
      "`declare var` is an ambient declaration. It tells TypeScript's type system that the variable exists (e.g., injected by a bundler), but emits no JavaScript. It does not create the variable.",
  },
  {
    id: "variables-declarations-083",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the output of this nested array destructuring?",
    code: `const matrix = [[1, 2], [3, 4]];
const [[a, b], [c, d]] = matrix;
console.log(b, c);`,
    options: ["2 3", "1 4", "3 2", "undefined undefined"],
    correct: 0,
    explanation:
      "Nested array destructuring: the first sub-array `[1, 2]` is destructured to `a = 1, b = 2`; the second `[3, 4]` to `c = 3, d = 4`. So `b` is `2` and `c` is `3`.",
  },
  {
    id: "variables-declarations-084",
    module: "variables-declarations",
    difficulty: 2,
    question: "What is the correct way to write a `.d.ts` ambient module declaration?",
    options: [
      `import "my-module" { export const foo: string; }`,
      `declare module "my-module" { export const foo: string; }`,
      `module "my-module" { export const foo: string; }`,
      `ambient module "my-module" { export const foo: string; }`,
    ],
    correct: 1,
    explanation:
      "Ambient module declarations in `.d.ts` files use the `declare module \"module-name\" { ... }` syntax to describe the shape of an untyped module.",
  },
  // ── Difficulty 3 ─────────────────────────────────────────────────────────────
  {
    id: "variables-declarations-085",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the inferred type of `routes`?",
    code: `const routes = ["home", "about", "contact"] as const;
type Route = typeof routes[number];`,
    options: [
      "string",
      `"home" | "about" | "contact"`,
      `readonly ["home", "about", "contact"]`,
      "string[]",
    ],
    correct: 1,
    explanation:
      "`typeof routes` is `readonly [\"home\", \"about\", \"contact\"]`. Indexing it by `number` produces the union of all element types: `\"home\" | \"about\" | \"contact\"`.",
  },
  {
    id: "variables-declarations-086",
    module: "variables-declarations",
    difficulty: 3,
    question: "What does TypeScript report about this `satisfies` usage?",
    code: `const map = {
  a: 1,
  b: "two",
  c: true,
} satisfies Record<string, number>;`,
    options: [
      "No error — Record<string, number> allows any values",
      "Type 'string' is not assignable to type 'number' (for property 'b')",
      "Type 'boolean' is not assignable to type 'number' (for property 'c')",
      "Both B and C",
    ],
    correct: 3,
    explanation:
      "`satisfies Record<string, number>` checks every value against `number`. `b: \"two\"` (string) and `c: true` (boolean) are both non-numbers, so TypeScript reports errors for both properties.",
  },
  {
    id: "variables-declarations-087",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the inferred type of `merged`?",
    code: `const a = { x: 1 as const, y: 2 } as const;
const b = { y: 99 } as const;
const merged = { ...a, ...b };`,
    options: [
      "{ readonly x: 1; readonly y: 99 }",
      "{ x: 1; y: 99 }",
      "{ x: number; y: number }",
      "{ readonly x: 1; readonly y: 2 | 99 }",
    ],
    correct: 1,
    explanation:
      "Spreading two `as const` objects creates a new non-readonly object. The later spread (`b`) overrides `y`. TypeScript infers `{ x: 1; y: 99 }` — literal types are preserved from the source objects but the spread result itself is not `readonly`.",
  },
  {
    id: "variables-declarations-088",
    module: "variables-declarations",
    difficulty: 3,
    question: "What TypeScript feature does this pattern demonstrate?",
    code: `const config = {
  endpoint: "https://api.example.com",
  retries: 3,
} satisfies { endpoint: string; retries: number };

type Endpoint = typeof config.endpoint; // "https://api.example.com"`,
    options: [
      "Type widening — satisfies widens types to the constraint",
      "Type narrowing via satisfies — the inferred literal type is preserved while validating the shape",
      "Type assertion — satisfies casts the type",
      "Declaration merging",
    ],
    correct: 1,
    explanation:
      "`satisfies` validates the shape without changing the inferred type. `config.endpoint` remains the literal `\"https://api.example.com\"` rather than being widened to `string`.",
  },
  {
    id: "variables-declarations-089",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the inferred type of `x` in this nested destructuring with a default?",
    code: `const { a: { b: x = 10 } = {} } = { a: {} };
console.log(x);`,
    options: ["undefined", "10", "0", "TypeError"],
    correct: 1,
    explanation:
      "The outer `a` is `{}`, so `a.b` is `undefined`. The default `x = 10` applies, giving `x` the value `10`. The intermediate default `= {}` for the `a` pattern handles the case when `a` itself is `undefined`.",
  },
  {
    id: "variables-declarations-090",
    module: "variables-declarations",
    difficulty: 3,
    question: "What does TypeScript infer for `T` here?",
    code: `const arr = [1, 2, 3] as const;
type T = (typeof arr)[number];`,
    options: ["number", "1 | 2 | 3", "readonly [1, 2, 3]", "3"],
    correct: 1,
    explanation:
      "`typeof arr` is `readonly [1, 2, 3]`. Indexing a tuple type by `number` produces the union of all element literal types: `1 | 2 | 3`.",
  },
  {
    id: "variables-declarations-091",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the output and why?",
    code: `const obj = { a: 1, b: 2, c: 3 } as const;
const { a, ...rest } = obj;
(rest as any).b = 99;
console.log(rest.b);`,
    options: [
      "2 — rest is readonly so the assignment silently fails at runtime",
      "99 — the cast bypasses TypeScript checks but the assignment succeeds at runtime",
      "TypeError: Cannot assign to read only property",
      "undefined",
    ],
    correct: 1,
    explanation:
      "When you spread an `as const` object, the resulting `rest` object is NOT frozen at runtime — only the original `obj` has its type narrowed by TypeScript. `as const` is a type-level assertion; it does not call `Object.freeze`. The runtime assignment to `rest.b` succeeds.",
  },
  {
    id: "variables-declarations-092",
    module: "variables-declarations",
    difficulty: 3,
    question: "What does this `using` declaration do (TypeScript 5.2+)?",
    code: `{
  using handle = getFileHandle();
  // use handle
} // handle[Symbol.dispose]() called here`,
    options: [
      "It declares a `const` variable named `handle`",
      "It declares a resource that is automatically disposed (via `Symbol.dispose`) when the block exits",
      "It imports a module named `handle`",
      "It is equivalent to `const handle = getFileHandle() ?? undefined`",
    ],
    correct: 1,
    explanation:
      "`using` is the Explicit Resource Management declaration (TypeScript 5.2+). When the block scope exits — normally or via an exception — the runtime calls `handle[Symbol.dispose]()` automatically.",
  },
  {
    id: "variables-declarations-093",
    module: "variables-declarations",
    difficulty: 3,
    question: "What TypeScript error occurs here?",
    code: `declare const config: { readonly host: string };
config.host = "localhost";`,
    options: [
      "No error — declare const allows mutation",
      "Cannot assign to 'host' because it is a read-only property",
      "Cannot assign to 'config' because it is a constant",
      "TypeError at runtime",
    ],
    correct: 1,
    explanation:
      "The `readonly` modifier on the `host` property prevents assignment. TypeScript reports: \"Cannot assign to 'host' because it is a read-only property.\"",
  },
  {
    id: "variables-declarations-094",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the type of `fn` here?",
    code: `const fn = (x: number) => x * 2;`,
    options: [
      "(x: number) => number",
      "Function",
      "() => number",
      "(x: number) => void",
    ],
    correct: 0,
    explanation:
      "TypeScript infers arrow function types from their parameter annotations and return expression. `fn` has type `(x: number) => number` because multiplying a `number` returns a `number`.",
  },
  {
    id: "variables-declarations-095",
    module: "variables-declarations",
    difficulty: 3,
    question: "What does this `satisfies` with `as const` combination produce for type `T`?",
    code: `const STATUS = {
  active: "ACTIVE",
  inactive: "INACTIVE",
} as const satisfies Record<string, string>;

type T = typeof STATUS.active;`,
    options: [`"ACTIVE"`, "string", `"ACTIVE" | "INACTIVE"`, "unknown"],
    correct: 0,
    explanation:
      "`as const` is applied first, narrowing `STATUS.active` to the literal `\"ACTIVE\"`. `satisfies Record<string, string>` then validates the constraint without widening the type. `T` is `\"ACTIVE\"`.",
  },
  {
    id: "variables-declarations-096",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the scope of a variable declared with `let` inside a `switch` statement?",
    code: `switch (x) {
  case 1:
    let msg = "one";
    break;
  case 2:
    let msg = "two"; // ??
    break;
}`,
    options: [
      "Each `case` creates its own block scope for `let`",
      "TypeScript error: cannot redeclare block-scoped variable 'msg' — all cases share the same block unless wrapped in braces",
      "The second `let msg` shadows the first",
      "Only `var` is allowed in `switch` statements",
    ],
    correct: 1,
    explanation:
      "A `switch` statement body is a single block. Without explicit braces around each `case`, all `let` declarations share that block. Redeclaring `msg` with `let` in the second case is a compile error.",
  },
  {
    id: "variables-declarations-097",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the inferred type of `result`?",
    code: `const input = [1, "two", true] as const;
const [n, s, b] = input;
type T = typeof s;`,
    options: ["string", `"two"`, "string | number | boolean", "unknown"],
    correct: 1,
    explanation:
      "Destructuring a `readonly [1, \"two\", true]` tuple gives each variable its positional literal type. `s` gets type `\"two\"`, not the wider `string`.",
  },
  {
    id: "variables-declarations-098",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the correct way to type a variable as a specific `const`-asserted object shape?",
    code: `type Config = { readonly host: string; readonly port: number };
const cfg = { host: "localhost", port: 8080 } satisfies Config;`,
    options: [
      "TypeScript error: satisfies requires as const",
      "cfg has type Config, losing the literal types",
      "cfg retains the inferred literal type `{ host: \"localhost\"; port: 8080 }` while being validated against Config",
      "cfg has type `{ readonly host: string; readonly port: number }`",
    ],
    correct: 2,
    explanation:
      "`satisfies Config` validates that `cfg` matches `Config` without changing `cfg`'s inferred type. The result is `{ host: \"localhost\"; port: 8080 }` — the properties are still mutable (no `readonly` on the inferred type) and keep their literal types.",
  },
  {
    id: "variables-declarations-099",
    module: "variables-declarations",
    difficulty: 3,
    question: "What problem does this code illustrate?",
    code: `function makeAdders() {
  const adders = [];
  for (var i = 0; i < 3; i++) {
    adders.push((x: number) => x + i);
  }
  return adders;
}
const adders = makeAdders();
console.log(adders[0](10));`,
    options: [
      "10 — the closure captures the correct value of i",
      "13 — all closures share the same `var i`, which is 3 after the loop",
      "TypeError: adders[0] is not a function",
      "11 — only the first closure captures i = 1",
    ],
    correct: 1,
    explanation:
      "All arrow functions close over the same `var i`. When the loop ends, `i` is `3`. Every `adders[n](10)` computes `10 + 3 = 13`. The fix is to use `let i` to create a per-iteration binding.",
  },
  {
    id: "variables-declarations-100",
    module: "variables-declarations",
    difficulty: 3,
    question: "What is the type of `value` extracted here?",
    code: `type Env = { DB_URL: string; PORT: number };
const env = {
  DB_URL: "postgres://localhost/db",
  PORT: 5432,
} satisfies Env;

const key = "PORT" as const;
const { [key]: value } = env;`,
    options: ["string | number", "number", "5432", "unknown"],
    correct: 1,
    explanation:
      "The computed destructuring `{ [key]: value }` where `key` is `\"PORT\"` extracts `env.PORT`. The type of `env` is inferred as `{ DB_URL: string; PORT: number }` (satisfies does not widen). Indexing with the literal `\"PORT\"` gives the type `number`.",
  },
];
