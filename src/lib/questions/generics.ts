import { Question } from "@/types";

export const genericsQuestions: Question[] = [
  // ─── Difficulty 1 ───────────────────────────────────────────────────────────

  {
    id: "generics-001",
    module: "generics",
    difficulty: 1,
    question: "What does the `T` represent in `function identity<T>(arg: T): T`?",
    code: "function identity<T>(arg: T): T {\n  return arg;\n}",
    options: [
      "A fixed type alias for `any`",
      "A type parameter that is resolved when the function is called",
      "A reserved keyword in TypeScript",
      "The return type must always be a string"
    ],
    correct: 1,
    explanation: "`T` is a type parameter — a placeholder that TypeScript resolves to a concrete type at the call site. It lets the function stay type-safe while working with any type."
  },
  {
    id: "generics-002",
    module: "generics",
    difficulty: 1,
    question: "Which of the following correctly calls a generic function with an explicit type argument?",
    code: "function wrap<T>(val: T): T[] {\n  return [val];\n}",
    options: [
      "wrap<string>('hello')",
      "wrap::<string>('hello')",
      "wrap('hello')<string>",
      "<string>wrap('hello')"
    ],
    correct: 0,
    explanation: "Explicit type arguments are placed immediately after the function name and before the parentheses: `wrap<string>('hello')`."
  },
  {
    id: "generics-003",
    module: "generics",
    difficulty: 1,
    question: "What is the inferred type of `result` here?",
    code: "function identity<T>(arg: T): T { return arg; }\nconst result = identity(42);",
    options: [
      "unknown",
      "any",
      "number",
      "T"
    ],
    correct: 2,
    explanation: "TypeScript infers `T` as `number` from the argument `42`, so `result` has type `number`."
  },
  {
    id: "generics-004",
    module: "generics",
    difficulty: 1,
    question: "What does this generic interface describe?",
    code: "interface Box<T> {\n  value: T;\n}",
    options: [
      "A class with a single method",
      "An object type with a `value` property whose type is parameterised",
      "A function that returns a boxed value",
      "A mapped type over all properties"
    ],
    correct: 1,
    explanation: "`Box<T>` is a generic interface. When you write `Box<string>`, TypeScript substitutes `T` with `string`, giving `{ value: string }`."
  },
  {
    id: "generics-005",
    module: "generics",
    difficulty: 1,
    question: "Which line produces a type error?",
    code: "function first<T>(arr: T[]): T {\n  return arr[0];\n}\n\nconst a = first([1, 2, 3]);   // line A\nconst b = first(['x', 'y']);  // line B\nconst c = first(99);          // line C",
    options: [
      "Line A",
      "Line B",
      "Line C",
      "None — all lines are valid"
    ],
    correct: 2,
    explanation: "`first` expects an array `T[]`. Passing the number `99` does not satisfy `T[]`, so line C is a type error."
  },
  {
    id: "generics-006",
    module: "generics",
    difficulty: 1,
    question: "What is the type of `pair.first` after this declaration?",
    code: "interface Pair<A, B> {\n  first: A;\n  second: B;\n}\nconst pair: Pair<string, number> = { first: 'hi', second: 1 };",
    options: [
      "A",
      "string | number",
      "string",
      "unknown"
    ],
    correct: 2,
    explanation: "`A` is substituted with `string` when `Pair<string, number>` is used, so `pair.first` is `string`."
  },
  {
    id: "generics-007",
    module: "generics",
    difficulty: 1,
    question: "What does TypeScript infer for `T` in this call?",
    code: "function merge<T, U>(a: T, b: U): T & U {\n  return { ...a, ...b };\n}\nconst result = merge({ x: 1 }, { y: 2 });",
    options: [
      "T = object, U = object",
      "T = { x: number }, U = { y: number }",
      "T = any, U = any",
      "T = unknown, U = unknown"
    ],
    correct: 1,
    explanation: "TypeScript infers each type parameter from its corresponding argument. `T` becomes `{ x: number }` and `U` becomes `{ y: number }`, so the return is `{ x: number } & { y: number }`."
  },
  {
    id: "generics-008",
    module: "generics",
    difficulty: 1,
    question: "Which keyword is used to add a constraint to a type parameter?",
    code: "function getLength<T extends { length: number }>(arg: T): number {\n  return arg.length;\n}",
    options: [
      "implements",
      "extends",
      "satisfies",
      "keyof"
    ],
    correct: 1,
    explanation: "`extends` constrains a type parameter. `T extends { length: number }` means `T` must have at least a `length: number` property."
  },
  {
    id: "generics-009",
    module: "generics",
    difficulty: 1,
    question: "What happens when you pass `42` to `getLength` below?",
    code: "function getLength<T extends { length: number }>(arg: T): number {\n  return arg.length;\n}",
    options: [
      "It works — `number` has a `length` property",
      "It causes a runtime error",
      "It is a compile-time type error because `number` lacks `length`",
      "TypeScript widens `42` to `string` automatically"
    ],
    correct: 2,
    explanation: "The primitive type `number` does not have a `length` property, so it does not satisfy the constraint `{ length: number }` and TypeScript reports a compile-time error."
  },
  {
    id: "generics-010",
    module: "generics",
    difficulty: 1,
    question: "What is a valid type argument for `Stack<T>` here?",
    code: "class Stack<T> {\n  private items: T[] = [];\n  push(item: T): void { this.items.push(item); }\n  pop(): T | undefined { return this.items.pop(); }\n}",
    options: [
      "Only primitive types like `number` or `string`",
      "Any type, including objects and arrays",
      "Only class instances",
      "Only union types"
    ],
    correct: 1,
    explanation: "`Stack<T>` has no constraint on `T`, so any type is valid: `Stack<string>`, `Stack<MyClass>`, `Stack<number[]>`, etc."
  },
  {
    id: "generics-011",
    module: "generics",
    difficulty: 1,
    question: "What is the return type of `toArray<T>(val: T): T[]`?",
    code: "function toArray<T>(val: T): T[] {\n  return [val];\n}",
    options: [
      "unknown[]",
      "any[]",
      "T[]",
      "Array<unknown>"
    ],
    correct: 2,
    explanation: "The return type annotation says `T[]`. When the function is called with e.g. `toArray(5)`, TypeScript resolves it to `number[]`."
  },
  {
    id: "generics-012",
    module: "generics",
    difficulty: 1,
    question: "Which of these is NOT a valid way to declare a generic function?",
    options: [
      "function fn<T>(x: T): T { return x; }",
      "const fn = <T>(x: T): T => x;",
      "const fn = function<T>(x: T): T { return x; };",
      "const fn = (x: <T>): T => x;"
    ],
    correct: 3,
    explanation: "Type parameters are placed after the function name (or before the parameter list for arrows). `(x: <T>)` is not valid syntax."
  },
  {
    id: "generics-013",
    module: "generics",
    difficulty: 1,
    question: "What is the difference between `Array<T>` and `T[]`?",
    options: [
      "`Array<T>` is mutable, `T[]` is readonly",
      "They are equivalent syntactic forms for the same type",
      "`T[]` only works with primitive types",
      "`Array<T>` is only available in ES6+"
    ],
    correct: 1,
    explanation: "`Array<T>` and `T[]` are completely interchangeable in TypeScript — they describe the same type and compile to the same JavaScript."
  },
  {
    id: "generics-014",
    module: "generics",
    difficulty: 1,
    question: "What does `Promise<string>` mean?",
    options: [
      "A promise that always rejects with a string",
      "A promise that resolves to a value of type `string`",
      "A synchronous function returning `string`",
      "A string wrapped in a `Symbol`"
    ],
    correct: 1,
    explanation: "`Promise<T>` is a built-in generic. `Promise<string>` means the promise, when resolved, yields a `string`."
  },
  {
    id: "generics-015",
    module: "generics",
    difficulty: 1,
    question: "What is the type of `x` inside the function body?",
    code: "function echo<T>(x: T): T {\n  // what is the type of x here?\n  return x;\n}",
    options: [
      "any",
      "unknown",
      "T",
      "object"
    ],
    correct: 2,
    explanation: "Inside a generic function body, parameters are typed with their type parameter. `x` has type `T`, which is resolved at each call site."
  },
  {
    id: "generics-016",
    module: "generics",
    difficulty: 1,
    question: "Which built-in utility type uses generics to make all properties optional?",
    options: [
      "Required<T>",
      "Partial<T>",
      "Readonly<T>",
      "Pick<T, K>"
    ],
    correct: 1,
    explanation: "`Partial<T>` maps every property of `T` to optional. `Required<T>` does the opposite, `Readonly<T>` makes them readonly, and `Pick` selects a subset."
  },
  {
    id: "generics-017",
    module: "generics",
    difficulty: 1,
    question: "How many type parameters does `Map<K, V>` have?",
    options: [
      "One",
      "Two",
      "Three",
      "It varies at runtime"
    ],
    correct: 1,
    explanation: "The built-in `Map<K, V>` has two type parameters: `K` for key type and `V` for value type."
  },
  {
    id: "generics-018",
    module: "generics",
    difficulty: 1,
    question: "What error does this code produce?",
    code: "function getFirst<T>(arr: T[]): T {\n  return arr[0];\n}\ngetFirst<number>(['a', 'b']);",
    options: [
      "No error",
      "Type 'string' is not assignable to type 'number'",
      "Argument of type 'string[]' is not assignable to parameter of type 'number[]'",
      "Cannot infer type parameter T"
    ],
    correct: 2,
    explanation: "The explicit type argument `number` means the parameter is `number[]`. Passing `['a', 'b']` (a `string[]`) is not assignable to `number[]`."
  },
  {
    id: "generics-019",
    module: "generics",
    difficulty: 1,
    question: "What is `ReturnType<typeof fn>` for the function below?",
    code: "function fn() {\n  return { x: 1, y: 'hello' };\n}",
    options: [
      "{ x: number; y: string }",
      "object",
      "any",
      "unknown"
    ],
    correct: 0,
    explanation: "`ReturnType<T>` extracts the return type of a function type. TypeScript infers the return as `{ x: number; y: string }`, so that is the result."
  },
  {
    id: "generics-020",
    module: "generics",
    difficulty: 1,
    question: "What does `Record<string, number>` represent?",
    options: [
      "A tuple of `[string, number]`",
      "An object with string keys and number values",
      "A `Map` from string to number",
      "A union `string | number`"
    ],
    correct: 1,
    explanation: "`Record<K, V>` constructs an object type with keys of type `K` and values of type `V`. `Record<string, number>` means any string key maps to a number."
  },
  {
    id: "generics-021",
    module: "generics",
    difficulty: 1,
    question: "What is the type of `val` after this line?",
    code: "const val = (x: number) => x * 2;\ntype F = typeof val;",
    options: [
      "(x: number) => number",
      "Function",
      "() => number",
      "number"
    ],
    correct: 0,
    explanation: "`typeof val` captures the type of the variable `val`, which is the function type `(x: number) => number`."
  },
  {
    id: "generics-022",
    module: "generics",
    difficulty: 1,
    question: "Can a generic function have a default type parameter?",
    code: "function make<T = string>(): T {\n  return '' as unknown as T;\n}",
    options: [
      "No — default type parameters are only allowed on interfaces and classes",
      "Yes — `T` defaults to `string` when no argument or explicit type is provided",
      "Yes — but only when `T extends object`",
      "No — this syntax is invalid"
    ],
    correct: 1,
    explanation: "TypeScript supports default type parameters on functions, interfaces, and classes. `<T = string>` means if `T` is not supplied or inferred, it defaults to `string`."
  },
  {
    id: "generics-023",
    module: "generics",
    difficulty: 1,
    question: "Which statement about generic classes is true?",
    code: "class Container<T> {\n  constructor(public value: T) {}\n}",
    options: [
      "The type argument must be supplied explicitly — inference is not supported for classes",
      "Each instance of `Container` can have a different `T`, inferred from the constructor argument",
      "All instances share the same resolved `T` at class definition time",
      "Generic classes cannot have public properties"
    ],
    correct: 1,
    explanation: "When constructing a generic class with `new Container(42)`, TypeScript infers `T = number` for that instance. Different instances can have different `T`s."
  },
  {
    id: "generics-024",
    module: "generics",
    difficulty: 1,
    question: "What does `Readonly<T>` do?",
    options: [
      "Makes all properties of `T` non-writable at runtime",
      "Makes all properties of `T` readonly at the type level",
      "Freezes the object using `Object.freeze`",
      "Removes all methods from `T`"
    ],
    correct: 1,
    explanation: "`Readonly<T>` is a mapped type that marks every property as `readonly`. It is a compile-time constraint only — it has no runtime effect."
  },
  {
    id: "generics-025",
    module: "generics",
    difficulty: 1,
    question: "What is the type of `keys` below?",
    code: "const obj = { a: 1, b: 2, c: 3 };\ntype Keys = keyof typeof obj;",
    options: [
      "string",
      "string[]",
      "'a' | 'b' | 'c'",
      "number"
    ],
    correct: 2,
    explanation: "`typeof obj` gives `{ a: number; b: number; c: number }`. Applying `keyof` yields the union of literal key types: `'a' | 'b' | 'c'`."
  },
  {
    id: "generics-026",
    module: "generics",
    difficulty: 1,
    question: "What is the purpose of `extends` in `<T extends object>`?",
    options: [
      "It forces `T` to be a subclass of `object` created with `class`",
      "It constrains `T` so that only types assignable to `object` are accepted",
      "It makes `T` inherit all methods of `Object.prototype`",
      "It is purely decorative — `extends` has no effect on type parameters"
    ],
    correct: 1,
    explanation: "`extends` on a type parameter is a constraint, not inheritance. `T extends object` means the caller must supply a type that is assignable to `object` (i.e., not a primitive)."
  },
  {
    id: "generics-027",
    module: "generics",
    difficulty: 1,
    question: "Which line is valid given the constraint?",
    code: "function logName<T extends { name: string }>(arg: T): void {\n  console.log(arg.name);\n}",
    options: [
      "logName(42)",
      "logName('hello')",
      "logName({ name: 'Alice', age: 30 })",
      "logName(null)"
    ],
    correct: 2,
    explanation: "`T extends { name: string }` requires the argument to have at least a `name: string` property. `{ name: 'Alice', age: 30 }` satisfies this; the others do not."
  },
  {
    id: "generics-028",
    module: "generics",
    difficulty: 1,
    question: "What does `NonNullable<T>` produce?",
    options: [
      "It removes `null` and `undefined` from `T`",
      "It adds `null` and `undefined` to `T`",
      "It wraps `T` in an object so it can never be null",
      "It is equivalent to `Required<T>`"
    ],
    correct: 0,
    explanation: "`NonNullable<T>` is a built-in conditional utility type that removes `null` and `undefined` from the type `T`."
  },
  {
    id: "generics-029",
    module: "generics",
    difficulty: 1,
    question: "What does TypeScript infer for `result` here?",
    code: "const result = [1, 'two', true];",
    options: [
      "(number | string | boolean)[]",
      "[number, string, boolean]",
      "any[]",
      "unknown[]"
    ],
    correct: 0,
    explanation: "Without an explicit tuple annotation TypeScript widens the array literal to `(number | string | boolean)[]`, the union of the element types."
  },
  {
    id: "generics-030",
    module: "generics",
    difficulty: 1,
    question: "Which utility type extracts the element type of an array?",
    code: "type ElementType = ArrayElement<string[]>; // should be `string`",
    options: [
      "Partial<T>",
      "T extends (infer U)[] ? U : never",
      "keyof T",
      "ReturnType<T>"
    ],
    correct: 1,
    explanation: "The pattern `T extends (infer U)[] ? U : never` uses `infer` inside a conditional type to extract the element type. This is how many utility types are written."
  },
  {
    id: "generics-031",
    module: "generics",
    difficulty: 1,
    question: "What is `Parameters<typeof fn>` for the function below?",
    code: "function fn(a: string, b: number): boolean {\n  return true;\n}",
    options: [
      "[string, number]",
      "string | number",
      "[a: string, b: number]",
      "{ a: string; b: number }"
    ],
    correct: 0,
    explanation: "`Parameters<T>` extracts the parameter types of a function type as a tuple. For `fn`, that tuple is `[string, number]`."
  },
  {
    id: "generics-032",
    module: "generics",
    difficulty: 1,
    question: "Can you use a generic type parameter as a value at runtime?",
    code: "function create<T>(): T {\n  return new T(); // ???\n}",
    options: [
      "Yes — type parameters are available at runtime",
      "No — type parameters are erased after compilation",
      "Only if `T extends object`",
      "Only inside `.tsx` files"
    ],
    correct: 1,
    explanation: "TypeScript types, including generic type parameters, are erased at compile time. You cannot use `T` as a runtime value; `new T()` is a compile error."
  },
  {
    id: "generics-033",
    module: "generics",
    difficulty: 1,
    question: "What is the correct way to pass a constructor to a generic factory function?",
    code: "function create<T>(ctor: new () => T): T {\n  return new ctor();\n}",
    options: [
      "Pass the class directly: `create(MyClass)`",
      "Pass an instance: `create(new MyClass())`",
      "Pass a string name: `create('MyClass')`",
      "Use `typeof` in the call: `create(typeof MyClass)`"
    ],
    correct: 0,
    explanation: "The parameter type `new () => T` is a construct signature. You pass the class itself (not an instance): `create(MyClass)`. TypeScript infers `T` from the constructor's return type."
  },

  // ─── Difficulty 2 ───────────────────────────────────────────────────────────

  {
    id: "generics-034",
    module: "generics",
    difficulty: 2,
    question: "What does `keyof T` produce when `T = { a: string; b: number }`?",
    code: "type T = { a: string; b: number };\ntype K = keyof T;",
    options: [
      "string",
      "'a' | 'b'",
      "{ a: string; b: number }",
      "string | number"
    ],
    correct: 1,
    explanation: "`keyof T` produces a union of the literal types of all keys of `T`. For `{ a: string; b: number }` that is `'a' | 'b'`."
  },
  {
    id: "generics-035",
    module: "generics",
    difficulty: 2,
    question: "What does this function guarantee at the type level?",
    code: "function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}",
    options: [
      "The key must be a string",
      "The return type matches the type of the accessed property",
      "`obj` must be a class instance",
      "Nothing — the return type is `any`"
    ],
    correct: 1,
    explanation: "`K extends keyof T` ensures `key` is a valid property name of `T`. The return type `T[K]` (indexed access) is the exact type of that property, giving full type safety."
  },
  {
    id: "generics-036",
    module: "generics",
    difficulty: 2,
    question: "What is the result type of `T[K]` when `T = { x: number; y: string }` and `K = 'y'`?",
    code: "type T = { x: number; y: string };\ntype Result = T['y'];",
    options: [
      "number",
      "string",
      "number | string",
      "unknown"
    ],
    correct: 1,
    explanation: "Indexed access type `T['y']` looks up the type of the `y` property in `T`, yielding `string`."
  },
  {
    id: "generics-037",
    module: "generics",
    difficulty: 2,
    question: "What does this mapped type produce?",
    code: "type Stringify<T> = {\n  [K in keyof T]: string;\n};",
    options: [
      "A type identical to `T`",
      "A type where every property of `T` is replaced with `string`",
      "A string union of all keys of `T`",
      "A type where all properties are optional strings"
    ],
    correct: 1,
    explanation: "The mapped type iterates over `keyof T` and assigns `string` to each key, so every property of `T` becomes `string` regardless of its original type."
  },
  {
    id: "generics-038",
    module: "generics",
    difficulty: 2,
    question: "What is the output type of `Partial<{ a: number; b: string }>`?",
    options: [
      "{ a: number; b: string }",
      "{ a?: number; b?: string }",
      "{ a: number | undefined; b: string | undefined }",
      "Partial is not a valid utility type"
    ],
    correct: 1,
    explanation: "`Partial<T>` makes every property optional with `?`. The result is `{ a?: number; b?: string }`, meaning each property can be omitted or assigned `undefined`."
  },
  {
    id: "generics-039",
    module: "generics",
    difficulty: 2,
    question: "What does a conditional type `T extends U ? X : Y` return when `T` is assignable to `U`?",
    options: [
      "Y",
      "X",
      "T & U",
      "never"
    ],
    correct: 1,
    explanation: "A conditional type `T extends U ? X : Y` evaluates to `X` when `T` is assignable to `U`, and `Y` otherwise."
  },
  {
    id: "generics-040",
    module: "generics",
    difficulty: 2,
    question: "What is `IsString<number>` given the type below?",
    code: "type IsString<T> = T extends string ? true : false;",
    options: [
      "true",
      "false",
      "boolean",
      "never"
    ],
    correct: 1,
    explanation: "`number` is not assignable to `string`, so `T extends string` is false and the conditional type resolves to `false`."
  },
  {
    id: "generics-041",
    module: "generics",
    difficulty: 2,
    question: "What is `IsString<'hello'>` given the same type?",
    code: "type IsString<T> = T extends string ? true : false;",
    options: [
      "true",
      "false",
      "string",
      "boolean"
    ],
    correct: 0,
    explanation: "The literal type `'hello'` is assignable to `string`, so the condition is true and the result is `true`."
  },
  {
    id: "generics-042",
    module: "generics",
    difficulty: 2,
    question: "What does `infer` do inside a conditional type?",
    code: "type UnpackArray<T> = T extends Array<infer U> ? U : T;",
    options: [
      "It asserts that `U` is always `unknown`",
      "It introduces a new type variable `U` inferred from the matched structure",
      "It forces TypeScript to evaluate `U` at runtime",
      "It is an alias for `extends`"
    ],
    correct: 1,
    explanation: "`infer U` inside a conditional type's extends clause tells TypeScript to infer and bind the matching type to the new variable `U`, which can then be used in the true branch."
  },
  {
    id: "generics-043",
    module: "generics",
    difficulty: 2,
    question: "What is `UnpackArray<string[]>` for the type above?",
    code: "type UnpackArray<T> = T extends Array<infer U> ? U : T;",
    options: [
      "string[]",
      "string",
      "Array<string>",
      "unknown"
    ],
    correct: 1,
    explanation: "`string[]` matches `Array<infer U>` with `U = string`, so the true branch returns `U` which is `string`."
  },
  {
    id: "generics-044",
    module: "generics",
    difficulty: 2,
    question: "What is `UnpackArray<number>` for the same type?",
    code: "type UnpackArray<T> = T extends Array<infer U> ? U : T;",
    options: [
      "never",
      "unknown",
      "number",
      "number[]"
    ],
    correct: 2,
    explanation: "`number` does not match `Array<infer U>`, so the false branch returns `T`, which is `number`."
  },
  {
    id: "generics-045",
    module: "generics",
    difficulty: 2,
    question: "What is the distributive behaviour of conditional types?",
    code: "type ToArray<T> = T extends any ? T[] : never;\ntype Result = ToArray<string | number>;",
    options: [
      "Result is `(string | number)[]`",
      "Result is `string[] | number[]`",
      "Result is `never`",
      "Result is `any[]`"
    ],
    correct: 1,
    explanation: "When a conditional type is applied to a naked type parameter and `T` is a union, it distributes over each member. `ToArray<string | number>` becomes `ToArray<string> | ToArray<number>` = `string[] | number[]`."
  },
  {
    id: "generics-046",
    module: "generics",
    difficulty: 2,
    question: "How do you prevent distributive behaviour in a conditional type?",
    options: [
      "Use `T & T extends U ? X : Y`",
      "Wrap the type parameter in a tuple: `[T] extends [U] ? X : Y`",
      "Use `infer` on the left side",
      "Distribution cannot be prevented"
    ],
    correct: 1,
    explanation: "Wrapping both sides in single-element tuples (`[T] extends [U]`) prevents distribution because `T` is no longer a naked type parameter."
  },
  {
    id: "generics-047",
    module: "generics",
    difficulty: 2,
    question: "What does `Extract<'a' | 'b' | 'c', 'a' | 'c'>` evaluate to?",
    options: [
      "'b'",
      "'a' | 'c'",
      "'a' | 'b' | 'c'",
      "never"
    ],
    correct: 1,
    explanation: "`Extract<T, U>` keeps only the members of `T` that are assignable to `U`. From `'a' | 'b' | 'c'`, only `'a'` and `'c'` appear in `'a' | 'c'`, so the result is `'a' | 'c'`."
  },
  {
    id: "generics-048",
    module: "generics",
    difficulty: 2,
    question: "What does `Exclude<'a' | 'b' | 'c', 'b'>` evaluate to?",
    options: [
      "'b'",
      "'a' | 'c'",
      "'a' | 'b' | 'c'",
      "never"
    ],
    correct: 1,
    explanation: "`Exclude<T, U>` removes from `T` all members assignable to `U`. Removing `'b'` from `'a' | 'b' | 'c'` leaves `'a' | 'c'`."
  },
  {
    id: "generics-049",
    module: "generics",
    difficulty: 2,
    question: "What constraint does `K extends keyof T` enforce?",
    code: "function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> { ... }",
    options: [
      "`K` must be a number",
      "`K` must be one of the literal key types of `T`",
      "`K` must extend `string`",
      "`T` must extend `K`"
    ],
    correct: 1,
    explanation: "`K extends keyof T` means `K` must be assignable to the union of key types of `T`. This prevents passing keys that don't exist on the object."
  },
  {
    id: "generics-050",
    module: "generics",
    difficulty: 2,
    question: "What does `Pick<{ a: number; b: string; c: boolean }, 'a' | 'c'>` produce?",
    options: [
      "{ a: number; b: string; c: boolean }",
      "{ a: number; c: boolean }",
      "{ b: string }",
      "{ a?: number; c?: boolean }"
    ],
    correct: 1,
    explanation: "`Pick<T, K>` constructs a type by selecting the properties of `T` whose keys are in `K`. Picking `'a' | 'c'` leaves `{ a: number; c: boolean }`."
  },
  {
    id: "generics-051",
    module: "generics",
    difficulty: 2,
    question: "What does `Omit<{ a: number; b: string; c: boolean }, 'b'>` produce?",
    options: [
      "{ b: string }",
      "{ a: number; c: boolean }",
      "{ a: number; b: string; c: boolean }",
      "never"
    ],
    correct: 1,
    explanation: "`Omit<T, K>` removes properties with keys in `K` from `T`. Omitting `'b'` leaves `{ a: number; c: boolean }`."
  },
  {
    id: "generics-052",
    module: "generics",
    difficulty: 2,
    question: "What does the `+` or `-` modifier do in a mapped type?",
    code: "type Mutable<T> = {\n  -readonly [K in keyof T]: T[K];\n};",
    options: [
      "`+` adds and `-` removes type modifiers like `readonly` and `?`",
      "`-` negates the type, making it `never`",
      "`+` adds extra keys to the object",
      "These symbols are not valid in mapped types"
    ],
    correct: 0,
    explanation: "In mapped types, `-readonly` removes the `readonly` modifier from each property, and `-?` removes the optional modifier. `+` (the default) adds the modifier."
  },
  {
    id: "generics-053",
    module: "generics",
    difficulty: 2,
    question: "What is `Required<{ a?: number; b?: string }>`?",
    options: [
      "{ a?: number; b?: string }",
      "{ a: number; b: string }",
      "{ a: number | undefined; b: string | undefined }",
      "{ a: number; b?: string }"
    ],
    correct: 1,
    explanation: "`Required<T>` removes the `?` modifier from every property, making them all required. The result is `{ a: number; b: string }`."
  },
  {
    id: "generics-054",
    module: "generics",
    difficulty: 2,
    question: "When does TypeScript use `never` in conditional types?",
    options: [
      "When the condition is always true",
      "When a branch is logically impossible, or when distributing over an empty union",
      "As a synonym for `void`",
      "`never` cannot appear in conditional types"
    ],
    correct: 1,
    explanation: "`never` appears as the uninhabited type — it represents impossible situations. Distributing a conditional type over an empty union (`never extends ...`) or an impossible constraint produces `never`."
  },
  {
    id: "generics-055",
    module: "generics",
    difficulty: 2,
    question: "What is the type of `result` below?",
    code: "type Flatten<T> = T extends Array<infer U> ? U : T;\ntype Result = Flatten<Array<Array<number>>>;",
    options: [
      "number",
      "number[]",
      "Array<Array<number>>",
      "unknown"
    ],
    correct: 1,
    explanation: "`Flatten` only unwraps one level. `Array<Array<number>>` matches `Array<infer U>` with `U = Array<number>`, so the result is `Array<number>` i.e. `number[]`."
  },
  {
    id: "generics-056",
    module: "generics",
    difficulty: 2,
    question: "What is the purpose of `InstanceType<T>`?",
    code: "class Foo { bar = 1; }\ntype FooInstance = InstanceType<typeof Foo>;",
    options: [
      "It extracts the constructor parameter types",
      "It gives the type of an instance created by the constructor `T`",
      "It converts a class to an interface",
      "It is equivalent to `ReturnType<T>`"
    ],
    correct: 1,
    explanation: "`InstanceType<T>` extracts the instance type produced by the constructor type `T`. `InstanceType<typeof Foo>` is `Foo` (the instance type)."
  },
  {
    id: "generics-057",
    module: "generics",
    difficulty: 2,
    question: "What constraint does `T extends string | number` impose?",
    options: [
      "`T` must be exactly `string` or exactly `number`",
      "`T` must be assignable to `string | number`",
      "`T` becomes `string & number`",
      "`T` must be a union type"
    ],
    correct: 1,
    explanation: "`extends` in a constraint checks assignability. `T extends string | number` allows `string`, `number`, string literals, numeric literals, and any subtype — anything assignable to that union."
  },
  {
    id: "generics-058",
    module: "generics",
    difficulty: 2,
    question: "What is the type of `val` below?",
    code: "function test<T extends string>(val: T): T {\n  return val;\n}\nconst val = test('hello');",
    options: [
      "string",
      "'hello'",
      "T",
      "unknown"
    ],
    correct: 1,
    explanation: "TypeScript infers `T` as the literal type `'hello'` (not the wider `string`) because the constraint `T extends string` allows literal types. The return is thus `'hello'`."
  },
  {
    id: "generics-059",
    module: "generics",
    difficulty: 2,
    question: "Why does this code produce a compile error?",
    code: "function double<T>(x: T): T {\n  return x * 2;\n}",
    options: [
      "You cannot use `*` with type parameters",
      "`T` is unconstrained so `x` might not be a number; `*` is not defined on all types",
      "The return type should be `number`, not `T`",
      "Generic functions cannot have arithmetic operations"
    ],
    correct: 1,
    explanation: "Without a constraint, `T` could be any type (e.g., `string`, `object`). The `*` operator requires `number`, so TypeScript rejects it because `T` is not known to be numeric."
  },
  {
    id: "generics-060",
    module: "generics",
    difficulty: 2,
    question: "What is `ConstructorParameters<typeof Date>`?",
    options: [
      "[]",
      "string[]",
      "The tuple of parameter types accepted by the `Date` constructor",
      "Date"
    ],
    correct: 2,
    explanation: "`ConstructorParameters<T>` extracts the constructor parameter types as a tuple. For `Date`, this is the union of all overloads' parameter tuples."
  },
  {
    id: "generics-061",
    module: "generics",
    difficulty: 2,
    question: "What does `Awaited<Promise<string>>` resolve to?",
    options: [
      "Promise<string>",
      "string",
      "unknown",
      "never"
    ],
    correct: 1,
    explanation: "`Awaited<T>` recursively unwraps `Promise`-like types. `Awaited<Promise<string>>` is `string`."
  },
  {
    id: "generics-062",
    module: "generics",
    difficulty: 2,
    question: "What is the type of `result` here?",
    code: "type StringRecord<K extends string> = Record<K, string>;\nconst result: StringRecord<'x' | 'y'> = { x: 'a', y: 'b' };",
    options: [
      "{ x: string; y: string }",
      "{ x: string } | { y: string }",
      "Record<string, string>",
      "{ [K in 'x' | 'y']: string }"
    ],
    correct: 0,
    explanation: "`Record<'x' | 'y', string>` expands to `{ x: string; y: string }`. Options A and D are structurally equivalent — A is the canonical description."
  },
  {
    id: "generics-063",
    module: "generics",
    difficulty: 2,
    question: "What happens when you have two type parameters with a dependency?",
    code: "function assign<T, U extends T>(target: T, source: U): T {\n  return Object.assign(target, source);\n}",
    options: [
      "Both type parameters must be the same type",
      "`U` must be assignable to `T`, ensuring the source is at least as specific as the target",
      "`T` is always inferred as `object`",
      "This is invalid — constraints cannot reference other type parameters"
    ],
    correct: 1,
    explanation: "`U extends T` means `U` must be assignable to `T`. This allows `source` to be a subtype of `target`'s type — for example, assigning a more specific type onto a base type."
  },
  {
    id: "generics-064",
    module: "generics",
    difficulty: 2,
    question: "What does this mapped type produce for `{ a: string; b: number }`?",
    code: "type Nullable<T> = { [K in keyof T]: T[K] | null };",
    options: [
      "{ a: string; b: number }",
      "{ a: string | null; b: number | null }",
      "{ a: null; b: null }",
      "{ a?: string; b?: number }"
    ],
    correct: 1,
    explanation: "The mapped type iterates over each key `K` and changes the value type to `T[K] | null`. Each property type gains `| null`."
  },
  {
    id: "generics-065",
    module: "generics",
    difficulty: 2,
    question: "What is the type of `x` in the true branch of this conditional?",
    code: "function process<T>(x: T): void {\n  if (typeof x === 'string') {\n    // what is x here?\n  }\n}",
    options: [
      "T",
      "string",
      "T & string",
      "unknown"
    ],
    correct: 2,
    explanation: "Inside the `typeof x === 'string'` guard, TypeScript narrows `x` to `T & string` — it is still `T` but also known to be a `string`."
  },
  {
    id: "generics-066",
    module: "generics",
    difficulty: 2,
    question: "What does `ThisType<T>` do?",
    options: [
      "Sets the type of `this` inside object methods in a mapped type context",
      "Extracts the `this` parameter from a function type",
      "Creates a new type by binding `this` to `T` via prototypal inheritance",
      "It is a deprecated alias for `InstanceType<T>`"
    ],
    correct: 0,
    explanation: "`ThisType<T>` is a marker used with `noImplicitThis` and object literals to set the type of `this` within the methods of an object type."
  },
  {
    id: "generics-067",
    module: "generics",
    difficulty: 2,
    question: "What is `OmitThisParameter<(this: Date, x: number) => string>`?",
    options: [
      "(this: Date, x: number) => string",
      "(x: number) => string",
      "() => string",
      "never"
    ],
    correct: 1,
    explanation: "`OmitThisParameter<T>` removes the explicit `this` parameter from a function type, leaving `(x: number) => string`."
  },

  // ─── Difficulty 3 ───────────────────────────────────────────────────────────

  {
    id: "generics-068",
    module: "generics",
    difficulty: 3,
    question: "What does `DeepReadonly` produce for a nested object?",
    code: "type DeepReadonly<T> = {\n  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];\n};\ntype R = DeepReadonly<{ a: { b: number } }>;",
    options: [
      "{ readonly a: { b: number } }",
      "{ readonly a: { readonly b: number } }",
      "{ a: { b: number } }",
      "Recursive types are not allowed in TypeScript"
    ],
    correct: 1,
    explanation: "The mapped type recursively applies `readonly` at every level. `a` becomes `readonly`, and because `{ b: number }` extends `object`, it is recursively wrapped, making `b` also `readonly`."
  },
  {
    id: "generics-069",
    module: "generics",
    difficulty: 3,
    question: "What is `IsNever<never>`?",
    code: "type IsNever<T> = [T] extends [never] ? true : false;",
    options: [
      "false",
      "true",
      "never",
      "boolean"
    ],
    correct: 1,
    explanation: "Using `[T] extends [never]` prevents distribution. When `T` is `never`, `[never] extends [never]` is `true`, so `IsNever<never>` is `true`."
  },
  {
    id: "generics-070",
    module: "generics",
    difficulty: 3,
    question: "Why does `IsNever<T> = T extends never ? true : false` fail when `T = never`?",
    options: [
      "Because `never` has no members to distribute over, so the result is `never` not `true`",
      "Because `never` is not assignable to `never`",
      "Because the true branch is always skipped",
      "TypeScript does not support conditional types with `never`"
    ],
    correct: 0,
    explanation: "Distributing a conditional type over `never` (an empty union) results in `never` — there are no members to evaluate. Using `[T] extends [never]` prevents distribution and correctly yields `true`."
  },
  {
    id: "generics-071",
    module: "generics",
    difficulty: 3,
    question: "What does `infer` return in this recursive conditional type?",
    code: "type LastElement<T extends any[]> =\n  T extends [...infer _, infer L] ? L : never;",
    options: [
      "The first element of the tuple",
      "The last element of the tuple",
      "The entire array except the last element",
      "The length of the array as a number literal"
    ],
    correct: 1,
    explanation: "`[...infer _, infer L]` uses variadic tuple inference: `_` captures all but the last element, and `L` captures the last. The true branch returns `L`, the last element's type."
  },
  {
    id: "generics-072",
    module: "generics",
    difficulty: 3,
    question: "What is `Head<[string, number, boolean]>`?",
    code: "type Head<T extends any[]> = T extends [infer H, ...any[]] ? H : never;",
    options: [
      "string",
      "number",
      "boolean",
      "never"
    ],
    correct: 0,
    explanation: "`T extends [infer H, ...any[]]` binds the first element to `H`. For `[string, number, boolean]`, `H` is `string`."
  },
  {
    id: "generics-073",
    module: "generics",
    difficulty: 3,
    question: "What is the output of this type-level computation?",
    code: "type Length<T extends any[]> = T['length'];\ntype L = Length<[1, 2, 3]>;",
    options: [
      "number",
      "3",
      "[1, 2, 3]",
      "never"
    ],
    correct: 1,
    explanation: "For a tuple type, `T['length']` is a numeric literal type equal to the tuple's length. For `[1, 2, 3]`, `length` is the literal `3`."
  },
  {
    id: "generics-074",
    module: "generics",
    difficulty: 3,
    question: "What does this type-level `Reverse` produce for `[1, 2, 3]`?",
    code: "type Reverse<T extends any[]> =\n  T extends [infer H, ...infer Tail]\n    ? [...Reverse<Tail>, H]\n    : [];",
    options: [
      "[1, 2, 3]",
      "[3, 2, 1]",
      "[]",
      "never"
    ],
    correct: 1,
    explanation: "The recursive type separates the head `H` from the `Tail`, recursively reverses the tail, then appends `H` at the end. For `[1, 2, 3]` it yields `[3, 2, 1]`."
  },
  {
    id: "generics-075",
    module: "generics",
    difficulty: 3,
    question: "What does `Awaited<Promise<Promise<number>>>` resolve to?",
    options: [
      "Promise<number>",
      "Promise<Promise<number>>",
      "number",
      "unknown"
    ],
    correct: 2,
    explanation: "`Awaited<T>` recursively unwraps `PromiseLike` types. `Promise<Promise<number>>` unwraps first to `Promise<number>`, then to `number`."
  },
  {
    id: "generics-076",
    module: "generics",
    difficulty: 3,
    question: "What concept does this demonstrate?",
    code: "type Covariant<T> = () => T;\ntype A = Covariant<string>;\ntype B = Covariant<string | number>;\n// Is A assignable to B?",
    options: [
      "No — function return types are contravariant",
      "Yes — function return types are covariant: `A` is assignable to `B` because `string` extends `string | number`",
      "No — only if `strictFunctionTypes` is disabled",
      "Yes — but only for arrow functions"
    ],
    correct: 1,
    explanation: "Return types are covariant: if `string` is assignable to `string | number`, then `() => string` is assignable to `() => string | number`. `A` is assignable to `B`."
  },
  {
    id: "generics-077",
    module: "generics",
    difficulty: 3,
    question: "What concept does this demonstrate?",
    code: "type Contravariant<T> = (arg: T) => void;\ntype A = Contravariant<string | number>;\ntype B = Contravariant<string>;\n// Is A assignable to B?",
    options: [
      "No — parameter types are covariant",
      "Yes — parameter types are contravariant: a function accepting `string | number` can handle any `string`",
      "No — only method parameters are contravariant, not arrow functions under `strictFunctionTypes`",
      "Yes — but parameter variance is disabled by default"
    ],
    correct: 1,
    explanation: "Under `strictFunctionTypes`, parameter types are contravariant. A function that accepts `string | number` is more general than one accepting `string`, so `A` is assignable to `B`."
  },
  {
    id: "generics-078",
    module: "generics",
    difficulty: 3,
    question: "What is `UnionToIntersection<A | B>` for this type?",
    code: "type UnionToIntersection<U> =\n  (U extends any ? (x: U) => void : never) extends\n  (x: infer I) => void ? I : never;",
    options: [
      "A | B",
      "A & B",
      "never",
      "unknown"
    ],
    correct: 1,
    explanation: "The trick places `U` in a contravariant position (function parameter). Distributing over `A | B` creates `((x: A) => void) | ((x: B) => void)`. `infer I` in that position collects the intersection, yielding `A & B`."
  },
  {
    id: "generics-079",
    module: "generics",
    difficulty: 3,
    question: "What is the result of `Exclude<string | number | boolean, string | number>`?",
    options: [
      "string | number",
      "never",
      "boolean",
      "string | number | boolean"
    ],
    correct: 2,
    explanation: "`Exclude<T, U>` removes from `T` all members assignable to `U`. `string` and `number` are excluded from `string | number | boolean`, leaving `boolean`."
  },
  {
    id: "generics-080",
    module: "generics",
    difficulty: 3,
    question: "Why does this produce a compile error?",
    code: "type Foo<T extends string = string, U> = [T, U];",
    options: [
      "Generic defaults are not allowed on type aliases",
      "A type parameter with a default cannot be followed by one without a default",
      "You cannot use `extends` and `=` together on the same parameter",
      "This code compiles without error"
    ],
    correct: 1,
    explanation: "TypeScript requires that type parameters with defaults come after those without defaults — just like default function arguments. Placing a defaulted `T` before a non-defaulted `U` is an error."
  },
  {
    id: "generics-081",
    module: "generics",
    difficulty: 3,
    question: "What does `NoInfer<T>` do (TypeScript 5.4+)?",
    code: "function createSignal<T>(initial: T, transform: (val: NoInfer<T>) => T): T {\n  return transform(initial);\n}",
    options: [
      "Prevents `T` from ever being inferred from the `transform` parameter",
      "Makes `T` default to `never` if not provided",
      "Removes `T` from the function signature entirely",
      "`NoInfer` is not a real TypeScript utility type"
    ],
    correct: 0,
    explanation: "`NoInfer<T>` (added in TS 5.4) tells the compiler not to use that position when inferring `T`. Inference is driven solely by `initial`, preventing the `transform` parameter from widening `T` unexpectedly."
  },
  {
    id: "generics-082",
    module: "generics",
    difficulty: 3,
    question: "What is the type of `result` below?",
    code: "type Paths<T, P extends string = ''> = {\n  [K in keyof T & string]: T[K] extends object\n    ? Paths<T[K], `${P}${K}.`>\n    : `${P}${K}`;\n}[keyof T & string];\ntype R = Paths<{ a: { b: number }; c: string }>;",
    options: [
      "'a' | 'c'",
      "'a.b' | 'c'",
      "'a' | 'a.b' | 'c'",
      "string"
    ],
    correct: 1,
    explanation: "The recursive mapped type builds dot-separated paths for leaves only (non-object values). `a` is an object so it recurses, yielding `'a.b'`; `c` is a string leaf yielding `'c'`. The result is `'a.b' | 'c'`."
  },
  {
    id: "generics-083",
    module: "generics",
    difficulty: 3,
    question: "What does `satisfies` do differently from a type annotation?",
    code: "const palette = {\n  red: [255, 0, 0],\n  green: '#00ff00',\n} satisfies Record<string, string | number[]>;",
    options: [
      "`satisfies` widens the type to `Record<string, string | number[]>`, losing literal inference",
      "`satisfies` checks that the type is compatible but preserves the inferred literal types",
      "`satisfies` is equivalent to `as` — it is an unsafe cast",
      "`satisfies` is only valid for generic type parameters, not object literals"
    ],
    correct: 1,
    explanation: "`satisfies` validates that the value matches the type without widening to it. The inferred type remains the narrow literal type, but TypeScript still enforces the constraint."
  },
  {
    id: "generics-084",
    module: "generics",
    difficulty: 3,
    question: "What is the type of `result` here?",
    code: "function zip<T extends unknown[], U extends unknown[]>(\n  a: [...T],\n  b: [...U]\n): { [K in keyof T]: [T[K], K extends keyof U ? U[K] : never] } {\n  return a.map((v, i) => [v, b[i]]) as any;\n}\nconst result = zip([1, 'x'], [true, 2]);",
    options: [
      "[[number, boolean], [string, number]]",
      "[number, string][]",
      "(number | string | boolean | number)[][]",
      "unknown[]"
    ],
    correct: 0,
    explanation: "The mapped type iterates over `keyof T` (indices of the first tuple). For index `0`: `[T[0], U[0]]` = `[number, boolean]`; index `1`: `[T[1], U[1]]` = `[string, number]`. Result: `[[number, boolean], [string, number]]`."
  },
  {
    id: "generics-085",
    module: "generics",
    difficulty: 3,
    question: "What does `as` do inside a mapped type key remapping?",
    code: "type Getters<T> = {\n  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];\n};",
    options: [
      "It casts the key type unsafely",
      "It remaps the key to a new name using a template literal type",
      "It filters out keys by returning `never`",
      "Both B and C are correct"
    ],
    correct: 3,
    explanation: "`as` in a mapped type remaps each key. The new key name is computed via the template literal. If the remapped key is `never`, that property is filtered out. So `as` both renames keys and acts as a filter."
  },
  {
    id: "generics-086",
    module: "generics",
    difficulty: 3,
    question: "What is the result of this mapped type with key filtering?",
    code: "type OnlyStringValues<T> = {\n  [K in keyof T as T[K] extends string ? K : never]: T[K];\n};\ntype R = OnlyStringValues<{ a: string; b: number; c: string }>;",
    options: [
      "{ a: string; b: number; c: string }",
      "{ a: string; c: string }",
      "{ b: number }",
      "never"
    ],
    correct: 1,
    explanation: "When `T[K] extends string` is false (for `b: number`), the key remaps to `never` and is filtered out. Only `a` and `c` pass the filter, giving `{ a: string; c: string }`."
  },
  {
    id: "generics-087",
    module: "generics",
    difficulty: 3,
    question: "What does this type-level add produce?",
    code: "type BuildTuple<N extends number, T extends unknown[] = []> =\n  T['length'] extends N ? T : BuildTuple<N, [...T, unknown]>;\ntype Add<A extends number, B extends number> =\n  [...BuildTuple<A>, ...BuildTuple<B>]['length'];\ntype Sum = Add<3, 4>;",
    options: [
      "number",
      "7",
      "34",
      "never"
    ],
    correct: 1,
    explanation: "`BuildTuple<N>` creates a tuple of length `N`. Spreading two such tuples and reading `length` adds the numbers at the type level. `Add<3, 4>` yields the literal `7`."
  },
  {
    id: "generics-088",
    module: "generics",
    difficulty: 3,
    question: "What is `TupleToUnion<[string, number, boolean]>`?",
    code: "type TupleToUnion<T extends unknown[]> = T[number];",
    options: [
      "[string, number, boolean]",
      "string | number | boolean",
      "string & number & boolean",
      "never"
    ],
    correct: 1,
    explanation: "Indexing a tuple type with `number` produces the union of all element types. `T[number]` on `[string, number, boolean]` yields `string | number | boolean`."
  },
  {
    id: "generics-089",
    module: "generics",
    difficulty: 3,
    question: "Why does TypeScript report an error here?",
    code: "function test<T>() {\n  const x: T = null;\n}",
    options: [
      "Because `T` might not be nullable; `null` is not assignable to an unconstrained `T`",
      "Because generic functions cannot contain variable declarations",
      "Because `null` requires the `strictNullChecks` option to be disabled",
      "No error — `null` is assignable to any type"
    ],
    correct: 0,
    explanation: "With `strictNullChecks` enabled, `null` is not assignable to an arbitrary `T` because `T` might be `string`, `number`, etc. The caller controls `T`, and they may not want it to accept `null`."
  },
  {
    id: "generics-090",
    module: "generics",
    difficulty: 3,
    question: "What does `infer` produce in this function return inference?",
    code: "type AsyncReturnType<T extends (...args: any[]) => Promise<any>> =\n  T extends (...args: any[]) => Promise<infer R> ? R : never;",
    options: [
      "The promise itself",
      "The resolved value type of the returned promise",
      "The argument types of the function",
      "The function type itself"
    ],
    correct: 1,
    explanation: "`infer R` inside `Promise<infer R>` captures the type argument of the `Promise`, giving you the resolved value type — not the `Promise` wrapper itself."
  },
  {
    id: "generics-091",
    module: "generics",
    difficulty: 3,
    question: "What happens when you have a circular generic constraint?",
    code: "type Circular<T extends Circular<T>> = { value: T };",
    options: [
      "TypeScript resolves it lazily and it works correctly",
      "TypeScript reports a circular type alias error",
      "The type resolves to `unknown`",
      "TypeScript widens it to `any`"
    ],
    correct: 1,
    explanation: "Circular generic constraints create a circular reference that TypeScript cannot resolve. This produces an error: 'Type alias circularly references itself.'"
  },
  {
    id: "generics-092",
    module: "generics",
    difficulty: 3,
    question: "What is the result of `FlattenDeep<[[1, [2]], [3]]>`?",
    code: "type FlattenDeep<T> = T extends Array<infer U>\n  ? FlattenDeep<U>\n  : T;",
    options: [
      "[[1, [2]], [3]]",
      "[1, 2, 3]",
      "1 | 2 | 3",
      "never"
    ],
    correct: 2,
    explanation: "`FlattenDeep` recursively unwraps arrays. When `T` is not an array it returns `T`. Since the type distributes over the union of elements, the final result is the union `1 | 2 | 3`."
  },
  {
    id: "generics-093",
    module: "generics",
    difficulty: 3,
    question: "What does `template literal type inference` allow you to extract?",
    code: "type ExtractRoute<S extends string> =\n  S extends `/users/${infer Id}` ? Id : never;\ntype R = ExtractRoute<'/users/42'>;",
    options: [
      "never",
      "'/users/42'",
      "'42'",
      "string"
    ],
    correct: 2,
    explanation: "Template literal types support `infer` in pattern matching. `/users/${infer Id}` matches `/users/42` and binds `Id` to `'42'`."
  },
  {
    id: "generics-094",
    module: "generics",
    difficulty: 3,
    question: "What is the type of `fn` after this declaration with an overloaded generic signature?",
    code: "function fn(x: string): string;\nfunction fn(x: number): number;\nfunction fn(x: any): any { return x; }\ntype T = typeof fn;",
    options: [
      "(x: any) => any",
      "((x: string) => string) & ((x: number) => number)",
      "(x: string | number) => string | number",
      "overloaded functions cannot be typed with `typeof`"
    ],
    correct: 1,
    explanation: "`typeof fn` captures all the overload signatures as an intersection of function types. The implementation signature is not included in the type."
  },
  {
    id: "generics-095",
    module: "generics",
    difficulty: 3,
    question: "What does `Permutation<'A' | 'B' | 'C'>` ultimately produce?",
    code: "type Permutation<T, K = T> =\n  [T] extends [never]\n    ? []\n    : K extends T\n      ? [K, ...Permutation<Exclude<T, K>>]\n      : never;",
    options: [
      "'A' | 'B' | 'C'",
      "['A', 'B', 'C']",
      "All 6 tuple permutations as a union",
      "never"
    ],
    correct: 2,
    explanation: "The recursive type distributes over each member `K`, prepends it, and recurses on the remaining members. For a 3-member union it generates all 6 permutations as a union of tuples."
  },
  {
    id: "generics-096",
    module: "generics",
    difficulty: 3,
    question: "What does `infer` inside multiple positions do when they conflict?",
    code: "type Bar<T> = T extends { a: infer U; b: infer U } ? U : never;\ntype R = Bar<{ a: string; b: number }>;",
    options: [
      "Causes a compile error — `infer U` cannot appear twice",
      "Returns `string & number`",
      "Returns `string | number`",
      "Returns `never`"
    ],
    correct: 2,
    explanation: "When `infer U` appears multiple times in covariant positions (object property values), TypeScript infers a union of all matched types. So `U` becomes `string | number`."
  },
  {
    id: "generics-097",
    module: "generics",
    difficulty: 3,
    question: "What does `infer` in contravariant positions produce when it appears twice?",
    code: "type Foo<T> = T extends { a: (x: infer U) => void; b: (x: infer U) => void } ? U : never;\ntype R = Foo<{ a: (x: string) => void; b: (x: number) => void }>;",
    options: [
      "string | number",
      "string & number",
      "never",
      "unknown"
    ],
    correct: 1,
    explanation: "When `infer U` appears in contravariant positions (function parameters), TypeScript infers the intersection. Here `U` becomes `string & number`, which equals `never` since no value can be both."
  },
  {
    id: "generics-098",
    module: "generics",
    difficulty: 3,
    question: "What is the primary difference between `interface Foo<T>` and `type Foo<T> = ...`?",
    options: [
      "Generic interfaces can be extended and merged; generic type aliases cannot be merged",
      "Generic type aliases support conditional types; generic interfaces do not",
      "Generic interfaces cannot use `extends` as a constraint",
      "Both A and B are correct"
    ],
    correct: 3,
    explanation: "Generic interfaces support declaration merging (multiple `interface Foo<T>` declarations are merged), while type aliases do not. Additionally, type aliases can express conditional types and more complex types that interfaces cannot."
  },
  {
    id: "generics-099",
    module: "generics",
    difficulty: 3,
    question: "What is `StringToUnion<'abc'>`?",
    code: "type StringToUnion<S extends string> =\n  S extends `${infer H}${infer T}`\n    ? H | StringToUnion<T>\n    : never;",
    options: [
      "'abc'",
      "'a' | 'b' | 'c'",
      "string",
      "never"
    ],
    correct: 1,
    explanation: "The recursive type splits off one character at a time using template literal inference. `'abc'` yields `'a' | StringToUnion<'bc'>` → `'a' | 'b' | StringToUnion<'c'>` → `'a' | 'b' | 'c' | never` = `'a' | 'b' | 'c'`."
  },
  {
    id: "generics-100",
    module: "generics",
    difficulty: 3,
    question: "What does this higher-kinded type emulation produce?",
    code: "interface HKT<F, A> { readonly _F: F; readonly _A: A; }\ntype Apply<F extends HKT<any, any>, A> =\n  F extends HKT<infer Kind, any>\n    ? Kind extends 'array' ? A[]\n    : Kind extends 'promise' ? Promise<A>\n    : never\n    : never;\ntype R = Apply<HKT<'array', unknown>, string>;",
    options: [
      "string",
      "string[]",
      "Promise<string>",
      "never"
    ],
    correct: 1,
    explanation: "`Apply` extracts the `Kind` from `F` using `infer`. `Kind` is `'array'`, so the result is `A[]` = `string[]`. This pattern emulates higher-kinded types in TypeScript."
  },
];
