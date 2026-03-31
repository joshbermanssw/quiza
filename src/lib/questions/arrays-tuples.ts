import { Question } from "@/types";

export const arraysTuplesQuestions: Question[] = [
  // ── Difficulty 1 ──────────────────────────────────────────────────────────
  {
    id: "arrays-tuples-001",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Which two syntaxes declare a mutable array of numbers in TypeScript?",
    code: `let a: number[] = [1, 2, 3];
let b: Array<number> = [1, 2, 3];`,
    options: [
      "number[] and Array<number> — both are equivalent",
      "number[] only — Array<number> is not valid TypeScript",
      "Array<number> only — number[] is shorthand for something else",
      "Neither; you must use ReadonlyArray<number>"
    ],
    correct: 0,
    explanation: "TypeScript offers two syntactically equivalent forms for array types: the shorthand T[] and the generic Array<T>. They produce identical types."
  },
  {
    id: "arrays-tuples-002",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the inferred type of the variable `pair` below?",
    code: `const pair = [1, "hello"];`,
    options: [
      "(number | string)[]",
      "[number, string]",
      "number[]",
      "string[]"
    ],
    correct: 0,
    explanation: "Without a type annotation, TypeScript widens the literal `[1, 'hello']` to `(number | string)[]` — a plain array union type, not a tuple. To get a tuple you must annotate it explicitly or use `as const`."
  },
  {
    id: "arrays-tuples-003",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the type of `x` after this tuple access?",
    code: `const t: [string, number] = ["hi", 42];
const x = t[0];`,
    options: [
      "string",
      "number",
      "string | number",
      "unknown"
    ],
    correct: 0,
    explanation: "Tuple types track the type of each position. `t[0]` is typed as `string` because the first element of `[string, number]` is `string`."
  },
  {
    id: "arrays-tuples-004",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Which line causes a TypeScript compiler error?",
    code: `const nums: number[] = [1, 2, 3];
nums.push(4);       // line A
nums.push("five");  // line B
nums[0] = 99;       // line C`,
    options: [
      "Line B — 'five' is not assignable to number",
      "Line A — push is not allowed on typed arrays",
      "Line C — index assignment is not allowed",
      "No error; TypeScript does not check push arguments"
    ],
    correct: 0,
    explanation: "`Array<number>.push` only accepts `number` arguments. Passing the string `'five'` is a type error. The other lines are valid."
  },
  {
    id: "arrays-tuples-005",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What does destructuring a tuple look like in TypeScript?",
    code: `const t: [number, string] = [1, "a"];
const [n, s] = t;`,
    options: [
      "n is number, s is string",
      "n is string, s is number",
      "Both n and s are number | string",
      "This syntax is a runtime error"
    ],
    correct: 0,
    explanation: "Destructuring a tuple preserves positional types. `n` gets the type of position 0 (`number`) and `s` gets the type of position 1 (`string`)."
  },
  {
    id: "arrays-tuples-006",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the type of `arr.length` for a fixed-length tuple?",
    code: `const t: [boolean, boolean, boolean] = [true, false, true];
type L = typeof t["length"];`,
    options: [
      "3",
      "number",
      "3 | number",
      "undefined"
    ],
    correct: 0,
    explanation: "TypeScript encodes the length of a fixed-length tuple as a numeric literal type. `typeof t['length']` resolves to the literal `3`, not the wider `number`."
  },
  {
    id: "arrays-tuples-007",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Which declaration creates a readonly array of strings?",
    options: [
      "const a: readonly string[] = ['x', 'y'];",
      "const a: string[readonly] = ['x', 'y'];",
      "const a: Immutable<string[]> = ['x', 'y'];",
      "const a: fixed string[] = ['x', 'y'];"
    ],
    correct: 0,
    explanation: "`readonly T[]` (equivalently `ReadonlyArray<T>`) is the TypeScript syntax for a readonly array. The other options are not valid TypeScript."
  },
  {
    id: "arrays-tuples-008",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What happens when you call `.push()` on a `readonly string[]`?",
    code: `const a: readonly string[] = ["x"];
a.push("y");`,
    options: [
      "Compiler error — push does not exist on ReadonlyArray",
      "Compiles fine; readonly only prevents reassignment of the variable",
      "Compiles fine; readonly is only checked at the declaration site",
      "Runtime error only, no compile-time error"
    ],
    correct: 0,
    explanation: "`readonly string[]` (aka `ReadonlyArray<string>`) omits mutating methods like `push`, `pop`, and `splice`. Calling them is a compile-time error."
  },
  {
    id: "arrays-tuples-009",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the inferred type of `arr` here?",
    code: `const arr = [1, 2, 3] as const;`,
    options: [
      "readonly [1, 2, 3]",
      "number[]",
      "readonly number[]",
      "[1, 2, 3]"
    ],
    correct: 0,
    explanation: "`as const` on an array literal produces a `readonly` tuple with literal types for each element. The inferred type is `readonly [1, 2, 3]`."
  },
  {
    id: "arrays-tuples-010",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Which of the following is a valid tuple type with an optional element?",
    options: [
      "[string, number?]",
      "[string, number | undefined]",
      "[string, optional number]",
      "[string, number = 0]"
    ],
    correct: 0,
    explanation: "Optional tuple elements are written with `?` after the type, just like optional object properties: `[string, number?]`. The element may be absent or `undefined`."
  },
  {
    id: "arrays-tuples-011",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the return type of `Array.prototype.map` when called on `number[]` with `x => x.toString()`?",
    code: `const nums: number[] = [1, 2, 3];
const strs = nums.map(x => x.toString());`,
    options: [
      "string[]",
      "number[]",
      "(string | number)[]",
      "Array<unknown>"
    ],
    correct: 0,
    explanation: "`Array<T>.map<U>` returns `U[]`. Since `toString()` returns `string`, the result is `string[]`."
  },
  {
    id: "arrays-tuples-012",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What does the spread operator produce in this array literal?",
    code: `const a: number[] = [1, 2];
const b: number[] = [0, ...a, 3];`,
    options: [
      "number[]",
      "[number, ...number[], number]",
      "number[][] ",
      "readonly number[]"
    ],
    correct: 0,
    explanation: "Spreading a `number[]` into an array literal yields a `number[]`. TypeScript widens the result to a plain array type."
  },
  {
    id: "arrays-tuples-013",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the type of `t[2]` for the following tuple?",
    code: `const t: [string, number, boolean] = ["a", 1, true];
const v = t[2];`,
    options: [
      "boolean",
      "string",
      "number",
      "string | number | boolean"
    ],
    correct: 0,
    explanation: "Tuple element access is positionally typed. Index 2 is the third element, declared as `boolean`."
  },
  {
    id: "arrays-tuples-014",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Which built-in method on arrays is NOT present on `ReadonlyArray<T>`?",
    options: [
      "push",
      "map",
      "filter",
      "find"
    ],
    correct: 0,
    explanation: "`push` mutates the array, so it is absent from `ReadonlyArray<T>`. Non-mutating methods like `map`, `filter`, and `find` are still available."
  },
  {
    id: "arrays-tuples-015",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the type of `first` after this destructuring?",
    code: `function head<T>(arr: [T, ...unknown[]]): T {
  const [first] = arr;
  return first;
}`,
    options: [
      "T",
      "unknown",
      "T | unknown",
      "any"
    ],
    correct: 0,
    explanation: "The rest element `...unknown[]` captures everything after the first position. Destructuring `[first]` extracts the first element, which is typed `T`."
  },
  {
    id: "arrays-tuples-016",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Is `number[]` assignable to `readonly number[]`?",
    code: `const mutable: number[] = [1, 2];
const ro: readonly number[] = mutable;`,
    options: [
      "Yes — a mutable array is assignable to a readonly array",
      "No — readonly and mutable arrays are incompatible",
      "Only with an explicit cast",
      "Only if the array is declared with const"
    ],
    correct: 0,
    explanation: "TypeScript allows assigning a mutable `T[]` to `readonly T[]` because a mutable array satisfies the readonly contract. The reverse is not allowed."
  },
  {
    id: "arrays-tuples-017",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the element type accessed by an out-of-bounds numeric index on a regular array?",
    code: `const a: string[] = ["x", "y"];
const v = a[100];`,
    options: [
      "string",
      "string | undefined",
      "undefined",
      "never"
    ],
    correct: 0,
    explanation: "By default TypeScript does not enable `noUncheckedIndexedAccess`, so indexing a `string[]` always returns `string` regardless of the index value. Enable `noUncheckedIndexedAccess` to get `string | undefined`."
  },
  {
    id: "arrays-tuples-018",
    module: "arrays-tuples",
    difficulty: 1,
    question: "How do you annotate a function parameter that accepts a tuple of exactly two numbers?",
    options: [
      "param: [number, number]",
      "param: number[2]",
      "param: Tuple<number, 2>",
      "param: (number, number)"
    ],
    correct: 0,
    explanation: "Tuple types use bracket syntax with positional types: `[number, number]`. There is no built-in `Tuple<T, N>` utility type."
  },
  {
    id: "arrays-tuples-019",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What does `Array.isArray(value)` return as a type predicate in TypeScript?",
    options: [
      "value is any[]",
      "value is unknown[]",
      "value is Array<unknown>",
      "boolean without narrowing"
    ],
    correct: 0,
    explanation: "`Array.isArray` has the built-in type guard signature `(arg: any) => arg is any[]`, so inside the `if` branch TypeScript narrows `value` to `any[]`."
  },
  {
    id: "arrays-tuples-020",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Which statement about `[string, ...number[]]` is correct?",
    options: [
      "It represents a tuple with a string first element followed by zero or more numbers",
      "It represents a tuple of exactly two elements: string and number[]",
      "It is a syntax error — rest elements are not allowed in tuples",
      "It represents a tuple with one or more strings followed by numbers"
    ],
    correct: 0,
    explanation: "A rest element `...T[]` in a tuple type captures zero or more elements of type `T`. `[string, ...number[]]` requires at least one `string` at position 0, followed by any number of `number` values."
  },
  {
    id: "arrays-tuples-021",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What does `.flat()` return when called on `number[][]`?",
    code: `const nested: number[][] = [[1, 2], [3]];
const flat = nested.flat();`,
    options: [
      "number[]",
      "number[][]",
      "(number | number[])[]",
      "FlatArray<number[][], 1>[]"
    ],
    correct: 0,
    explanation: "`Array<number[]>.flat()` (depth 1) returns `number[]`. TypeScript uses the `FlatArray` utility internally, but the resolved type is `number[]` for a single level of nesting."
  },
  {
    id: "arrays-tuples-022",
    module: "arrays-tuples",
    difficulty: 1,
    question: "Which method on an array returns a new readonly-safe sorted copy in modern TypeScript?",
    options: [
      "toSorted()",
      "sort()",
      "sorted()",
      "immutableSort()"
    ],
    correct: 0,
    explanation: "`Array.prototype.toSorted()` (ES2023, available in TypeScript's lib) returns a new sorted array without mutating the original, making it safe to call on readonly arrays."
  },
  {
    id: "arrays-tuples-023",
    module: "arrays-tuples",
    difficulty: 1,
    question: "What is the TypeScript type for an empty tuple?",
    options: [
      "[]",
      "never[]",
      "void[]",
      "undefined[]"
    ],
    correct: 0,
    explanation: "The empty tuple type is written `[]`. It represents a tuple with exactly zero elements. `never[]` is an array that can never have elements added to it in a useful sense, but it is not the empty tuple."
  },

  // ── Difficulty 2 ──────────────────────────────────────────────────────────
  {
    id: "arrays-tuples-024",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What compiler error does the following code produce?",
    code: `const t: [number, string] = [1, "a"];
t[2] = true;`,
    options: [
      "Tuple type '[number, string]' of length '2' has no element at index '2'",
      "Type 'boolean' is not assignable to type 'number | string'",
      "Cannot assign to 't' because it is a constant",
      "No error — TypeScript allows extending tuples at runtime"
    ],
    correct: 0,
    explanation: "Fixed-length tuple types prohibit assignment to positions outside their declared length. The compiler reports that the tuple of length 2 has no element at index 2."
  },
  {
    id: "arrays-tuples-025",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the type of `spread` in the following snippet?",
    code: `const a = [1, 2] as const;
const b = [3, 4] as const;
const spread = [...a, ...b];`,
    options: [
      "number[]",
      "readonly [1, 2, 3, 4]",
      "[1, 2, 3, 4]",
      "(1 | 2 | 3 | 4)[]"
    ],
    correct: 0,
    explanation: "Spreading `const` tuple literals into a new (non-const) array literal causes TypeScript to widen the result to `number[]` — the literal types are lost and it becomes a mutable array."
  },
  {
    id: "arrays-tuples-026",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What does `readonly` mean when applied to a tuple type?",
    code: `const t: readonly [number, string] = [1, "a"];
t[0] = 99;`,
    options: [
      "Compiler error — elements of a readonly tuple cannot be reassigned",
      "Allowed — readonly only prevents reassigning the variable itself",
      "Allowed at runtime, caught by the linter only",
      "Compiler error only if strict mode is enabled"
    ],
    correct: 0,
    explanation: "`readonly` on a tuple prevents mutation of its elements. Attempting to assign to `t[0]` is a compile-time error regardless of whether you use `const` or `let` for the binding."
  },
  {
    id: "arrays-tuples-027",
    module: "arrays-tuples",
    difficulty: 2,
    question: "Given the labeled tuple below, what type is `age`?",
    code: `type Person = [name: string, age: number];
const p: Person = ["Alice", 30];
const [, age] = p;`,
    options: [
      "number",
      "string",
      "number | string",
      "unknown"
    ],
    correct: 0,
    explanation: "Labeled tuple elements do not change the types — labels are purely for documentation. The second element is still `number`, so `age` is `number`."
  },
  {
    id: "arrays-tuples-028",
    module: "arrays-tuples",
    difficulty: 2,
    question: "Is `readonly string[]` assignable to `string[]`?",
    code: `const ro: readonly string[] = ["a", "b"];
const mutable: string[] = ro;`,
    options: [
      "No — readonly arrays are not assignable to mutable arrays",
      "Yes — readonly is only a compile-time annotation with no assignability impact",
      "Yes — but only if the target variable is also declared with const",
      "Only with noImplicitAny disabled"
    ],
    correct: 0,
    explanation: "TypeScript's type system prevents assigning `readonly T[]` to `T[]` because doing so would allow mutation through the mutable reference. The relationship is one-directional: `T[]` extends `readonly T[]`, not the reverse."
  },
  {
    id: "arrays-tuples-029",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the type of the `rest` variable below?",
    code: `const t: [string, number, boolean, boolean] = ["a", 1, true, false];
const [first, ...rest] = t;`,
    options: [
      "[number, boolean, boolean]",
      "(number | boolean)[]",
      "number | boolean",
      "[number, ...boolean[]]"
    ],
    correct: 0,
    explanation: "When you destructure a fixed-length tuple with a rest element, TypeScript infers the remaining elements as a tuple of their exact types: `[number, boolean, boolean]`."
  },
  {
    id: "arrays-tuples-030",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is wrong with this variadic tuple usage?",
    code: `type Concat<A extends unknown[], B extends unknown[]> = [...A, ...B];
type T = Concat<[1, 2], [3, 4]>;`,
    options: [
      "Nothing — T resolves to [1, 2, 3, 4]",
      "Syntax error — spread types require arrays, not tuples",
      "T resolves to (1 | 2 | 3 | 4)[]",
      "Compile error — generic constraints must use any[]"
    ],
    correct: 0,
    explanation: "Variadic tuple types allow spreading generic tuple type parameters. `Concat<[1,2],[3,4]>` correctly resolves to the tuple `[1, 2, 3, 4]`."
  },
  {
    id: "arrays-tuples-031",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What does `Array.prototype.reduce` return when given an explicit initial accumulator type?",
    code: `const nums = [1, 2, 3];
const result = nums.reduce<string[]>((acc, n) => [...acc, String(n)], []);`,
    options: [
      "string[]",
      "number[]",
      "(string | number)[]",
      "string[] | number[]"
    ],
    correct: 0,
    explanation: "The generic parameter on `reduce<U>` fixes the accumulator and return type. Here `U = string[]`, so `result` is `string[]`."
  },
  {
    id: "arrays-tuples-032",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the inferred type of `x` with `noUncheckedIndexedAccess` enabled?",
    code: `// tsconfig: noUncheckedIndexedAccess: true
const arr: string[] = ["hello"];
const x = arr[0];`,
    options: [
      "string | undefined",
      "string",
      "undefined",
      "unknown"
    ],
    correct: 0,
    explanation: "With `noUncheckedIndexedAccess` enabled, indexing into an array always returns `T | undefined` because the index may be out of bounds."
  },
  {
    id: "arrays-tuples-033",
    module: "arrays-tuples",
    difficulty: 2,
    question: "Which type correctly describes a function that takes a rest parameter and returns the arguments as a tuple?",
    code: `function tuple<T extends unknown[]>(...args: T): T {
  return args;
}
const t = tuple(1, "a", true);`,
    options: [
      "[number, string, boolean]",
      "(number | string | boolean)[]",
      "unknown[]",
      "[1, 'a', true]"
    ],
    correct: 0,
    explanation: "Because `T extends unknown[]` captures the rest arguments as a tuple type when called with concrete values, TypeScript infers `T = [number, string, boolean]` and the return type is `[number, string, boolean]`."
  },
  {
    id: "arrays-tuples-034",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the element type accessed by `t[number]` for a tuple type?",
    code: `type T = [string, number, boolean];
type E = T[number];`,
    options: [
      "string | number | boolean",
      "string",
      "number",
      "boolean"
    ],
    correct: 0,
    explanation: "Indexing a tuple type with `number` produces the union of all element types. `[string, number, boolean][number]` resolves to `string | number | boolean`."
  },
  {
    id: "arrays-tuples-035",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What compiler behavior does this code demonstrate?",
    code: `function log(args: readonly unknown[]): void {
  args.push(1); // ← ?
}`,
    options: [
      "Compile error — push does not exist on readonly unknown[]",
      "Compiles fine — readonly only applies to the elements, not the array structure",
      "Runtime error only",
      "Compiles with a warning but not an error"
    ],
    correct: 0,
    explanation: "`readonly unknown[]` (i.e., `ReadonlyArray<unknown>`) does not expose mutating methods. Calling `push` on it is a compile-time error."
  },
  {
    id: "arrays-tuples-036",
    module: "arrays-tuples",
    difficulty: 2,
    question: "Can a tuple type be used as a function signature's parameter list via spread?",
    code: `type Args = [x: number, y: string];
declare function fn(...args: Args): void;
fn(1, "hello");`,
    options: [
      "Yes — tuple types can be used as rest parameter types",
      "No — rest parameters must be plain arrays",
      "No — labeled tuples are not allowed as rest parameters",
      "Only if Args extends any[]"
    ],
    correct: 0,
    explanation: "TypeScript allows using a tuple type as a rest parameter. `...args: [number, string]` is equivalent to `x: number, y: string` as separate parameters."
  },
  {
    id: "arrays-tuples-037",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the TypeScript type of the array produced by `Array.from({ length: 3 }, (_, i) => i)`?",
    code: `const arr = Array.from({ length: 3 }, (_, i) => i);`,
    options: [
      "number[]",
      "[number, number, number]",
      "number[][] ",
      "unknown[]"
    ],
    correct: 0,
    explanation: "The callback `(_, i) => i` returns `number`, so TypeScript infers the result as `number[]`. TypeScript does not produce a fixed-length tuple from `Array.from`."
  },
  {
    id: "arrays-tuples-038",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the type of `tail` in this generic helper?",
    code: `type Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : never;
type T = Tail<[string, number, boolean]>;`,
    options: [
      "[number, boolean]",
      "[string, number]",
      "number | boolean",
      "never"
    ],
    correct: 0,
    explanation: "`T extends [unknown, ...infer R]` infers the rest of the tuple after the first element into `R`. For `[string, number, boolean]`, `R` is `[number, boolean]`."
  },
  {
    id: "arrays-tuples-039",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What type does `.entries()` produce for `string[]`?",
    code: `const a: string[] = ["x", "y"];
const iter = a.entries();`,
    options: [
      "IterableIterator<[number, string]>",
      "IterableIterator<[string, number]>",
      "IterableIterator<string>",
      "IterableIterator<[string, string]>"
    ],
    correct: 0,
    explanation: "`Array.prototype.entries()` yields `[index, value]` pairs. For `string[]` the type is `IterableIterator<[number, string]>` — index first, value second."
  },
  {
    id: "arrays-tuples-040",
    module: "arrays-tuples",
    difficulty: 2,
    question: "Which of the following is the correct way to prepend a type to a tuple using variadic types?",
    code: `type Prepend<T, Arr extends unknown[]> = [T, ...Arr];
type Result = Prepend<string, [number, boolean]>;`,
    options: [
      "[string, number, boolean]",
      "[number, boolean, string]",
      "string | [number, boolean]",
      "[string, [number, boolean]]"
    ],
    correct: 0,
    explanation: "`[T, ...Arr]` spreads `Arr` after `T`. For `T = string` and `Arr = [number, boolean]`, the result is `[string, number, boolean]`."
  },
  {
    id: "arrays-tuples-041",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the inferred type of `zipped`?",
    code: `const a = [1, 2, 3] as const;
const b = ["a", "b", "c"] as const;
const zipped = a.map((v, i) => [v, b[i]] as const);`,
    options: [
      "(readonly [1, 'a'] | readonly [2, 'b'] | readonly [3, 'c'])[]",
      "[number, string][]",
      "readonly [number, string][]",
      "(number | string)[][]"
    ],
    correct: 0,
    explanation: "Each `[v, b[i]] as const` produces a `readonly [literal, literal]` tuple. Since `v` and `b[i]` come from `const` arrays, each pair is typed with its literal values. The resulting mapped array is typed as a union of those const tuples."
  },
  {
    id: "arrays-tuples-042",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What does the TypeScript compiler infer as the type of `len` here?",
    code: `const t = ["x", 1, true] as const;
type Len = typeof t["length"];`,
    options: [
      "3",
      "number",
      "1 | 2 | 3",
      "string | number | boolean"
    ],
    correct: 0,
    explanation: "`as const` creates a fixed-length readonly tuple. Its `length` type is the literal `3`."
  },
  {
    id: "arrays-tuples-043",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the type of `arr` after calling `.concat`?",
    code: `const a: number[] = [1, 2];
const b: string[] = ["x"];
const arr = a.concat(b as any);`,
    options: [
      "number[]",
      "string[]",
      "(number | string)[]",
      "any[]"
    ],
    correct: 0,
    explanation: "`Array<number>.concat` returns `number[]`. Even though `b` is cast to `any`, `concat` on a `number[]` always resolves to `number[]`. The `any` does not widen the return type."
  },
  {
    id: "arrays-tuples-044",
    module: "arrays-tuples",
    difficulty: 2,
    question: "An optional element in a tuple must come after all required elements. What happens with this type?",
    code: `type T = [number?, string];`,
    options: [
      "Compile error — a required element cannot follow an optional element",
      "Valid — optional elements can appear anywhere",
      "Valid — optional elements are treated as required at runtime",
      "T resolves to [number | undefined, string]"
    ],
    correct: 0,
    explanation: "TypeScript enforces that optional tuple elements come after all required ones. Placing a required element after an optional one is a compile error."
  },
  {
    id: "arrays-tuples-045",
    module: "arrays-tuples",
    difficulty: 2,
    question: "What is the type of the parameter `args` inside the body of `fn`?",
    code: `function fn<T extends string[]>(...args: T) {
  return args;
}
const result = fn("a", "b", "c");`,
    options: [
      "[string, string, string]",
      "string[]",
      "T",
      "[\"a\", \"b\", \"c\"]"
    ],
    correct: 0,
    explanation: "When `T extends string[]` is inferred from rest args, TypeScript captures the arguments as a tuple. Calling `fn('a','b','c')` infers `T = [string, string, string]`, so `args` inside the body has type `[string, string, string]`."
  },
  {
    id: "arrays-tuples-046",
    module: "arrays-tuples",
    difficulty: 2,
    question: "How do you write a type that represents a non-empty array of numbers?",
    options: [
      "[number, ...number[]]",
      "number[1+]",
      "NonEmpty<number>",
      "number[] & { 0: number }"
    ],
    correct: 0,
    explanation: "`[number, ...number[]]` is a tuple that requires at least one `number` element at index 0, followed by zero or more additional numbers. This is the idiomatic way to express a non-empty array in TypeScript. `number[] & { 0: number }` also works but is less ergonomic."
  },

  // ── Difficulty 3 ──────────────────────────────────────────────────────────
  {
    id: "arrays-tuples-047",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the resulting type of `Result` in this variadic tuple manipulation?",
    code: `type Reverse<T extends unknown[]> =
  T extends [...infer Init, infer Last]
    ? [Last, ...Reverse<Init>]
    : [];
type Result = Reverse<[1, 2, 3]>;`,
    options: [
      "[3, 2, 1]",
      "[1, 2, 3]",
      "never",
      "(1 | 2 | 3)[]"
    ],
    correct: 0,
    explanation: "`Reverse` recursively peels the last element using `infer Last` and prepends it. For `[1,2,3]` the recursion produces `[3, 2, 1]`."
  },
  {
    id: "arrays-tuples-048",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What does `Parameters<typeof fn>` resolve to?",
    code: `function fn(a: string, b: number, c?: boolean): void {}
type P = Parameters<typeof fn>;`,
    options: [
      "[a: string, b: number, c?: boolean]",
      "[string, number, boolean]",
      "[string, number, boolean | undefined]",
      "string | number | boolean"
    ],
    correct: 0,
    explanation: "`Parameters<T>` extracts the parameter types of a function as a tuple, preserving optionality and labels. The result is `[a: string, b: number, c?: boolean]`."
  },
  {
    id: "arrays-tuples-049",
    module: "arrays-tuples",
    difficulty: 3,
    question: "Why does this generic function fail to compile?",
    code: `function first<T>(arr: T[]): T {
  return arr[0]; // Error?
}`,
    options: [
      "With noUncheckedIndexedAccess, arr[0] is T | undefined, not T",
      "T[] is not a valid constraint for generic arrays",
      "Return type T is not assignable without a type assertion",
      "No error — this compiles fine in all configurations"
    ],
    correct: 0,
    explanation: "With `noUncheckedIndexedAccess` enabled in tsconfig, indexing any array returns `T | undefined`. Since the function declares its return type as `T`, there is a type mismatch."
  },
  {
    id: "arrays-tuples-050",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `R` in this mapped tuple type?",
    code: `type Stringify<T extends unknown[]> = {
  [K in keyof T]: string;
};
type R = Stringify<[number, boolean, Date]>;`,
    options: [
      "[string, string, string]",
      "string[]",
      "{ 0: string; 1: string; 2: string }",
      "string | string | string"
    ],
    correct: 0,
    explanation: "Mapping over a tuple with `[K in keyof T]` preserves the tuple structure. Each element is replaced with `string`, producing `[string, string, string]`."
  },
  {
    id: "arrays-tuples-051",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `R` after this conditional type on a tuple?",
    code: `type Head<T extends unknown[]> =
  T extends [infer H, ...unknown[]] ? H : never;
type R = Head<[string, number]>;`,
    options: [
      "string",
      "number",
      "string | number",
      "never"
    ],
    correct: 0,
    explanation: "`infer H` captures the first element of the tuple. For `[string, number]`, `H` is `string`."
  },
  {
    id: "arrays-tuples-052",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What subtle issue exists in this code when `strictFunctionTypes` is enabled?",
    code: `const mutable: string[] = ["a", "b"];
function readAll(arr: readonly string[]): void {
  console.log(arr.join(", "));
}
readAll(mutable); // line A

function writeAll(arr: string[]): void {
  arr.push("c");
}
const ro: readonly string[] = ["x"];
writeAll(ro); // line B`,
    options: [
      "Line B errors — readonly string[] is not assignable to string[]",
      "Line A errors — string[] is not assignable to readonly string[]",
      "Both lines error",
      "Neither line errors"
    ],
    correct: 0,
    explanation: "A mutable `string[]` is assignable to `readonly string[]` (line A is fine). The reverse is false: `readonly string[]` is not assignable to `string[]` because that would allow mutation through the `string[]` reference (line B errors)."
  },
  {
    id: "arrays-tuples-053",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `Result` using `ConstructorParameters`?",
    code: `class Point {
  constructor(public x: number, public y: number) {}
}
type Result = ConstructorParameters<typeof Point>;`,
    options: [
      "[x: number, y: number]",
      "[number, number]",
      "{ x: number; y: number }",
      "number[]"
    ],
    correct: 0,
    explanation: "`ConstructorParameters<T>` extracts the constructor parameter types as a labeled tuple. Because the parameters are named `x` and `y`, the result is `[x: number, y: number]`."
  },
  {
    id: "arrays-tuples-054",
    module: "arrays-tuples",
    difficulty: 3,
    question: "How does TypeScript treat a rest element in a non-terminal tuple position?",
    code: `type T = [...string[], number];`,
    options: [
      "Valid — a rest element may appear in a non-terminal position if it is not followed by another rest element",
      "Syntax error — rest elements must always be last",
      "T resolves to (string | number)[]",
      "Only valid if the rest element type is unknown"
    ],
    correct: 0,
    explanation: "TypeScript 4.0+ allows rest elements in non-terminal tuple positions, provided there is at most one rest element. `[...string[], number]` is valid and means zero or more strings followed by exactly one number."
  },
  {
    id: "arrays-tuples-055",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `R` in this Length utility type?",
    code: `type Length<T extends readonly unknown[]> = T["length"];
type R = Length<[string, number, boolean]>;`,
    options: [
      "3",
      "number",
      "string | number | boolean",
      "never"
    ],
    correct: 0,
    explanation: "For a fixed-length tuple, `T['length']` resolves to the numeric literal representing the count of elements. `[string, number, boolean]['length']` is `3`."
  },
  {
    id: "arrays-tuples-056",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `result` here?",
    code: `function apply<T extends unknown[], R>(
  fn: (...args: T) => R,
  args: T
): R {
  return fn(...args);
}
const result = apply((a: number, b: string) => a + b.length, [10, "hello"]);`,
    options: [
      "number",
      "string",
      "number | string",
      "unknown"
    ],
    correct: 0,
    explanation: "`a + b.length` where `a: number` and `b.length: number` produces `number`. TypeScript infers `T = [number, string]` and `R = number`."
  },
  {
    id: "arrays-tuples-057",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the inferred type of `fn` in this const-asserted usage?",
    code: `const handlers = [
  (x: number) => x * 2,
  (x: number) => x + 1,
] as const;
type Handler = typeof handlers[number];`,
    options: [
      "(x: number) => number",
      "readonly [(x: number) => number, (x: number) => number]",
      "((x: number) => number)[]",
      "never"
    ],
    correct: 0,
    explanation: "`handlers[number]` indexes the readonly tuple with `number` to get the union of element types. Both elements have the same type `(x: number) => number`, so the union collapses to `(x: number) => number`."
  },
  {
    id: "arrays-tuples-058",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `Flat` given this recursive type?",
    code: `type FlatOne<T extends unknown[]> =
  T extends [infer H, ...infer R]
    ? H extends unknown[]
      ? [...H, ...FlatOne<R>]
      : [H, ...FlatOne<R>]
    : [];
type Flat = FlatOne<[[1, 2], 3, [4, 5]]>;`,
    options: [
      "[1, 2, 3, 4, 5]",
      "[[1, 2], 3, [4, 5]]",
      "(number | number[])[]",
      "never"
    ],
    correct: 0,
    explanation: "`FlatOne` recursively checks whether each element is an array. If it is, it spreads it; otherwise it wraps it in a single-element tuple. The result for `[[1,2], 3, [4,5]]` is `[1, 2, 3, 4, 5]`."
  },
  {
    id: "arrays-tuples-059",
    module: "arrays-tuples",
    difficulty: 3,
    question: "Which of the following correctly widens a `readonly [number, string]` to a mutable `[number, string]`?",
    code: `const ro: readonly [number, string] = [1, "a"];`,
    options: [
      "const mutable = ro as [number, string];",
      "const mutable: [number, string] = ro;",
      "const mutable = [...ro] as [number, string];",
      "Both A and C work"
    ],
    correct: 3,
    explanation: "Option A uses a type assertion to reinterpret the readonly tuple as mutable. Option C creates a new mutable tuple via spread and asserts the type. Both compile. Option B is a direct assignment error because `readonly [number, string]` is not assignable to the mutable `[number, string]`."
  },
  {
    id: "arrays-tuples-060",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `R` in this `ZipWith` utility?",
    code: `type ZipWith<A extends unknown[], B extends unknown[]> =
  A extends [infer AH, ...infer AT]
    ? B extends [infer BH, ...infer BT]
      ? [[AH, BH], ...ZipWith<AT, BT>]
      : []
    : [];
type R = ZipWith<[1, 2], ["a", "b"]>;`,
    options: [
      "[[1, \"a\"], [2, \"b\"]]",
      "[(1 | 2), (\"a\" | \"b\")][]",
      "[[1, 2], [\"a\", \"b\"]]",
      "never"
    ],
    correct: 0,
    explanation: "`ZipWith` pairs the heads and recursively zips the tails. `ZipWith<[1,2],[\"a\",\"b\"]>` becomes `[[1,\"a\"], [2,\"b\"]]`."
  },
  {
    id: "arrays-tuples-061",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the behavior of `satisfies` with an array literal?",
    code: `const palette = [255, 128, 0] satisfies number[];`,
    options: [
      "The array is validated as number[] but the type of palette remains readonly [255, 128, 0]",
      "The type of palette widens to number[]",
      "Compile error — satisfies cannot be used with array literals",
      "The array is validated and palette becomes readonly number[]"
    ],
    correct: 0,
    explanation: "`satisfies` checks that the expression matches the given type without widening the inferred type. The variable keeps the narrower inferred type (`number[]` literal widening — actually it stays `number[]` without `as const`). Without `as const`, the literal `[255, 128, 0]` is inferred as `number[]`, so `satisfies number[]` passes and `palette` is `number[]`."
  },
  {
    id: "arrays-tuples-062",
    module: "arrays-tuples",
    difficulty: 3,
    question: "How many elements can a tuple with `[string, ...number[], boolean]` contain at minimum?",
    code: `type T = [string, ...number[], boolean];
// What is the minimum valid length?`,
    options: [
      "2 — one string and one boolean, with zero numbers",
      "1 — only the string is required",
      "3 — one string, one number, one boolean",
      "0 — all parts are optional"
    ],
    correct: 0,
    explanation: "The rest element `...number[]` allows zero elements. The string and boolean are required. So the minimum length is 2: `[string, boolean]`."
  },
  {
    id: "arrays-tuples-063",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the inferred type of `mapped` in this mapped tuple?",
    code: `type Optional<T extends unknown[]> = {
  [K in keyof T]?: T[K];
};
type Mapped = Optional<[string, number]>;`,
    options: [
      "[string?, number?]",
      "{ 0?: string; 1?: number }",
      "[string | undefined, number | undefined]",
      "Partial<[string, number]>"
    ],
    correct: 0,
    explanation: "Applying `?` via a mapped type over a tuple's keys produces an optional tuple: `[string?, number?]`. TypeScript preserves the tuple structure when mapping over `keyof T` for tuple types."
  },
  {
    id: "arrays-tuples-064",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `dropped` using this `Drop` utility?",
    code: `type Drop<N extends number, T extends unknown[], Acc extends unknown[] = []> =
  Acc["length"] extends N
    ? T
    : T extends [unknown, ...infer R]
      ? Drop<N, R, [...Acc, unknown]>
      : [];
type dropped = Drop<2, [string, number, boolean, bigint]>;`,
    options: [
      "[boolean, bigint]",
      "[string, number]",
      "[boolean, bigint, string, number]",
      "never"
    ],
    correct: 0,
    explanation: "`Drop<2, [string, number, boolean, bigint]>` recursively removes the first element twice (tracking count in `Acc`). The result is the remaining tuple `[boolean, bigint]`."
  },
  {
    id: "arrays-tuples-065",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What does TypeScript infer for `S` in this spread scenario?",
    code: `type S = [...[string, number], ...[boolean, bigint]];`,
    options: [
      "[string, number, boolean, bigint]",
      "(string | number | boolean | bigint)[]",
      "[[string, number], [boolean, bigint]]",
      "never"
    ],
    correct: 0,
    explanation: "Spreading two tuple types in a type position concatenates them. `[...T1, ...T2]` at the type level produces the concatenated tuple `[string, number, boolean, bigint]`."
  },
  {
    id: "arrays-tuples-066",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `v` after this narrowing with `as const` and indexed access?",
    code: `const config = {
  modes: ["dark", "light", "system"] as const,
} as const;
type Mode = typeof config.modes[number];`,
    options: [
      "\"dark\" | \"light\" | \"system\"",
      "string",
      "string[]",
      "readonly [\"dark\", \"light\", \"system\"]"
    ],
    correct: 0,
    explanation: "`as const` makes `modes` a `readonly [\"dark\", \"light\", \"system\"]`. Indexing with `number` produces the union of literal element types: `\"dark\" | \"light\" | \"system\"`."
  },
  {
    id: "arrays-tuples-067",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the result of this `TupleToUnion` utility type?",
    code: `type TupleToUnion<T extends unknown[]> = T[number];
type U = TupleToUnion<readonly [\"a\", \"b\", \"c\"]>;`,
    options: [
      "\"a\" | \"b\" | \"c\"",
      "string",
      "[\"a\", \"b\", \"c\"]",
      "never"
    ],
    correct: 0,
    explanation: "Indexing a const tuple with `number` gives the union of all element types. For `readonly [\"a\", \"b\", \"c\"]` this is `\"a\" | \"b\" | \"c\"`."
  },
  {
    id: "arrays-tuples-068",
    module: "arrays-tuples",
    difficulty: 3,
    question: "Does this function correctly type `curry`? What is the return type of `curried`?",
    code: `function curry<T extends unknown[], R>(
  fn: (...args: T) => R
): T extends [infer A, ...infer Rest]
  ? (a: A) => (...rest: Rest) => R
  : () => R {
  return ((a: unknown) => (...rest: unknown[]) => fn(a, ...rest as any)) as any;
}
declare function add(x: number, y: number): number;
const curried = curry(add);`,
    options: [
      "(a: number) => (y: number) => number",
      "(a: number, b: number) => number",
      "(...rest: number[]) => number",
      "unknown"
    ],
    correct: 0,
    explanation: "`T` is inferred as `[number, number]`. The conditional resolves: `A = number`, `Rest = [number]`, `R = number`. So `curried` is `(a: number) => (...rest: [number]) => number`, which is equivalent to `(a: number) => (y: number) => number`."
  },
  {
    id: "arrays-tuples-069",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `Indices` for a 3-element tuple?",
    code: `type Indices<T extends readonly unknown[]> = Exclude<keyof T, keyof any[]>;
type I = Indices<[string, number, boolean]>;`,
    options: [
      "\"0\" | \"1\" | \"2\"",
      "0 | 1 | 2",
      "number",
      "keyof [string, number, boolean]"
    ],
    correct: 0,
    explanation: "`keyof [string, number, boolean]` includes `\"0\"`, `\"1\"`, `\"2\"` plus all array method keys. Excluding `keyof any[]` leaves only the numeric string index keys: `\"0\" | \"1\" | \"2\"`."
  },
  {
    id: "arrays-tuples-070",
    module: "arrays-tuples",
    difficulty: 3,
    question: "What is the type of `Result` in this `Zip` utility, and why?",
    code: `type Zip<A extends unknown[], B extends unknown[]> =
  { [K in keyof A]: K extends keyof B ? [A[K], B[K]] : never };
type Result = Zip<[string, number], [boolean, bigint]>;`,
    options: [
      "[[string, boolean], [number, bigint]]",
      "[string | boolean, number | bigint]",
      "[[string, number], [boolean, bigint]]",
      "never[]"
    ],
    correct: 0,
    explanation: "The mapped type iterates over `keyof A` (indices `0` and `1`). For each index `K`, it checks if `K` is also in `B` and pairs the element types. Index `0` yields `[string, boolean]` and index `1` yields `[number, bigint]`, producing `[[string, boolean], [number, bigint]]`."
  },
];
