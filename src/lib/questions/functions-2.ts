import { Question } from "@/types";

export const functionsQuestions2: Question[] = [
  // ── Difficulty 1 ────────────────────────────────────────────────────────────
  {
    id: "functions-081",
    module: "functions",
    difficulty: 1,
    question: "Which of the following correctly types a function that accepts a callback?",
    code: `function run(cb: (value: number) => void) {
  cb(42);
}`,
    options: [
      "(value: number) => void",
      "Function<number, void>",
      "callback<number>",
      "number => void"
    ],
    correct: 0,
    explanation: "TypeScript uses the arrow notation `(param: Type) => ReturnType` for inline function types. `Function<number, void>` is not valid TypeScript syntax."
  },
  {
    id: "functions-082",
    module: "functions",
    difficulty: 1,
    question: "What is the type of `add` after this declaration?",
    code: `const add = (a: number, b: number) => a + b;`,
    options: [
      "(a: number, b: number) => number",
      "(a: number, b: number) => void",
      "Function",
      "(a: any, b: any) => any"
    ],
    correct: 0,
    explanation: "TypeScript infers the arrow function's type from its parameters and return expression. Because `a + b` is a number addition, the return type is inferred as `number`."
  },
  {
    id: "functions-083",
    module: "functions",
    difficulty: 1,
    question: "What keyword marks a function parameter as not required?",
    code: `function greet(name?: string) {
  return "Hello, " + (name ?? "stranger");
}`,
    options: [
      "?",
      "optional",
      "maybe",
      "| undefined appended after the type"
    ],
    correct: 0,
    explanation: "A trailing `?` after the parameter name marks it as optional. Inside the function, its type becomes `string | undefined`."
  },
  {
    id: "functions-084",
    module: "functions",
    difficulty: 1,
    question: "What is a type predicate function used for?",
    code: `function isString(value: unknown): value is string {
  return typeof value === "string";
}`,
    options: [
      "Narrowing a type within a conditional block that calls the function",
      "Converting a value to a string at runtime",
      "Asserting a type at compile time only",
      "Declaring a variable as a string"
    ],
    correct: 0,
    explanation: "A type predicate (`value is string`) tells TypeScript that if the function returns `true`, the argument should be treated as the specified type in the branch where the call is truthy."
  },
  {
    id: "functions-085",
    module: "functions",
    difficulty: 1,
    question: "Which return type annotation means the function never returns normally?",
    code: `function fail(msg: string): never {
  throw new Error(msg);
}`,
    options: [
      "never",
      "void",
      "undefined",
      "null"
    ],
    correct: 0,
    explanation: "`never` represents values that never occur. A function that always throws or loops forever has return type `never`. `void` means the function returns but produces no useful value."
  },
  {
    id: "functions-086",
    module: "functions",
    difficulty: 1,
    question: "How do you type a rest parameter that collects extra numbers?",
    code: `function sum(...nums: number[]) {
  return nums.reduce((a, b) => a + b, 0);
}`,
    options: [
      "...nums: number[]",
      "nums: ...number",
      "...nums: number",
      "nums: number..."
    ],
    correct: 0,
    explanation: "Rest parameters use `...name: Type[]`. The type must be an array type because the rest parameter collects zero or more values into an array."
  },
  {
    id: "functions-087",
    module: "functions",
    difficulty: 1,
    question: "What does this function type describe?",
    code: `type Logger = (message: string) => void;`,
    options: [
      "A function that takes a string and returns nothing useful",
      "A function that returns a string",
      "A class with a log method",
      "An interface with a message property"
    ],
    correct: 0,
    explanation: "`(message: string) => void` is a function type alias. It describes any function that accepts one string argument and whose return value is not used."
  },
  {
    id: "functions-088",
    module: "functions",
    difficulty: 1,
    question: "Which of the following is a valid way to give a default value to a parameter?",
    code: `function connect(host: string = "localhost") {
  return host;
}`,
    options: [
      "host: string = \"localhost\"",
      "host?: string = \"localhost\"",
      "host = \"localhost\": string",
      "default host: string = \"localhost\""
    ],
    correct: 0,
    explanation: "Default parameters use the syntax `param: Type = defaultValue`. Note that `host?: string = \"localhost\"` is a compile error — you cannot combine `?` with a default value."
  },
  {
    id: "functions-089",
    module: "functions",
    difficulty: 1,
    question: "How do you annotate the type of `this` inside a function?",
    code: `function greet(this: { name: string }) {
  return "Hi " + this.name;
}`,
    options: [
      "As a fake first parameter named `this` with the desired type",
      "Using the `self` keyword",
      "Using a generic type parameter",
      "Assigning `this` at the start of the function body"
    ],
    correct: 0,
    explanation: "TypeScript lets you declare a fake `this` parameter as the first parameter of a function. It is erased at runtime but tells the type checker what `this` should be inside the function."
  },
  {
    id: "functions-090",
    module: "functions",
    difficulty: 1,
    question: "What does `() => never` mean as a return type?",
    code: `const loop = (): never => {
  while (true) {}
};`,
    options: [
      "The function never returns — it either throws or runs forever",
      "The function returns null",
      "The function returns undefined",
      "The function returns an empty tuple"
    ],
    correct: 0,
    explanation: "`never` as a return type means the function cannot complete normally. A function with an infinite loop never reaches a return statement, so its return type is `never`."
  },
  {
    id: "functions-091",
    module: "functions",
    difficulty: 1,
    question: "What is the inferred return type of an async function that returns a number?",
    code: `async function fetchCount(): Promise<number> {
  return 42;
}`,
    options: [
      "Promise<number>",
      "number",
      "async number",
      "Future<number>"
    ],
    correct: 0,
    explanation: "An `async` function always returns a `Promise`. If the function body returns a `number`, the overall return type is `Promise<number>`."
  },
  {
    id: "functions-092",
    module: "functions",
    difficulty: 1,
    question: "Which interface syntax declares a callable object type?",
    code: `interface Formatter {
  (value: number): string;
}`,
    options: [
      "A call signature: (value: number): string;",
      "A method signature: format(value: number): string;",
      "A property: call: (value: number) => string;",
      "Extending Function"
    ],
    correct: 0,
    explanation: "An interface can contain a call signature — a bare `(params): ReturnType` member — which means instances of that interface are callable like functions."
  },
  {
    id: "functions-093",
    module: "functions",
    difficulty: 1,
    question: "What is the type of a generator function's return value?",
    code: `function* counter(): Generator<number, void, unknown> {
  let i = 0;
  while (true) yield i++;
}`,
    options: [
      "Generator<number, void, unknown>",
      "Iterator<number>",
      "number[]",
      "Iterable<number>"
    ],
    correct: 0,
    explanation: "`Generator<T, TReturn, TNext>` is the full type of an object returned by a generator function. `T` is the yielded type, `TReturn` is the return type, and `TNext` is the type passed into `.next()`."
  },
  {
    id: "functions-094",
    module: "functions",
    difficulty: 1,
    question: "What does an assertion function signature look like?",
    code: `function assert(condition: unknown): asserts condition {
  if (!condition) throw new Error("Assertion failed");
}`,
    options: [
      "asserts condition",
      "condition is true",
      "asserts boolean",
      "throws condition"
    ],
    correct: 0,
    explanation: "Assertion functions use the `asserts x` return type. After a call to `assert(condition)`, TypeScript knows `condition` is truthy (narrowed to its truthy type) in the continuing code."
  },
  {
    id: "functions-095",
    module: "functions",
    difficulty: 1,
    question: "Which of these correctly declares a named function type using `type`?",
    code: `type Transformer = (input: string) => string;`,
    options: [
      "type Transformer = (input: string) => string;",
      "type Transformer = function(input: string): string;",
      "type Transformer = String => String;",
      "type Transformer { (input: string): string }"
    ],
    correct: 0,
    explanation: "A `type` alias for a function uses the arrow notation `(params) => ReturnType`. Curly-brace syntax is for interfaces, not `type` aliases."
  },
  {
    id: "functions-096",
    module: "functions",
    difficulty: 1,
    question: "Can a function typed as `() => void` return an actual value in TypeScript?",
    code: `const arr: number[] = [];
const push: () => void = () => arr.push(1); // push returns number`,
    options: [
      "Yes — void return type does not force the function to return undefined",
      "No — returning a value from a void function is a compile error",
      "Only if the value is undefined",
      "Only if strictNullChecks is disabled"
    ],
    correct: 0,
    explanation: "When a contextual type of `() => void` is applied, TypeScript allows the function to return any value — the return type is simply ignored. This is intentional so callbacks like `arr.forEach` can accept functions that return values."
  },
  {
    id: "functions-097",
    module: "functions",
    difficulty: 1,
    question: "What is the difference between `void` and `undefined` as return types?",
    code: `function a(): void {}        // ok
function b(): undefined {}  // ok — but callers cannot use the return value`,
    options: [
      "`void` means the return value won't be used; `undefined` means the function must explicitly return undefined",
      "They are completely interchangeable",
      "`void` is only for async functions",
      "`undefined` is stricter and disallows any return statement"
    ],
    correct: 0,
    explanation: "`void` tells callers to ignore the return value. `undefined` means the function literally returns `undefined`. A function typed `() => undefined` must return `undefined` explicitly or have no return; one typed `() => void` can return anything (the value is discarded)."
  },
  {
    id: "functions-098",
    module: "functions",
    difficulty: 1,
    question: "What does the `strictBindCallApply` compiler option enable?",
    code: `// tsconfig: { \"strictBindCallApply\": true }
function add(a: number, b: number) { return a + b; }
add.call(null, 1, "2"); // error with strictBindCallApply`,
    options: [
      "Strongly-typed checking of arguments passed to .bind(), .call(), and .apply()",
      "Disallowing the use of .bind(), .call(), and .apply() entirely",
      "Allowing .bind() to return any type",
      "Enabling method shorthand syntax"
    ],
    correct: 0,
    explanation: "With `strictBindCallApply`, TypeScript checks that the arguments passed to `.call()`, `.apply()`, and `.bind()` match the underlying function's parameter types, catching type errors that would otherwise go undetected."
  },
  {
    id: "functions-099",
    module: "functions",
    difficulty: 1,
    question: "Which declaration creates an overloaded function in TypeScript?",
    code: `function parse(x: string): number;
function parse(x: number): string;
function parse(x: string | number): string | number {
  return typeof x === "string" ? +x : String(x);
}`,
    options: [
      "Multiple function signatures followed by one implementation signature",
      "Multiple fully-implemented functions with the same name",
      "Using the `overload` keyword",
      "Declaring the function twice with different return types only"
    ],
    correct: 0,
    explanation: "TypeScript overloads consist of one or more overload signatures (no body) followed by a single implementation signature (with body). The implementation signature is not visible to callers."
  },
  {
    id: "functions-100",
    module: "functions",
    difficulty: 1,
    question: "What is the inferred type of `result` here?",
    code: `async function getUser() {
  return { name: "Alice", age: 30 };
}
const result = getUser();`,
    options: [
      "Promise<{ name: string; age: number; }>",
      "{ name: string; age: number; }",
      "Promise<any>",
      "Promise<object>"
    ],
    correct: 0,
    explanation: "`getUser` is `async` so it returns a `Promise`. TypeScript wraps the inferred return of the function body in `Promise<...>`, giving `Promise<{ name: string; age: number; }>`."
  },
  {
    id: "functions-101",
    module: "functions",
    difficulty: 1,
    question: "How does TypeScript infer the type of a parameter in a contextually-typed callback?",
    code: `const nums = [1, 2, 3];
nums.forEach(n => console.log(n.toFixed(2)));`,
    options: [
      "From the array element type via the forEach signature",
      "From the body of the callback",
      "Always inferred as any",
      "From the variable name"
    ],
    correct: 0,
    explanation: "TypeScript uses contextual typing: because `forEach` is typed to pass array elements to the callback, the compiler knows `n` is `number` without an explicit annotation."
  },
  {
    id: "functions-102",
    module: "functions",
    difficulty: 1,
    question: "What kind of function is this, and what does it yield?",
    code: `function* range(start: number, end: number): Generator<number> {
  for (let i = start; i < end; i++) yield i;
}`,
    options: [
      "A generator function that yields numbers",
      "An async function that returns a number stream",
      "A function that returns a number array",
      "An iterator factory that returns strings"
    ],
    correct: 0,
    explanation: "The `function*` syntax declares a generator function. Each `yield` suspends execution and produces a value of the type given in `Generator<YieldType>` — here `number`."
  },
  {
    id: "functions-103",
    module: "functions",
    difficulty: 1,
    question: "What is printed by this code?",
    code: `function makeAdder(x: number) {
  return (y: number) => x + y;
}
const add5 = makeAdder(5);
console.log(add5(3));`,
    options: [
      "8",
      "5",
      "3",
      "NaN"
    ],
    correct: 0,
    explanation: "`makeAdder` returns a closure that adds `x` to its argument. `add5` closes over `x = 5`, so `add5(3)` returns `8`."
  },
  {
    id: "functions-104",
    module: "functions",
    difficulty: 1,
    question: "What is the return type of a function that uses `asserts value is string`?",
    code: `function assertString(value: unknown): asserts value is string {
  if (typeof value !== "string") throw new TypeError();
}`,
    options: [
      "asserts value is string (a type-narrowing assertion return type)",
      "boolean",
      "string",
      "void"
    ],
    correct: 0,
    explanation: "`asserts value is string` is a special return type that tells TypeScript: if this function returns without throwing, `value` is a `string` going forward. It is distinct from a predicate function that returns a boolean."
  },
  {
    id: "functions-105",
    module: "functions",
    difficulty: 1,
    question: "What is the type of `fn` here?",
    code: `const fn: (x: string) => string = (x) => x.toUpperCase();`,
    options: [
      "(x: string) => string",
      "(x: any) => any",
      "string",
      "Function"
    ],
    correct: 0,
    explanation: "The variable is explicitly annotated as `(x: string) => string`. TypeScript uses this contextual type to infer `x` in the arrow function on the right-hand side."
  },
  {
    id: "functions-106",
    module: "functions",
    difficulty: 1,
    question: "Can you assign a function with fewer parameters to a type that expects more?",
    code: `type Handler = (event: MouseEvent, extra: string) => void;
const onClick: Handler = (event) => console.log(event.type); // valid?`,
    options: [
      "Yes — TypeScript allows functions with fewer parameters when assigned to a compatible type",
      "No — parameter counts must match exactly",
      "Only if the extra parameter is optional",
      "Only with the --allowExtraParams flag"
    ],
    correct: 0,
    explanation: "TypeScript intentionally allows assigning functions with fewer parameters to types that expect more. This mirrors JavaScript practice (e.g., passing `(item) => ...` to `Array.forEach`) and is by design."
  },
  {
    id: "functions-107",
    module: "functions",
    difficulty: 1,
    question: "What does TypeScript report for this code when `strict` is enabled?",
    code: `function double(n) {
  return n * 2;
}`,
    options: [
      "An implicit 'any' error on parameter n",
      "No error — TypeScript infers n as number",
      "A return type error",
      "A missing semicolon warning"
    ],
    correct: 0,
    explanation: "With `noImplicitAny` (enabled by `strict`), unannotated parameters that TypeScript cannot infer produce an error: 'Parameter n implicitly has an any type.'"
  },

  // ── Difficulty 2 ────────────────────────────────────────────────────────────
  {
    id: "functions-108",
    module: "functions",
    difficulty: 2,
    question: "Which overload signature is selected when calling `format(42)`?",
    code: `function format(x: number): string;
function format(x: string): number;
function format(x: number | string): string | number {
  return typeof x === "number" ? String(x) : x.length;
}
const result = format(42);`,
    options: [
      "The first overload: format(x: number): string",
      "The second overload: format(x: string): number",
      "The implementation signature",
      "TypeScript picks the last matching overload"
    ],
    correct: 0,
    explanation: "TypeScript resolves overloads in declaration order, picking the first signature whose parameter types are compatible with the call. `42` matches `number`, so the first overload is selected and `result` is typed `string`."
  },
  {
    id: "functions-109",
    module: "functions",
    difficulty: 2,
    question: "What does TypeScript infer for `T` in this call?",
    code: `function identity<T>(value: T): T {
  return value;
}
const x = identity("hello");`,
    options: [
      "string",
      "\"hello\"",
      "any",
      "unknown"
    ],
    correct: 0,
    explanation: "TypeScript infers `T` as `string` (not the literal `\"hello\"`) from the argument `\"hello\"`. Generic inference from a mutable variable defaults to the widened type unless you use `as const` or an explicit annotation."
  },
  {
    id: "functions-110",
    module: "functions",
    difficulty: 2,
    question: "What is the type of `result` in this code?",
    code: `function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const result = first([1, 2, 3]);`,
    options: [
      "number | undefined",
      "number",
      "T | undefined",
      "any"
    ],
    correct: 0,
    explanation: "TypeScript infers `T` as `number` from the argument `[1, 2, 3]`. Substituting into the return type `T | undefined` gives `number | undefined`."
  },
  {
    id: "functions-111",
    module: "functions",
    difficulty: 2,
    question: "Is this assignment valid? Why or why not?",
    code: `type Animal = { name: string };
type Dog = { name: string; breed: string };

type AnimalFn = (a: Animal) => void;
type DogFn = (d: Dog) => void;

const fn: AnimalFn = (a: Dog): void => {}; // assigning DogFn-like to AnimalFn`,
    options: [
      "No — a function expecting Dog cannot be assigned to a type expecting Animal because it would fail at runtime when called with an Animal lacking 'breed'",
      "Yes — function parameters are bivariant so this is always allowed",
      "Yes — with strictFunctionTypes disabled, but not with it enabled",
      "No — return types are incompatible"
    ],
    correct: 2,
    explanation: "With `--strictFunctionTypes`, function parameters are checked contravariantly. A function that requires a `Dog` (more specific) cannot be assigned to a type that promises to accept any `Animal` (less specific). Without `strictFunctionTypes` (default for method signatures), parameters are bivariant."
  },
  {
    id: "functions-112",
    module: "functions",
    difficulty: 2,
    question: "What is parameter bivariance and when does TypeScript apply it?",
    code: `interface Processor {
  process(value: Animal): void; // method signature
}`,
    options: [
      "Both covariant and contravariant assignment of the parameter type are allowed; TypeScript applies this to method signatures (not function-type properties) even under strictFunctionTypes",
      "Only covariant assignment is allowed for all function types",
      "Only contravariant assignment is allowed under strict mode",
      "Bivariance applies to return types, not parameters"
    ],
    correct: 0,
    explanation: "`strictFunctionTypes` enforces contravariance for function-type properties and standalone function types, but method signatures (declared with shorthand `method(p: T)`) remain bivariant for backward compatibility."
  },
  {
    id: "functions-113",
    module: "functions",
    difficulty: 2,
    question: "What does `this` refer to in an arrow function inside a class method?",
    code: `class Timer {
  count = 0;
  start() {
    setInterval(() => {
      this.count++;
    }, 1000);
  }
}`,
    options: [
      "The Timer instance, because arrow functions capture `this` lexically",
      "The global object",
      "undefined in strict mode",
      "The setInterval context"
    ],
    correct: 0,
    explanation: "Arrow functions do not have their own `this` — they inherit it from the enclosing lexical scope. Here the enclosing scope is `start()`, where `this` is the `Timer` instance."
  },
  {
    id: "functions-114",
    module: "functions",
    difficulty: 2,
    question: "What does TypeScript infer for `T` and `U` here?",
    code: `function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}
const p = pair("hello", 42);`,
    options: [
      "T = string, U = number",
      "T = any, U = any",
      "T = string | number, U = string | number",
      "T = unknown, U = unknown"
    ],
    correct: 0,
    explanation: "TypeScript infers each type parameter independently from its corresponding argument. `T` is inferred as `string` from `\"hello\"` and `U` as `number` from `42`, giving `[string, number]`."
  },
  {
    id: "functions-115",
    module: "functions",
    difficulty: 2,
    question: "What is the type of `bound` here?",
    code: `function greet(this: { name: string }, greeting: string) {
  return greeting + ", " + this.name;
}
const bound = greet.bind({ name: "Alice" });`,
    options: [
      "(greeting: string) => string",
      "typeof greet",
      "(this: { name: string }, greeting: string) => string",
      "() => string"
    ],
    correct: 0,
    explanation: "With `strictBindCallApply` enabled, `.bind()` on a function with a `this` parameter returns a new function type with `this` removed and the bound arguments consumed. The result is `(greeting: string) => string`."
  },
  {
    id: "functions-116",
    module: "functions",
    difficulty: 2,
    question: "What does a type predicate in an overloaded function look like?",
    code: `function isError(value: unknown): value is Error;
function isError(value: unknown): value is TypeError;
function isError(value: unknown): value is Error {
  return value instanceof Error;
}`,
    options: [
      "Each overload can have its own predicate; callers see the first matching overload",
      "Only the implementation may have a predicate",
      "Overloads cannot have type predicates",
      "All overloads must share the same predicate"
    ],
    correct: 0,
    explanation: "Overloads follow normal overload resolution — the first matching signature is used. Since `TypeError` extends `Error`, a call with a `TypeError` argument matches the first overload's predicate `value is Error`."
  },
  {
    id: "functions-117",
    module: "functions",
    difficulty: 2,
    question: "What is the return type of `fn.call(obj, 1, 2)` with strictBindCallApply?",
    code: `function add(this: object, a: number, b: number): number {
  return a + b;
}
const result = add.call({}, 1, 2);`,
    options: [
      "number",
      "any",
      "unknown",
      "void"
    ],
    correct: 0,
    explanation: "With `strictBindCallApply`, `.call()` is strongly typed. TypeScript checks that `this` and arguments match and infers the return type from the underlying function — `number` here."
  },
  {
    id: "functions-118",
    module: "functions",
    difficulty: 2,
    question: "What is the type of the `next` parameter in a generator with `TNext`?",
    code: `function* echo(): Generator<string, void, number> {
  const received: number = yield "ready";
}`,
    options: [
      "number — the type passed into the generator via .next(value)",
      "string — the type yielded by the generator",
      "void — generators never receive values",
      "unknown"
    ],
    correct: 0,
    explanation: "In `Generator<TYield, TReturn, TNext>`, the third parameter `TNext` is the type of the value that callers pass into `.next(value)`. Inside the generator, the result of a `yield` expression has that type."
  },
  {
    id: "functions-119",
    module: "functions",
    difficulty: 2,
    question: "Which of the following correctly types a curried function?",
    code: `const curry = (a: number) => (b: number) => a + b;`,
    options: [
      "(a: number) => (b: number) => number",
      "(a: number, b: number) => number",
      "Curry<number, number, number>",
      "(a: number) => number => number"
    ],
    correct: 0,
    explanation: "`curry` takes a `number` and returns a function that takes another `number` and returns a `number`. TypeScript represents this as `(a: number) => (b: number) => number`."
  },
  {
    id: "functions-120",
    module: "functions",
    difficulty: 2,
    question: "What is the inferred return type of this higher-order function?",
    code: `function memoize<T extends (...args: any[]) => any>(fn: T): T {
  const cache = new Map();
  return ((...args: any[]) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  }) as T;
}`,
    options: [
      "T — the same type as the input function",
      "(...args: any[]) => any",
      "any",
      "Function"
    ],
    correct: 0,
    explanation: "The return type annotation on `memoize` is `T`, so callers get back the exact same function type they passed in. The internal `as T` cast satisfies the compiler when the implementation uses `any[]`."
  },
  {
    id: "functions-121",
    module: "functions",
    difficulty: 2,
    question: "What type error appears in this code with `strictFunctionTypes`?",
    code: `type Callback = (x: string) => void;
const fn: Callback = (x: string | number) => {}; // error?`,
    options: [
      "No error — a function accepting string | number is assignable to one expecting string (contravariance)",
      "Error — a function accepting string | number is not assignable to one expecting only string",
      "Error — return types are incompatible",
      "Error — parameter names must match"
    ],
    correct: 0,
    explanation: "Function parameters are contravariant under `strictFunctionTypes`. A function that accepts `string | number` (wider) is assignable to a type expecting `string` (narrower), because it can safely handle any `string` that will be passed."
  },
  {
    id: "functions-122",
    module: "functions",
    difficulty: 2,
    question: "What is wrong with this overloaded function?",
    code: `function read(path: string): string;
function read(path: string): Buffer;
function read(path: string): string | Buffer {
  return path.endsWith(".txt") ? "text" : Buffer.from([]);
}`,
    options: [
      "Overload signatures that differ only in return type are ambiguous — TypeScript always picks the first matching one, so the second is unreachable",
      "The implementation must return string",
      "Overloads must differ in parameter types, not just return types",
      "Buffer is not a valid TypeScript type"
    ],
    correct: 2,
    explanation: "TypeScript requires overloads to differ in parameter types (or count) for the overload to be meaningful. Overloads differing only in return type with identical parameters are always resolved to the first signature, making the second unreachable and misleading."
  },
  {
    id: "functions-123",
    module: "functions",
    difficulty: 2,
    question: "What does TypeScript infer for `K` here?",
    code: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const name = getProperty({ name: "Bob", age: 25 }, "name");`,
    options: [
      "\"name\" (string literal)",
      "string",
      "keyof { name: string; age: number; }",
      "string | number"
    ],
    correct: 0,
    explanation: "TypeScript infers `K` as the string literal `\"name\"` from the second argument. This gives a return type of `T[\"name\"]` which resolves to `string`."
  },
  {
    id: "functions-124",
    module: "functions",
    difficulty: 2,
    question: "How does TypeScript handle `this` inside a regular function assigned to a variable?",
    code: `const obj = {
  value: 10,
  getValue: function() { return this.value; }
};
const fn = obj.getValue;
fn(); // what is 'this' here?`,
    options: [
      "undefined in strict mode (or the global object in non-strict)",
      "obj — because the function was defined on obj",
      "The caller's this",
      "TypeScript prevents this pattern"
    ],
    correct: 0,
    explanation: "When `getValue` is extracted from `obj` and called as `fn()`, the `this` binding is lost. In strict mode `this` is `undefined`; in sloppy mode it is the global object. TypeScript can detect this with a `this` parameter annotation."
  },
  {
    id: "functions-125",
    module: "functions",
    difficulty: 2,
    question: "What is the type of `items` inside the mapped callback?",
    code: `function mapAll<T, U>(items: T[], fn: (item: T) => U): U[] {
  return items.map(fn);
}
const lengths = mapAll(["a", "bb", "ccc"], s => s.length);`,
    options: [
      "string — because T is inferred as string from the array",
      "number — because U is inferred as number from s.length",
      "string | number",
      "any"
    ],
    correct: 0,
    explanation: "Inside the callback, `s` has type `T`, which is inferred as `string` from the first argument `[\"a\", \"bb\", \"ccc\"]`. So `s.length` is valid and `U` is inferred as `number`, giving `lengths: number[]`."
  },
  {
    id: "functions-126",
    module: "functions",
    difficulty: 2,
    question: "What does the `asserts x is T` return type guarantee?",
    code: `function assertIsNumber(x: unknown): asserts x is number {
  if (typeof x !== "number") throw new Error();
}
let val: unknown = 42;
assertIsNumber(val);
val.toFixed(2); // valid?`,
    options: [
      "Yes — after the assertion call, TypeScript narrows val to number",
      "No — unknown cannot be narrowed by assertion functions",
      "Only if val was originally typed as any",
      "Only inside an if block"
    ],
    correct: 0,
    explanation: "After a successful call to an assertion function typed `asserts x is number`, TypeScript narrows `x` (here `val`) to `number` for the rest of the control flow. The call acts as an inline type narrowing point."
  },
  {
    id: "functions-127",
    module: "functions",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `gen` here?",
    code: `async function* asyncRange(n: number): AsyncGenerator<number> {
  for (let i = 0; i < n; i++) yield i;
}
const gen = asyncRange(5);`,
    options: [
      "AsyncGenerator<number, any, unknown>",
      "AsyncIterator<number>",
      "Promise<number[]>",
      "Generator<number>"
    ],
    correct: 0,
    explanation: "An `async function*` returns an `AsyncGenerator<TYield, TReturn, TNext>`. With only `TYield` annotated as `number`, the other parameters default, giving `AsyncGenerator<number, any, unknown>`."
  },
  {
    id: "functions-128",
    module: "functions",
    difficulty: 2,
    question: "Why does TypeScript allow calling a function typed `(x: Dog) => void` where `(x: Animal) => void` is expected, when using method signatures?",
    code: `interface AnimalHandler {
  handle(a: Animal): void;
}
class DogHandler implements AnimalHandler {
  handle(d: Dog): void {} // Dog is a subtype of Animal
}`,
    options: [
      "Method signatures are bivariant in TypeScript — both covariant and contravariant assignments are allowed",
      "This is forbidden and will produce a type error",
      "Only covariant assignments are allowed for methods",
      "This works because Dog and Animal share the name property"
    ],
    correct: 0,
    explanation: "TypeScript treats method signatures as bivariant (checking both directions) for backward compatibility with existing class patterns. Only function-type properties (written with arrow notation in interfaces) get contravariant checking under `strictFunctionTypes`."
  },
  {
    id: "functions-129",
    module: "functions",
    difficulty: 2,
    question: "What is a higher-order function in TypeScript?",
    code: `function applyTwice<T>(fn: (x: T) => T, value: T): T {
  return fn(fn(value));
}
const result = applyTwice(x => x * 2, 3); // 12`,
    options: [
      "A function that takes or returns other functions",
      "A function declared at the top level of a module",
      "A function with more than two parameters",
      "An async function"
    ],
    correct: 0,
    explanation: "A higher-order function takes functions as arguments or returns functions. `applyTwice` accepts `fn` as a parameter, making it a higher-order function. TypeScript infers `T = number` from the second argument."
  },
  {
    id: "functions-130",
    module: "functions",
    difficulty: 2,
    question: "What is the practical effect of using `noImplicitThis` in tsconfig?",
    code: `// tsconfig: { \"noImplicitThis\": true }
function logThis() {
  console.log(this.name); // error?
}`,
    options: [
      "TypeScript errors on `this` used inside functions where the type of `this` is implicitly any",
      "It prevents using `this` in arrow functions",
      "It makes `this` always undefined in strict functions",
      "It enables `this` parameter type checking only in classes"
    ],
    correct: 0,
    explanation: "`noImplicitThis` (included in `strict`) makes TypeScript error when `this` inside a function has an implicit `any` type because no `this` parameter was declared. You must add a `this: Type` parameter or convert to an arrow function."
  },
  {
    id: "functions-131",
    module: "functions",
    difficulty: 2,
    question: "What is the type of `result` after this generic inference?",
    code: `function wrap<T>(value: T): { value: T } {
  return { value };
}
const result = wrap([1, 2, 3]);`,
    options: [
      "{ value: number[] }",
      "{ value: T }",
      "{ value: any }",
      "{ value: Array<unknown> }"
    ],
    correct: 0,
    explanation: "TypeScript infers `T = number[]` from the argument `[1, 2, 3]`. Substituting into the return type gives `{ value: number[] }`."
  },
  {
    id: "functions-132",
    module: "functions",
    difficulty: 2,
    question: "What control-flow effect does a type predicate return have?",
    code: `function isArray(x: unknown): x is unknown[] {
  return Array.isArray(x);
}
let data: unknown = [1, 2];
if (isArray(data)) {
  data; // what type?
}`,
    options: [
      "unknown[] — TypeScript narrows data inside the if block",
      "unknown — predicates don't narrow in if blocks",
      "any[] — TypeScript widens unknown[]",
      "never — the predicate eliminates the type"
    ],
    correct: 0,
    explanation: "Inside the `if (isArray(data))` block, TypeScript uses the predicate `x is unknown[]` to narrow `data` from `unknown` to `unknown[]`. The else branch keeps `data` as `unknown`."
  },
  {
    id: "functions-133",
    module: "functions",
    difficulty: 2,
    question: "What does `.apply()` return according to TypeScript with strictBindCallApply?",
    code: `function multiply(a: number, b: number): number {
  return a * b;
}
const result = multiply.apply(null, [3, 4]);`,
    options: [
      "number — TypeScript checks the argument tuple and infers the return type",
      "any — apply always returns any",
      "unknown",
      "void"
    ],
    correct: 0,
    explanation: "With `strictBindCallApply`, `.apply()` is typed to validate the argument array against the function's parameters and return the function's return type. Here, `[3, 4]` matches `[number, number]`, so the result is `number`."
  },
  {
    id: "functions-134",
    module: "functions",
    difficulty: 2,
    question: "What is the difference between a function type defined with an interface call signature vs a `type` alias?",
    code: `interface Adder { (a: number, b: number): number; }
type AdderAlias = (a: number, b: number) => number;`,
    options: [
      "Functionally equivalent for simple cases; interfaces can be extended/merged, type aliases cannot",
      "Interface call signatures support generics, type aliases do not",
      "Type aliases allow fewer parameters than interface call signatures",
      "There is no difference"
    ],
    correct: 0,
    explanation: "Both describe the same function shape. Interfaces can be extended and participate in declaration merging; `type` aliases cannot be merged. For most practical purposes they are interchangeable."
  },

  // ── Difficulty 3 ────────────────────────────────────────────────────────────
  {
    id: "functions-135",
    module: "functions",
    difficulty: 3,
    question: "What is the output type of `result` with these conditional types?",
    code: `type ReturnIfFunc<T> = T extends (...args: any[]) => infer R ? R : never;
type result = ReturnIfFunc<(x: number) => string>;`,
    options: [
      "string",
      "number",
      "never",
      "(x: number) => string"
    ],
    correct: 0,
    explanation: "`T extends (...args: any[]) => infer R` matches any function type and binds the return type to `R`. For `(x: number) => string`, `R` is inferred as `string`, so `result` is `string`."
  },
  {
    id: "functions-136",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer for `T` in this constrained generic?",
    code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
const result = longest("hello", "hi");`,
    options: [
      "string",
      "{ length: number }",
      "\"hello\" | \"hi\"",
      "T"
    ],
    correct: 0,
    explanation: "TypeScript infers `T = string` because both arguments are strings and `string` is the most specific type that satisfies `T extends { length: number }`. The constraint is a lower bound check, not the inferred type."
  },
  {
    id: "functions-137",
    module: "functions",
    difficulty: 3,
    question: "Why does this code produce a type error?",
    code: `function processAnimals(animals: Animal[]) {}
function processDogs(dogs: Dog[]) {}

let handler: (animals: Animal[]) => void;
handler = processDogs; // error with strictFunctionTypes?`,
    options: [
      "Yes — with strictFunctionTypes, Dog[] is not assignable to Animal[] for function parameters (contravariance)",
      "No — arrays are covariant so Dog[] extends Animal[]",
      "Only an error if Dog has extra properties",
      "No — strictFunctionTypes only applies to return types"
    ],
    correct: 0,
    explanation: "Under `strictFunctionTypes`, function parameters are contravariant. `processDogs` expects `Dog[]` but `handler` must accept `Animal[]`. Since `Animal[]` is not assignable to `Dog[]`, the assignment is invalid."
  },
  {
    id: "functions-138",
    module: "functions",
    difficulty: 3,
    question: "What type does TypeScript assign to `fn` after `.bind()` removes the first argument?",
    code: `function add(a: number, b: number, c: number): number {
  return a + b + c;
}
const fn = add.bind(null, 10);`,
    options: [
      "(b: number, c: number) => number",
      "(a: number, b: number, c: number) => number",
      "() => number",
      "(c: number) => number"
    ],
    correct: 0,
    explanation: "With `strictBindCallApply`, `.bind(thisArg, ...args)` produces a new function with `this` and the bound arguments removed from the parameter list. Binding `null` and `10` (for `a`) leaves `(b: number, c: number) => number`."
  },
  {
    id: "functions-139",
    module: "functions",
    difficulty: 3,
    question: "What is the type of `value` yielded inside the for-await-of loop?",
    code: `async function* generate(): AsyncGenerator<string> {
  yield "a";
  yield "b";
}
async function run() {
  for await (const value of generate()) {
    // type of value?
  }
}`,
    options: [
      "string",
      "Promise<string>",
      "string | undefined",
      "AsyncGenerator<string>"
    ],
    correct: 0,
    explanation: "`for await...of` unwraps the async iterator, giving each yielded value directly. Since the generator yields `string`, `value` is `string` — TypeScript handles the `Promise` unwrapping automatically."
  },
  {
    id: "functions-140",
    module: "functions",
    difficulty: 3,
    question: "What happens to overload resolution when the implementation signature is called directly?",
    code: `function parse(x: string): number;
function parse(x: number): string;
function parse(x: string | number): string | number {
  return typeof x === "string" ? +x : String(x);
}
// parse("42") is fine. What about:
parse as (x: string | number) => string | number; // can you call with union?`,
    options: [
      "No — the implementation signature is hidden; callers can only use the overload signatures",
      "Yes — the implementation signature is always visible",
      "Yes — but only after a type assertion",
      "No — TypeScript forbids union argument types entirely"
    ],
    correct: 0,
    explanation: "The implementation signature is intentionally hidden from callers. Only the overload signatures are visible. To call with a union argument you must cast the function or add an appropriate overload that accepts a union."
  },
  {
    id: "functions-141",
    module: "functions",
    difficulty: 3,
    question: "How does TypeScript resolve inference when a generic has two conflicting sources?",
    code: `function merge<T>(a: T, b: T): T {
  return { ...a as any, ...b as any };
}
const result = merge({ x: 1 }, { y: 2 }); // what is T?`,
    options: [
      "{ x: number } & { y: number } — TypeScript infers the intersection if both sources conflict",
      "{ x: number } | { y: number }",
      "{ x: number } — the first argument wins",
      "Compile error — T cannot be inferred"
    ],
    correct: 0,
    explanation: "When TypeScript has two inference candidates for the same type parameter that are incompatible, it uses the union or, in some positions (like arguments), the intersection. Here both objects are inference sites for `T`, so TypeScript infers `T` as `{ x: number } & { y: number }`."
  },
  {
    id: "functions-142",
    module: "functions",
    difficulty: 3,
    question: "What is the type of the `return` value from a generator's `.return()` method?",
    code: `function* gen(): Generator<number, string, unknown> {
  yield 1;
  return "done";
}
const g = gen();
const result = g.return("early"); // type of result?`,
    options: [
      "IteratorResult<number, string> — either { done: false, value: number } or { done: true, value: string }",
      "string",
      "{ done: boolean; value: string }",
      "IteratorYieldResult<number>"
    ],
    correct: 0,
    explanation: "`Generator.return(value)` terminates the generator and returns `{ done: true, value }`. TypeScript types this as `IteratorResult<TYield, TReturn>` which is the discriminated union of yield and return result shapes."
  },
  {
    id: "functions-143",
    module: "functions",
    difficulty: 3,
    question: "What is wrong with this generic constraint and how can it be fixed?",
    code: `function firstKey<T>(obj: T): keyof T {
  return Object.keys(obj)[0]; // error?
}`,
    options: [
      "Error — Object.keys returns string[], not keyof T; cast to keyof T or change the return type to string",
      "No error — Object.keys is always keyof T",
      "Error — T must extend object explicitly",
      "Error — keyof T requires T to be a mapped type"
    ],
    correct: 0,
    explanation: "`Object.keys` always returns `string[]`, not `keyof T` (which could include `number` and `symbol`). TypeScript reports an error because `string` is not assignable to `keyof T`. You must cast: `return Object.keys(obj)[0] as keyof T`."
  },
  {
    id: "functions-144",
    module: "functions",
    difficulty: 3,
    question: "How does covariance apply to function return types in TypeScript?",
    code: `type AnimalFactory = () => Animal;
type DogFactory = () => Dog; // Dog extends Animal

let factory: AnimalFactory;
const dogFactory: DogFactory = () => ({ name: "Rex", breed: "Lab" });
factory = dogFactory; // valid?`,
    options: [
      "Yes — function return types are covariant; a function returning Dog is assignable to one returning Animal",
      "No — return types must match exactly",
      "Only with strictFunctionTypes disabled",
      "No — this would be valid only if Dog and Animal are identical"
    ],
    correct: 0,
    explanation: "Return types are covariant. If a function returns a `Dog` (subtype), it satisfies a type requiring a return of `Animal` (supertype), because any caller expecting an `Animal` can safely use a `Dog`."
  },
  {
    id: "functions-145",
    module: "functions",
    difficulty: 3,
    question: "What is the inferred type of `fn` from this complex inference scenario?",
    code: `function compose<A, B, C>(f: (b: B) => C, g: (a: A) => B): (a: A) => C {
  return (a) => f(g(a));
}
const fn = compose((n: number) => String(n), (s: string) => s.length);`,
    options: [
      "(a: string) => string",
      "(a: string) => number",
      "(a: number) => string",
      "(a: string) => string | number"
    ],
    correct: 0,
    explanation: "`g: (s: string) => s.length` gives `A = string`, `B = number`. `f: (n: number) => String(n)` gives `B = number`, `C = string`. Composing: input `A = string`, output `C = string`. So `fn: (a: string) => string`."
  },
  {
    id: "functions-146",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript do when it cannot infer a type parameter?",
    code: `function identity<T>(): T {
  throw new Error("not implemented");
}
const val = identity(); // T = ?`,
    options: [
      "T falls back to unknown (or causes an error if T is used in a way that requires it to be known)",
      "T is inferred as never",
      "T is inferred as any",
      "TypeScript refuses to compile"
    ],
    correct: 0,
    explanation: "When TypeScript cannot infer a type parameter from arguments or context, it defaults to `unknown`. If the function were actually called and its return value used, you would need to provide `T` explicitly: `identity<string>()`."
  },
  {
    id: "functions-147",
    module: "functions",
    difficulty: 3,
    question: "What does `Parameters<T>` extract from a function type?",
    code: `function greet(name: string, age: number): string {
  return name;
}
type P = Parameters<typeof greet>;`,
    options: [
      "[string, number] — a tuple of the parameter types",
      "string | number — a union of the parameter types",
      "{ name: string; age: number } — an object of the parameters",
      "string — just the first parameter"
    ],
    correct: 0,
    explanation: "`Parameters<T>` is a built-in utility type that extracts the parameter types of a function as a tuple. For `greet`, it returns `[string, number]`."
  },
  {
    id: "functions-148",
    module: "functions",
    difficulty: 3,
    question: "What is the type of `result` in this async generator scenario?",
    code: `async function* take<T>(iter: AsyncIterable<T>, n: number): AsyncGenerator<T> {
  let count = 0;
  for await (const item of iter) {
    if (count++ >= n) break;
    yield item;
  }
}
async function run() {
  const gen = take(async function*() { yield 1; yield 2; }(), 1);
  const result = await gen.next();
}`,
    options: [
      "IteratorResult<number, any>",
      "Promise<number>",
      "number | undefined",
      "AsyncIteratorResult<number>"
    ],
    correct: 0,
    explanation: "`gen.next()` on an `AsyncGenerator<number>` returns `Promise<IteratorResult<number, any>>`. Awaiting it gives `IteratorResult<number, any>`, which is `{ done: false; value: number } | { done: true; value: any }`."
  },
  {
    id: "functions-149",
    module: "functions",
    difficulty: 3,
    question: "How can you type a function that accepts either 1 or 3 arguments but not 2?",
    code: `function config(a: string): void;
function config(a: string, b: number, c: boolean): void;
function config(a: string, b?: number, c?: boolean): void {}`,
    options: [
      "Using overloads that precisely list the valid arities, with a broader implementation signature",
      "Using a union parameter type",
      "Using a rest parameter with a length check",
      "This is impossible to type in TypeScript"
    ],
    correct: 0,
    explanation: "Overloads allow you to specify exactly which argument combinations are valid. Callers see only the overload signatures (1 or 3 args), not the implementation signature (which uses optional params for flexibility)."
  },
  {
    id: "functions-150",
    module: "functions",
    difficulty: 3,
    question: "What is the difference between `ReturnType<T>` and inferring the return type inline?",
    code: `function compute(): { x: number; y: string } { return { x: 1, y: "a" }; }
type A = ReturnType<typeof compute>;
type B = ReturnType<() => { x: number; y: string }>;`,
    options: [
      "Both produce { x: number; y: string }; ReturnType<typeof compute> uses the actual function, inline uses a literal type",
      "A is { x: number; y: string } but B is never",
      "A captures widened types, B captures literal types",
      "They are different because compute's return type is inferred, not declared"
    ],
    correct: 0,
    explanation: "`ReturnType<T>` uses `infer R` to extract the return type of function type `T`. Both `typeof compute` and the inline function type have the same return shape, so `A` and `B` are identical."
  },
  {
    id: "functions-151",
    module: "functions",
    difficulty: 3,
    question: "What is the practical difference between `Function` and `(...args: any[]) => any`?",
    code: `let a: Function;
let b: (...args: any[]) => any;
a = () => {};
b = () => {};`,
    options: [
      "`Function` is less safe — it has properties like .call/.apply but its call signature accepts any args and returns any; `(...args: any[]) => any` is more explicit about being callable",
      "They are completely identical",
      "`Function` disallows arrow functions",
      "`(...args: any[]) => any` is stricter and cannot be called"
    ],
    correct: 0,
    explanation: "Both are loose function types. `Function` is the built-in interface with extra properties (`.bind`, `.call`, etc.) but a very loose call signature. `(...args: any[]) => any` is a simple callable type. In practice, `(...args: any[]) => any` is preferred when you just need 'some callable thing'."
  },
  {
    id: "functions-152",
    module: "functions",
    difficulty: 3,
    question: "Why must the overload implementation signature be more general than all overload signatures?",
    code: `function parse(x: string): number;
function parse(x: number): string;
// implementation must accept string | number:
function parse(x: string | number): string | number {
  return typeof x === "string" ? +x : String(x);
}`,
    options: [
      "Because the implementation handles all overload cases; if it were more narrow, valid overload calls would fail at runtime",
      "Because TypeScript requires the implementation to have the same arity as all overloads combined",
      "Because the implementation type must equal the union of all overload return types",
      "It doesn't have to be; the implementation can be as specific as any one overload"
    ],
    correct: 0,
    explanation: "The implementation signature is the actual runtime function. It must accept every combination that the overloads expose. If it were narrower, a call matching an overload could pass an argument the implementation can't handle."
  },
  {
    id: "functions-153",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer for `result` with this tuple rest type?",
    code: `function spread<T extends unknown[]>(fn: (...args: T) => void, args: T): void {
  fn(...args);
}
spread((a: number, b: string) => {}, [1, "hello"]);`,
    options: [
      "T = [number, string] — TypeScript infers T as the tuple type of the arguments",
      "T = (number | string)[]",
      "T = unknown[]",
      "T = any[]"
    ],
    correct: 0,
    explanation: "When `T extends unknown[]` is inferred from a tuple literal argument, TypeScript infers `T` as a tuple type. Here `[1, \"hello\"]` gives `T = [number, string]`, which also satisfies the `fn` parameter's constraint."
  },
  {
    id: "functions-154",
    module: "functions",
    difficulty: 3,
    question: "What is the narrowed type of `x` in each branch?",
    code: `function check(x: string | number | boolean): void {
  if (typeof x === "string") {
    x; // A
  } else if (typeof x === "number") {
    x; // B
  } else {
    x; // C
  }
}`,
    options: [
      "A: string, B: number, C: boolean",
      "A: string, B: number, C: never",
      "A: string | number | boolean in all branches",
      "A: string, B: string | number, C: string | number | boolean"
    ],
    correct: 0,
    explanation: "TypeScript's control-flow analysis narrows `x` by eliminating possibilities. After the string and number branches, only `boolean` remains, so `C` is `boolean`."
  },
  {
    id: "functions-155",
    module: "functions",
    difficulty: 3,
    question: "What is the effect of declaring a generic function with `<T extends object>`?",
    code: `function keys<T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
}`,
    options: [
      "T must be an object type — primitives like string or number are excluded",
      "T must be a class instance",
      "T can be any type including primitives",
      "T is constrained to plain objects only, not arrays or functions"
    ],
    correct: 0,
    explanation: "`T extends object` excludes primitive types (`string`, `number`, `boolean`, `symbol`, `bigint`, `null`, `undefined`). Arrays, functions, and class instances all satisfy `extends object`."
  },
  {
    id: "functions-156",
    module: "functions",
    difficulty: 3,
    question: "What type is `result` when using `ConstructorParameters<T>`?",
    code: `class Point {
  constructor(public x: number, public y: number) {}
}
type P = ConstructorParameters<typeof Point>;`,
    options: [
      "[x: number, y: number] — the constructor parameter tuple",
      "{ x: number; y: number }",
      "number[]",
      "[number, number] | []"
    ],
    correct: 0,
    explanation: "`ConstructorParameters<T>` extracts the parameters of a class constructor as a labeled tuple. For `Point`, this is `[x: number, y: number]`."
  },
  {
    id: "functions-157",
    module: "functions",
    difficulty: 3,
    question: "What error does TypeScript report for this assertion function?",
    code: `function assertDefined<T>(val: T): asserts val is NonNullable<T> {
  if (val === null || val === undefined) throw new Error();
}
let x: string | null = "hello";
assertDefined(x);
x; // type?`,
    options: [
      "No error — after assertDefined, x is narrowed to string",
      "Error — assertion functions cannot use generic types",
      "Error — NonNullable is not valid in a predicate",
      "x remains string | null"
    ],
    correct: 0,
    explanation: "After calling `assertDefined(x)`, TypeScript applies the assertion `val is NonNullable<T>`. With `T = string | null`, `NonNullable<T>` is `string`, so `x` is narrowed to `string`."
  },
  {
    id: "functions-158",
    module: "functions",
    difficulty: 3,
    question: "What is wrong with this async generator and how would you fix it?",
    code: `async function* badGen() {
  yield 1;
  yield "two"; // mixing types
}
for await (const val of badGen()) {
  val; // type of val?
}`,
    options: [
      "No error — val is string | number because TypeScript infers the union from all yield expressions",
      "Error — async generators must yield a single type",
      "val is any because mixing types disables type checking",
      "Error — string cannot be yielded from an async generator"
    ],
    correct: 0,
    explanation: "TypeScript infers the yield type of a generator as the union of all yielded types. Yielding both `1` (number) and `\"two\"` (string) gives `AsyncGenerator<string | number>`, so `val` is `string | number`."
  },
  {
    id: "functions-159",
    module: "functions",
    difficulty: 3,
    question: "What does the `infer` keyword do inside a conditional type for function parameters?",
    code: `type FirstParam<T> = T extends (first: infer F, ...rest: any[]) => any ? F : never;
type Result = FirstParam<(name: string, age: number) => void>;`,
    options: [
      "string — infer captures the first parameter type and binds it to F",
      "never — infer cannot match function parameters",
      "string | number — infer captures all parameter types",
      "unknown"
    ],
    correct: 0,
    explanation: "`infer F` inside a conditional type pattern captures the matched type and introduces `F` as a type variable. Here `F` captures the first parameter type of the function, which is `string`."
  },
  {
    id: "functions-160",
    module: "functions",
    difficulty: 3,
    question: "What is the type of `fn` after this partial application via `.bind()`?",
    code: `function createElement(
  tag: string,
  className: string,
  textContent: string
): HTMLElement {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = textContent;
  return el;
}
const makeDiv = createElement.bind(null, "div");`,
    options: [
      "(className: string, textContent: string) => HTMLElement",
      "(tag: string, className: string, textContent: string) => HTMLElement",
      "() => HTMLElement",
      "(textContent: string) => HTMLElement"
    ],
    correct: 0,
    explanation: "With `strictBindCallApply`, `.bind(null, \"div\")` removes `this` (bound to `null`) and the first argument `tag` (bound to `\"div\"`). The resulting type has the remaining parameters: `(className: string, textContent: string) => HTMLElement`."
  }
];
