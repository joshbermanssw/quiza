import { Question } from "@/types";

export const genericsQuestions2: Question[] = [
  // ─── Difficulty 1 ───────────────────────────────────────────────────────────

  {
    id: "generics-101",
    module: "generics",
    difficulty: 1,
    question: "What type does TypeScript infer for `T` in the following callback usage?",
    code: "function transform<T>(arr: T[], fn: (item: T) => T): T[] {\n  return arr.map(fn);\n}\nconst result = transform([1, 2, 3], x => x * 2);",
    options: [
      "unknown",
      "number",
      "any",
      "never"
    ],
    correct: 1,
    explanation: "TypeScript infers `T` as `number` from the array literal `[1, 2, 3]`. The callback parameter `x` is then automatically typed as `number`, and the return type of `transform` is `number[]`."
  },
  {
    id: "generics-102",
    module: "generics",
    difficulty: 1,
    question: "What is a generic parameter default, and what does it allow?",
    code: "interface Box<T = string> {\n  value: T;\n}\nconst b: Box = { value: 'hello' };\nconst n: Box<number> = { value: 42 };",
    options: [
      "It makes `T` optional at the call site; if omitted, the default type is used",
      "It sets a runtime default value for `T`",
      "It restricts `T` to only be `string`",
      "It causes a compile error because generics cannot have defaults"
    ],
    correct: 0,
    explanation: "A generic parameter default (`T = string`) means the type argument can be omitted, in which case `string` is used. `Box` without a type argument is valid and treated as `Box<string>`."
  },
  {
    id: "generics-103",
    module: "generics",
    difficulty: 1,
    question: "What constraint does `extends keyof T` place on a type parameter?",
    code: "function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}",
    options: [
      "`K` must be a subtype of `T`",
      "`K` must be one of the property names that exist on `T`",
      "`K` must be a string literal",
      "`T` must extend `K`"
    ],
    correct: 1,
    explanation: "`K extends keyof T` constrains `K` to be any key that exists on `T`. This ensures type-safe property access — `obj[key]` returns `T[K]`, not `any`."
  },
  {
    id: "generics-104",
    module: "generics",
    difficulty: 1,
    question: "What does `typeof` do when used as a generic constraint?",
    code: "function clone<T extends typeof source>(input: T): T {\n  return { ...input } as T;\n}\nconst source = { x: 0, y: 0 };",
    options: [
      "It constrains `T` to be the JavaScript runtime type string of `source`",
      "It constrains `T` to be assignable to the TypeScript type of `source`",
      "It prevents `T` from being used with objects",
      "`typeof` cannot be used as a generic constraint"
    ],
    correct: 1,
    explanation: "`typeof source` evaluates to the TypeScript type `{ x: number; y: number }`. Using it as a constraint means `T` must be a subtype of that shape, giving you typed access to those properties."
  },
  {
    id: "generics-105",
    module: "generics",
    difficulty: 1,
    question: "What is a generic mapped type?",
    code: "type Readonly2<T> = {\n  readonly [K in keyof T]: T[K];\n};",
    options: [
      "A type that maps one array to another at runtime",
      "A type that creates a new object type by iterating over the keys of `T`",
      "A function that transforms values of type `T`",
      "A type alias that only works with `Record<string, unknown>`"
    ],
    correct: 1,
    explanation: "A mapped type uses `[K in keyof T]` to iterate over every key of `T` and produce a new object type. Here `Readonly2<T>` adds `readonly` to every property of `T`."
  },
  {
    id: "generics-106",
    module: "generics",
    difficulty: 1,
    question: "What does a conditional type `T extends U ? X : Y` evaluate to when `T` is `never`?",
    code: "type Check<T> = T extends string ? 'yes' : 'no';\ntype Result = Check<never>;",
    options: [
      "'no'",
      "'yes'",
      "never",
      "string | 'no'"
    ],
    correct: 2,
    explanation: "`never` is the empty union. When a conditional type is distributed over `never`, the result is also `never` — because there are no members to distribute over, producing an empty union."
  },
  {
    id: "generics-107",
    module: "generics",
    difficulty: 1,
    question: "What is the purpose of wrapping a type in brackets to prevent distribution in conditional types?",
    code: "type IsString<T> = T extends string ? true : false;\ntype NoDistrib<T> = [T] extends [string] ? true : false;\n\ntype A = IsString<string | number>;\ntype B = NoDistrib<string | number>;",
    options: [
      "A is `boolean`, B is `false`",
      "A is `true | false`, B is `false`",
      "A is `false`, B is `true`",
      "Both A and B are `boolean`"
    ],
    correct: 1,
    explanation: "`IsString<string | number>` distributes: `IsString<string> | IsString<number>` = `true | false` = `boolean`. `NoDistrib` wraps both sides in tuples, preventing distribution — `[string | number] extends [string]` is `false`."
  },
  {
    id: "generics-108",
    module: "generics",
    difficulty: 1,
    question: "In a generic function, when does TypeScript use contextual typing to infer a callback parameter's type?",
    code: "declare function each<T>(arr: T[], cb: (item: T) => void): void;\neach(['a', 'b'], item => console.log(item.toUpperCase()));",
    options: [
      "Never — you must always annotate callback parameters explicitly",
      "When the array type is inferred first, allowing `T` to be resolved before the callback is typed",
      "Only when `T` is explicitly provided as a type argument",
      "Only when the callback uses arrow function syntax"
    ],
    correct: 1,
    explanation: "TypeScript infers `T = string` from the first argument `['a', 'b']`, then contextually types the callback parameter `item` as `string`. This is why `item.toUpperCase()` type-checks without annotation."
  },
  {
    id: "generics-109",
    module: "generics",
    difficulty: 1,
    question: "What does the `infer` keyword do inside a conditional type?",
    code: "type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;",
    options: [
      "It casts the matched type to `any`",
      "It declares a type variable `R` that is bound to the matched portion of the type",
      "It restricts the type to only function return types",
      "It is syntactic sugar for `extends unknown`"
    ],
    correct: 1,
    explanation: "`infer R` introduces a new type variable `R` within the `true` branch of the conditional. TypeScript binds `R` to whatever type matches that position — here, the return type of `T`."
  },
  {
    id: "generics-110",
    module: "generics",
    difficulty: 1,
    question: "What will TypeScript infer as the type of `result`?",
    code: "function first<T>(arr: [T, ...unknown[]]): T {\n  return arr[0];\n}\nconst result = first([42, 'hello', true]);",
    options: [
      "unknown",
      "number | string | boolean",
      "number",
      "42"
    ],
    correct: 2,
    explanation: "The tuple type `[T, ...unknown[]]` constrains `T` to the type of the first element. TypeScript widens `42` to `number` for the generic inference (no `as const`), so `result: number`."
  },
  {
    id: "generics-111",
    module: "generics",
    difficulty: 1,
    question: "Which statement about generic interfaces vs. generic type aliases is correct?",
    code: "interface Stack<T> {\n  push(item: T): void;\n  pop(): T | undefined;\n}\ntype Queue<T> = {\n  enqueue(item: T): void;\n  dequeue(): T | undefined;\n};",
    options: [
      "Generic interfaces can be extended; generic type aliases cannot be extended at all",
      "Both can be generic, but only interfaces support declaration merging",
      "Type aliases support conditional types; interfaces do not",
      "Interfaces cannot be used as generic constraints; type aliases can"
    ],
    correct: 1,
    explanation: "Both interfaces and type aliases support generics. The key difference is that interfaces support declaration merging (adding properties across multiple declarations), while type aliases do not."
  },
  {
    id: "generics-112",
    module: "generics",
    difficulty: 1,
    question: "What is the result of calling `pair` with two different types?",
    code: "function pair<A, B>(a: A, b: B): [A, B] {\n  return [a, b];\n}\nconst p = pair('hello', 42);",
    options: [
      "[string | number, string | number]",
      "[string, number]",
      "[unknown, unknown]",
      "string[]"
    ],
    correct: 1,
    explanation: "`pair` uses two independent type parameters `A` and `B`. TypeScript infers `A = string` and `B = number` separately from the arguments, so the return type is the tuple `[string, number]`."
  },
  {
    id: "generics-113",
    module: "generics",
    difficulty: 1,
    question: "What does `Record<K, V>` expand to as a mapped type?",
    code: "type Record<K extends keyof any, T> = {\n  [P in K]: T;\n};",
    options: [
      "A type where every key is `K` and every value is `T`",
      "A type where keys are strings and values are `V`",
      "A readonly dictionary",
      "An array of `[K, V]` tuples"
    ],
    correct: 0,
    explanation: "`Record<K, V>` is a mapped type that maps each member of `K` to the value type `V`. It creates an object type with exactly those keys, each holding a value of type `V`."
  },
  {
    id: "generics-114",
    module: "generics",
    difficulty: 1,
    question: "What happens when you use a generic class and don't provide a type argument?",
    code: "class Container<T> {\n  constructor(private value: T) {}\n  get(): T { return this.value; }\n}\nconst c = new Container('world');",
    options: [
      "TypeScript errors because the type argument is required",
      "TypeScript infers `T` from the constructor argument",
      "`T` defaults to `unknown`",
      "`T` defaults to `any`"
    ],
    correct: 1,
    explanation: "TypeScript can infer generic type arguments from constructor parameters. Here `T` is inferred as `string` from `'world'`, so `c.get()` returns `string`."
  },
  {
    id: "generics-115",
    module: "generics",
    difficulty: 1,
    question: "What does the `-readonly` modifier do in a mapped type?",
    code: "type Mutable<T> = {\n  -readonly [K in keyof T]: T[K];\n};",
    options: [
      "Adds `readonly` to every property",
      "Removes `readonly` from every property",
      "Makes every property optional",
      "Removes optional markers from every property"
    ],
    correct: 1,
    explanation: "The `-readonly` prefix in a mapped type removes the `readonly` modifier from each property. Similarly, `-?` removes optionality. The `+` prefix (or no prefix) adds the modifier."
  },
  {
    id: "generics-116",
    module: "generics",
    difficulty: 1,
    question: "What will TypeScript infer as the element type `T` in this callback scenario?",
    code: "const nums = [10, 20, 30];\nconst doubled = nums.map(n => n * 2);",
    options: [
      "`T` is `unknown` because `map` doesn't know the array type",
      "`T` is `number` because `nums` is typed as `number[]`",
      "`T` is `10 | 20 | 30` because of literal types",
      "`T` is `any` unless you annotate `n`"
    ],
    correct: 1,
    explanation: "`nums` is inferred as `number[]`. The `Array.prototype.map<U>` signature uses the element type of `this` to type the callback parameter, so `n` is `number` and `doubled` is `number[]`."
  },
  {
    id: "generics-117",
    module: "generics",
    difficulty: 1,
    question: "Which is true about a generic constraint `T extends object`?",
    code: "function keys<T extends object>(obj: T): (keyof T)[] {\n  return Object.keys(obj) as (keyof T)[];\n}",
    options: [
      "`T` can be any value, including primitives",
      "`T` must be a non-primitive type (object, array, function, etc.)",
      "`T` must be a plain object literal with no methods",
      "`T` must have at least one property"
    ],
    correct: 1,
    explanation: "`T extends object` excludes primitive types (`string`, `number`, `boolean`, `symbol`, `bigint`, `null`, `undefined`). It accepts objects, arrays, functions, and class instances."
  },
  {
    id: "generics-118",
    module: "generics",
    difficulty: 1,
    question: "What is the type of `head` after this call?",
    code: "function head<T>(arr: readonly T[]): T | undefined {\n  return arr[0];\n}\nconst head = head([true, false, true]);",
    options: [
      "boolean | undefined",
      "true | undefined",
      "boolean",
      "undefined"
    ],
    correct: 0,
    explanation: "Without `as const`, `[true, false, true]` is typed as `boolean[]`, so `T` is inferred as `boolean`. The return type is `boolean | undefined`, covering the empty-array case."
  },
  {
    id: "generics-119",
    module: "generics",
    difficulty: 1,
    question: "What is generic type argument inference from return-type context?",
    code: "function create<T>(): T {\n  return null!;\n}\nconst s: string = create();",
    options: [
      "TypeScript infers `T = string` from the expected type of the variable being assigned to",
      "TypeScript always infers `T = unknown` when no argument is provided",
      "This causes a compile error because no argument is passed",
      "TypeScript infers `T = null`"
    ],
    correct: 0,
    explanation: "TypeScript can infer generic type arguments from the contextual type of the assignment target. Because `s: string`, TypeScript infers `T = string` for the `create()` call."
  },
  {
    id: "generics-120",
    module: "generics",
    difficulty: 1,
    question: "What is the key difference between `Array<T>` and `T[]`?",
    code: "const a: Array<string> = ['x'];\nconst b: string[] = ['x'];",
    options: [
      "`Array<T>` is mutable; `T[]` is readonly",
      "They are completely equivalent — both represent an array of `T`",
      "`Array<T>` allows `null` elements; `T[]` does not",
      "`T[]` is shorthand for a tuple; `Array<T>` is a dynamic array"
    ],
    correct: 1,
    explanation: "`Array<T>` and `T[]` are 100% interchangeable in TypeScript. They both represent the same generic `Array` interface. Neither is readonly by default."
  },
  {
    id: "generics-121",
    module: "generics",
    difficulty: 1,
    question: "What does a generic default allow that a constraint does not?",
    code: "// Constraint only\ninterface A<T extends string> {}\n// Default\ninterface B<T extends string = 'hello'> {}",
    options: [
      "A default allows `T` to be omitted at the use site; a constraint alone requires `T` to be supplied",
      "A default widens the constraint to `any`",
      "A default removes the constraint entirely",
      "There is no difference between a default and a constraint"
    ],
    correct: 0,
    explanation: "A constraint (`extends string`) narrows what values `T` may be, but still requires `T` to be provided. A default (`= 'hello'`) additionally makes `T` optional — if omitted, `'hello'` is used."
  },
  {
    id: "generics-122",
    module: "generics",
    difficulty: 1,
    question: "How does TypeScript handle excess property checking with generics?",
    code: "function log<T extends { message: string }>(obj: T): void {\n  console.log(obj.message);\n}\nlog({ message: 'hi', extra: true });",
    options: [
      "This causes a compile error due to excess property checking",
      "This compiles fine — excess properties are allowed when passing to a generic constrained parameter",
      "TypeScript strips the `extra` property at runtime",
      "TypeScript widens `T` to `any` to accommodate the extra property"
    ],
    correct: 1,
    explanation: "Excess property checking only applies to direct assignments to a specific type. When passing an object literal to a generic constrained parameter, the excess property `extra` is allowed because `T` captures the full shape."
  },
  {
    id: "generics-123",
    module: "generics",
    difficulty: 1,
    question: "What type is `val` inside the function body?",
    code: "function process<T extends string | number>(val: T): void {\n  // what is typeof val here?\n}",
    options: [
      "`string | number`",
      "`T`",
      "`string`",
      "`unknown`"
    ],
    correct: 1,
    explanation: "Inside the function body, `val` has the generic type `T` (which extends `string | number`). TypeScript preserves the generic — it does not collapse `T` to `string | number` unless a type guard narrows it."
  },
  {
    id: "generics-124",
    module: "generics",
    difficulty: 1,
    question: "What does `NonNullable<T>` do?",
    code: "type NonNullable<T> = T extends null | undefined ? never : T;",
    options: [
      "It removes `null` and `undefined` from the union `T`",
      "It adds `null` and `undefined` to `T`",
      "It makes all properties of `T` non-nullable",
      "It asserts at runtime that `T` is not null"
    ],
    correct: 0,
    explanation: "`NonNullable<T>` is a distributive conditional type. For each member of the union `T`, if it is `null` or `undefined` it becomes `never` (removed); otherwise it passes through unchanged."
  },
  {
    id: "generics-125",
    module: "generics",
    difficulty: 1,
    question: "What is the inferred return type of `merge`?",
    code: "function merge<A, B>(a: A, b: B): A & B {\n  return { ...a, ...b } as A & B;\n}\nconst result = merge({ x: 1 }, { y: 2 });",
    options: [
      "{ x: number } | { y: number }",
      "{ x: number } & { y: number }",
      "{ x: number, y: number }",
      "object"
    ],
    correct: 1,
    explanation: "The return type is the intersection `A & B`. TypeScript does not automatically simplify `{ x: number } & { y: number }` to a flat object type — the inferred type is literally the intersection."
  },
  {
    id: "generics-126",
    module: "generics",
    difficulty: 1,
    question: "What is the purpose of the generic `Promise<T>` type?",
    code: "async function fetchUser(id: number): Promise<{ name: string }> {\n  const data = await fetch(`/users/${id}`);\n  return data.json();\n}",
    options: [
      "`T` describes the type of the rejection value",
      "`T` describes the resolved value type of the promise",
      "`T` must always be `void` for async functions",
      "`T` is only used if the promise resolves synchronously"
    ],
    correct: 1,
    explanation: "`Promise<T>` parameterizes the type of the resolved value. `Promise<{ name: string }>` means `await fetchUser(1)` has type `{ name: string }`, giving callers type-safe access to the result."
  },
  {
    id: "generics-127",
    module: "generics",
    difficulty: 1,
    question: "What does `keyof any` evaluate to?",
    code: "type K = keyof any;",
    options: [
      "string",
      "string | number | symbol",
      "never",
      "unknown"
    ],
    correct: 1,
    explanation: "`keyof any` is `string | number | symbol` — the union of all valid property key types in JavaScript. This is used as the upper bound for key constraints like in `Record<K extends keyof any, V>`."
  },
  {
    id: "generics-128",
    module: "generics",
    difficulty: 1,
    question: "What will `flatten` return for a nested array?",
    code: "function flatten<T>(arr: T[][]): T[] {\n  return arr.flat();\n}\nconst result = flatten([[1, 2], [3, 4]]);",
    options: [
      "number[][]",
      "number[]",
      "unknown[]",
      "(number[])[]"
    ],
    correct: 1,
    explanation: "`flatten<T>` takes a `T[][]` and returns `T[]`. TypeScript infers `T = number` from `[[1, 2], [3, 4]]` (typed as `number[][]`), so `result` is `number[]`."
  },
  {
    id: "generics-129",
    module: "generics",
    difficulty: 1,
    question: "Which keyword allows a generic interface to be implemented by a class?",
    code: "interface Printable<T> {\n  print(value: T): void;\n}\nclass Logger implements Printable<string> {\n  print(value: string) {\n    console.log(value);\n  }\n}",
    options: [
      "extends",
      "implements",
      "satisfies",
      "as"
    ],
    correct: 1,
    explanation: "`implements` is used for classes to satisfy an interface contract. When implementing a generic interface, you provide concrete type arguments. `extends` is for class inheritance or type constraints."
  },
  {
    id: "generics-130",
    module: "generics",
    difficulty: 1,
    question: "When inferring `T` from multiple positions, what does TypeScript do if they conflict?",
    code: "function echo<T>(a: T, b: T): T {\n  return a;\n}\nconst r = echo(1, 'hello');",
    options: [
      "TypeScript picks the first argument's type",
      "TypeScript errors because `number` and `string` cannot both satisfy `T`",
      "TypeScript widens `T` to `number | string`",
      "TypeScript defaults `T` to `unknown`"
    ],
    correct: 1,
    explanation: "TypeScript tries to find a single type that satisfies all inference sites. `number` and `string` are not assignable to each other, so inference fails with an error: 'Argument of type string is not assignable to parameter of type number'."
  },
  {
    id: "generics-131",
    module: "generics",
    difficulty: 1,
    question: "What does `Partial<T>` do to all properties of `T`?",
    code: "type Partial<T> = { [K in keyof T]?: T[K]; };",
    options: [
      "Makes all properties required",
      "Makes all properties optional by adding `?`",
      "Makes all properties readonly",
      "Removes all properties"
    ],
    correct: 1,
    explanation: "`Partial<T>` is a mapped type that adds `?` to every key of `T`, making all properties optional. It is the opposite of `Required<T>`."
  },
  {
    id: "generics-132",
    module: "generics",
    difficulty: 1,
    question: "What is the type of `val` after the `typeof` narrowing below?",
    code: "function display<T extends string | number>(val: T): string {\n  if (typeof val === 'string') {\n    return val.toUpperCase();\n  }\n  return val.toFixed(2);\n}",
    options: [
      "Inside the if: `T`; in the else: `T`",
      "Inside the if: `T & string`; in the else: `T & number`",
      "Inside the if: `string`; in the else: `number`",
      "Inside the if: `string | T`; in the else: `number | T`"
    ],
    correct: 1,
    explanation: "TypeScript intersects the generic `T` with the narrowed type. Inside `typeof val === 'string'`, the type is `T & string`. In the else branch it is `T & number`. This preserves the generic while allowing method access."
  },
  {
    id: "generics-133",
    module: "generics",
    difficulty: 1,
    question: "What is the correct way to make a generic type parameter optional with a default?",
    code: "// Which of these is valid TypeScript?",
    options: [
      "function f<T = string>(x?: T): T | undefined {}",
      "function f<T := string>(x?: T): T | undefined {}",
      "function f<T default string>(x?: T): T | undefined {}",
      "function f<T | string>(x?: T): T | undefined {}"
    ],
    correct: 0,
    explanation: "Generic parameter defaults use the `=` syntax: `<T = string>`. The other syntactic forms (`:=`, `default`, `|`) are not valid TypeScript syntax for generic defaults."
  },

  // ─── Difficulty 2 ───────────────────────────────────────────────────────────

  {
    id: "generics-134",
    module: "generics",
    difficulty: 2,
    question: "What pattern does this code demonstrate, and what does it prevent?",
    code: "class Builder<T extends object = {}> {\n  private data: T;\n  constructor(data: T = {} as T) { this.data = data; }\n  set<K extends string, V>(\n    key: K,\n    value: V\n  ): Builder<T & Record<K, V>> {\n    return new Builder({ ...this.data, [key]: value } as T & Record<K, V>);\n  }\n  build(): T { return this.data; }\n}",
    options: [
      "It demonstrates the singleton pattern; prevents multiple instances",
      "It demonstrates the builder pattern with type accumulation; each `set` call widens `T` to include the new key",
      "It demonstrates the decorator pattern; prevents property overwrites",
      "It demonstrates the observer pattern; prevents memory leaks"
    ],
    correct: 1,
    explanation: "This is the generic builder pattern. Each `set` call returns a new `Builder<T & Record<K, V>>`, accumulating properties into the type parameter `T`. The final `build()` returns the fully typed accumulated object."
  },
  {
    id: "generics-135",
    module: "generics",
    difficulty: 2,
    question: "What is F-bounded polymorphism, and what problem does it solve?",
    code: "interface Comparable<T extends Comparable<T>> {\n  compareTo(other: T): number;\n}\nclass Temperature implements Comparable<Temperature> {\n  constructor(private val: number) {}\n  compareTo(other: Temperature): number {\n    return this.val - other.val;\n  }\n}",
    options: [
      "It uses recursive generic constraints so that a method's parameter type is the implementing class itself, preventing cross-type comparisons",
      "It prevents generic classes from being subclassed",
      "It bounds generic parameters to only primitive types",
      "It ensures all methods return `this` for chaining"
    ],
    correct: 0,
    explanation: "F-bounded polymorphism (self-referential generics) uses `T extends Comparable<T>` so that `compareTo` accepts exactly the same concrete class, not just any `Comparable`. This prevents calling `temperature.compareTo(weight)`."
  },
  {
    id: "generics-136",
    module: "generics",
    difficulty: 2,
    question: "What does `Extract<T, U>` return?",
    code: "type Extract<T, U> = T extends U ? T : never;\ntype Strings = Extract<string | number | boolean, string | boolean>;",
    options: [
      "string | number | boolean",
      "string | boolean",
      "number",
      "never"
    ],
    correct: 1,
    explanation: "`Extract<T, U>` distributes over `T` and keeps only the members assignable to `U`. `string` extends `string | boolean` ✓, `number` does not ✗, `boolean` extends `string | boolean` ✓. Result: `string | boolean`."
  },
  {
    id: "generics-137",
    module: "generics",
    difficulty: 2,
    question: "What is the inferred type of `result` from this pipeline?",
    code: "type Pipe<A, B, C> = (fn1: (a: A) => B, fn2: (b: B) => C) => (a: A) => C;\n\nconst pipe: Pipe<string, number, boolean> = (f, g) => a => g(f(a));\nconst result = pipe(s => s.length, n => n > 3)('hello');",
    options: [
      "number",
      "string",
      "boolean",
      "(a: string) => boolean"
    ],
    correct: 2,
    explanation: "`Pipe<string, number, boolean>` produces a function `(a: string) => boolean`. Calling `pipe(...)` returns that function, and calling it with `'hello'` produces the final `C = boolean`."
  },
  {
    id: "generics-138",
    module: "generics",
    difficulty: 2,
    question: "What is the output type of `DeepReadonly<T>` for nested objects?",
    code: "type DeepReadonly<T> = {\n  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];\n};",
    options: [
      "Only the top-level properties become `readonly`; nested objects are unaffected",
      "All properties at every level of nesting become `readonly`",
      "The type errors because recursive mapped types are not allowed",
      "Nested objects become `readonly` but their properties remain mutable"
    ],
    correct: 1,
    explanation: "`DeepReadonly<T>` recursively applies itself to any property whose type extends `object`, making properties readonly at all depths. Primitives pass through unchanged."
  },
  {
    id: "generics-139",
    module: "generics",
    difficulty: 2,
    question: "What does `Parameters<T>` extract?",
    code: "type Parameters<T extends (...args: any) => any> =\n  T extends (...args: infer P) => any ? P : never;\n\nfunction greet(name: string, age: number): string { return ''; }\ntype P = Parameters<typeof greet>;",
    options: [
      "[name: string, age: number]",
      "string | number",
      "[string, number]",
      "{ name: string; age: number }"
    ],
    correct: 2,
    explanation: "`Parameters<T>` uses `infer P` to capture the parameter list as a tuple type. For `(name: string, age: number) => string`, `P` is inferred as `[string, number]`. Named tuple labels are not preserved."
  },
  {
    id: "generics-140",
    module: "generics",
    difficulty: 2,
    question: "What is the purpose of a generic event emitter type, and how are event maps used?",
    code: "type EventMap = {\n  click: { x: number; y: number };\n  keydown: { key: string };\n};\ninterface TypedEmitter<Events extends Record<string, unknown>> {\n  on<K extends keyof Events>(event: K, handler: (data: Events[K]) => void): void;\n  emit<K extends keyof Events>(event: K, data: Events[K]): void;\n}",
    options: [
      "The event map constrains which events can be emitted and ensures the handler receives the correct payload type",
      "The event map is only used at runtime to validate event names",
      "The event map makes all event payloads optional",
      "The event map converts event names to string enums"
    ],
    correct: 0,
    explanation: "A typed event emitter uses a generic event map to constrain both event names (via `keyof Events`) and ensure the handler data type matches the payload type for each event (`Events[K]`), catching mismatches at compile time."
  },
  {
    id: "generics-141",
    module: "generics",
    difficulty: 2,
    question: "What problem does generic memoization solve, and what is the type challenge?",
    code: "function memoize<Args extends unknown[], R>(\n  fn: (...args: Args) => R\n): (...args: Args) => R {\n  const cache = new Map<string, R>();\n  return (...args) => {\n    const key = JSON.stringify(args);\n    if (!cache.has(key)) cache.set(key, fn(...args));\n    return cache.get(key)!;\n  };\n}",
    options: [
      "It caches results while preserving the exact signature of the original function; the challenge is capturing the full parameter tuple type as `Args`",
      "It converts synchronous functions to async; the challenge is wrapping the return type in `Promise<R>`",
      "It prevents functions from being called more than once; the challenge is the `void` return type",
      "It serializes function arguments; the challenge is handling symbol keys"
    ],
    correct: 0,
    explanation: "Generic memoization uses rest parameters `...args: Args` (where `Args extends unknown[]`) to capture the full parameter tuple. This preserves the exact call signature so callers get full type safety on both arguments and return value."
  },
  {
    id: "generics-142",
    module: "generics",
    difficulty: 2,
    question: "What does `ConstructorParameters<T>` extract?",
    code: "class Point {\n  constructor(public x: number, public y: number) {}\n}\ntype CP = ConstructorParameters<typeof Point>;",
    options: [
      "[x: number, y: number]",
      "[number, number]",
      "{ x: number; y: number }",
      "number[]"
    ],
    correct: 1,
    explanation: "`ConstructorParameters<T>` uses `infer P` on the construct signature to capture parameters as a tuple. For `Point`, this is `[number, number]`. Named labels are not included in the utility type result."
  },
  {
    id: "generics-143",
    module: "generics",
    difficulty: 2,
    question: "What is the result type of this conditional type with `infer`?",
    code: "type UnpackPromise<T> = T extends Promise<infer U> ? U : T;\ntype A = UnpackPromise<Promise<string>>;\ntype B = UnpackPromise<number>;",
    options: [
      "A = Promise<string>, B = number",
      "A = string, B = number",
      "A = string, B = never",
      "A = unknown, B = number"
    ],
    correct: 1,
    explanation: "`UnpackPromise<Promise<string>>` matches `Promise<infer U>` with `U = string`, returning `string`. `UnpackPromise<number>` does not match `Promise<infer U>`, so the false branch returns `number` unchanged."
  },
  {
    id: "generics-144",
    module: "generics",
    difficulty: 2,
    question: "How does a generic retry wrapper preserve the original function's type?",
    code: "async function withRetry<T>(\n  fn: () => Promise<T>,\n  retries: number\n): Promise<T> {\n  for (let i = 0; i <= retries; i++) {\n    try { return await fn(); }\n    catch (e) { if (i === retries) throw e; }\n  }\n  throw new Error('unreachable');\n}",
    options: [
      "By using `T` to capture the resolved value type of `fn`, so callers know the return type without wrapping in additional generics",
      "By using `any` internally and casting the result at the boundary",
      "By requiring callers to provide an explicit type annotation on the result",
      "By inferring `T` from the `retries` parameter"
    ],
    correct: 0,
    explanation: "`withRetry<T>` captures the resolved type of `fn: () => Promise<T>` and returns `Promise<T>`. Callers get the same type as if they had called `fn()` directly — no type information is lost."
  },
  {
    id: "generics-145",
    module: "generics",
    difficulty: 2,
    question: "What does the `satisfies` operator do differently from a type annotation when used with generic types?",
    code: "const config = {\n  port: 3000,\n  host: 'localhost'\n} satisfies Record<string, string | number>;",
    options: [
      "`satisfies` widens the type to `Record<string, string | number>` just like an annotation",
      "`satisfies` checks the type constraint but preserves the narrow inferred type of `config`",
      "`satisfies` only works with `Record` types",
      "`satisfies` is equivalent to an `as` type assertion"
    ],
    correct: 1,
    explanation: "With a type annotation, `config` would be typed as `Record<string, string | number>`, losing the narrow types. `satisfies` validates the constraint while keeping `config` typed as `{ port: number; host: string }`, preserving narrowness."
  },
  {
    id: "generics-146",
    module: "generics",
    difficulty: 2,
    question: "What is the output of this `Flatten` conditional type?",
    code: "type Flatten<T> = T extends Array<infer Item> ? Item : T;\ntype A = Flatten<string[]>;\ntype B = Flatten<number>;\ntype C = Flatten<(string | boolean)[]>;",
    options: [
      "A = string[], B = number, C = string | boolean",
      "A = string, B = number, C = string | boolean",
      "A = string, B = never, C = string | boolean",
      "A = string, B = number, C = (string | boolean)[]"
    ],
    correct: 1,
    explanation: "`Flatten<string[]>` matches with `Item = string`. `Flatten<number>` doesn't match array, returns `number`. `Flatten<(string | boolean)[]>` matches with `Item = string | boolean`."
  },
  {
    id: "generics-147",
    module: "generics",
    difficulty: 2,
    question: "What does this generic middleware pipeline type enforce?",
    code: "type Middleware<Ctx> = (ctx: Ctx, next: () => void) => void;\ntype Pipeline<Ctx> = {\n  use(middleware: Middleware<Ctx>): Pipeline<Ctx>;\n  run(ctx: Ctx): void;\n};",
    options: [
      "It enforces that every middleware in the pipeline handles the same context shape `Ctx`",
      "It enforces that middleware runs in parallel",
      "It enforces that `Ctx` is always a plain object",
      "It enforces that `next` is called exactly once"
    ],
    correct: 0,
    explanation: "By parameterizing both `Middleware<Ctx>` and `Pipeline<Ctx>` with the same `Ctx`, the type system ensures all middleware in the pipeline receives and passes the same context shape, preventing context type mismatches."
  },
  {
    id: "generics-148",
    module: "generics",
    difficulty: 2,
    question: "What will TypeScript infer as the return type of `pick`?",
    code: "function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {\n  const result = {} as Pick<T, K>;\n  keys.forEach(k => (result[k] = obj[k]));\n  return result;\n}\nconst user = { id: 1, name: 'Alice', age: 30 };\nconst partial = pick(user, ['id', 'name']);",
    options: [
      "{ id: number; name: string; age: number }",
      "{ id: number; name: string }",
      "Partial<{ id: number; name: string; age: number }>",
      "Record<'id' | 'name', number | string>"
    ],
    correct: 1,
    explanation: "`K` is inferred as `'id' | 'name'` from the keys array. `Pick<T, K>` selects only those keys from `T`, so `partial` is typed as `{ id: number; name: string }`. TypeScript infers literal key types from array literals."
  },
  {
    id: "generics-149",
    module: "generics",
    difficulty: 2,
    question: "What is a generic state machine type, and what does the type parameter represent?",
    code: "type State = 'idle' | 'loading' | 'success' | 'error';\ntype Transition<S extends string> = {\n  from: S;\n  to: S;\n  event: string;\n};\ntype Machine<S extends string> = {\n  initial: S;\n  transitions: Transition<S>[];\n  current: S;\n};",
    options: [
      "The type parameter `S` represents the set of valid state names, ensuring `from`, `to`, and `current` are always valid states",
      "The type parameter `S` represents the input event type",
      "The type parameter `S` only constrains the `initial` state",
      "The type parameter `S` enables runtime state validation"
    ],
    correct: 0,
    explanation: "By parameterizing the machine with `S extends string`, all state references (`from`, `to`, `current`, `initial`) must come from the same set of valid states. This prevents referencing undefined states at compile time."
  },
  {
    id: "generics-150",
    module: "generics",
    difficulty: 2,
    question: "What is the purpose of `infer` in the false branch of a conditional type?",
    code: "type AwaitedAll<T> = T extends Promise<infer U>\n  ? U extends Promise<unknown>\n    ? AwaitedAll<U>\n    : U\n  : T;",
    options: [
      "`infer` in the false branch extracts a type that is then discarded",
      "There is no `infer` in the false branch here — `infer` is only in the true branch, binding `U` for recursive use",
      "`infer` in the false branch creates a new type variable unrelated to `U`",
      "This code is invalid because `infer` cannot appear in nested conditionals"
    ],
    correct: 1,
    explanation: "`infer U` appears in the outer condition's true branch, binding the inner promise type. The nested condition then checks if `U` is itself a promise, recursing if so. `infer` is not used in the false branches here."
  },
  {
    id: "generics-151",
    module: "generics",
    difficulty: 2,
    question: "What does `Exclude<T, U>` return, and how does it differ from `Omit`?",
    code: "type Exclude<T, U> = T extends U ? never : T;\ntype A = Exclude<'a' | 'b' | 'c', 'a'>;\ntype B = Omit<{ a: 1; b: 2; c: 3 }, 'a'>;",
    options: [
      "`Exclude` works on union members (types); `Omit` works on object keys (properties). A = 'b' | 'c', B = { b: 2; c: 3 }",
      "`Exclude` and `Omit` are identical; A = 'b' | 'c', B = 'b' | 'c'",
      "`Exclude` works on object properties; `Omit` works on union types",
      "A = 'a' | 'b' | 'c', B = { a: 1 }"
    ],
    correct: 0,
    explanation: "`Exclude<T, U>` distributes over a union and removes members assignable to `U`. `Omit<T, K>` creates a new object type excluding keys `K`. They operate on different levels: union members vs. object properties."
  },
  {
    id: "generics-152",
    module: "generics",
    difficulty: 2,
    question: "What does TypeScript infer when a generic function receives an `as const` object?",
    code: "function literal<T>(val: T): T { return val; }\nconst a = literal({ x: 1, y: 2 });\nconst b = literal({ x: 1, y: 2 } as const);",
    options: [
      "Both `a` and `b` are typed as `{ x: number; y: number }`",
      "`a` is `{ x: number; y: number }`, `b` is `{ readonly x: 1; readonly y: 2 }`",
      "`a` is `{ x: 1; y: 2 }`, `b` is `{ readonly x: 1; readonly y: 2 }`",
      "`a` is `object`, `b` is `{ x: 1; y: 2 }`"
    ],
    correct: 1,
    explanation: "Without `as const`, TypeScript widens numeric literals to `number` in object literals. With `as const`, properties become `readonly` and values stay as literal types. So `a` gets widened types, `b` gets narrow readonly literal types."
  },
  {
    id: "generics-153",
    module: "generics",
    difficulty: 2,
    question: "What is the type of `cb`'s parameter inside `useEffect`-like generic function?",
    code: "declare function useCallback<T extends (...args: any[]) => any>(cb: T, deps: unknown[]): T;\n\nconst handler = useCallback((e: MouseEvent) => {\n  console.log(e.clientX);\n}, []);",
    options: [
      "`T` is inferred as `(...args: any[]) => any`",
      "`T` is inferred as `(e: MouseEvent) => void`",
      "`T` is inferred as `(e: Event) => void`",
      "`T` is inferred as `Function`"
    ],
    correct: 1,
    explanation: "TypeScript infers `T` from the passed arrow function, capturing the exact signature `(e: MouseEvent) => void`. The constraint `extends (...args: any[]) => any` is satisfied, and `handler` has the precise type `(e: MouseEvent) => void`."
  },
  {
    id: "generics-154",
    module: "generics",
    difficulty: 2,
    question: "How does higher-kinded type emulation work in TypeScript?",
    code: "interface HKT {\n  readonly _URI: unique symbol;\n  readonly _A: unknown;\n}\ntype Kind<F extends HKT, A> = F & { readonly _A: A };\n\ninterface Functor<F extends HKT> {\n  map<A, B>(fa: Kind<F, A>, f: (a: A) => B): Kind<F, B>;\n}",
    options: [
      "TypeScript natively supports higher-kinded types; this is just standard syntax",
      "HKTs are emulated using interface augmentation and a URI-based encoding to represent type constructors as data",
      "This pattern uses `unique symbol` to create runtime type tags",
      "This is not valid TypeScript and will fail to compile"
    ],
    correct: 1,
    explanation: "TypeScript lacks native HKT support. The workaround encodes type constructors as interfaces with URI markers (`_URI`) and an `_A` slot. `Kind<F, A>` simulates applying `F` to `A`. Libraries like `fp-ts` use this pattern."
  },
  {
    id: "generics-155",
    module: "generics",
    difficulty: 2,
    question: "What is the inferred type of `result` in this generic reduce?",
    code: "function reduce<T, U>(arr: T[], fn: (acc: U, cur: T) => U, init: U): U {\n  return arr.reduce(fn, init);\n}\nconst result = reduce([1, 2, 3], (acc, n) => acc + String(n), '');",
    options: [
      "number",
      "string",
      "string | number",
      "unknown"
    ],
    correct: 1,
    explanation: "TypeScript infers `T = number` from the array and `U = string` from the initial value `''`. The accumulator `acc` is therefore typed as `string`, and the return type is `U = string`."
  },
  {
    id: "generics-156",
    module: "generics",
    difficulty: 2,
    question: "What does `Required<T>` do to optional properties?",
    code: "type Required<T> = { [K in keyof T]-?: T[K]; };",
    options: [
      "Adds `readonly` to all properties",
      "Removes `?` from all properties, making them required",
      "Adds `?` to all properties",
      "Removes `readonly` from all properties"
    ],
    correct: 1,
    explanation: "`Required<T>` uses the `-?` modifier in the mapped type to strip the optional marker from every property. This is the inverse of `Partial<T>` which adds `?`."
  },
  {
    id: "generics-157",
    module: "generics",
    difficulty: 2,
    question: "What is the practical use of `ThisType<T>` in generic object definitions?",
    code: "type Methods<T> = ThisType<T> & {\n  greet(): string;\n};\nconst obj: { name: string } & Methods<{ name: string }> = {\n  name: 'Alice',\n  greet() { return `Hello ${this.name}`; }\n};",
    options: [
      "`ThisType<T>` changes the runtime prototype of the object",
      "`ThisType<T>` is a marker that sets the type of `this` inside methods of the object to `T`, enabling type-safe `this` access",
      "`ThisType<T>` is equivalent to extending `T`",
      "`ThisType<T>` only works inside class bodies"
    ],
    correct: 1,
    explanation: "`ThisType<T>` is a special utility type that influences the `this` type inside method bodies when `noImplicitThis` is enabled. It does not add properties — it only sets what `this` refers to in scope."
  },
  {
    id: "generics-158",
    module: "generics",
    difficulty: 2,
    question: "What is the output type of this `ZipWith` mapped type?",
    code: "type ZipWith<T extends unknown[], U extends unknown[], R> = {\n  [K in keyof T]: K extends keyof U ? R : never;\n};",
    options: [
      "An array of `R` for each position where both `T` and `U` have an element",
      "A union of `R | never`",
      "An object type with numeric index keys",
      "This is invalid because mapped types cannot iterate over tuples"
    ],
    correct: 0,
    explanation: "Mapped types can iterate over tuple positions. `K in keyof T` iterates tuple indices. For each index `K`, if `U` also has that index, the result is `R`; otherwise `never`. This creates a positional zip structure."
  },
  {
    id: "generics-159",
    module: "generics",
    difficulty: 2,
    question: "When does TypeScript fail to infer a type parameter and fall back to `unknown`?",
    code: "function identity<T>(x: T): T { return x; }\nconst fn = identity;",
    options: [
      "When the function is assigned to a variable without being called",
      "When the function is called without arguments",
      "When the function has more than one type parameter",
      "Never — TypeScript always infers type parameters"
    ],
    correct: 0,
    explanation: "When a generic function is assigned to a variable without being called, TypeScript cannot infer `T`. The variable `fn` gets the generic type `<T>(x: T) => T` — `T` is not collapsed to `unknown`, it remains generic."
  },
  {
    id: "generics-160",
    module: "generics",
    difficulty: 2,
    question: "What does `InstanceType<T>` extract?",
    code: "class Animal {\n  constructor(public name: string) {}\n  speak() { return `${this.name} speaks`; }\n}\ntype AI = InstanceType<typeof Animal>;",
    options: [
      "The type of the class constructor function",
      "The type of an instance created by `new Animal()`",
      "The union of all method names on `Animal`",
      "The type of `Animal.prototype`"
    ],
    correct: 1,
    explanation: "`InstanceType<T>` extracts the type that `new T()` produces. `typeof Animal` is the constructor type, and `InstanceType<typeof Animal>` is equivalent to `Animal` — the instance type with `name: string` and `speak()` method."
  },
  {
    id: "generics-161",
    module: "generics",
    difficulty: 2,
    question: "What is the difference between `T[number]` and `T[keyof T]`?",
    code: "type Arr = string[];\ntype Obj = { a: string; b: number };\n\ntype A = Arr[number];\ntype B = Obj[keyof Obj];",
    options: [
      "`T[number]` indexes an array/tuple by numeric index; `T[keyof T]` produces a union of all value types of an object",
      "`T[number]` is the length of the array; `T[keyof T]` is the key count",
      "Both produce the same result on any type",
      "`T[number]` errors on non-array types; `T[keyof T]` errors on arrays"
    ],
    correct: 0,
    explanation: "`string[][number]` = `string` (the element type at any numeric index). `Obj[keyof Obj]` = `string | number` (a union of all value types). These are different lookup mechanisms for different type shapes."
  },
  {
    id: "generics-162",
    module: "generics",
    difficulty: 2,
    question: "What is the `Awaited<T>` utility type used for?",
    code: "type Awaited<T> =\n  T extends null | undefined ? T :\n  T extends object & { then(onfulfilled: infer F, ...args: infer _): any } ?\n    F extends ((value: infer V, ...args: infer _) => any) ?\n      Awaited<V> : never\n  : T;",
    options: [
      "It extracts the resolved type of a `Promise`, recursively unwrapping nested promises",
      "It converts synchronous types to `Promise<T>`",
      "It extracts the rejection type of a `Promise`",
      "It makes all properties of `T` async"
    ],
    correct: 0,
    explanation: "`Awaited<T>` recursively unwraps thenable types to their resolved value. `Awaited<Promise<Promise<string>>>` = `string`. It handles any thenable, not just `Promise`, by checking for a `then` method."
  },
  {
    id: "generics-163",
    module: "generics",
    difficulty: 2,
    question: "What is the type of `obj` after this generic narrowing function?",
    code: "function hasKey<T extends object, K extends PropertyKey>(\n  obj: T,\n  key: K\n): obj is T & Record<K, unknown> {\n  return key in obj;\n}\nconst maybeUser: unknown = { name: 'Bob' };\nif (hasKey(maybeUser as object, 'name')) {\n  // type of maybeUser here?\n}",
    options: [
      "unknown",
      "object & Record<'name', unknown>",
      "{ name: string }",
      "object"
    ],
    correct: 1,
    explanation: "The type guard narrows `maybeUser as object` to `object & Record<'name', unknown>`. This tells TypeScript the object has a `name` key, but the value type is `unknown` — you'd need further narrowing for `string`."
  },
  {
    id: "generics-164",
    module: "generics",
    difficulty: 2,
    question: "In a generic class, static members cannot reference the class type parameter. Why?",
    code: "class Registry<T> {\n  // Error: Static members cannot reference class type parameters\n  // static defaultValue: T;\n  static count: number = 0;\n  items: T[] = [];\n}",
    options: [
      "Static members are shared across all instances regardless of `T`, so associating them with a specific `T` would be type-unsafe",
      "TypeScript simply hasn't implemented this feature yet",
      "Static members are only available on classes that extend `Object`",
      "Type parameters are erased at the function level, not the class level"
    ],
    correct: 0,
    explanation: "Static members belong to the class constructor itself, which is shared among all instantiations of `Registry<T>` — `Registry<string>`, `Registry<number>`, etc. Allowing `static defaultValue: T` would create an ambiguity about which `T` the static refers to."
  },
  {
    id: "generics-165",
    module: "generics",
    difficulty: 2,
    question: "What does the `-?` modifier accomplish that `Required<T>` uses?",
    code: "interface User {\n  name?: string;\n  age?: number;\n}\ntype RequiredUser = Required<User>;",
    options: [
      "It removes `undefined` from value types but keeps properties optional",
      "It removes the `?` optional marker, making all properties mandatory",
      "It adds `!` non-null assertions to all property accesses",
      "It is identical to using `Exclude<T[K], undefined>` on each property"
    ],
    correct: 1,
    explanation: "The `-?` mapping modifier removes the optional marker `?` from each property. In `Required<User>`, `name?: string` becomes `name: string` — the property is now required, and TypeScript will error if it is missing."
  },
  {
    id: "generics-166",
    module: "generics",
    difficulty: 2,
    question: "What does `Readonly<T>` fail to protect against?",
    code: "type Readonly<T> = { readonly [K in keyof T]: T[K] };\nconst obj: Readonly<{ tags: string[] }> = { tags: ['a', 'b'] };\nobj.tags = ['c']; // Error\nobj.tags.push('c'); // ?",
    options: [
      "`Readonly<T>` protects both the property assignment and mutation of nested values",
      "`Readonly<T>` only makes top-level properties readonly — mutation of nested objects/arrays is still allowed",
      "`Readonly<T>` causes a runtime error on `push`",
      "Both lines cause compile errors"
    ],
    correct: 1,
    explanation: "`Readonly<T>` is shallow — it prevents reassigning `obj.tags` but does not make the `string[]` array itself readonly. `obj.tags.push('c')` compiles fine. Use `DeepReadonly<T>` for recursive immutability."
  },
  {
    id: "generics-167",
    module: "generics",
    difficulty: 2,
    question: "What is the result type of applying `Partial` then `Required` to a type?",
    code: "interface Config {\n  host: string;\n  port: number;\n  debug?: boolean;\n}\ntype T = Required<Partial<Config>>;",
    options: [
      "{ host: string; port: number; debug?: boolean }",
      "{ host: string; port: number; debug: boolean }",
      "{ host?: string; port?: number; debug?: boolean }",
      "{ host: string; port: number }"
    ],
    correct: 1,
    explanation: "`Partial<Config>` makes all properties optional. `Required<...>` then removes all `?` modifiers, making every property required. The `debug` property, originally optional, becomes `debug: boolean` in the final type."
  },

  // ─── Difficulty 3 ───────────────────────────────────────────────────────────

  {
    id: "generics-168",
    module: "generics",
    difficulty: 3,
    question: "What is the result of this recursive `TupleToUnion` type?",
    code: "type TupleToUnion<T extends unknown[]> =\n  T extends [infer First, ...infer Rest]\n    ? First | TupleToUnion<Rest>\n    : never;\n\ntype U = TupleToUnion<[string, number, boolean]>;",
    options: [
      "never",
      "string | number | boolean",
      "[string, number, boolean]",
      "string & number & boolean"
    ],
    correct: 1,
    explanation: "`TupleToUnion` recursively destructures the tuple: `First = string`, recurse on `[number, boolean]`, giving `string | number | TupleToUnion<[boolean]>` = `string | number | boolean | never` = `string | number | boolean`."
  },
  {
    id: "generics-169",
    module: "generics",
    difficulty: 3,
    question: "What does this `DeepPartial` type do differently from `Partial`?",
    code: "type DeepPartial<T> = T extends object\n  ? { [K in keyof T]?: DeepPartial<T[K]> }\n  : T;\n\ntype Config = {\n  server: { host: string; port: number };\n  debug: boolean;\n};\ntype DP = DeepPartial<Config>;",
    options: [
      "`DeepPartial` makes only top-level properties optional, same as `Partial`",
      "`DeepPartial` recursively makes all nested object properties optional at every level",
      "`DeepPartial` converts all types to `unknown`",
      "`DeepPartial` errors on recursive types"
    ],
    correct: 1,
    explanation: "`DeepPartial` recurses into nested objects. `DP` has type `{ server?: { host?: string; port?: number }; debug?: boolean }` — the `server` property's inner properties are also made optional."
  },
  {
    id: "generics-170",
    module: "generics",
    difficulty: 3,
    question: "What is the type of `result` after this advanced generic pipeline with variadic tuples?",
    code: "type UnaryFn<A, B> = (a: A) => B;\ntype PipeReturn<Fns extends UnaryFn<any, any>[]> =\n  Fns extends [...UnaryFn<any, any>[], UnaryFn<any, infer Last>]\n    ? Last\n    : never;\n\ndeclare function pipe<Fns extends UnaryFn<any, any>[]>(\n  ...fns: Fns\n): UnaryFn<Parameters<Fns[0]>[0], PipeReturn<Fns>>;\n\nconst fn = pipe(\n  (s: string) => s.length,\n  (n: number) => n > 3,\n  (b: boolean) => String(b)\n);\nconst result = fn('hello');",
    options: [
      "number",
      "boolean",
      "string",
      "unknown"
    ],
    correct: 2,
    explanation: "`PipeReturn<Fns>` extracts the return type of the last function in the tuple using variadic tuple pattern matching. The last function is `(b: boolean) => String(b)` returning `string`. So `result` is `string`."
  },
  {
    id: "generics-171",
    module: "generics",
    difficulty: 3,
    question: "What does this `IsNever<T>` type correctly detect?",
    code: "type IsNever<T> = [T] extends [never] ? true : false;\n\ntype A = IsNever<never>;\ntype B = IsNever<string>;\ntype C = IsNever<never | string>;",
    options: [
      "A = true, B = false, C = true",
      "A = true, B = false, C = false",
      "A = boolean, B = false, C = false",
      "A = true, B = false, C = boolean"
    ],
    correct: 1,
    explanation: "Wrapping in `[T]` prevents distribution. `[never] extends [never]` = `true`. `[string] extends [never]` = `false`. `never | string` simplifies to `string`, so `IsNever<string>` = `false`."
  },
  {
    id: "generics-172",
    module: "generics",
    difficulty: 3,
    question: "What does this `Overloaded` type extract from a function with multiple overloads?",
    code: "type Overloaded = {\n  (x: string): string;\n  (x: number): number;\n};\ntype R = ReturnType<Overloaded>;",
    options: [
      "string | number",
      "string",
      "number",
      "string & number"
    ],
    correct: 2,
    explanation: "When `ReturnType` (or `infer` on function types) is applied to an overloaded function, TypeScript resolves to the last overload's return type. Here that is `(x: number) => number`, so `R = number`."
  },
  {
    id: "generics-173",
    module: "generics",
    difficulty: 3,
    question: "What does this generic `PromiseAll` type infer?",
    code: "declare function promiseAll<T extends unknown[]>(\n  promises: readonly [...{ [K in keyof T]: Promise<T[K]> }]\n): Promise<T>;\n\nconst result = await promiseAll([Promise.resolve(1), Promise.resolve('a')]);",
    options: [
      "Promise<(number | string)[]>",
      "Promise<[number, string]>",
      "Promise<unknown[]>",
      "Promise<[Promise<number>, Promise<string>]>"
    ],
    correct: 1,
    explanation: "The mapped tuple `{ [K in keyof T]: Promise<T[K]> }` maps each position of `T` to a `Promise`. TypeScript infers `T = [number, string]` from the input, so the result is `Promise<[number, string]>` — a typed tuple, not a union array."
  },
  {
    id: "generics-174",
    module: "generics",
    difficulty: 3,
    question: "What is the type of `T` in the following when called without an explicit type argument?",
    code: "declare function f<T>(x: T extends string ? T : never): T;\nconst r = f('hello');",
    options: [
      "string",
      "never",
      "'hello'",
      "T extends string ? T : never"
    ],
    correct: 0,
    explanation: "TypeScript infers `T = string` from the argument `'hello'` (widened). The parameter type `T extends string ? T : never` resolves to `string` when `T = string`, which accepts `'hello'`. The return type is `T = string`."
  },
  {
    id: "generics-175",
    module: "generics",
    difficulty: 3,
    question: "What will `UnionToIntersection<string | number>` evaluate to?",
    code: "type UnionToIntersection<U> =\n  (U extends any ? (k: U) => void : never) extends\n  (k: infer I) => void ? I : never;\n\ntype R = UnionToIntersection<string | number>;",
    options: [
      "string | number",
      "string & number",
      "never",
      "unknown"
    ],
    correct: 1,
    explanation: "The technique distributes `U` into contravariant function positions. Each branch produces `(k: string) => void` and `(k: number) => void`. Inferring from their intersection requires `I` to satisfy both, yielding `string & number`."
  },
  {
    id: "generics-176",
    module: "generics",
    difficulty: 3,
    question: "What does this `Curry` type compute?",
    code: "type Curry<F extends (...args: any[]) => any> =\n  Parameters<F> extends [infer First, ...infer Rest]\n    ? Rest extends []\n      ? F\n      : (arg: First) => Curry<(...args: Rest) => ReturnType<F>>\n    : never;",
    options: [
      "It converts a function to accept all arguments at once",
      "It converts a multi-argument function into a chain of single-argument functions",
      "It extracts the return type of a function",
      "It makes all function parameters optional"
    ],
    correct: 1,
    explanation: "`Curry<F>` recursively transforms `(a: A, b: B, c: C) => R` into `(a: A) => (b: B) => (c: C) => R`. When `Rest` is empty, it returns `F` itself. This is the type-level representation of a curried function."
  },
  {
    id: "generics-177",
    module: "generics",
    difficulty: 3,
    question: "What is the purpose of `infer` in a template literal conditional type?",
    code: "type StripPrefix<S extends string, P extends string> =\n  S extends `${P}${infer Rest}` ? Rest : S;\n\ntype T = StripPrefix<'onMouseDown', 'on'>;",
    options: [
      "`infer Rest` captures the part of the string literal type after the prefix `P`",
      "`infer Rest` captures the entire string `S`",
      "Template literal conditional types are not supported",
      "`infer Rest` always produces `string`"
    ],
    correct: 0,
    explanation: "TypeScript supports pattern matching on template literal types using `infer`. `'onMouseDown' extends 'on${infer Rest}'` matches with `Rest = 'MouseDown'`, so `T = 'MouseDown'`."
  },
  {
    id: "generics-178",
    module: "generics",
    difficulty: 3,
    question: "What does this `Spread` utility type produce?",
    code: "type Spread<L extends object, R extends object> = Omit<L, keyof R> & R;\n\ntype A = { x: number; y: number; z: string };\ntype B = { y: string; z: number; w: boolean };\ntype C = Spread<A, B>;",
    options: [
      "{ x: number; y: number; z: string; w: boolean }",
      "{ x: number; y: string; z: number; w: boolean }",
      "{ x: number; y: string | number; z: string | number; w: boolean }",
      "{ x: number; y: number | string; z: string | number }"
    ],
    correct: 1,
    explanation: "`Spread<L, R>` removes from `L` any keys that exist in `R`, then intersects with `R`. `Omit<A, keyof B>` = `{ x: number }`. Intersecting with `B`: `{ x: number } & { y: string; z: number; w: boolean }` = `{ x: number; y: string; z: number; w: boolean }`."
  },
  {
    id: "generics-179",
    module: "generics",
    difficulty: 3,
    question: "What is the output type of `MapTuple`?",
    code: "type MapTuple<T extends unknown[], F extends (x: any) => any> = {\n  [K in keyof T]: F extends (x: any) => infer R ? R : never;\n};\n\ntype Doubled = MapTuple<[string, number, boolean], (x: any) => string>;",
    options: [
      "[string, string, string]",
      "string[]",
      "[string, number, boolean]",
      "string | number | boolean"
    ],
    correct: 0,
    explanation: "The mapped type iterates over tuple positions `[K in keyof T]`. For each position, `F extends (x: any) => infer R` extracts `R = string`. The result preserves the tuple structure: `[string, string, string]`."
  },
  {
    id: "generics-180",
    module: "generics",
    difficulty: 3,
    question: "What is the key insight behind using `infer` in covariant vs. contravariant positions?",
    code: "type CovariantInfer<T> = T extends () => infer R ? R : never;\ntype ContravariantInfer<T> = T extends (arg: infer A) => void ? A : never;\n\ntype A = CovariantInfer<(() => string) | (() => number)>;\ntype B = ContravariantInfer<((arg: string) => void) | ((arg: number) => void)>;",
    options: [
      "A = string | number, B = string | number",
      "A = string | number, B = string & number",
      "A = string & number, B = string | number",
      "A = never, B = never"
    ],
    correct: 1,
    explanation: "In covariant position (return type), `infer` produces a union: `string | number`. In contravariant position (parameter type), `infer` produces an intersection: `string & number`. This reflects TypeScript's variance rules for function types."
  },
  {
    id: "generics-181",
    module: "generics",
    difficulty: 3,
    question: "What does this generic `Lazy<T>` type model, and what is its practical use?",
    code: "type Lazy<T> = () => T;\ntype LazyRecord<T extends Record<string, unknown>> = {\n  [K in keyof T]: Lazy<T[K]>;\n};",
    options: [
      "It wraps every value in a function, deferring computation until the property is accessed as a function call",
      "It makes every property optional and asynchronous",
      "It converts the record to a `Map` type",
      "It prevents property access until a `lock` method is called"
    ],
    correct: 0,
    explanation: "`Lazy<T>` = `() => T`. `LazyRecord<T>` transforms each property value from `T[K]` to `() => T[K]`. This models lazy evaluation — values are only computed when the function is invoked, useful for expensive computations."
  },
  {
    id: "generics-182",
    module: "generics",
    difficulty: 3,
    question: "What is the result of `StringKeys<{ a: string; b: number; c: string }>`?",
    code: "type StringKeys<T> = {\n  [K in keyof T]: T[K] extends string ? K : never;\n}[keyof T];",
    options: [
      "string",
      "'a' | 'c'",
      "'a' | 'b' | 'c'",
      "never"
    ],
    correct: 1,
    explanation: "The mapped type produces `{ a: 'a'; b: never; c: 'c' }`. Indexing with `[keyof T]` = `[{...}['a' | 'b' | 'c']]` = `'a' | never | 'c'` = `'a' | 'c'`. This is the key-filtering pattern."
  },
  {
    id: "generics-183",
    module: "generics",
    difficulty: 3,
    question: "What does this typed `createReducer` enforce about action types?",
    code: "type ActionMap<A extends { type: string }> = {\n  [K in A['type']]: A extends { type: K } ? A : never;\n};\ntype Reducer<S, A extends { type: string }> = (\n  state: S,\n  action: A\n) => S;\nfunction createReducer<S, A extends { type: string }>(\n  handlers: { [K in A['type']]: Reducer<S, ActionMap<A>[K]> }\n): Reducer<S, A> {\n  return (state, action) => handlers[action.type](state, action as any);\n}",
    options: [
      "It ensures every possible action type has a corresponding handler, and each handler receives only the correct action payload",
      "It converts action types to string enums at runtime",
      "It makes the reducer asynchronous",
      "It enforces that all action types are numeric"
    ],
    correct: 0,
    explanation: "By mapping `A['type']` to its specific action subtype via `ActionMap<A>`, `createReducer` requires a handler for every action type in `A`. Each handler is typed to receive only its specific action variant, not the full union."
  },
  {
    id: "generics-184",
    module: "generics",
    difficulty: 3,
    question: "What does the `NoInfer<T>` utility type (TypeScript 5.4+) prevent?",
    code: "// TS 5.4+\ndeclare function createSignal<T>(value: T, fallback: NoInfer<T>): T;\nconst s = createSignal(0, 'oops'); // Error",
    options: [
      "It prevents `T` from being inferred from the `fallback` argument, so only the first argument drives inference",
      "It prevents `T` from being used as a return type",
      "It prevents `T` from being assignable to `undefined`",
      "`NoInfer<T>` is equivalent to `T` and has no effect"
    ],
    correct: 0,
    explanation: "`NoInfer<T>` (added in TypeScript 5.4) marks a position as non-inferential. TypeScript infers `T = number` from `value: T`, then checks `fallback: NoInfer<T>` against the already-inferred `number`. `'oops'` is not `number`, causing an error."
  },
  {
    id: "generics-185",
    module: "generics",
    difficulty: 3,
    question: "What is the output of this `Head` and `Tail` tuple manipulation?",
    code: "type Head<T extends unknown[]> = T extends [infer H, ...infer _] ? H : never;\ntype Tail<T extends unknown[]> = T extends [infer _, ...infer T] ? T : never;\n\ntype T1 = Head<[string, number, boolean]>;\ntype T2 = Tail<[string, number, boolean]>;",
    options: [
      "T1 = string, T2 = [number, boolean]",
      "T1 = string, T2 = number | boolean",
      "T1 = [string], T2 = [number, boolean]",
      "T1 = string | number | boolean, T2 = number | boolean"
    ],
    correct: 0,
    explanation: "`Head` uses `infer H` to capture the first element — `string`. `Tail` uses rest inference `...infer T` to capture remaining elements as a tuple — `[number, boolean]`. Note: the `infer T` in `Tail` shadows the outer `T`."
  },
  {
    id: "generics-186",
    module: "generics",
    difficulty: 3,
    question: "What does this `TypedPath` type utility produce?",
    code: "type TypedPath<T, K extends keyof T> =\n  T[K] extends object\n    ? K | `${K & string}.${string & keyof T[K]}`\n    : K;\n\ntype User = { id: number; address: { city: string; zip: string } };\ntype Paths = TypedPath<User, keyof User>;",
    options: [
      "'id' | 'address'",
      "'id' | 'address' | 'address.city' | 'address.zip'",
      "'id' | 'address.city' | 'address.zip'",
      "string"
    ],
    correct: 1,
    explanation: "For `K = 'id'`, `User['id']` is `number` (not object), so result is `'id'`. For `K = 'address'`, `User['address']` is an object, so result is `'address' | 'address.city' | 'address.zip'`. Union: `'id' | 'address' | 'address.city' | 'address.zip'`."
  },
  {
    id: "generics-187",
    module: "generics",
    difficulty: 3,
    question: "What is the type of `result` in this GADT-style discriminated union manipulation?",
    code: "type Expr =\n  | { kind: 'num'; value: number }\n  | { kind: 'str'; value: string };\n\ntype ValueOf<E extends Expr, K extends E['kind']> =\n  E extends { kind: K; value: infer V } ? V : never;\n\ntype R1 = ValueOf<Expr, 'num'>;\ntype R2 = ValueOf<Expr, 'str'>;",
    options: [
      "R1 = number | string, R2 = number | string",
      "R1 = number, R2 = string",
      "R1 = never, R2 = never",
      "R1 = { kind: 'num'; value: number }, R2 = { kind: 'str'; value: string }"
    ],
    correct: 1,
    explanation: "`ValueOf<Expr, 'num'>` distributes over `Expr`. Only `{ kind: 'num'; value: number }` matches `{ kind: 'num'; value: infer V }`, binding `V = number`. The `str` branch gives `never`. Result: `number | never = number`."
  },
  {
    id: "generics-188",
    module: "generics",
    difficulty: 3,
    question: "What does this `Chainable` builder pattern produce for the type of `result`?",
    code: "interface Chainable<Opts = {}> {\n  option<K extends string, V>(\n    key: K,\n    value: V\n  ): Chainable<Opts & { [key in K]: V }>;\n  get(): Opts;\n}\n\ndeclare const c: Chainable;\nconst result = c\n  .option('foo', 42)\n  .option('bar', 'hello')\n  .get();",
    options: [
      "{ foo: number } & { bar: string }",
      "{ foo: number; bar: string }",
      "Record<string, unknown>",
      "{ foo: 42; bar: 'hello' }"
    ],
    correct: 0,
    explanation: "Each `.option()` call accumulates into the intersection: `{} & { foo: number } & { bar: string }`. TypeScript represents this as an intersection type. While structurally equivalent to a flat object, the inferred type is `{ foo: number } & { bar: string }`."
  },
  {
    id: "generics-189",
    module: "generics",
    difficulty: 3,
    question: "What is the output of `TupleLength<[1, 2, 3, 4, 5]>`?",
    code: "type TupleLength<T extends unknown[]> = T['length'];\ntype L = TupleLength<[1, 2, 3, 4, 5]>;",
    options: [
      "number",
      "5",
      "1 | 2 | 3 | 4 | 5",
      "unknown"
    ],
    correct: 1,
    explanation: "For a fixed-length tuple type `[1, 2, 3, 4, 5]`, TypeScript knows `T['length']` is the literal type `5`, not the general `number`. This is different from `unknown[]['length']` which would be `number`."
  },
  {
    id: "generics-190",
    module: "generics",
    difficulty: 3,
    question: "What does this `FunctionCompose` type enforce about type compatibility?",
    code: "type Compose<F extends (a: any) => any, G extends (a: any) => any> =\n  ReturnType<G> extends Parameters<F>[0]\n    ? (a: Parameters<G>[0]) => ReturnType<F>\n    : never;\n\ntype C = Compose<(n: number) => string, (s: string) => number>;",
    options: [
      "`never` — the types are incompatible",
      "(a: string) => string",
      "(a: number) => number",
      "(a: string) => number"
    ],
    correct: 1,
    explanation: "`G` returns `number`, and `F` takes `number` — compatible. So the composed function takes `G`'s input (`string`) and returns `F`'s output (`string`). Result: `(a: string) => string`."
  },
  {
    id: "generics-191",
    module: "generics",
    difficulty: 3,
    question: "What is the result of `PermutationOf<'A' | 'B' | 'C'>` using this recursive approach?",
    code: "type PermutationOf<T, U = T> =\n  [T] extends [never]\n    ? []\n    : T extends U\n      ? [T, ...PermutationOf<Exclude<U, T>>]\n      : never;",
    options: [
      "['A' | 'B' | 'C']",
      "A union of all 6 three-element tuple permutations",
      "['A', 'B', 'C']",
      "never"
    ],
    correct: 1,
    explanation: "This type generates all permutations of the union. Distribution over `T extends U` picks each member as the first element, then recurses with `Exclude<U, T>`. For a 3-member union, this produces `3! = 6` tuple permutations as a union."
  },
  {
    id: "generics-192",
    module: "generics",
    difficulty: 3,
    question: "What is the issue with this seemingly correct generic constraint?",
    code: "function sortBy<T, K extends keyof T>(arr: T[], key: K): T[] {\n  return arr.sort((a, b) => {\n    if (a[key] < b[key]) return -1;\n    if (a[key] > b[key]) return 1;\n    return 0;\n  });\n}",
    options: [
      "TypeScript does not allow `<` and `>` operators on generic types `T[K]`, as there is no constraint ensuring the values are comparable",
      "The function mutates `arr` in place, which TypeScript forbids with generics",
      "The constraint `K extends keyof T` is not valid TypeScript",
      "TypeScript cannot infer `K` from the `key` argument"
    ],
    correct: 0,
    explanation: "TypeScript will error on `a[key] < b[key]` because `T[K]` is not constrained to be orderable. The compiler cannot verify that `<` is valid. The fix is `K extends keyof T` with an additional constraint like `T[K] extends string | number`."
  },
  {
    id: "generics-193",
    module: "generics",
    difficulty: 3,
    question: "What is the type of `obj` after applying `StrictOmit`?",
    code: "type StrictOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;\n\ntype User = { id: number; name: string; password: string };\ntype PublicUser = StrictOmit<User, 'password'>;",
    options: [
      "{ id: number; name: string; password: string }",
      "{ id: number; name: string }",
      "{ password: string }",
      "Partial<User>"
    ],
    correct: 1,
    explanation: "`StrictOmit<User, 'password'>` = `Pick<User, Exclude<'id' | 'name' | 'password', 'password'>>` = `Pick<User, 'id' | 'name'>` = `{ id: number; name: string }`. Unlike the standard `Omit`, `StrictOmit` constrains `K extends keyof T`, preventing omitting non-existent keys."
  },
  {
    id: "generics-194",
    module: "generics",
    difficulty: 3,
    question: "What happens when a conditional type has an unresolved generic `T` — is it evaluated eagerly or deferred?",
    code: "type IsString<T> = T extends string ? 'yes' : 'no';\n\nfunction check<T>(val: T): IsString<T> {\n  // Can we return 'yes' here?\n  return 'yes'; // What happens?\n}",
    options: [
      "TypeScript evaluates `IsString<T>` immediately, so returning `'yes'` is valid",
      "TypeScript defers evaluation of `IsString<T>` because `T` is generic — the conditional is opaque, so returning `'yes'` (a `string`) is a type error",
      "TypeScript treats `IsString<T>` as `string` when `T` is unknown",
      "TypeScript widens `IsString<T>` to `'yes' | 'no'`, so returning `'yes'` is valid"
    ],
    correct: 1,
    explanation: "When `T` is an unresolved generic, TypeScript defers the conditional type — it does not simplify it to `'yes' | 'no'`. The return type `IsString<T>` is opaque, and `'yes'` is not assignable to it. You'd need a type assertion to return a value."
  },
  {
    id: "generics-195",
    module: "generics",
    difficulty: 3,
    question: "What is the result of this `Indices` type for a given tuple?",
    code: "type Indices<T extends unknown[]> = Exclude<keyof T, keyof any[]>;\ntype I = Indices<[string, number, boolean]>;",
    options: [
      "number",
      "'0' | '1' | '2'",
      "0 | 1 | 2",
      "string"
    ],
    correct: 1,
    explanation: "`keyof [string, number, boolean]` includes `'0' | '1' | '2'` as well as all `Array` prototype keys (`'length'`, `'push'`, etc.). `Exclude<..., keyof any[]>` removes the prototype keys, leaving just `'0' | '1' | '2'` as string literals."
  },
  {
    id: "generics-196",
    module: "generics",
    difficulty: 3,
    question: "How do you type a generic `EventBus` so that subscribers always receive the correct payload?",
    code: "type EventBus<Events extends Record<string, unknown>> = {\n  publish<K extends keyof Events>(event: K, payload: Events[K]): void;\n  subscribe<K extends keyof Events>(\n    event: K,\n    handler: (payload: Events[K]) => void\n  ): () => void;\n};",
    options: [
      "By using a single generic `T` for all events, unifying payloads to a common type",
      "By using an event map type `Events` and indexed access `Events[K]` to tie the event name to its payload type in both `publish` and `subscribe`",
      "By using runtime type checking on the payload before calling the handler",
      "By restricting all payloads to `unknown` and requiring callers to cast"
    ],
    correct: 1,
    explanation: "The key is using the same `Events[K]` in both `publish` and `subscribe`. When `K` is narrowed to a specific event key, `Events[K]` resolves to that event's exact payload type, ensuring type safety across both publishing and subscribing."
  },
  {
    id: "generics-197",
    module: "generics",
    difficulty: 3,
    question: "What does this `TypeGuard` generic factory type produce?",
    code: "type TypeGuard<T> = (value: unknown) => value is T;\n\nfunction isString(value: unknown): value is string {\n  return typeof value === 'string';\n}\n\ntype T = TypeGuard<string>;\nconst guard: T = isString;",
    options: [
      "`TypeGuard<string>` is `(value: unknown) => boolean`",
      "`TypeGuard<string>` is `(value: unknown) => value is string` — a type predicate function type",
      "`TypeGuard<string>` is `(value: string) => boolean`",
      "`TypeGuard<string>` is `(value: unknown) => string`"
    ],
    correct: 1,
    explanation: "`TypeGuard<T>` = `(value: unknown) => value is T` is a type predicate signature. For `T = string`, it becomes `(value: unknown) => value is string`. This is assignable from `isString`, and callers using this guard will have `value` narrowed to `string` in the truthy branch."
  },
  {
    id: "generics-198",
    module: "generics",
    difficulty: 3,
    question: "What does `OmitNever<T>` produce for the given type?",
    code: "type OmitNever<T> = { [K in keyof T as T[K] extends never ? never : K]: T[K] };\n\ntype Input = {\n  a: string;\n  b: never;\n  c: number;\n  d: never;\n};",
    options: [
      "{ a: string; b: never; c: number; d: never }",
      "{ a: string; c: number }",
      "{ b: never; d: never }",
      "never"
    ],
    correct: 1,
    explanation: "Using key remapping (`as T[K] extends never ? never : K`), properties with `never` value types have their keys remapped to `never`, which removes them from the mapped type. Only `a: string` and `c: number` survive."
  },
  {
    id: "generics-199",
    module: "generics",
    difficulty: 3,
    question: "What is the effect of this `Nominal<T, Brand>` type, and why is it useful?",
    code: "type Nominal<T, Brand extends string> = T & { readonly __brand: Brand };\n\ntype UserId = Nominal<number, 'UserId'>;\ntype ProductId = Nominal<number, 'ProductId'>;\n\ndeclare const uid: UserId;\ndeclare const pid: ProductId;\n\n// Does this compile?\nconst test: UserId = pid;",
    options: [
      "This compiles because both are `number` at runtime",
      "This does not compile — `ProductId` is not assignable to `UserId` because their `__brand` properties differ",
      "This compiles because `__brand` is `readonly` and can be ignored",
      "This causes a runtime error but not a compile error"
    ],
    correct: 1,
    explanation: "Nominal/branded types use an intersection with a phantom brand property to distinguish structurally identical types. `UserId` has `__brand: 'UserId'` and `ProductId` has `__brand: 'ProductId'` — they are incompatible, preventing accidental mixing of IDs."
  },
  {
    id: "generics-200",
    module: "generics",
    difficulty: 3,
    question: "What is the complete inferred return type of `createApi` for the provided schema?",
    code: "type Schema = {\n  getUser: { input: { id: number }; output: { name: string } };\n  listItems: { input: void; output: string[] };\n};\n\ntype ApiClient<S extends Record<string, { input: any; output: any }>> = {\n  [K in keyof S]: (input: S[K]['input']) => Promise<S[K]['output']>;\n};\n\ndeclare function createApi<S extends Record<string, { input: any; output: any }>>(\n  schema: S\n): ApiClient<S>;\n\ndeclare const schema: Schema;\nconst api = createApi(schema);",
    options: [
      "{ getUser: (input: any) => Promise<any>; listItems: (input: any) => Promise<any> }",
      "{ getUser: (input: { id: number }) => Promise<{ name: string }>; listItems: (input: void) => Promise<string[]> }",
      "ApiClient<Schema>",
      "Record<string, (input: unknown) => Promise<unknown>>"
    ],
    correct: 1,
    explanation: "`ApiClient<Schema>` maps each key of `Schema` to a function using indexed access: `getUser` maps to `(input: { id: number }) => Promise<{ name: string }>` and `listItems` maps to `(input: void) => Promise<string[]>`. The type is fully resolved, not left as `ApiClient<Schema>`."
  },
];
