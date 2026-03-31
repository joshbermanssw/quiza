import { Question } from "@/types";

export const typeGuardsNarrowingQuestions: Question[] = [
  {
    id: "type-guards-narrowing-001",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does the `typeof` operator return for a variable declared as `null`?",
    code: `const x = null;
console.log(typeof x);`,
    options: ["\"null\"", "\"object\"", "\"undefined\"", "\"never\""],
    correct: 1,
    explanation: "`typeof null` returns `\"object\"` — this is a well-known JavaScript quirk that TypeScript inherits. To check for null, use `x === null` rather than `typeof x === \"null\"`."
  },
  {
    id: "type-guards-narrowing-002",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "After a `typeof` guard, what type does TypeScript infer inside the branch?",
    code: `function process(val: string | number) {
  if (typeof val === "string") {
    // type of val here?
    return val.toUpperCase();
  }
}`,
    options: ["string | number", "string", "number", "unknown"],
    correct: 1,
    explanation: "Inside the `typeof val === \"string\"` branch, TypeScript narrows `val` to `string`. The `toUpperCase()` call is therefore valid."
  },
  {
    id: "type-guards-narrowing-003",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Which of the following is a valid `typeof` guard string in TypeScript?",
    options: ["\"array\"", "\"null\"", "\"function\"", "\"class\""],
    correct: 2,
    explanation: "`typeof` returns one of: `\"string\"`, `\"number\"`, `\"bigint\"`, `\"boolean\"`, `\"symbol\"`, `\"undefined\"`, `\"object\"`, or `\"function\"`. There is no `\"array\"`, `\"null\"`, or `\"class\"`."
  },
  {
    id: "type-guards-narrowing-004",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What happens to the type of `x` in the `else` branch?",
    code: `function f(x: string | number) {
  if (typeof x === "string") {
    // x is string
  } else {
    // x is ?
  }
}`,
    options: ["string | number", "string", "number", "unknown"],
    correct: 2,
    explanation: "In the `else` branch, TypeScript removes `string` from the union, leaving `number`. This is called narrowing by exclusion."
  },
  {
    id: "type-guards-narrowing-005",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Which operator is used to check if an object is an instance of a class?",
    code: `class Dog { bark() {} }
const animal: Dog | string = new Dog();
// How do you narrow to Dog?`,
    options: ["typeof", "instanceof", "in", "keyof"],
    correct: 1,
    explanation: "`instanceof` checks the prototype chain and narrows the type to the constructor's instance type. `typeof` only distinguishes primitives from objects."
  },
  {
    id: "type-guards-narrowing-006",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does truthiness narrowing eliminate from a union?",
    code: `function f(x: string | null | undefined) {
  if (x) {
    // x is ?
  }
}`,
    options: ["null only", "undefined only", "null and undefined", "null, undefined, and empty string"],
    correct: 3,
    explanation: "A truthiness check removes all falsy values from the type. For `string | null | undefined`, that means `null`, `undefined`, AND the empty string `\"\"` — so inside the `if`, x is narrowed to `string` (but TypeScript only narrows to `string`, since it can't remove the empty string literal from `string`)."
  },
  {
    id: "type-guards-narrowing-007",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` after this check?",
    code: `let x: string | null = getValue();
if (x !== null) {
  // x is ?
}`,
    options: ["string | null", "string", "null", "never"],
    correct: 1,
    explanation: "The `!== null` equality check narrows `x` to `string` inside the block, since `null` has been excluded."
  },
  {
    id: "type-guards-narrowing-008",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does the `in` operator check when used as a type guard?",
    code: `if ("swim" in animal) {
  // narrowed?
}`,
    options: [
      "Whether the property exists in the object's prototype chain",
      "Whether the property value is truthy",
      "Whether the property is an own property",
      "Whether the type has that property declared"
    ],
    correct: 0,
    explanation: "The `in` operator checks whether a property exists anywhere in the prototype chain (own or inherited). TypeScript uses this to narrow the type to members of the union that could have that property."
  },
  {
    id: "type-guards-narrowing-009",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the return type annotation for a custom type guard function?",
    code: `function isString(val: unknown): ??? {
  return typeof val === "string";
}`,
    options: ["boolean", "val is string", "string", "asserts val is string"],
    correct: 1,
    explanation: "A custom type guard uses the `val is Type` return annotation (called a type predicate). This tells TypeScript to narrow `val` to `string` when the function returns `true`."
  },
  {
    id: "type-guards-narrowing-010",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is printed?",
    code: `function printLength(x: string | number) {
  if (typeof x === "number") {
    console.log(x.toFixed(2));
  } else {
    console.log(x.length);
  }
}
printLength("hello");`,
    options: ["2", "5", "undefined", "Compile error"],
    correct: 1,
    explanation: "When called with `\"hello\"`, `typeof x === \"number\"` is false so we go to the `else` branch where `x` is narrowed to `string`. `\"hello\".length` is `5`."
  },
  {
    id: "type-guards-narrowing-011",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Does this code compile without errors?",
    code: `function f(x: string | number) {
  if (typeof x === "string") {
    x.toFixed(); // called on string
  }
}`,
    options: [
      "Yes, no error",
      "No, toFixed does not exist on string",
      "No, typeof cannot be used inside functions",
      "No, string | number cannot be narrowed"
    ],
    correct: 1,
    explanation: "`toFixed()` is a method on `number`, not `string`. Inside the `typeof x === \"string\"` branch, `x` is narrowed to `string`, so calling `x.toFixed()` produces a compile error."
  },
  {
    id: "type-guards-narrowing-012",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Which narrowing technique uses a literal property to distinguish union members?",
    code: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };`,
    options: ["typeof guard", "instanceof guard", "in operator", "Discriminated union"],
    correct: 3,
    explanation: "A discriminated union uses a shared literal-typed property (here `kind`) as a discriminant. Checking `shape.kind === \"circle\"` narrows the type to the circle variant."
  },
  {
    id: "type-guards-narrowing-013",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` at the comment?",
    code: `function f(x: string | undefined) {
  if (!x) {
    return;
  }
  // x is ?
}`,
    options: ["string | undefined", "string", "undefined", "never"],
    correct: 1,
    explanation: "After returning early when `x` is falsy (which covers `undefined` and `\"\"`), the remaining code can only be reached when `x` is a non-empty string. TypeScript narrows `x` to `string`."
  },
  {
    id: "type-guards-narrowing-014",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does `typeof undefined` return?",
    options: ["\"null\"", "\"object\"", "\"undefined\"", "\"void\""],
    correct: 2,
    explanation: "`typeof undefined` returns the string `\"undefined\"`. This is the safe way to check for undefined even on undeclared variables."
  },
  {
    id: "type-guards-narrowing-015",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` inside the if block?",
    code: `function f(x: boolean | string | number) {
  if (typeof x === "boolean") {
    // x is ?
  }
}`,
    options: ["boolean | string | number", "boolean", "string | number", "never"],
    correct: 1,
    explanation: "`typeof x === \"boolean\"` narrows `x` to `boolean` inside the block."
  },
  {
    id: "type-guards-narrowing-016",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is a type predicate?",
    options: [
      "A runtime assertion that throws on failure",
      "A return type annotation of the form `param is Type`",
      "A generic constraint on a type parameter",
      "A compiler directive to skip type checking"
    ],
    correct: 1,
    explanation: "A type predicate is a special return type annotation (`param is Type`) on a function that tells TypeScript to narrow the parameter's type at the call site when the function returns `true`."
  },
  {
    id: "type-guards-narrowing-017",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` after this assignment narrowing?",
    code: `let x: string | number;
x = "hello";
// x is ?`,
    options: ["string | number", "string", "number", "\"hello\""],
    correct: 1,
    explanation: "TypeScript performs assignment narrowing: after `x = \"hello\"`, the type of `x` is narrowed to `string` (the type of the assigned value) for the subsequent code in that block."
  },
  {
    id: "type-guards-narrowing-018",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Does this code compile?",
    code: `const arr = [1, 2, 3];
if (arr instanceof Array) {
  console.log(arr.length);
}`,
    options: [
      "Yes, no error",
      "No, instanceof cannot be used with Array",
      "No, length does not exist on Array",
      "No, arrays cannot be narrowed"
    ],
    correct: 0,
    explanation: "`arr instanceof Array` is a valid check. Since `arr` is already typed as `number[]`, TypeScript is fine here. The `instanceof Array` narrows it to `Array<number>` which has `length`."
  },
  {
    id: "type-guards-narrowing-019",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the `never` type used for in exhaustive checks?",
    options: [
      "To indicate a function never returns normally",
      "To signal unreachable code in exhaustive switch statements",
      "To declare a variable that can hold any value",
      "To mark optional parameters"
    ],
    correct: 1,
    explanation: "After narrowing through all possible union members, the remaining type is `never`. Assigning to `never` (or passing to a function expecting `never`) is a compile-time check that all cases are handled."
  },
  {
    id: "type-guards-narrowing-020",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` inside the `if` block?",
    code: `function f(x: "yes" | "no" | number) {
  if (x === "yes") {
    // x is ?
  }
}`,
    options: ["\"yes\" | \"no\" | number", "\"yes\" | \"no\"", "string", "\"yes\""],
    correct: 3,
    explanation: "Equality narrowing with a literal (`x === \"yes\"`) narrows `x` to the exact literal type `\"yes\"`."
  },
  {
    id: "type-guards-narrowing-021",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What does TypeScript do with the type of a variable after a `return` inside an `if` guard?",
    code: `function f(x: string | null): string {
  if (x === null) return "default";
  return x; // x is ?
}`,
    options: ["string | null", "string", "null", "never"],
    correct: 1,
    explanation: "After the early return inside the `null` guard, control flow analysis knows `x` cannot be `null` past that point, so `x` is narrowed to `string`."
  },
  {
    id: "type-guards-narrowing-022",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "Which of the following correctly defines a custom type guard?",
    options: [
      "function isDog(x: any): boolean { return x.bark !== undefined; }",
      "function isDog(x: any): x is Dog { return typeof x.bark === 'function'; }",
      "function isDog(x: any): asserts x is Dog { return typeof x.bark === 'function'; }",
      "function isDog<T>(x: T): T extends Dog { return true; }"
    ],
    correct: 1,
    explanation: "A custom type guard returns a type predicate (`x is Dog`). This tells TypeScript to narrow `x` to `Dog` at the call site when the function returns `true`. Option C is an assertion function, not a predicate."
  },
  {
    id: "type-guards-narrowing-023",
    module: "type-guards-narrowing",
    difficulty: 1,
    question: "What is the type of `x` in the else branch?",
    code: `function f(x: "a" | "b" | "c") {
  if (x === "a") {
    // x: "a"
  } else {
    // x is ?
  }
}`,
    options: ["\"a\" | \"b\" | \"c\"", "\"a\"", "\"b\" | \"c\"", "string"],
    correct: 2,
    explanation: "After narrowing `x === \"a\"` in the if branch, the else branch excludes `\"a\"`, leaving `\"b\" | \"c\"`."
  },
  // Difficulty 2
  {
    id: "type-guards-narrowing-024",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` at the comment?",
    code: `function f(x: string | number | boolean) {
  if (typeof x === "string" || typeof x === "number") {
    // x is ?
  }
}`,
    options: ["string", "number", "string | number", "string | number | boolean"],
    correct: 2,
    explanation: "The `||` combines two type guards: if either is true, `x` is in the union of both narrowed types. TypeScript narrows `x` to `string | number`."
  },
  {
    id: "type-guards-narrowing-025",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Does this compile? What is the type of `pet` in the `if` block?",
    code: `type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(pet: Fish | Bird) {
  if ("swim" in pet) {
    pet.swim();
  }
}`,
    options: [
      "Compiles; pet is Fish | Bird",
      "Compiles; pet is Fish",
      "Error: swim does not exist on Bird",
      "Error: in cannot be used with union types"
    ],
    correct: 1,
    explanation: "The `in` operator narrows `pet` to `Fish` inside the block because `Fish` has the `swim` property. `pet.swim()` is valid."
  },
  {
    id: "type-guards-narrowing-026",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `shape` inside the `\"circle\"` case?",
    code: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      // shape is ?
      return Math.PI * shape.radius ** 2;
  }
}`,
    options: ["Shape", "{ kind: \"circle\" }", "{ kind: \"circle\"; radius: number }", "never"],
    correct: 2,
    explanation: "Inside `case \"circle\":`, TypeScript narrows `shape` to the full circle variant: `{ kind: \"circle\"; radius: number }`. Both `kind` and `radius` are accessible."
  },
  {
    id: "type-guards-narrowing-027",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What happens if you add a new member to a discriminated union but forget to handle it in the switch?",
    code: `type Shape =
  | { kind: "circle" }
  | { kind: "square" }
  | { kind: "triangle" }; // new

function assertNever(x: never): never {
  throw new Error("Unhandled: " + x);
}

function f(s: Shape) {
  switch (s.kind) {
    case "circle": return 1;
    case "square": return 2;
    default: return assertNever(s); // error?
  }
}`,
    options: [
      "No error; assertNever handles it at runtime",
      "Compile error: s is 'triangle' variant, not never",
      "No error; TypeScript ignores the missing case",
      "Compile error: switch must have all cases"
    ],
    correct: 1,
    explanation: "After handling `\"circle\"` and `\"square\"`, `s` still has type `{ kind: \"triangle\" }` in the default branch — not `never`. Passing it to `assertNever(x: never)` produces a compile error, surfacing the missing case."
  },
  {
    id: "type-guards-narrowing-028",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` after this block?",
    code: `function f(x: string | number | null) {
  if (typeof x === "string") {
    return;
  }
  if (x === null) {
    return;
  }
  // x is ?
}`,
    options: ["string | number | null", "number | null", "number", "never"],
    correct: 2,
    explanation: "After returning early for `string` and `null`, only `number` remains. TypeScript's control flow analysis narrows `x` to `number`."
  },
  {
    id: "type-guards-narrowing-029",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Does this type guard work correctly?",
    code: `function isStringArray(val: unknown): val is string[] {
  return Array.isArray(val) && val.every(x => typeof x === "string");
}`,
    options: [
      "Yes, it correctly narrows to string[]",
      "No, Array.isArray does not narrow unknown",
      "No, every() is not a valid type guard",
      "No, val is string[] cannot be used with unknown"
    ],
    correct: 0,
    explanation: "This is a valid and correct custom type guard. `Array.isArray(val)` narrows `val` to `any[]`, and `every()` checks each element. The return annotation `val is string[]` tells TypeScript to narrow the caller's type."
  },
  {
    id: "type-guards-narrowing-030",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` at the comment?",
    code: `let x: string | number = Math.random() > 0.5 ? "hi" : 42;
if (typeof x === "string") {
  x = 100;
}
// x is ?`,
    options: ["string | number", "string", "number", "100"],
    correct: 0,
    explanation: "After the `if` block closes, TypeScript widens `x` back to `string | number` because the assignment inside the `if` is only conditionally executed. Both branches must be considered."
  },
  {
    id: "type-guards-narrowing-031",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the return type of this function?",
    code: `function f(x: string | number): x is string {
  return typeof x === "string";
}`,
    options: ["boolean", "x is string", "string", "Compile error: invalid return type"],
    correct: 1,
    explanation: "The return type annotation `x is string` is a type predicate. TypeScript accepts this and the function's declared return type is the predicate `x is string`, not `boolean`."
  },
  {
    id: "type-guards-narrowing-032",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What does an assertion function with `asserts` do differently from a type predicate?",
    code: `function assert(val: unknown): asserts val {
  if (!val) throw new Error("Assertion failed");
}`,
    options: [
      "It returns true/false like a type predicate",
      "It narrows the type if it returns normally, without using an if statement",
      "It only works with class instances",
      "It has no effect on narrowing"
    ],
    correct: 1,
    explanation: "An assertion function (`asserts val` or `asserts val is T`) narrows the type at the call site when the function returns normally (does not throw). The caller doesn't need an `if` statement — the narrowing happens unconditionally after the call."
  },
  {
    id: "type-guards-narrowing-033",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` after this assertion call?",
    code: `function assertString(val: unknown): asserts val is string {
  if (typeof val !== "string") throw new Error();
}

let x: unknown = getValue();
assertString(x);
// x is ?`,
    options: ["unknown", "string", "string | unknown", "never"],
    correct: 1,
    explanation: "After calling an `asserts val is string` function, TypeScript narrows `x` to `string` for all subsequent code in the same scope (assuming the function didn't throw)."
  },
  {
    id: "type-guards-narrowing-034",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Which of these correctly uses `instanceof` to narrow a union of classes?",
    code: `class Cat { meow() {} }
class Dog { bark() {} }

function speak(animal: Cat | Dog) {
  // ???
}`,
    options: [
      "if (typeof animal === 'Cat') { animal.meow(); }",
      "if (animal instanceof Cat) { animal.meow(); }",
      "if ('meow' in animal) { animal.meow(); } // always correct",
      "if (animal.constructor === Cat) { animal.meow(); }"
    ],
    correct: 1,
    explanation: "`instanceof Cat` is the idiomatic way to narrow a class union. `typeof` only returns `\"object\"` for class instances. The `in` check works but is less precise. `constructor` comparison is fragile and doesn't narrow types."
  },
  {
    id: "type-guards-narrowing-035",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `val` inside the truthy branch?",
    code: `function f(val: string | 0 | false | null) {
  if (val) {
    // val is ?
  }
}`,
    options: ["string | 0 | false | null", "string", "string | false", "string | 0"],
    correct: 1,
    explanation: "Truthiness narrowing removes all falsy members. `0`, `false`, and `null` are all falsy. The only truthy member of this union is non-empty `string`. TypeScript narrows to `string`."
  },
  {
    id: "type-guards-narrowing-036",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Does TypeScript narrow based on `Array.isArray()`?",
    code: `function f(x: string | string[]) {
  if (Array.isArray(x)) {
    x.push("hello"); // valid?
  }
}`,
    options: [
      "No, Array.isArray is not recognized as a type guard",
      "Yes, x is narrowed to string[]",
      "Yes, but x is narrowed to any[]",
      "No, push does not exist on readonly arrays"
    ],
    correct: 1,
    explanation: "TypeScript recognizes `Array.isArray()` as a built-in type guard and narrows `x` to `string[]` inside the block. `push` is valid on `string[]`."
  },
  {
    id: "type-guards-narrowing-037",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` at the point marked?",
    code: `function f(x: string | number | boolean) {
  if (typeof x !== "string") {
    if (typeof x !== "number") {
      // x is ?
    }
  }
}`,
    options: ["string | number | boolean", "boolean", "number | boolean", "never"],
    correct: 1,
    explanation: "The outer `typeof x !== \"string\"` removes `string`, leaving `number | boolean`. The inner `typeof x !== \"number\"` removes `number`, leaving `boolean`."
  },
  {
    id: "type-guards-narrowing-038",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Can a type predicate function's parameter type be `unknown`?",
    code: `function isNumber(val: unknown): val is number {
  return typeof val === "number";
}`,
    options: [
      "Yes, unknown is valid as the parameter type in a type predicate",
      "No, the parameter must be the same type as the predicate",
      "No, type predicates only work with union types",
      "No, unknown cannot be narrowed"
    ],
    correct: 0,
    explanation: "Type predicates can have `unknown` as the parameter type. This is a common pattern for validating values from external sources. TypeScript will narrow `val` to `number` at the call site when the guard returns `true`."
  },
  {
    id: "type-guards-narrowing-039",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is wrong with this type guard?",
    code: `function isString(val: string | number): val is string {
  return val.toString(); // returns a string, not boolean
}`,
    options: [
      "Nothing, toString() is truthy so it works",
      "Compile error: the return expression must be boolean",
      "Runtime error: toString is not a type guard",
      "The predicate annotation is wrong"
    ],
    correct: 1,
    explanation: "Type predicate functions must return `boolean`. `val.toString()` returns a `string`, not `boolean`, so TypeScript will produce a compile error."
  },
  {
    id: "type-guards-narrowing-040",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What happens to `x` after this loop?",
    code: `function f(x: string | null) {
  while (x === null) {
    x = tryGetValue();
  }
  // x is ?
}`,
    options: ["string | null", "string", "null", "never"],
    correct: 1,
    explanation: "After the while loop, TypeScript knows the loop exit condition is `x !== null`, so `x` is narrowed to `string`."
  },
  {
    id: "type-guards-narrowing-041",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` inside the `&&` right-hand side?",
    code: `function f(x: string | null) {
  const result = x !== null && x.toUpperCase();
}`,
    options: ["string | null", "string", "null", "never"],
    correct: 1,
    explanation: "In a `&&` expression, the right-hand side is only evaluated when the left-hand side is truthy. TypeScript narrows `x` to `string` on the right side of `&&` when the left is `x !== null`."
  },
  {
    id: "type-guards-narrowing-042",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` inside the ternary's true branch?",
    code: `function f(x: string | undefined) {
  const len = typeof x === "string" ? x.length : 0;
}`,
    options: ["string | undefined", "string", "undefined", "number"],
    correct: 1,
    explanation: "TypeScript applies narrowing inside ternary expressions. In the true branch of `typeof x === \"string\" ? ...`, `x` is narrowed to `string`."
  },
  {
    id: "type-guards-narrowing-043",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type inferred for `pet` in the `in` guard's else branch?",
    code: `type Fish = { swim: () => void };
type Bird = { fly: () => void };

function f(pet: Fish | Bird) {
  if ("swim" in pet) {
    // pet: Fish
  } else {
    // pet is ?
  }
}`,
    options: ["Fish | Bird", "Fish", "Bird", "never"],
    correct: 2,
    explanation: "In the else branch, TypeScript removes `Fish` (which has `swim`) and narrows to `Bird`. Note: if a type could have both properties, the else branch would still include it — but here the union is clean."
  },
  {
    id: "type-guards-narrowing-044",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is the type of `x` at the comment?",
    code: `function f(x: number) {
  if (x === 0) {
    // x is ?
  }
}`,
    options: ["number", "0", "number | 0", "never"],
    correct: 1,
    explanation: "Equality narrowing with a numeric literal narrows `x` to the literal type `0` inside the branch."
  },
  {
    id: "type-guards-narrowing-045",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "Does this compile?",
    code: `type A = { tag: "a"; val: string };
type B = { tag: "b"; val: number };
type AB = A | B;

function f(x: AB) {
  if (x.tag === "a") {
    const s: string = x.val;
  }
}`,
    options: [
      "Yes, x.val is string inside the guard",
      "No, val could still be number",
      "No, tag is not a valid discriminant",
      "No, string cannot be assigned from val"
    ],
    correct: 0,
    explanation: "The `tag` property is a discriminant. When `x.tag === \"a\"`, TypeScript narrows `x` to `A`, so `x.val` is `string`. The assignment compiles."
  },
  {
    id: "type-guards-narrowing-046",
    module: "type-guards-narrowing",
    difficulty: 2,
    question: "What is a limitation of the `in` operator for type narrowing?",
    options: [
      "It cannot be used with class instances",
      "It only checks own properties, not prototype properties",
      "A property being present on both union members reduces narrowing precision",
      "It cannot narrow union types at all"
    ],
    correct: 2,
    explanation: "If a property exists on multiple members of a union, the `in` guard cannot narrow to a single member — TypeScript will keep all members that could have that property. The guard is most precise when a property is unique to one member."
  },
  // Difficulty 3
  {
    id: "type-guards-narrowing-047",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the comment?",
    code: `function f(x: string | number | null | undefined) {
  if (x == null) {
    // x is ?
  }
}`,
    options: ["null", "undefined", "null | undefined", "string | number"],
    correct: 2,
    explanation: "`x == null` (loose equality) is true for both `null` and `undefined`. TypeScript narrows `x` to `null | undefined` inside the block. This is one of the few safe uses of `==`."
  },
  {
    id: "type-guards-narrowing-048",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` in the else branch?",
    code: `function f(x: string | number | null | undefined) {
  if (x == null) {
    // null | undefined
  } else {
    // x is ?
  }
}`,
    options: ["string | number | null | undefined", "string | number", "string", "never"],
    correct: 1,
    explanation: "In the else branch, `x != null` (loose not-equal) removes both `null` and `undefined`, leaving `string | number`."
  },
  {
    id: "type-guards-narrowing-049",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What does TypeScript infer when an `asserts` function is called on a variable and later the variable is used?",
    code: `function assertDefined<T>(val: T | null | undefined): asserts val is T {
  if (val == null) throw new Error("undefined!");
}

let x: string | null = maybeGetString();
assertDefined(x);
// x is ?`,
    options: ["string | null", "string", "T", "null"],
    correct: 1,
    explanation: "After calling `assertDefined(x)`, the `asserts val is T` annotation causes TypeScript to narrow `x` to `string` (the non-nullable type). The `null` branch is eliminated."
  },
  {
    id: "type-guards-narrowing-050",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the issue with this code?",
    code: `function f(x: string | number) {
  const check = typeof x === "string";
  if (check) {
    x.toUpperCase(); // error?
  }
}`,
    options: [
      "No error; the narrowing works through the variable",
      "Error: TypeScript does not narrow through boolean variables",
      "Error: toUpperCase does not exist on string",
      "Error: typeof cannot be stored in a variable"
    ],
    correct: 1,
    explanation: "TypeScript does not perform narrowing through intermediate boolean variables (unless they are control flow analyzed directly). Storing `typeof x === \"string\"` in `check` loses the narrowing — `x` remains `string | number` inside the `if (check)` block."
  },
  {
    id: "type-guards-narrowing-051",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the end of this function?",
    code: `function f(x: string | number | boolean): string {
  if (typeof x === "boolean") {
    x = x ? "yes" : "no";
  }
  // x is ?
  return x;
}`,
    options: ["string | number | boolean", "string | number", "string", "never"],
    correct: 1,
    explanation: "After the `if` block, the `boolean` branch has been reassigned to `string`. The `string | number` cases flow through unchanged. TypeScript merges the types: `string` (from the if branch) | `string | number` (from the else flow) = `string | number`."
  },
  {
    id: "type-guards-narrowing-052",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "Does this compile? Why or why not?",
    code: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function unwrap<T>(r: Result<T>): T {
  if (r.ok) {
    return r.value;
  }
  throw new Error(r.error);
}`,
    options: [
      "Compile error: T cannot be returned without assertion",
      "Compile error: r.value does not exist on the union",
      "Compile error: r.error does not exist on the union",
      "Compiles successfully"
    ],
    correct: 3,
    explanation: "The `ok` property is a boolean discriminant. When `r.ok` is truthy, TypeScript narrows to `{ ok: true; value: T }`, making `r.value` accessible. In the throw branch, `r` is narrowed to `{ ok: false; error: string }`, making `r.error` valid. This compiles."
  },
  {
    id: "type-guards-narrowing-053",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the comment?",
    code: `function f(x: string | number) {
  if (typeof x === "string" && x.length > 0) {
    // x is ?
  }
}`,
    options: ["string | number", "string", "number", "never"],
    correct: 1,
    explanation: "With `&&`, TypeScript applies narrowing left-to-right. After `typeof x === \"string\"`, `x` is `string`. The right-hand side `x.length > 0` then operates on `string`. The narrowing inside the body is `string`."
  },
  {
    id: "type-guards-narrowing-054",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the point marked?",
    code: `function f(x: string | undefined): string {
  x = x ?? "default";
  // x is ?
  return x;
}`,
    options: ["string | undefined", "string", "undefined", "\"default\""],
    correct: 1,
    explanation: "The nullish coalescing assignment `x = x ?? \"default\"` assigns a `string` to `x` in all cases (either the original string or `\"default\"`). TypeScript narrows `x` to `string` after this assignment."
  },
  {
    id: "type-guards-narrowing-055",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the issue with this type guard?",
    code: `function isError(val: unknown): val is Error {
  return val instanceof Error;
}

class CustomError extends Error {}
const e: unknown = new CustomError();
if (isError(e)) {
  // e is Error or CustomError?
}`,
    options: [
      "e is Error — subclasses are not included",
      "e is Error — which includes CustomError via the prototype chain",
      "Compile error: CustomError is not exactly Error",
      "e is unknown — type guards don't work with classes"
    ],
    correct: 1,
    explanation: "`instanceof Error` returns true for any instance whose prototype chain includes `Error.prototype`, including subclasses. TypeScript narrows `e` to `Error` (the declared predicate type), but at runtime `e` is a `CustomError`."
  },
  {
    id: "type-guards-narrowing-056",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the comment in this labeled break scenario?",
    code: `function f(x: string | number | null) {
  outer: {
    if (x === null) break outer;
    if (typeof x === "string") break outer;
    // x is ?
  }
}`,
    options: ["string | number | null", "number", "string | number", "never"],
    correct: 1,
    explanation: "After breaking out for `null` and `string`, the only remaining type is `number`. TypeScript's control flow analysis tracks labeled breaks."
  },
  {
    id: "type-guards-narrowing-057",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "Does TypeScript narrow the type after an assignment in a catch block?",
    code: `let x: string | number = "hello";
try {
  x = 42;
} catch {
  // x is ?
}
// x after try/catch is ?`,
    options: [
      "Inside catch: number; after: number",
      "Inside catch: string | number; after: string | number",
      "Inside catch: number; after: string | number",
      "Inside catch: string; after: string"
    ],
    correct: 1,
    explanation: "TypeScript conservatively assumes that an exception could occur at any point inside a try block, including before the assignment. Therefore inside catch, `x` could still be `string | number`. After the try/catch, it's also `string | number`."
  },
  {
    id: "type-guards-narrowing-058",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the compile-time error here?",
    code: `function assertIsString(val: unknown): asserts val is string {
  // missing implementation
}

let x: unknown = getVal();
assertIsString(x);
x.toUpperCase(); // error?`,
    options: [
      "Error: toUpperCase does not exist on unknown",
      "Error: assertIsString has no implementation",
      "No error — asserts narrows x to string",
      "Error: asserts cannot be used without a throw"
    ],
    correct: 2,
    explanation: "After calling `assertIsString(x)`, TypeScript narrows `x` to `string`. Even with no body (or an empty body in an overload), the call site sees `x` as `string`. `toUpperCase()` compiles. Note: the lack of an actual throw is a runtime (not compile-time) concern."
  },
  {
    id: "type-guards-narrowing-059",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at each comment?",
    code: `function f(x: string | number) {
  let isStr = typeof x === "string";
  // (A) x is ?
  if (isStr) {
    // (B) x is ?
  }
}`,
    options: [
      "(A) string | number; (B) string",
      "(A) string | number; (B) string | number",
      "(A) string; (B) string",
      "(A) string; (B) string | number"
    ],
    correct: 1,
    explanation: "TypeScript does not narrow `x` through intermediate boolean variables. At both (A) and (B), `x` remains `string | number`. Narrowing only flows directly from inline guard expressions."
  },
  {
    id: "type-guards-narrowing-060",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `result` here?",
    code: `type Ok<T> = { ok: true; value: T };
type Err = { ok: false; error: string };
type Result<T> = Ok<T> | Err;

function getVal<T>(r: Result<T>): T | string {
  return r.ok ? r.value : r.error;
}`,
    options: ["T | string", "T", "string", "Compile error"],
    correct: 0,
    explanation: "In the ternary, `r.ok` discriminates: true branch → `r` is `Ok<T>`, returning `r.value` (type `T`); false branch → `r` is `Err`, returning `r.error` (type `string`). The overall return type is `T | string`."
  },
  {
    id: "type-guards-narrowing-061",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What does TypeScript infer the type of `x` to be after this?",
    code: `function f(x: never): string {
  return x; // valid?
}`,
    options: [
      "Compile error: never cannot be returned as string",
      "Valid: never is assignable to all types",
      "Valid: never widens to string",
      "Compile error: never functions cannot return"
    ],
    correct: 1,
    explanation: "`never` is assignable to every type. Since `x` is `never`, returning it as `string` is valid. This is how exhaustive checks work — code after all cases are handled is unreachable and `never` satisfies any return type."
  },
  {
    id: "type-guards-narrowing-062",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "Does narrowing persist across function boundaries?",
    code: `function f(x: string | null) {
  if (x !== null) {
    setTimeout(() => {
      console.log(x.toUpperCase()); // x inside callback
    }, 0);
  }
}`,
    options: [
      "Yes, x is narrowed to string inside the callback",
      "No, narrowing is lost in callbacks — x is string | null",
      "Compile error: callbacks cannot close over narrowed variables",
      "Depends on the TypeScript version"
    ],
    correct: 0,
    explanation: "TypeScript does maintain narrowing inside immediately-invoked closures and callbacks when the narrowed variable is not reassigned between the guard and the closure. Here `x` is narrowed to `string` inside the callback. (Note: for `let` variables that could be reassigned, TypeScript may be more conservative.)"
  },
  {
    id: "type-guards-narrowing-063",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What happens when you use a type predicate that lies?",
    code: `function isString(val: unknown): val is string {
  return true; // always returns true
}

const x: unknown = 42;
if (isString(x)) {
  console.log(x.toUpperCase()); // runtime?
}`,
    options: [
      "Compile error: the predicate implementation is wrong",
      "No compile error; runtime TypeError when toUpperCase is called on 42",
      "No error at all — TypeScript verifies the implementation",
      "Runtime error thrown by TypeScript's runtime guard"
    ],
    correct: 1,
    explanation: "TypeScript trusts the type predicate annotation without verifying the implementation. A lying guard compiles fine but causes a runtime `TypeError` — `(42).toUpperCase is not a function`."
  },
  {
    id: "type-guards-narrowing-064",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the comment?",
    code: `type A = { a: string };
type B = { b: number };
type C = { a: string; b: number };

function f(x: A | B | C) {
  if ("a" in x && "b" in x) {
    // x is ?
  }
}`,
    options: ["A | B | C", "C", "A | C", "B | C"],
    correct: 2,
    explanation: "The `\"a\" in x` narrows to types with an `a` property: `A | C`. The `\"b\" in x` then further narrows to types with a `b` property among `A | C`. `C` has `b`, but `A` does not — however, `A` could have additional properties at runtime. TypeScript's narrowing keeps `A | C` because TypeScript's structural typing allows `A` values to also have `b` at runtime. The type remains `A | C` after both checks."
  },
  {
    id: "type-guards-narrowing-065",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the output / compile result?",
    code: `type Direction = "north" | "south" | "east" | "west";

function assertNever(x: never): never {
  throw new Error("Unexpected: " + x);
}

function f(d: Direction): string {
  switch (d) {
    case "north": return "N";
    case "south": return "S";
    case "east": return "E";
    case "west": return "W";
    default: return assertNever(d);
  }
}`,
    options: [
      "Compile error: assertNever receives never but d could be string",
      "Compiles fine; assertNever is dead code",
      "Runtime error: default is always reached",
      "Compile error: switch must not have a default"
    ],
    correct: 1,
    explanation: "All four cases are handled, so in the `default` branch `d` has type `never`. Passing `never` to `assertNever(x: never)` is valid. The function compiles and the default branch is unreachable dead code."
  },
  {
    id: "type-guards-narrowing-066",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the difference between `asserts x` and `asserts x is T`?",
    options: [
      "`asserts x` narrows x to its non-nullable type; `asserts x is T` narrows to exactly T",
      "`asserts x` only throws; `asserts x is T` can return normally",
      "They are identical",
      "`asserts x` narrows to `true`; `asserts x is T` has no effect"
    ],
    correct: 0,
    explanation: "`asserts x` (without `is T`) narrows `x` to its truthy / non-nullable equivalent (removes `null`, `undefined`, and `false`). `asserts x is T` narrows `x` to the specific type `T`. Both require the function to throw rather than return when the assertion fails."
  },
  {
    id: "type-guards-narrowing-067",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` at the comment — note the `let` vs `const`?",
    code: `function f(cond: boolean) {
  let x: string | number = cond ? "hi" : 1;
  // x: string | number
  const callback = () => {
    console.log(x);
    // x inside callback is ?
  };
}`,
    options: ["string | number", "string", "number", "string | number | undefined"],
    correct: 0,
    explanation: "Because `x` is a `let` variable that could be reassigned after the closure is created, TypeScript widens the captured type to `string | number` inside the callback. If `x` were `const`, TypeScript could narrow it more precisely."
  },
  {
    id: "type-guards-narrowing-068",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What does this compile to / what is the error?",
    code: `function f(x: string | number): void {
  if (typeof x === "string") {
    // x: string
  } else if (typeof x === "number") {
    // x: number
  } else {
    const check: never = x; // x is ?
  }
}`,
    options: [
      "Compiles; x is never in the else branch",
      "Compile error: x is string | number, not never",
      "Compile error: never cannot be assigned to a variable",
      "Compiles but check is unused warning"
    ],
    correct: 0,
    explanation: "After handling `string` and `number`, all members of the union are exhausted. The else branch is unreachable and `x` has type `never`. Assigning `never` to `const check: never` is valid and this is a common exhaustiveness pattern."
  },
  {
    id: "type-guards-narrowing-069",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the compile result of this assertion function used as a method?",
    code: `class Validator {
  assertString(val: unknown): asserts val is string {
    if (typeof val !== "string") throw new Error();
  }
}

const v = new Validator();
let x: unknown = getData();
v.assertString(x);
x.toUpperCase(); // valid?`,
    options: [
      "Compile error: asserts only works on standalone functions",
      "Compile error: x is still unknown after a method call",
      "Valid: x is narrowed to string after the method call",
      "Valid but only if the method is static"
    ],
    correct: 2,
    explanation: "Assertion functions (`asserts`) work on both standalone functions and class methods. After `v.assertString(x)`, TypeScript narrows `x` to `string`. `toUpperCase()` is valid."
  },
  {
    id: "type-guards-narrowing-070",
    module: "type-guards-narrowing",
    difficulty: 3,
    question: "What is the type of `x` after the optional chaining and nullish assignment?",
    code: `interface Config {
  timeout?: number;
}

function normalize(cfg: Config) {
  cfg.timeout ??= 5000;
  // cfg.timeout is ?
}`,
    options: ["number | undefined", "number", "5000", "undefined"],
    correct: 1,
    explanation: "The logical nullish assignment `??=` assigns the right-hand side only when the left-hand side is `null` or `undefined`. After `cfg.timeout ??= 5000`, TypeScript narrows `cfg.timeout` to `number` because it's guaranteed to be set."
  },
];
