import { Question } from "@/types";

export const functionsQuestions: Question[] = [
  {
    id: "functions-001",
    module: "functions",
    difficulty: 1,
    question: "What is the return type of this function?",
    code: `function greet(name: string) {
  return "Hello, " + name;
}`,
    options: [
      "string",
      "void",
      "any",
      "unknown"
    ],
    correct: 0,
    explanation: "TypeScript infers the return type as `string` because the function returns a string concatenation expression. You don't always need to annotate return types — TypeScript can infer them."
  },
  {
    id: "functions-002",
    module: "functions",
    difficulty: 1,
    question: "Which syntax correctly annotates a parameter type?",
    code: `function double(n: number) {
  return n * 2;
}`,
    options: [
      "n: number",
      "number n",
      "n as number",
      "(number) n"
    ],
    correct: 0,
    explanation: "TypeScript uses a postfix colon syntax for type annotations: `paramName: Type`. This is different from languages like Java or C# which put the type before the name."
  },
  {
    id: "functions-003",
    module: "functions",
    difficulty: 1,
    question: "What does TypeScript infer as the return type of this function?",
    code: `function noop() {
  // no return statement
}`,
    options: [
      "void",
      "undefined",
      "null",
      "never"
    ],
    correct: 0,
    explanation: "A function with no return statement is inferred to return `void`. `void` means 'this function doesn't usefully return a value', which is subtly different from `undefined`."
  },
  {
    id: "functions-004",
    module: "functions",
    difficulty: 1,
    question: "How do you explicitly annotate a function's return type?",
    code: `function add(a: number, b: number)___ {
  return a + b;
}`,
    options: [
      ": number after the parameter list",
      "number before the function name",
      "<number> after the parameter list",
      "=> number after the parameter list"
    ],
    correct: 0,
    explanation: "Return type annotations go after the closing parenthesis of the parameter list, using a colon: `function add(a: number, b: number): number`. The `=> Type` syntax is only used in function type expressions, not declarations."
  },
  {
    id: "functions-005",
    module: "functions",
    difficulty: 1,
    question: "What is an optional parameter?",
    code: `function greet(name: string, greeting?: string) {
  return (greeting ?? "Hello") + ", " + name;
}`,
    options: [
      "A parameter that may be omitted by the caller",
      "A parameter with a default value",
      "A parameter typed as null",
      "A parameter that is always undefined"
    ],
    correct: 0,
    explanation: "A parameter marked with `?` is optional — the caller can omit it. Inside the function, its type is `string | undefined`. Optional parameters must come after required parameters."
  },
  {
    id: "functions-006",
    module: "functions",
    difficulty: 1,
    question: "What is the type of `greeting` inside the function body?",
    code: `function greet(name: string, greeting?: string) {
  // what is the type of greeting here?
}`,
    options: [
      "string | undefined",
      "string",
      "string | null",
      "undefined"
    ],
    correct: 0,
    explanation: "Optional parameters (`?`) have type `T | undefined` inside the function body. TypeScript will not let you use the value as a plain `string` without a narrowing check."
  },
  {
    id: "functions-007",
    module: "functions",
    difficulty: 1,
    question: "What is the syntax for a default parameter?",
    code: `function greet(name: string, greeting = "Hello") {
  return greeting + ", " + name;
}`,
    options: [
      "param = defaultValue in the parameter list",
      "param?: Type = defaultValue",
      "default param: Type",
      "param: Type | default"
    ],
    correct: 0,
    explanation: "Default parameters use `=` in the parameter list. TypeScript infers the parameter's type from the default value, so you often don't need an explicit type annotation."
  },
  {
    id: "functions-008",
    module: "functions",
    difficulty: 1,
    question: "What does TypeScript infer as the type of `greeting` in this function?",
    code: `function greet(greeting = "Hello") {
  return greeting;
}`,
    options: [
      "string",
      "string | undefined",
      "\"Hello\"",
      "any"
    ],
    correct: 0,
    explanation: "When you provide a default value, TypeScript infers the parameter type from the default. Here, `\"Hello\"` is a `string`, so `greeting` is typed as `string` — not `string | undefined`, because it always has a value."
  },
  {
    id: "functions-009",
    module: "functions",
    difficulty: 1,
    question: "What is the correct syntax for a rest parameter?",
    code: `function sum(...numbers: number[]) {
  return numbers.reduce((a, b) => a + b, 0);
}`,
    options: [
      "...paramName: Type[]",
      "paramName[]: Type",
      "rest paramName: Type",
      "...paramName: Type"
    ],
    correct: 0,
    explanation: "Rest parameters use `...` followed by the name and must be typed as an array: `...name: Type[]`. They collect any remaining arguments into an array and must be the last parameter."
  },
  {
    id: "functions-010",
    module: "functions",
    difficulty: 1,
    question: "What is the type of `args` inside the function?",
    code: `function log(...args: string[]) {
  // what is the type of args?
}`,
    options: [
      "string[]",
      "string",
      "...string[]",
      "Array<string | undefined>"
    ],
    correct: 0,
    explanation: "Inside the function body, a rest parameter is a plain array of the declared type. `...args: string[]` makes `args` available as `string[]` within the function."
  },
  {
    id: "functions-011",
    module: "functions",
    difficulty: 1,
    question: "Which of these is a valid arrow function with a typed parameter?",
    options: [
      "const double = (n: number) => n * 2;",
      "const double = n: number => n * 2;",
      "const double = (number n) => n * 2;",
      "const double: (number) => n * 2;"
    ],
    correct: 0,
    explanation: "Arrow function parameters use the same `name: Type` annotation syntax as regular functions. When there's more than one parameter or a type annotation, you must wrap parameters in parentheses."
  },
  {
    id: "functions-012",
    module: "functions",
    difficulty: 1,
    question: "What does this arrow function return?",
    code: `const add = (a: number, b: number): number => a + b;`,
    options: [
      "The sum of a and b",
      "Nothing — it has no braces",
      "A function",
      "undefined"
    ],
    correct: 0,
    explanation: "Arrow functions with a concise body (no braces) have an implicit return. `=> a + b` returns the value of `a + b`. Braces are only needed for multi-statement bodies, and then you need an explicit `return`."
  },
  {
    id: "functions-013",
    module: "functions",
    difficulty: 1,
    question: "What is a function type expression?",
    code: `let fn: (a: number) => string;`,
    options: [
      "A type that describes a function's parameter types and return type",
      "A function that returns a type",
      "An arrow function stored in a variable",
      "A generic function"
    ],
    correct: 0,
    explanation: "A function type expression uses the syntax `(param: Type) => ReturnType` to describe the shape of a function. This is used when annotating variables, parameters, or properties that hold functions."
  },
  {
    id: "functions-014",
    module: "functions",
    difficulty: 1,
    question: "What does `void` mean as a return type?",
    options: [
      "The function does not return a useful value",
      "The function returns undefined exactly",
      "The function never returns",
      "The function returns null"
    ],
    correct: 0,
    explanation: "`void` means the return value is not intended to be used. A `void` function may technically return `undefined`, but the caller shouldn't rely on that. It's the standard return type for functions called only for side effects."
  },
  {
    id: "functions-015",
    module: "functions",
    difficulty: 1,
    question: "What is the return type of a function that throws unconditionally?",
    code: `function fail(msg: string): never {
  throw new Error(msg);
}`,
    options: [
      "never",
      "void",
      "undefined",
      "Error"
    ],
    correct: 0,
    explanation: "`never` is the return type for functions that never return normally — either because they always throw, or because they contain an infinite loop. It represents the empty type (no values)."
  },
  {
    id: "functions-016",
    module: "functions",
    difficulty: 1,
    question: "Can you call this function with no arguments?",
    code: `function greet(name: string, title?: string) {}`,
    options: [
      "No — name is required",
      "Yes — both parameters are optional",
      "Yes — all parameters are optional by default",
      "No — optional parameters must have defaults"
    ],
    correct: 0,
    explanation: "`name` is a required parameter (no `?`, no default), so it must be provided. Only `title` is optional. Calling `greet()` without arguments would be a compile error."
  },
  {
    id: "functions-017",
    module: "functions",
    difficulty: 1,
    question: "What is wrong with this function signature?",
    code: `function bad(optional?: string, required: string) {}`,
    options: [
      "Optional parameters must come after required parameters",
      "You cannot mix optional and required parameters",
      "The parameter names are too generic",
      "Nothing is wrong"
    ],
    correct: 0,
    explanation: "TypeScript requires that optional parameters appear after all required parameters. Placing an optional parameter before a required one is a compile error: 'A required parameter cannot follow an optional parameter.'"
  },
  {
    id: "functions-018",
    module: "functions",
    difficulty: 1,
    question: "How do you type a callback parameter that takes a number and returns nothing?",
    options: [
      "(n: number) => void",
      "callback: number => void",
      "Function<number, void>",
      "(number): void"
    ],
    correct: 0,
    explanation: "Callback types are written as function type expressions: `(paramName: Type) => ReturnType`. For a callback that takes a number and returns nothing useful, use `(n: number) => void`."
  },
  {
    id: "functions-019",
    module: "functions",
    difficulty: 1,
    question: "What does TypeScript infer as the return type here?",
    code: `function pick(flag: boolean) {
  if (flag) return 42;
  return "hello";
}`,
    options: [
      "number | string",
      "number",
      "string",
      "any"
    ],
    correct: 0,
    explanation: "TypeScript infers the return type as the union of all possible return values. Since the function can return `42` (number) or `\"hello\"` (string), the inferred return type is `number | string`."
  },
  {
    id: "functions-020",
    module: "functions",
    difficulty: 1,
    question: "Which of these correctly declares a function that accepts another function as a parameter?",
    code: `function apply(_: unknown, callback: (n: number) => string): string {
  return callback(42);
}`,
    options: [
      "callback: (n: number) => string",
      "callback: Function(number): string",
      "callback: string(number)",
      "callback: <number> => string"
    ],
    correct: 0,
    explanation: "Function parameters that are themselves functions are typed using function type expressions: `(paramName: ParamType) => ReturnType`. The parameter name inside the type expression is optional but improves readability."
  },
  {
    id: "functions-021",
    module: "functions",
    difficulty: 1,
    question: "What is the output type of this arrow function?",
    code: `const toStr = (n: number): string => String(n);`,
    options: [
      "string",
      "number",
      "void",
      "String"
    ],
    correct: 0,
    explanation: "The return type is explicitly annotated as `string` after the parameter list. `String(n)` converts the number to a primitive string, which matches the annotation."
  },
  {
    id: "functions-022",
    module: "functions",
    difficulty: 1,
    question: "What is the difference between these two functions?",
    code: `function a() { return undefined; }
function b(): void {}`,
    options: [
      "a() returns undefined explicitly; b() returns void (no useful value)",
      "They are identical",
      "a() has a void return type; b() has an undefined return type",
      "b() is invalid TypeScript"
    ],
    correct: 0,
    explanation: "`a()` has an inferred return type of `undefined` — you can assign its result to `undefined`. `b()` has return type `void` — its return value is not intended to be used. They behave differently in type checking contexts."
  },
  {
    id: "functions-023",
    module: "functions",
    difficulty: 1,
    question: "How many arguments can you pass to a rest parameter function?",
    code: `function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}`,
    options: [
      "Any number, including zero",
      "At least one",
      "Exactly one",
      "Up to 255"
    ],
    correct: 0,
    explanation: "Rest parameters accept zero or more arguments of the specified type. `sum()` with no arguments returns `0` (the initial accumulator), and `sum(1, 2, 3)` returns `6`."
  },
  {
    id: "functions-024",
    module: "functions",
    difficulty: 1,
    question: "What happens if you call this function with 3 arguments?",
    code: `function greet(name: string) {
  return "Hi, " + name;
}
greet("Alice", "Bob", "Carol");`,
    options: [
      "Compile error: Expected 1 argument, but got 3",
      "It works — extra arguments are ignored",
      "Runtime error",
      "Returns 'Hi, Alice'"
    ],
    correct: 0,
    explanation: "TypeScript enforces the exact parameter count. Unlike JavaScript, passing extra arguments to a TypeScript function is a compile-time error. Use rest parameters if you want to accept variable argument counts."
  },
  {
    id: "functions-025",
    module: "functions",
    difficulty: 1,
    question: "What is the type of `x` after this call?",
    code: `function identity(value: string): string {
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
    explanation: "The return type annotation on `identity` is `string`, so `x` is typed as `string`. TypeScript uses the declared return type (not a literal type) unless you use `const` assertions or the function is inferred."
  },
  {
    id: "functions-026",
    module: "functions",
    difficulty: 1,
    question: "What does this code produce?",
    code: `function getLength(s: string): number {
  return s.length;
}
console.log(getLength("TypeScript"));`,
    options: [
      "10",
      "\"TypeScript\"",
      "undefined",
      "Compile error"
    ],
    correct: 0,
    explanation: "`\"TypeScript\"` has 10 characters, so `s.length` returns `10`. The function is correctly typed: it receives a `string` and returns its numeric length."
  },
  {
    id: "functions-027",
    module: "functions",
    difficulty: 1,
    question: "Which is a valid way to annotate a variable that holds a function?",
    code: `let handler: (event: string) => void;`,
    options: [
      "let handler: (event: string) => void;",
      "let handler: void(event: string);",
      "let handler: Function<string, void>;",
      "let handler: string => void;"
    ],
    correct: 0,
    explanation: "Function type expressions use the form `(param: Type) => ReturnType`. This is the standard syntax for typing function-valued variables, properties, and parameters."
  },
  {
    id: "functions-028",
    module: "functions",
    difficulty: 2,
    question: "What is the difference between `void` and `undefined` as return types?",
    code: `function a(): void { return; }
function b(): undefined { return undefined; }
// Can you assign the result of a() to a variable typed as undefined?`,
    options: [
      "void cannot be assigned to undefined; they are distinct types",
      "They are interchangeable",
      "undefined is a subtype of void, so void can be assigned to undefined",
      "void is the same as undefined in function return positions"
    ],
    correct: 0,
    explanation: "`void` and `undefined` are different types. A `void`-returning function's return value cannot be assigned to a variable typed as `undefined`. However, `undefined` is assignable to `void` — a function returning `undefined` satisfies a `() => void` type."
  },
  {
    id: "functions-029",
    module: "functions",
    difficulty: 2,
    question: "What is a function overload in TypeScript?",
    options: [
      "Multiple function signatures followed by one implementation signature",
      "A function that calls itself recursively",
      "Defining the same function twice with different bodies",
      "A function with optional parameters"
    ],
    correct: 0,
    explanation: "Function overloads let you describe multiple call signatures for a single function. You write two or more overload signatures (without a body), then a single implementation signature (with a body) that is compatible with all overloads."
  },
  {
    id: "functions-030",
    module: "functions",
    difficulty: 2,
    question: "What does the implementation signature in a function overload do?",
    code: `function fmt(x: number): string;
function fmt(x: string): string;
function fmt(x: number | string): string {
  return String(x);
}`,
    options: [
      "It provides the actual function body and must accept all overload cases",
      "It is the only visible signature to callers",
      "It overrides all previous overload signatures",
      "It defines the default behavior when no overload matches"
    ],
    correct: 0,
    explanation: "The implementation signature (the last one, with a body) must be compatible with all overload signatures above it. Importantly, the implementation signature itself is NOT visible to callers — they can only use the overload signatures."
  },
  {
    id: "functions-031",
    module: "functions",
    difficulty: 2,
    question: "What is wrong with this overload?",
    code: `function process(x: number): number;
function process(x: number | string): string {
  return String(x);
}`,
    options: [
      "The implementation signature return type (string) is not compatible with the overload (number)",
      "You need at least two overload signatures before the implementation",
      "The parameter types are wrong",
      "Nothing is wrong"
    ],
    correct: 0,
    explanation: "The overload signature says `process(number): number`, but the implementation returns `string`. The implementation must be compatible with all overloads. Here the return types conflict — the implementation should return `number | string`."
  },
  {
    id: "functions-032",
    module: "functions",
    difficulty: 2,
    question: "What does `never` mean as a return type?",
    options: [
      "The function never completes normally (always throws or loops forever)",
      "The function returns undefined",
      "The function has no return statement",
      "The function is async"
    ],
    correct: 0,
    explanation: "`never` represents the type of values that never occur. A function returning `never` either always throws an exception or runs an infinite loop. It's distinct from `void` — `void` means 'returns but the value is ignored'; `never` means 'does not return at all'."
  },
  {
    id: "functions-033",
    module: "functions",
    difficulty: 2,
    question: "Which scenario produces a `never` return type?",
    code: `function a() { while(true) {} }
function b() { return undefined; }
function c() {}
function d() { return null; }`,
    options: [
      "a() — the infinite loop means it never returns",
      "b() — returning undefined means never",
      "c() — no return statement means never",
      "d() — returning null means never"
    ],
    correct: 0,
    explanation: "A function containing only `while(true) {}` with no `break` or `return` never completes, so TypeScript infers the return type as `never`. Functions `b`, `c`, and `d` all complete normally with `void` or `undefined` return types."
  },
  {
    id: "functions-034",
    module: "functions",
    difficulty: 2,
    question: "What is a `this` parameter in TypeScript?",
    code: `function greet(this: { name: string }) {
  return "Hello, " + this.name;
}`,
    options: [
      "A fake first parameter that declares the type of `this` inside the function",
      "A reference to the function itself",
      "A way to call the function with a specific context",
      "A required first argument to the function"
    ],
    correct: 0,
    explanation: "A `this` parameter is a special fake parameter at the start of a function's parameter list. It declares the type that `this` must have when the function is called. It is erased at compile time and does NOT appear in the compiled JavaScript."
  },
  {
    id: "functions-035",
    module: "functions",
    difficulty: 2,
    question: "What does TypeScript do with `this` parameters at runtime?",
    options: [
      "They are completely erased — they do not appear in compiled JavaScript",
      "They become the first argument of the function",
      "They bind `this` automatically using `.bind()`",
      "They throw a runtime error if `this` doesn't match"
    ],
    correct: 0,
    explanation: "`this` parameters exist purely for compile-time type checking. The TypeScript compiler removes them, so the emitted JavaScript function has one fewer parameter than the TypeScript source. There is no runtime behavior associated with them."
  },
  {
    id: "functions-036",
    module: "functions",
    difficulty: 2,
    question: "What is a call signature in TypeScript?",
    code: `interface Formatter {
  (value: string): string;
  locale: string;
}`,
    options: [
      "A way to describe a callable object with both a call syntax and properties",
      "A type alias for a function",
      "An overloaded function definition",
      "A generic constraint"
    ],
    correct: 0,
    explanation: "A call signature inside an interface or object type describes the shape of the call itself: `(param: Type): ReturnType`. This lets you describe objects that are both callable (like a function) and have additional properties."
  },
  {
    id: "functions-037",
    module: "functions",
    difficulty: 2,
    question: "What is a construct signature?",
    code: `interface ClockConstructor {
  new (hour: number, minute: number): Clock;
}`,
    options: [
      "A signature describing an object that can be called with `new`",
      "A constructor function type",
      "A class declaration",
      "A factory function"
    ],
    correct: 0,
    explanation: "A construct signature uses `new` to describe types that can be used with the `new` operator. `new (args): ReturnType` tells TypeScript that calling this type with `new` produces an instance of `ReturnType`."
  },
  {
    id: "functions-038",
    module: "functions",
    difficulty: 2,
    question: "What is a generic function?",
    code: `function identity<T>(arg: T): T {
  return arg;
}`,
    options: [
      "A function that uses a type parameter to relate the types of its inputs and outputs",
      "A function that accepts any type using `any`",
      "A function with optional parameters",
      "A function that returns a different type each call"
    ],
    correct: 0,
    explanation: "Generic functions use type parameters (like `<T>`) to create a relationship between input and output types. Unlike `any`, generics preserve type information — calling `identity(42)` returns `number`, not `any`."
  },
  {
    id: "functions-039",
    module: "functions",
    difficulty: 2,
    question: "How does TypeScript determine the type argument for a generic function call?",
    code: `function wrap<T>(val: T): T[] {
  return [val];
}
const result = wrap("hello");`,
    options: [
      "It infers T = string from the argument type",
      "You must always provide T explicitly",
      "It defaults T to any",
      "It defaults T to unknown"
    ],
    correct: 0,
    explanation: "TypeScript uses type argument inference: it looks at the types of the arguments you pass and deduces the type parameters. Here, passing `\"hello\"` (a `string`) means TypeScript infers `T = string`, so `result` is typed as `string[]`."
  },
  {
    id: "functions-040",
    module: "functions",
    difficulty: 2,
    question: "What is the difference between these two typings?",
    code: `// A
function log1(callback: () => void): void {}

// B
function log2(callback: () => undefined): void {}`,
    options: [
      "A accepts any function (even one returning a value); B requires a function that explicitly returns undefined",
      "They are identical",
      "A requires the callback to return undefined; B accepts any return type",
      "B is invalid TypeScript"
    ],
    correct: 0,
    explanation: "A `() => void` callback type is special: TypeScript allows passing functions with non-void return types. This is intentional — it lets you pass `Array.push` or similar methods as callbacks. A `() => undefined` callback strictly requires `undefined` to be returned."
  },
  {
    id: "functions-041",
    module: "functions",
    difficulty: 2,
    question: "What does this code output?",
    code: `function makeAdder(x: number) {
  return (y: number) => x + y;
}
const add5 = makeAdder(5);
console.log(add5(3));`,
    options: [
      "8",
      "5",
      "3",
      "undefined"
    ],
    correct: 0,
    explanation: "`makeAdder(5)` returns a closure `(y) => 5 + y`. Calling `add5(3)` evaluates `5 + 3 = 8`. TypeScript correctly infers the return type of `makeAdder` as `(y: number) => number`."
  },
  {
    id: "functions-042",
    module: "functions",
    difficulty: 2,
    question: "Is this valid TypeScript?",
    code: `const arr = [1, 2, 3];
arr.forEach((item) => {
  return item * 2;
});`,
    options: [
      "Yes — returning a value from a void-typed callback is allowed",
      "No — forEach callbacks cannot return values",
      "No — the callback type must be () => number",
      "Yes — but only because item is inferred as any"
    ],
    correct: 0,
    explanation: "When a callback is typed as `(value: T) => void`, TypeScript allows the function you pass to return a non-void value. The return value is simply ignored. This is a deliberate design choice to allow methods like `.push` as callbacks."
  },
  {
    id: "functions-043",
    module: "functions",
    difficulty: 2,
    question: "What is wrong with this code?",
    code: `function add(a: number, b: number): string {
  return a + b;
}`,
    options: [
      "Type 'number' is not assignable to type 'string'",
      "Cannot add two numbers",
      "Missing return type annotation",
      "Nothing is wrong"
    ],
    correct: 0,
    explanation: "The function's return type is annotated as `string`, but `a + b` evaluates to a `number`. TypeScript will raise a type error because `number` is not assignable to `string`."
  },
  {
    id: "functions-044",
    module: "functions",
    difficulty: 2,
    question: "Can a default parameter and an optional parameter be combined?",
    code: `// Which is correct?
// A: function f(x?: number = 0) {}
// B: function f(x = 0) {}`,
    options: [
      "B is correct — using both ? and = together is a syntax error",
      "A is correct — ? makes it optional, = gives it a default",
      "Both are equivalent",
      "Neither is valid TypeScript"
    ],
    correct: 0,
    explanation: "You cannot combine `?` with a default value (`x?: number = 0` is a syntax error). A default parameter is implicitly optional — if the caller omits it, the default is used. Use `= value` instead of `?` when you want a default."
  },
  {
    id: "functions-045",
    module: "functions",
    difficulty: 2,
    question: "What is the inferred type of `result`?",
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
    explanation: "TypeScript infers `T = number` from the argument `[1, 2, 3]`. The return type `T | undefined` becomes `number | undefined`. This is why generics preserve type information while still allowing flexibility."
  },
  {
    id: "functions-046",
    module: "functions",
    difficulty: 2,
    question: "What error does this code produce?",
    code: `function greet(): void {
  return "hello";
}`,
    options: [
      "Type 'string' is not assignable to type 'void'",
      "Functions returning void cannot have return statements",
      "No error — return statements are ignored in void functions",
      "Compile error: unexpected string literal"
    ],
    correct: 0,
    explanation: "When a function is explicitly annotated `: void`, TypeScript disallows returning a non-undefined value. This differs from the special behavior for `void`-typed callbacks — explicit `void` annotations on function declarations are stricter."
  },
  {
    id: "functions-047",
    module: "functions",
    difficulty: 2,
    question: "What is the type of `fn` here?",
    code: `const fn = function(x: number, y: number) {
  return x + y;
};`,
    options: [
      "(x: number, y: number) => number",
      "Function",
      "(number, number) => number",
      "any"
    ],
    correct: 0,
    explanation: "TypeScript infers the type of `fn` as `(x: number, y: number) => number`. Function expressions are typed the same way as arrow functions — the parameter and return types are inferred or annotated."
  },
  {
    id: "functions-048",
    module: "functions",
    difficulty: 2,
    question: "What does TypeScript infer for `result` here?",
    code: `function transform<T, U>(val: T, fn: (x: T) => U): U {
  return fn(val);
}
const result = transform(42, (n) => n.toString());`,
    options: [
      "string",
      "number",
      "T",
      "U"
    ],
    correct: 0,
    explanation: "TypeScript infers `T = number` from the first argument `42`, then infers `U = string` from the callback `(n) => n.toString()`. The return type `U` becomes `string`, so `result` is typed as `string`."
  },
  {
    id: "functions-049",
    module: "functions",
    difficulty: 2,
    question: "What does calling the implementation signature directly produce?",
    code: `function fmt(x: number): string;
function fmt(x: string): string;
function fmt(x: number | string): string {
  return String(x);
}
// fmt(true) — what happens?`,
    options: [
      "Compile error — no overload matches boolean",
      "Returns 'true' at runtime",
      "Type error in the implementation only",
      "Works because the implementation accepts number | string | boolean"
    ],
    correct: 0,
    explanation: "Callers can only use the overload signatures — the implementation signature is invisible to them. Since neither overload accepts `boolean`, `fmt(true)` is a compile error. The implementation signature cannot be called directly."
  },
  {
    id: "functions-050",
    module: "functions",
    difficulty: 2,
    question: "What is contextual typing for a function parameter?",
    code: `const nums = [1, 2, 3];
nums.forEach(function(item) {
  // item is typed as number — how?
});`,
    options: [
      "TypeScript infers the parameter type from the expected callback type in the array's forEach signature",
      "TypeScript defaults all parameters to number",
      "The function expression is typed as any",
      "TypeScript reads the array literal to infer the type"
    ],
    correct: 0,
    explanation: "Contextual typing occurs when a function expression appears in a position with a known type. `Array<number>.forEach` expects `(value: number, ...) => void`, so TypeScript applies that context and types `item` as `number` automatically."
  },
  {
    id: "functions-051",
    module: "functions",
    difficulty: 2,
    question: "What is a potential problem with this overload?",
    code: `function len(s: string): number;
function len(arr: any[]): number;
function len(x: any) {
  return x.length;
}`,
    options: [
      "You cannot call it with a value typed as string | any[] — neither overload accepts the union",
      "The implementation uses any, which is unsafe",
      "Overloads cannot share the same return type",
      "Nothing — this is correct TypeScript"
    ],
    correct: 0,
    explanation: "A common overload mistake: if you have `string | any[]`, TypeScript cannot match either overload. The fix is to add a third overload for the union, or use a single signature `(x: string | any[]): number`. Always prefer union types over overloads when possible."
  },
  {
    id: "functions-052",
    module: "functions",
    difficulty: 2,
    question: "What does TypeScript infer as the return type of this function?",
    code: `function divide(a: number, b: number) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}`,
    options: [
      "number",
      "number | never",
      "number | Error",
      "void"
    ],
    correct: 0,
    explanation: "TypeScript infers `number` because the `throw` path has type `never`, and `never | number` simplifies to `number`. The `throw` statement is a control flow terminator — it doesn't contribute to the return type."
  },
  {
    id: "functions-053",
    module: "functions",
    difficulty: 2,
    question: "What is the correct way to explicitly specify type arguments for a generic function?",
    code: `function identity<T>(x: T): T { return x; }`,
    options: [
      "identity<string>(\"hello\")",
      "identity(string)(\"hello\")",
      "identity::<string>(\"hello\")",
      "<string>identity(\"hello\")"
    ],
    correct: 0,
    explanation: "Type arguments are provided in angle brackets immediately before the argument list: `functionName<Type>(args)`. This is useful when TypeScript cannot infer the type, or when you want to override inference."
  },
  {
    id: "functions-054",
    module: "functions",
    difficulty: 2,
    question: "What does this type describe?",
    code: `type BinaryOp = (a: number, b: number) => number;`,
    options: [
      "A function that takes two numbers and returns a number",
      "A class with two number properties",
      "An overloaded function type",
      "A generic function"
    ],
    correct: 0,
    explanation: "`BinaryOp` is a function type alias using a function type expression. Any function matching `(a: number, b: number) => number` is assignable to `BinaryOp`, regardless of the actual parameter names used."
  },
  {
    id: "functions-055",
    module: "functions",
    difficulty: 3,
    question: "What error does TypeScript report here?",
    code: `function strictVoid(): void {
  return undefined;
}`,
    options: [
      "No error — returning undefined is valid from a void function",
      "Type 'undefined' is not assignable to type 'void'",
      "Void functions cannot have return statements",
      "undefined is not a valid return value"
    ],
    correct: 0,
    explanation: "Explicitly returning `undefined` from a `void`-annotated function is actually valid in TypeScript. `undefined` is assignable to `void` (but not vice versa). So `return undefined` and `return` are both fine in a `void` function."
  },
  {
    id: "functions-056",
    module: "functions",
    difficulty: 3,
    question: "What is the issue with this generic function?",
    code: `function getProperty<T>(obj: T, key: string) {
  return obj[key];
}`,
    options: [
      "Element implicitly has an 'any' type because 'string' can't index type 'T'",
      "T must be constrained to object",
      "key must be typed as keyof T",
      "Both B and C"
    ],
    correct: 3,
    explanation: "Two issues: (1) TypeScript can't index `T` with a `string` key safely, producing an implicit `any`. (2) The fix is to constrain `key` to `keyof T`: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K]`. This makes both the key and return type safe."
  },
  {
    id: "functions-057",
    module: "functions",
    difficulty: 3,
    question: "What is the return type of this function?",
    code: `function assertNever(x: never): never {
  throw new Error("Unexpected value: " + x);
}`,
    options: [
      "never",
      "void",
      "undefined",
      "Error"
    ],
    correct: 0,
    explanation: "`assertNever` is used for exhaustiveness checking. If TypeScript can prove that `x` can never have a value (all union members are handled), the function is reachable only if a case is missed. The `never` parameter AND `never` return type make this work as a type-safe exhaustiveness guard."
  },
  {
    id: "functions-058",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer for `T` here, and why is it a problem?",
    code: `function merge<T extends object, U extends object>(a: T, b: U): T & U {
  return { ...a, ...b };
}
const result = merge({ x: 1 }, { x: "two" });`,
    options: [
      "T = { x: number }, U = { x: string }; result.x is number & string (never in practice)",
      "Compile error: overlapping keys are not allowed",
      "T = object, U = object; result is object",
      "The second x overrides the first, so result.x is string"
    ],
    correct: 0,
    explanation: "TypeScript merges the types, so `result.x` has type `number & string`. In practice, no value can satisfy both, making it effectively `never`. TypeScript won't warn about this at the call site — the structural merge is valid even if the result type is degenerate."
  },
  {
    id: "functions-059",
    module: "functions",
    difficulty: 3,
    question: "Is this a valid use of a `this` parameter?",
    code: `interface User { name: string; }

function greetUser(this: User, greeting: string): string {
  return greeting + ", " + this.name;
}

const user: User = { name: "Alice" };
greetUser.call(user, "Hello");`,
    options: [
      "Yes — .call() provides the correct this context and TypeScript verifies it",
      "No — this parameters cannot be used with .call()",
      "No — this parameters require class methods",
      "Yes — but TypeScript cannot check .call() argument types"
    ],
    correct: 0,
    explanation: "TypeScript understands `.call()`, `.bind()`, and `.apply()` and checks that the provided `this` matches the `this` parameter type. Here, `user` satisfies `User`, so the call is valid. This is a key use case for `this` parameter annotations."
  },
  {
    id: "functions-060",
    module: "functions",
    difficulty: 3,
    question: "What is the difference between these two signatures?",
    code: `// A
type Fn1 = { (x: string): number };

// B
type Fn2 = (x: string) => number;`,
    options: [
      "They are equivalent for single signatures, but Fn1 (call signature) allows adding properties",
      "Fn1 uses a call signature; Fn2 cannot have additional properties",
      "Fn2 is a function type expression; Fn1 is an interface — they are not compatible",
      "A and B are identical in every way"
    ],
    correct: 0,
    explanation: "Both types describe a callable that takes `string` and returns `number`, and they are compatible. However, the object-type/call-signature form (Fn1) allows you to add additional properties alongside the call signature, which the function type expression (Fn2) does not support."
  },
  {
    id: "functions-061",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `callback` in the function body?",
    code: `function run(callback: () => void) {
  const result = callback();
  // what is the type of result?
}`,
    options: [
      "void",
      "undefined",
      "any",
      "unknown"
    ],
    correct: 0,
    explanation: "When a callback is typed as `() => void`, calling it gives you type `void`. You cannot meaningfully use the result. This prevents accidental misuse of void callbacks while still allowing them to return values at runtime."
  },
  {
    id: "functions-062",
    module: "functions",
    difficulty: 3,
    question: "What does this overloaded function signature allow?",
    code: `function createElement(tag: "a"): HTMLAnchorElement;
function createElement(tag: "canvas"): HTMLCanvasElement;
function createElement(tag: "table"): HTMLTableElement;
function createElement(tag: string): HTMLElement;
function createElement(tag: string): HTMLElement {
  return document.createElement(tag);
}`,
    options: [
      "Callers get a specific element type when they pass a known literal string tag",
      "The function only works with the three listed tags",
      "Overloads with string literals shadow the generic string overload",
      "The generic string overload makes the other overloads redundant"
    ],
    correct: 0,
    explanation: "Overloads are checked in order. When you call `createElement('a')`, TypeScript matches the first overload and returns `HTMLAnchorElement`. When you pass an arbitrary string, it falls through to the generic `string` overload returning `HTMLElement`. This is a common DOM-style pattern."
  },
  {
    id: "functions-063",
    module: "functions",
    difficulty: 3,
    question: "What happens when you pass a function with fewer parameters than expected?",
    code: `type Handler = (event: string, data: number) => void;

const h: Handler = (event) => {
  console.log(event);
};`,
    options: [
      "It is valid — TypeScript allows ignoring extra parameters",
      "Compile error: missing parameter 'data'",
      "The extra parameter is typed as any",
      "TypeScript adds an implicit undefined for the missing parameter"
    ],
    correct: 0,
    explanation: "TypeScript follows JavaScript's behavior: extra arguments are simply ignored. Assigning a function with fewer parameters to a type that provides more is valid. This is why `[1,2,3].forEach(x => console.log(x))` works — the index and array arguments are silently ignored."
  },
  {
    id: "functions-064",
    module: "functions",
    difficulty: 3,
    question: "What is wrong with this generic function?",
    code: `function first<T>(arr: T): T {
  return arr[0];
}`,
    options: [
      "T is not constrained to be an array type, so arr[0] is not valid",
      "Generic functions cannot access array indices",
      "The return type should be T[]",
      "You cannot use T as both parameter and return type"
    ],
    correct: 0,
    explanation: "`T` is unconstrained, so TypeScript doesn't know `arr` has an index signature. The fix is `function first<T>(arr: T[]): T` or `function first<T>(arr: ArrayLike<T>): T`. Constraining via the array syntax tells TypeScript the input is array-like."
  },
  {
    id: "functions-065",
    module: "functions",
    difficulty: 3,
    question: "What does this code output and why?",
    code: `function outer(x: number) {
  function inner(y: number) {
    return x + y;
  }
  return inner;
}
const add10 = outer(10);
console.log(add10(5));`,
    options: [
      "15 — inner closes over x from the outer scope",
      "10 — only x is captured",
      "5 — only y matters",
      "NaN — closures don't work this way in TypeScript"
    ],
    correct: 0,
    explanation: "`inner` closes over `x` from the outer function's scope. `outer(10)` returns `inner` with `x = 10`. Calling `add10(5)` evaluates `10 + 5 = 15`. TypeScript infers `add10`'s type as `(y: number) => number`."
  },
  {
    id: "functions-066",
    module: "functions",
    difficulty: 3,
    question: "Which of these correctly constrains a generic type parameter?",
    code: `function getLength<T extends { length: number }>(x: T): number {
  return x.length;
}`,
    options: [
      "T extends { length: number } — requires T to have a numeric length property",
      "T extends Array — requires T to be an array",
      "T = { length: number } — sets a default type",
      "T super { length: number } — requires a supertype"
    ],
    correct: 0,
    explanation: "`extends` in a type parameter is a constraint, not inheritance. `T extends { length: number }` means T must be a subtype of any type with a numeric `length`. Strings, arrays, and any object with `length: number` all satisfy this constraint."
  },
  {
    id: "functions-067",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `x` after this call?",
    code: `function toArray<T>(val: T): [T] {
  return [val];
}
const x = toArray(42);`,
    options: [
      "[number]",
      "number[]",
      "[42]",
      "Array<number>"
    ],
    correct: 0,
    explanation: "The return type is `[T]`, a tuple containing one element of type `T`. With `T = number`, the return type is `[number]` — a tuple of exactly one number. This is different from `number[]` (an array of any length)."
  },
  {
    id: "functions-068",
    module: "functions",
    difficulty: 3,
    question: "What is a potential pitfall of this function overload?",
    code: `function process(x: number): number;
function process(x: number): string;
function process(x: number): number | string {
  return x > 0 ? x : String(x);
}`,
    options: [
      "Having two overloads with the same parameter type is ambiguous — the first always wins",
      "The implementation return type must be number",
      "Overloads cannot have the same parameter types",
      "The second overload is unreachable"
    ],
    correct: 0,
    explanation: "When two overloads have identical parameter signatures, TypeScript always matches the first one. The second overload `process(x: number): string` will never be selected. Avoid duplicate parameter signatures in overloads — they create dead code."
  },
  {
    id: "functions-069",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript report for this function?",
    code: `function exhaustive(x: string | number): string {
  if (typeof x === "string") return x;
  if (typeof x === "number") return String(x);
}`,
    options: [
      "No error — TypeScript sees all branches are covered and the function always returns",
      "Error: Not all code paths return a value",
      "Error: Missing return type",
      "Error: Cannot narrow string | number"
    ],
    correct: 0,
    explanation: "TypeScript's control flow analysis sees that both branches of the union are handled with explicit returns. The function always returns a `string`, so there is no error. TypeScript is smart enough to recognize exhaustive narrowing."
  },
  {
    id: "functions-070",
    module: "functions",
    difficulty: 3,
    question: "What is the type of `result` here?",
    code: `type Awaited<T> = T extends Promise<infer U> ? U : T;
function unwrap<T>(val: T): Awaited<T> {
  return val as any;
}
const result = unwrap(Promise.resolve(42));`,
    options: [
      "number",
      "Promise<number>",
      "Awaited<Promise<number>>",
      "unknown"
    ],
    correct: 0,
    explanation: "`Awaited<Promise<number>>` resolves to `number` via the conditional type: `Promise<number> extends Promise<infer U>` matches with `U = number`, so the result is `number`. TypeScript evaluates conditional types at compile time."
  },
  {
    id: "functions-071",
    module: "functions",
    difficulty: 3,
    question: "What does the `noImplicitThis` compiler option do?",
    options: [
      "It raises an error when `this` is used in a context where its type cannot be determined",
      "It prevents using `this` in arrow functions",
      "It requires all functions to have `this` parameters",
      "It disables the `this` parameter feature entirely"
    ],
    correct: 0,
    explanation: "With `noImplicitThis` enabled, TypeScript will error when you use `this` in a function without a `this` parameter annotation or a class/object context. This prevents accidentally using `this` without knowing its type, which is a common JavaScript bug."
  },
  {
    id: "functions-072",
    module: "functions",
    difficulty: 3,
    question: "Why does TypeScript allow this assignment?",
    code: `type Logger = (message: string, level: string) => void;
const simpleLog: Logger = (message) => console.log(message);`,
    options: [
      "Functions are compatible if the assignee has fewer parameters — extra params are ignored",
      "TypeScript ignores missing parameters by default",
      "Logger and the arrow function are both void, so they are always compatible",
      "The arrow function implicitly receives all Logger parameters"
    ],
    correct: 0,
    explanation: "This is called parameter bivariance relaxation. Assigning a function with fewer parameters to a type that expects more is allowed because it's safe — the extra arguments are simply never used. This matches JavaScript's flexible argument handling."
  },
  {
    id: "functions-073",
    module: "functions",
    difficulty: 3,
    question: "What is the type of `fn` after this assignment?",
    code: `interface Greeter {
  (name: string): string;
  prefix: string;
}

declare const fn: Greeter;`,
    options: [
      "A callable object with a string property 'prefix'",
      "A plain function (string) => string",
      "An object with only a prefix property",
      "A class instance"
    ],
    correct: 0,
    explanation: "`Greeter` is an interface with both a call signature and a property. `fn` is a callable object: you can call `fn('Alice')` (returns string) and also access `fn.prefix` (a string). This pattern describes objects like `express()` which is both callable and has properties."
  },
  {
    id: "functions-074",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer for the parameter `x` here?",
    code: `declare const process: {
  (x: string): void;
  (x: number): void;
};
// What is x typed as inside a callback that receives process?`,
    options: [
      "string and number in separate overload contexts",
      "string | number",
      "never",
      "any"
    ],
    correct: 0,
    explanation: "An overloaded call signature in an interface provides multiple separate typed overloads. Each overload is independent — TypeScript selects the correct one based on the argument type at the call site. There is no merged union type."
  },
  {
    id: "functions-075",
    module: "functions",
    difficulty: 3,
    question: "What is the issue with this generic constraint?",
    code: `function copy<T extends object>(obj: T): T {
  return Object.assign({}, obj);
}`,
    options: [
      "Object.assign returns {}, not T, so the return type is wrong without a cast",
      "T cannot extend object in TypeScript",
      "Object.assign cannot copy generic types",
      "The constraint should be T extends Record<string, unknown>"
    ],
    correct: 0,
    explanation: "`Object.assign({}, obj)` returns `{}`, not `T`. The actual type is not tracked. TypeScript allows this pattern with a cast (`as T`), but without it you'd get a type error. This is a common place where `as` assertions are practically necessary."
  },
  {
    id: "functions-076",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer for `f` here?",
    code: `const f = <T,>(x: T) => x;`,
    options: [
      "<T>(x: T) => T",
      "(x: unknown) => unknown",
      "(x: any) => any",
      "This is a syntax error"
    ],
    correct: 0,
    explanation: "Arrow functions can be generic using `<T,>` (the trailing comma is required in `.tsx` files to distinguish from JSX). TypeScript correctly infers `f` as `<T>(x: T) => T` — the same as a generic function declaration."
  },
  {
    id: "functions-077",
    module: "functions",
    difficulty: 3,
    question: "What is the purpose of the trailing comma in `<T,>` for generic arrow functions?",
    options: [
      "In TSX files, it disambiguates the type parameter from a JSX opening tag",
      "It is required syntax for all generic arrow functions",
      "It allows multiple type parameters without naming them",
      "It marks the type parameter as optional"
    ],
    correct: 0,
    explanation: "In `.tsx` files, `<T>` before an arrow function is ambiguous — it looks like a JSX element. Adding a trailing comma (`<T,>`) tells the parser it's a generic type parameter, not JSX. In plain `.ts` files, the comma is optional."
  },
  {
    id: "functions-078",
    module: "functions",
    difficulty: 3,
    question: "What does TypeScript infer as the return type of this function?",
    code: `function parse(input: string): asserts input is string {
  if (typeof input !== "string") {
    throw new Error("Not a string");
  }
}`,
    options: [
      "asserts input is string (an assertion function type)",
      "void",
      "boolean",
      "string"
    ],
    correct: 0,
    explanation: "This is an assertion function — its return type `asserts param is Type` tells TypeScript that if the function returns normally (doesn't throw), the parameter satisfies the type predicate. This narrows types in the calling scope after the call."
  },
  {
    id: "functions-079",
    module: "functions",
    difficulty: 3,
    question: "What does this higher-order function's return type evaluate to?",
    code: `function compose<A, B, C>(
  f: (b: B) => C,
  g: (a: A) => B
): (a: A) => C {
  return (a) => f(g(a));
}
const fn = compose(
  (n: number) => n.toString(),
  (s: string) => s.length
);`,
    options: [
      "(a: string) => string",
      "(a: number) => string",
      "(a: string) => number",
      "(a: number) => number"
    ],
    correct: 0,
    explanation: "TypeScript infers `B = number` (output of `g`, input of `f`) and matches: `g: (s: string) => number` gives `A = string`, `B = number`; `f: (n: number) => string` gives `B = number`, `C = string`. So the composed function is `(a: string) => string`."
  },
  {
    id: "functions-080",
    module: "functions",
    difficulty: 3,
    question: "What happens here at the type level?",
    code: `function memoize<T extends (...args: unknown[]) => unknown>(fn: T): T {
  const cache = new Map<string, unknown>();
  return ((...args: unknown[]) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  }) as T;
}`,
    options: [
      "The cast `as T` is needed because the wrapper function is typed as (...args: unknown[]) => unknown, not T",
      "The function infers T automatically without a cast",
      "This is a compile error because T is too broad",
      "The cache type should be Map<string, T>"
    ],
    correct: 0,
    explanation: "The inner wrapper is typed as `(...args: unknown[]) => unknown`, which is wider than `T`. TypeScript can't automatically narrow it back to `T`, so `as T` is an intentional unsound cast. This is a common pattern when wrapping functions generically — you assert the shape is correct because the runtime behavior preserves it."
  },
];
