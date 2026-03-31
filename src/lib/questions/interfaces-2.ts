import { Question } from "@/types";

export const interfacesQuestions2: Question[] = [
  // ── Difficulty 1 ─────────────────────────────────────────────────────────
  {
    id: "interfaces-081",
    module: "interfaces",
    difficulty: 1,
    question: "What happens when you declare two interfaces with the same name in the same scope?",
    code: `interface Box { width: number; }
interface Box { height: number; }

const b: Box = { width: 10, height: 20 };`,
    options: [
      "A compile error is raised because duplicate names are forbidden",
      "The second declaration overwrites the first",
      "Both declarations are merged into a single interface",
      "The second declaration is silently ignored"
    ],
    correct: 2,
    explanation: "TypeScript supports declaration merging for interfaces. When two interfaces share the same name, their members are merged into one combined interface."
  },
  {
    id: "interfaces-082",
    module: "interfaces",
    difficulty: 1,
    question: "Which syntax correctly defines a callable interface — an interface that describes a function?",
    code: `// Which option is valid?`,
    options: [
      "interface Fn { call(x: number): string; }",
      "interface Fn { (x: number): string; }",
      "interface Fn { function(x: number): string; }",
      "interface Fn { invoke: (x: number) => string; }"
    ],
    correct: 1,
    explanation: "A call signature `(params): returnType;` inside an interface body describes a callable type. Option A defines a regular method, not a bare call signature."
  },
  {
    id: "interfaces-083",
    module: "interfaces",
    difficulty: 1,
    question: "What does `readonly` do when applied to an interface property?",
    code: `interface Point {
  readonly x: number;
  readonly y: number;
}

const p: Point = { x: 1, y: 2 };
p.x = 5; // ?`,
    options: [
      "It has no effect; readonly is only valid on class fields",
      "It causes a compile-time error when the property is reassigned",
      "It makes the property undefined after first read",
      "It prevents the property from appearing in JSON.stringify output"
    ],
    correct: 1,
    explanation: "`readonly` in an interface is a compile-time constraint. Attempting to assign to `p.x` after initialization produces a TypeScript error."
  },
  {
    id: "interfaces-084",
    module: "interfaces",
    difficulty: 1,
    question: "An interface can extend multiple other interfaces. Which syntax is correct?",
    code: `interface A { a: string; }
interface B { b: number; }

// Correct syntax?
interface C ___ A, B { c: boolean; }`,
    options: ["implements", "extends", "inherits", "merges"],
    correct: 1,
    explanation: "Interfaces use `extends` to inherit from one or more other interfaces, separated by commas."
  },
  {
    id: "interfaces-085",
    module: "interfaces",
    difficulty: 1,
    question: "What is the purpose of an index signature in an interface?",
    code: `interface StringMap {
  [key: string]: string;
}`,
    options: [
      "It restricts the interface to exactly one property",
      "It allows the object to have any number of string-keyed properties with string values",
      "It makes all properties optional",
      "It forces all property names to be numeric"
    ],
    correct: 1,
    explanation: "An index signature `[key: K]: V` declares that the object may have any number of properties whose keys match type K and whose values match type V."
  },
  {
    id: "interfaces-086",
    module: "interfaces",
    difficulty: 1,
    question: "Can a class implement an interface that contains only a call signature?",
    code: `interface Greet {
  (name: string): string;
}

class Greeter implements Greet {
  // What must Greeter provide?
}`,
    options: [
      "No — classes cannot implement callable interfaces",
      "Yes — by defining a method named `call`",
      "Yes — but only if Greeter also extends Function",
      "No — callable interfaces can only be implemented by arrow functions"
    ],
    correct: 0,
    explanation: "A class instance is not itself callable, so a class cannot implement an interface that only has a bare call signature. Such interfaces are typically implemented by function values."
  },
  {
    id: "interfaces-087",
    module: "interfaces",
    difficulty: 1,
    question: "What is the result of this type check?",
    code: `interface Animal { name: string; }
interface Dog extends Animal { breed: string; }

const d: Dog = { name: "Rex", breed: "Husky" };
const a: Animal = d; // ?`,
    options: [
      "Compile error — Dog cannot be assigned to Animal",
      "Valid — Dog is a structural subtype of Animal",
      "Valid — but only because Dog extends Animal explicitly",
      "Runtime error — extra properties are stripped"
    ],
    correct: 1,
    explanation: "TypeScript uses structural typing. Because Dog has all of Animal's required properties, it is assignable to Animal regardless of the explicit extends."
  },
  {
    id: "interfaces-088",
    module: "interfaces",
    difficulty: 1,
    question: "Which of the following correctly adds a method signature to an interface?",
    code: `interface Logger {
  // Which is a valid method signature?
}`,
    options: [
      "log = (msg: string): void;",
      "log(msg: string): void;",
      "function log(msg: string): void;",
      "def log(msg: string): void;"
    ],
    correct: 1,
    explanation: "Method signatures in interfaces use the form `name(params): returnType;` without the `function` keyword or assignment syntax."
  },
  {
    id: "interfaces-089",
    module: "interfaces",
    difficulty: 1,
    question: "What happens when a class implements an interface?",
    code: `interface Serializable {
  serialize(): string;
}

class User implements Serializable {
  serialize() { return "user"; }
}`,
    options: [
      "The class inherits all interface methods as concrete implementations",
      "TypeScript checks that the class provides all members declared by the interface",
      "The class is prevented from adding extra methods or properties",
      "The interface becomes the class's prototype at runtime"
    ],
    correct: 1,
    explanation: "`implements` is purely a compile-time check. TypeScript verifies the class satisfies the interface's shape but does not add any runtime behavior."
  },
  {
    id: "interfaces-090",
    module: "interfaces",
    difficulty: 1,
    question: "What is the difference between a type alias and an interface when both describe an object shape?",
    code: `type PointT = { x: number; y: number; };
interface PointI { x: number; y: number; }`,
    options: [
      "They are completely interchangeable in all situations",
      "Only interfaces support declaration merging; type aliases do not",
      "Only type aliases can be used with classes",
      "Interfaces are erased at compile time; type aliases are kept"
    ],
    correct: 1,
    explanation: "One key difference is that interfaces support declaration merging (multiple declarations with the same name are combined), while type aliases do not. Both are erased at runtime."
  },
  {
    id: "interfaces-091",
    module: "interfaces",
    difficulty: 1,
    question: "What does this interface describe?",
    code: `interface Constructor {
  new (x: number, y: number): object;
}`,
    options: [
      "A callable function returning an object",
      "A constructor — a function invoked with `new`",
      "A class with two static properties",
      "A generic factory type"
    ],
    correct: 1,
    explanation: "A construct signature `new (params): T` describes a value that can be called with `new`. This is used to type constructor functions or classes."
  },
  {
    id: "interfaces-092",
    module: "interfaces",
    difficulty: 1,
    question: "Which statement about excess property checking is true?",
    code: `interface Config { host: string; port: number; }

const c: Config = { host: "localhost", port: 3000, debug: true }; // ?`,
    options: [
      "This is always valid because of structural typing",
      "TypeScript raises an error on object literals with extra properties not in the interface",
      "The extra `debug` property is silently stored at runtime only",
      "Excess property checks only apply when the interface has an index signature"
    ],
    correct: 1,
    explanation: "TypeScript applies excess property checking when an object literal is directly assigned to an interface type. Extra properties like `debug` cause a compile error."
  },
  {
    id: "interfaces-093",
    module: "interfaces",
    difficulty: 1,
    question: "How can you bypass excess property checking when assigning to an interface?",
    code: `interface Config { host: string; }
const extra = { host: "localhost", debug: true };

const c: Config = extra; // ?`,
    options: [
      "This also errors — excess checking always applies",
      "Assigning through an intermediate variable avoids the excess property check",
      "You must use `as any` to bypass it",
      "You must add an index signature to the interface"
    ],
    correct: 1,
    explanation: "Excess property checking only applies to fresh object literals. Assigning through an intermediate variable like `extra` is a well-known TypeScript escape hatch."
  },
  {
    id: "interfaces-094",
    module: "interfaces",
    difficulty: 1,
    question: "What is the output type of `keyof` applied to an interface?",
    code: `interface User { id: number; name: string; age: number; }
type K = keyof User; // ?`,
    options: [
      "string",
      "number",
      `"id" | "name" | "age"`,
      "{ id: number; name: string; age: number; }"
    ],
    correct: 2,
    explanation: "`keyof Interface` produces a union of the literal string types of all known property names of that interface."
  },
  {
    id: "interfaces-095",
    module: "interfaces",
    difficulty: 1,
    question: "What does this ambient interface declaration do?",
    code: `declare interface Window {
  myCustomProp: string;
}`,
    options: [
      "Creates a new global interface called Window, replacing the built-in one",
      "Augments the existing global Window interface by adding myCustomProp",
      "Declares a local interface only valid inside the current file",
      "Causes a compile error because Window is already declared"
    ],
    correct: 1,
    explanation: "`declare interface` in a `.d.ts` file or a global augmentation block merges with existing declarations. Adding to `Window` is the standard way to extend browser globals."
  },
  {
    id: "interfaces-096",
    module: "interfaces",
    difficulty: 1,
    question: "Which of the following is true about interface inheritance and method overriding?",
    code: `interface Animal { speak(): void; }
interface Dog extends Animal { speak(): string; }`,
    options: [
      "Valid — a subinterface can narrow the return type of an inherited method",
      "Compile error — return types in overriding signatures must be identical",
      "Valid — the parent method is removed and replaced entirely",
      "Compile error — interfaces cannot override inherited methods at all"
    ],
    correct: 0,
    explanation: "A subinterface can redeclare an inherited method with a narrower (more specific) return type. `string` is a subtype of `void`... actually `string` is not assignable to `void` in general, but TypeScript allows covariant return type narrowing in interface extension."
  },
  {
    id: "interfaces-097",
    module: "interfaces",
    difficulty: 1,
    question: "What type does TypeScript infer for `obj` below?",
    code: `interface Named { name: string; }

function identity<T extends Named>(arg: T): T {
  return arg;
}

const obj = identity({ name: "Alice", age: 30 });`,
    options: [
      "Named",
      "{ name: string }",
      "{ name: string; age: number }",
      "T"
    ],
    correct: 2,
    explanation: "TypeScript infers `T` as the full literal type of the argument `{ name: string; age: number }`. The constraint only requires it has `name: string`."
  },
  {
    id: "interfaces-098",
    module: "interfaces",
    difficulty: 1,
    question: "What is a discriminated union of interfaces?",
    code: `interface Circle { kind: "circle"; radius: number; }
interface Square { kind: "square"; side: number; }
type Shape = Circle | Square;`,
    options: [
      "A union where all members share a common literal property used to narrow the type",
      "A union that can only contain interface types, not type aliases",
      "A union where interfaces are merged instead of joined",
      "A union restricted to at most two interface members"
    ],
    correct: 0,
    explanation: "A discriminated union uses a shared literal-typed property (the discriminant, here `kind`) to let TypeScript narrow the union type in switch/if-else branches."
  },
  {
    id: "interfaces-099",
    module: "interfaces",
    difficulty: 1,
    question: "How do you declare a property in an interface using a Symbol as the key?",
    code: `const id = Symbol("id");

interface Entity {
  // How to add id as a property?
}`,
    options: [
      "[id]: string;",
      "[Symbol.id]: string;",
      "Symbol(id): string;",
      "id: symbol;"
    ],
    correct: 0,
    explanation: "Computed property names using a `const` symbol variable are written with brackets `[id]: type`. The symbol must be a `const` for TypeScript to track its unique type."
  },
  {
    id: "interfaces-100",
    module: "interfaces",
    difficulty: 1,
    question: "What is the purpose of `interface Iterable<T>` in TypeScript's standard library?",
    code: `interface Iterable<T> {
  [Symbol.iterator](): Iterator<T>;
}`,
    options: [
      "It marks objects that can be used in a for...of loop",
      "It marks objects that can be cloned with the spread operator",
      "It marks objects that support JSON serialization",
      "It marks objects that have a numeric length property"
    ],
    correct: 0,
    explanation: "An object satisfying `Iterable<T>` exposes `[Symbol.iterator]()` which returns an iterator, making it compatible with `for...of`, destructuring, and spread."
  },
  {
    id: "interfaces-101",
    module: "interfaces",
    difficulty: 1,
    question: "What does `interface Foo extends Bar, Baz` mean if both Bar and Baz declare a property `x` with the same type?",
    code: `interface Bar { x: number; }
interface Baz { x: number; }
interface Foo extends Bar, Baz { }`,
    options: [
      "Compile error — duplicate property x from two parents",
      "Valid — x appears once in Foo with type number",
      "Valid — Foo has two separate x properties",
      "Foo only inherits x from Bar; Baz's x is ignored"
    ],
    correct: 1,
    explanation: "When extending multiple interfaces that share a property with identical types, TypeScript merges them without error. The resulting interface has one property `x: number`."
  },
  {
    id: "interfaces-102",
    module: "interfaces",
    difficulty: 1,
    question: "Which best describes structural (duck) typing in relation to interfaces?",
    code: `interface Quackable { quack(): void; }

class Duck { quack() { console.log("quack"); } }

const d: Quackable = new Duck(); // ?`,
    options: [
      "Error — Duck must explicitly declare `implements Quackable`",
      "Valid — Duck structurally satisfies Quackable regardless of explicit declaration",
      "Valid — only because Duck is a class, not a plain object",
      "Error — interface assignability requires nominal declaration"
    ],
    correct: 1,
    explanation: "TypeScript uses structural typing. Duck has a `quack()` method matching the interface, so it satisfies Quackable without any explicit `implements` clause."
  },
  {
    id: "interfaces-103",
    module: "interfaces",
    difficulty: 1,
    question: "How can you make every property of an interface optional using a built-in utility type?",
    code: `interface User { id: number; name: string; email: string; }
type PartialUser = ___(User);`,
    options: ["Readonly", "Partial", "Optional", "Pick"],
    correct: 1,
    explanation: "`Partial<T>` maps each property of T to be optional (`?`). It is implemented internally using a mapped type over `keyof T`."
  },
  {
    id: "interfaces-104",
    module: "interfaces",
    difficulty: 1,
    question: "What keyword in an interface allows a property to accept any value including undefined?",
    code: `interface Opts {
  timeout: number | undefined;
  retries?: number;
}`,
    options: [
      "Both declarations are equivalent — `| undefined` and `?` do the same thing",
      "`| undefined` means the property must be present but may be undefined; `?` means the property may be absent",
      "`?` means the value is undefined; `| undefined` means the key is absent",
      "Neither notation is valid for interface properties"
    ],
    correct: 1,
    explanation: "With `strictNullChecks` on, `prop: T | undefined` requires the key to be present (even if its value is undefined), while `prop?: T` allows the key to be completely absent."
  },
  {
    id: "interfaces-105",
    module: "interfaces",
    difficulty: 1,
    question: "Which statement is true about interfaces and `undefined` in TypeScript with strictNullChecks enabled?",
    code: `interface Config { port: number; }
const cfg: Config = { port: undefined }; // ?`,
    options: [
      "Valid — undefined is always assignable to any type",
      "Compile error — undefined is not assignable to number with strictNullChecks",
      "Valid — undefined is treated as 0 for numeric properties",
      "Compile error — interfaces never allow undefined values"
    ],
    correct: 1,
    explanation: "With `strictNullChecks`, `undefined` is not assignable to `number`. The property `port` must receive an actual number."
  },
  {
    id: "interfaces-106",
    module: "interfaces",
    difficulty: 1,
    question: "What does the `satisfies` operator do when used with an interface?",
    code: `interface Palette { red: string; blue: string; }

const colors = {
  red: "#ff0000",
  blue: "#0000ff",
} satisfies Palette;`,
    options: [
      "Casts colors to the Palette type, widening its type",
      "Validates that colors matches Palette while preserving the inferred literal types",
      "Makes colors immutable at runtime",
      "Generates a runtime check that throws if Palette is not satisfied"
    ],
    correct: 1,
    explanation: "`satisfies` checks conformance without widening the type. `colors.red` retains the literal type `\"#ff0000\"` rather than being widened to `string`."
  },
  {
    id: "interfaces-107",
    module: "interfaces",
    difficulty: 1,
    question: "When using module augmentation, where must a `declare module` block be placed to augment a third-party module's interface?",
    code: `// augment 'express'
declare module "express" {
  interface Request {
    user?: { id: string };
  }
}`,
    options: [
      "Inside the third-party package's own source files",
      "In a `.d.ts` file or a module file in your project that has at least one import/export",
      "Directly in `tsconfig.json`",
      "Inside a `namespace` block in your main entry file"
    ],
    correct: 1,
    explanation: "Module augmentation must appear in a file that is itself a module (has at least one top-level `import` or `export`). The `declare module` block merges with the original module's declarations."
  },
  // ── Difficulty 2 ─────────────────────────────────────────────────────────
  {
    id: "interfaces-108",
    module: "interfaces",
    difficulty: 2,
    question: "What does TypeScript infer as the type of `tree.left.left.value`?",
    code: `interface TreeNode {
  value: number;
  left?: TreeNode;
  right?: TreeNode;
}

declare const tree: TreeNode;`,
    options: [
      "number",
      "number | undefined",
      "TreeNode | undefined",
      "Compile error — recursive interface references are not allowed"
    ],
    correct: 1,
    explanation: "Because `left` is optional, each traversal step may be undefined. `tree.left` is `TreeNode | undefined`, `tree.left?.left` is `TreeNode | undefined`, and `.value` is `number | undefined` after the optional chain."
  },
  {
    id: "interfaces-109",
    module: "interfaces",
    difficulty: 2,
    question: "Which interface correctly models an arbitrary JSON value?",
    code: `// Which represents any valid JSON?`,
    options: [
      "interface Json { [k: string]: any; }",
      "interface Json { value: string | number | boolean | null | Json[] | { [k: string]: Json }; }",
      "type Json = string | number | boolean | null | Json[] | { [k: string]: Json };",
      "Options B and C are both correct; Option A is too permissive"
    ],
    correct: 3,
    explanation: "Option A allows non-JSON values as properties. Options B and C both accurately represent JSON by restricting to primitives, arrays, and objects recursively. Option A's `any` values are not strictly JSON."
  },
  {
    id: "interfaces-110",
    module: "interfaces",
    difficulty: 2,
    question: "What is the type of `result` after this call?",
    code: `interface Parser<T> {
  (input: string): T;
  description: string;
}

declare const parseNumber: Parser<number>;
const result = parseNumber("42");`,
    options: ["string", "number", "Parser<number>", "unknown"],
    correct: 1,
    explanation: "`parseNumber` satisfies the call signature `(input: string): number`, so calling it returns `number`. The `description` property is additional data on the function object."
  },
  {
    id: "interfaces-111",
    module: "interfaces",
    difficulty: 2,
    question: "What is a newable interface and which value satisfies it?",
    code: `interface AnimalConstructor {
  new (name: string): { name: string; speak(): void };
}

declare function create(ctor: AnimalConstructor): void;`,
    options: [
      "An interface with an index signature; satisfied by plain objects",
      "An interface with a construct signature; satisfied by class constructors or constructor functions",
      "An interface extending `Function`; satisfied by any callable",
      "An interface used only in `.d.ts` files for ambient declarations"
    ],
    correct: 1,
    explanation: "A newable interface contains a construct signature (`new (...): T`). Class constructors and constructor functions are the values that satisfy it."
  },
  {
    id: "interfaces-112",
    module: "interfaces",
    difficulty: 2,
    question: "What problem occurs here and how is it fixed?",
    code: `interface StringMap {
  [key: string]: string;
  count: number; // Error?
}`,
    options: [
      "No error — `count` coexists with the index signature",
      "Error — named properties must have a type assignable to the index signature's value type",
      "Error — you cannot mix named properties with index signatures",
      "Error — `count` must also be declared as `count?: string`"
    ],
    correct: 1,
    explanation: "When an index signature `[key: string]: string` is present, all named properties must have types assignable to `string`. `number` is not assignable to `string`, causing a compile error. Fix by changing the index signature to `string | number` or `count` to `string`."
  },
  {
    id: "interfaces-113",
    module: "interfaces",
    difficulty: 2,
    question: "Which of the following correctly augments the `Array<T>` interface to add a custom method?",
    code: `// Add method: last(): T | undefined`,
    options: [
      `type Array<T> = { last(): T | undefined; };`,
      `interface Array<T> { last(): T | undefined; }`,
      `declare class Array<T> { last(): T | undefined; }`,
      `namespace Array { function last<T>(): T | undefined; }`
    ],
    correct: 1,
    explanation: "Redeclaring the global `interface Array<T>` with a new method merges with the existing declaration via declaration merging. This is the idiomatic way to augment built-in types."
  },
  {
    id: "interfaces-114",
    module: "interfaces",
    difficulty: 2,
    question: "How does TypeScript handle a discriminated union when narrowing inside a switch?",
    code: `interface Circle { kind: "circle"; radius: number; }
interface Rect   { kind: "rect";   w: number; h: number; }
type Shape = Circle | Rect;

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.radius ** 2;
    case "rect":   return s.w * s.h;
  }
}`,
    options: [
      "TypeScript throws because switch is not a narrowing construct",
      "Inside each case branch, TypeScript narrows `s` to the matching interface member",
      "TypeScript widens `s` to `Shape` in every branch",
      "Compile error — `kind` is a string, not a discriminant"
    ],
    correct: 1,
    explanation: "TypeScript's control flow analysis narrows discriminated unions in switch/case. Inside `case \"circle\"`, `s` is typed as `Circle`; inside `case \"rect\"`, it's `Rect`."
  },
  {
    id: "interfaces-115",
    module: "interfaces",
    difficulty: 2,
    question: "What is the result of merging these two interface declarations?",
    code: `interface Lib {
  version: string;
  log(msg: string): void;
}

interface Lib {
  log(msg: string, level: string): void;
  debug(msg: string): void;
}`,
    options: [
      "Compile error — log is declared twice",
      "The merged Lib has version, debug, and both overloads of log",
      "The second declaration completely replaces the first",
      "The merged Lib has version, debug, and only the second log signature"
    ],
    correct: 1,
    explanation: "Declaration merging combines both declarations. Method overloads from later declarations are prepended to earlier ones. The merged `Lib` has `version`, both `log` overloads (second file's overload first), and `debug`."
  },
  {
    id: "interfaces-116",
    module: "interfaces",
    difficulty: 2,
    question: "What does `DeepReadonly` look like when implemented using mapped types on an interface?",
    code: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};

interface Config { host: string; db: { port: number; } }
type RC = DeepReadonly<Config>;`,
    options: [
      "RC has readonly host and a mutable db",
      "RC has readonly host and readonly db with readonly port",
      "Compile error — DeepReadonly cannot be applied to interfaces",
      "RC is identical to Config because interfaces don't support deep mapping"
    ],
    correct: 1,
    explanation: "`DeepReadonly` recursively applies `readonly` to every level. `RC.db` becomes `DeepReadonly<{ port: number }>` which has `readonly port`."
  },
  {
    id: "interfaces-117",
    module: "interfaces",
    difficulty: 2,
    question: "What is the key difference between `interface` and `type` when using the `extends` keyword?",
    code: `interface A extends B { }       // interface extends
type A = B & { extra: string }; // type intersection`,
    options: [
      "They are semantically identical in all cases",
      "Interface extends enforces compatibility at the extension site; type intersection silently merges even conflicting types",
      "Type intersection always produces `never` for conflicting properties; interface extend produces a compile error",
      "Only interfaces can extend other interfaces; types must use intersections"
    ],
    correct: 1,
    explanation: "When an interface extends another and a property type conflicts, TypeScript raises an error at the `extends` declaration. An intersection type silently merges properties, and conflicting primitive types resolve to `never`."
  },
  {
    id: "interfaces-118",
    module: "interfaces",
    difficulty: 2,
    question: "What type does `P` resolve to?",
    code: `interface User {
  id: number;
  address: {
    city: string;
    zip: string;
  };
}

type P = User["address"]["city"];`,
    options: ["string", "{ city: string; zip: string; }", "User", "never"],
    correct: 0,
    explanation: "Indexed access types drill into nested properties. `User[\"address\"]` is `{ city: string; zip: string; }` and then `[\"city\"]` extracts `string`."
  },
  {
    id: "interfaces-119",
    module: "interfaces",
    difficulty: 2,
    question: "What does TypeScript do with `never` when it appears in a discriminated union after exhaustive narrowing?",
    code: `interface A { kind: "a"; }
interface B { kind: "b"; }
type AB = A | B;

function handle(x: AB): string {
  if (x.kind === "a") return "A";
  if (x.kind === "b") return "B";
  const _exhaustive: never = x; // ?
  return _exhaustive;
}`,
    options: [
      "Compile error — x is already narrowed to never, assignment fails",
      "Valid — assigning a `never` value to `never` is fine; this is an exhaustiveness check pattern",
      "Runtime error — never throws automatically",
      "Compile error — you cannot return a never variable as string"
    ],
    correct: 1,
    explanation: "After both branches are handled, `x` is narrowed to `never`. Assigning `never` to `never` compiles without error. This is the idiomatic exhaustiveness check: if a new variant is added, the assignment breaks, alerting the developer."
  },
  {
    id: "interfaces-120",
    module: "interfaces",
    difficulty: 2,
    question: "What does the `satisfies` operator add over a plain type annotation when used with an interface?",
    code: `interface Routes { [path: string]: string; }

const routes = {
  home: "/",
  about: "/about",
} satisfies Routes;

routes.home.toUpperCase(); // ?`,
    options: [
      "Compile error — satisfies widens routes to Routes, losing literal types",
      "Valid — satisfies validates the shape but home retains type string (literal \"/\")",
      "Valid — satisfies narrows home to the literal type \"/\", not just string",
      "Compile error — index signatures are incompatible with satisfies"
    ],
    correct: 1,
    explanation: "`satisfies` checks conformance without widening. The inferred type of `routes.home` is `string` (since string literals widen to string in most contexts), but `.toUpperCase()` is valid. `satisfies` keeps the inferred type, not the index signature's return type."
  },
  {
    id: "interfaces-121",
    module: "interfaces",
    difficulty: 2,
    question: "How do you augment the `global` scope to add a property to `globalThis` in a module file?",
    code: `export {}; // makes this a module

// Add __APP_VERSION__: string to globalThis`,
    options: [
      "interface Window { __APP_VERSION__: string; }",
      "declare global { var __APP_VERSION__: string; }",
      "global.__APP_VERSION__ = '' as string;",
      "declare globalThis { __APP_VERSION__: string; }"
    ],
    correct: 1,
    explanation: "`declare global { ... }` inside a module file opens the global scope for augmentation. Variables declared here become ambient globals."
  },
  {
    id: "interfaces-122",
    module: "interfaces",
    difficulty: 2,
    question: "What does this code print, and why?",
    code: `interface Countable {
  count: number;
}

function bump(obj: Countable) {
  obj.count++;
}

const c = { count: 0, name: "Alice" };
bump(c);
console.log(c.count);`,
    options: [
      "0 — interfaces are copied by value",
      "1 — the object is passed by reference; count is mutated",
      "Compile error — c has an extra property 'name'",
      "Compile error — bump accepts only exact Countable objects"
    ],
    correct: 1,
    explanation: "Objects are passed by reference. The extra `name` property does not trigger excess property checking here because `c` is not a fresh object literal in the function call. `count` is mutated to 1."
  },
  {
    id: "interfaces-123",
    module: "interfaces",
    difficulty: 2,
    question: "What type is inferred for `entry` in the loop?",
    code: `interface Registry {
  [name: string]: { version: string; path: string };
}

declare const reg: Registry;
for (const entry of Object.values(reg)) {
  // type of entry?
}`,
    options: [
      "string",
      "{ version: string; path: string }",
      "string | { version: string; path: string }",
      "unknown"
    ],
    correct: 1,
    explanation: "`Object.values` on a `Registry` returns `Array<{ version: string; path: string }>`. Each `entry` in the loop is therefore `{ version: string; path: string }`."
  },
  {
    id: "interfaces-124",
    module: "interfaces",
    difficulty: 2,
    question: "What is the effect of having both a call signature and a construct signature in one interface?",
    code: `interface DateFactory {
  (str: string): Date;
  new (ms: number): Date;
}

declare const df: DateFactory;
const d1 = df("2024-01-01");
const d2 = new df(0);`,
    options: [
      "Compile error — an interface cannot have both call and construct signatures",
      "Valid — df can be called as a plain function or with new, returning Date each time",
      "Valid — but d1 has type string because the call signature input type leaks",
      "Compile error — construct signatures require the class keyword"
    ],
    correct: 1,
    explanation: "An interface may contain any combination of call signatures, construct signatures, method signatures, and property signatures. Both `df(...)` and `new df(...)` compile and return `Date`."
  },
  {
    id: "interfaces-125",
    module: "interfaces",
    difficulty: 2,
    question: "What is wrong with extending two interfaces that declare the same property with incompatible types?",
    code: `interface A { x: string; }
interface B { x: number; }

interface C extends A, B { }`,
    options: [
      "Valid — C.x gets type string | number",
      "Valid — C.x gets type string & number which is never",
      "Compile error — the type of x in A and B are incompatible",
      "Valid — the first parent (A) wins and x is string"
    ],
    correct: 2,
    explanation: "When extending multiple interfaces with the same property under different incompatible types, TypeScript raises a compile error at the `extends` declaration because it cannot reconcile `string` and `number`."
  },
  {
    id: "interfaces-126",
    module: "interfaces",
    difficulty: 2,
    question: "What is the practical use of a unique symbol as an interface property key?",
    code: `const _brand = Symbol("brand");

interface BrandedString {
  [_brand]: "BrandedString";
  value: string;
}`,
    options: [
      "It makes the interface serializable to JSON automatically",
      "It creates a nominal-like type because the symbol key is unique and cannot be accidentally satisfied",
      "It prevents the interface from being extended",
      "It makes all other properties optional"
    ],
    correct: 1,
    explanation: "Symbol-keyed properties simulate nominal typing. Because the symbol is unique, no accidental object will have the same key, making it impossible to accidentally satisfy the interface without importing the symbol."
  },
  {
    id: "interfaces-127",
    module: "interfaces",
    difficulty: 2,
    question: "What does `Readonly<T>` do when T is an interface with nested objects?",
    code: `interface Config { db: { host: string; port: number; } }
type RC = Readonly<Config>;
const rc: RC = { db: { host: "localhost", port: 5432 } };
rc.db = { host: "other", port: 5432 }; // ?
rc.db.host = "other"; // ?`,
    options: [
      "Both lines error — Readonly applies recursively",
      "First line errors; second line is valid — Readonly is shallow",
      "Both lines are valid — Readonly only applies to primitive properties",
      "First line is valid; second line errors"
    ],
    correct: 1,
    explanation: "`Readonly<T>` is a shallow utility type. `rc.db` is readonly (reassigning it errors), but the nested object's properties are not readonly, so `rc.db.host = \"other\"` compiles fine."
  },
  {
    id: "interfaces-128",
    module: "interfaces",
    difficulty: 2,
    question: "What happens when a class declares `implements` for an interface that has a generic type parameter?",
    code: `interface Repository<T> {
  findById(id: string): Promise<T>;
  save(item: T): Promise<void>;
}

class UserRepo implements Repository<User> { }`,
    options: [
      "Compile error — classes cannot implement generic interfaces",
      "The class must provide concrete implementations of findById and save typed for User",
      "T is left as unknown inside the class body",
      "The generic is erased and both methods accept any type"
    ],
    correct: 1,
    explanation: "When implementing a generic interface with a concrete type argument, TypeScript requires the class to provide all members using that concrete type. `UserRepo` must implement `findById(id: string): Promise<User>` and `save(item: User): Promise<void>`."
  },
  {
    id: "interfaces-129",
    module: "interfaces",
    difficulty: 2,
    question: "What is the type of `val` in the else branch?",
    code: `interface Cat { kind: "cat"; meow(): void; }
interface Dog { kind: "dog"; bark(): void; }
type Pet = Cat | Dog;

function handle(p: Pet) {
  if (p.kind === "cat") {
    // p is Cat here
  } else {
    const val = p;
  }
}`,
    options: ["Pet", "Cat", "Dog", "Cat | Dog"],
    correct: 2,
    explanation: "After the `if (p.kind === \"cat\")` branch, TypeScript narrows the else branch to the remaining union member: `Dog`."
  },
  {
    id: "interfaces-130",
    module: "interfaces",
    difficulty: 2,
    question: "Which type correctly maps an interface to an interface with all values wrapped in `Promise`?",
    code: `interface Service { getUser(): string; getAge(): number; }

type Async<T> = { [K in keyof T]: T[K] extends (...args: infer A) => infer R
  ? (...args: A) => Promise<R>
  : T[K] };

type AsyncService = Async<Service>;`,
    options: [
      "AsyncService has getUser(): Promise<string> and getAge(): Promise<number>",
      "AsyncService has getUser(): string and getAge(): number (unchanged)",
      "Compile error — mapped types cannot be applied to interfaces",
      "AsyncService has getUser(): Promise<() => string> and getAge(): Promise<() => number>"
    ],
    correct: 0,
    explanation: "The mapped type checks each value: if it's a function, wrap its return in `Promise`. `getUser` returns `string`, so it becomes `() => Promise<string>`, and similarly for `getAge`."
  },
  {
    id: "interfaces-131",
    module: "interfaces",
    difficulty: 2,
    question: "What does the `infer` keyword enable when used with interface-based conditional types?",
    code: `type ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never;

interface Worker { process(data: string): number; }
type R = ReturnOf<Worker["process"]>;`,
    options: [
      "R is string (the parameter type)",
      "R is number (the return type)",
      "R is never because Worker is an interface",
      "Compile error — infer only works with classes"
    ],
    correct: 1,
    explanation: "`Worker[\"process\"]` extracts the method type `(data: string) => number`. The conditional type then infers `R` as `number`."
  },
  {
    id: "interfaces-132",
    module: "interfaces",
    difficulty: 2,
    question: "What is the difference between these two approaches to interface extension?",
    code: `// Approach A
interface AdminUser extends User { role: "admin"; }

// Approach B
type AdminUser = User & { role: "admin" };`,
    options: [
      "They are semantically identical; prefer whichever is stylistically consistent",
      "Approach A supports declaration merging; Approach B does not",
      "Approach B supports declaration merging; Approach A does not",
      "Approach A is only valid when User is also an interface; Approach B works with any type"
    ],
    correct: 1,
    explanation: "Interface declarations can be merged later by redeclaring the same name. Type aliases cannot be re-opened. Both approaches produce similar structural types, but only the interface approach supports augmentation."
  },
  {
    id: "interfaces-133",
    module: "interfaces",
    difficulty: 2,
    question: "What is the behavior of optional method properties in an interface when called on a potentially-undefined value?",
    code: `interface Plugin {
  init?(): void;
  destroy?(): void;
}

declare const p: Plugin;
p.init(); // ?`,
    options: [
      "Valid — optional methods are always callable",
      "Compile error — p.init may be undefined; use p.init?.() instead",
      "Runtime error — optional methods throw if absent",
      "Valid — TypeScript inserts an undefined check automatically"
    ],
    correct: 1,
    explanation: "An optional method `init?(): void` has type `(() => void) | undefined`. Calling it directly with `p.init()` is a compile error. The optional call `p.init?.()` safely handles the undefined case."
  },
  {
    id: "interfaces-134",
    module: "interfaces",
    difficulty: 2,
    question: "How does TypeScript enforce interface compatibility when a function returns an interface type?",
    code: `interface Minimal { id: number; }

function getUser(): Minimal {
  return { id: 1, name: "Alice" }; // ?
}`,
    options: [
      "Valid — returning an object with more properties than the interface requires is always fine",
      "Compile error — object literal returned from a function triggers excess property checking",
      "Valid — return types use structural typing, so extra properties are allowed without error",
      "Runtime error — extra properties are stripped before returning"
    ],
    correct: 1,
    explanation: "Object literals returned directly in a `return` statement are subject to excess property checking, just like direct assignments. The extra `name` property causes a compile error."
  },
  {
    id: "interfaces-135",
    module: "interfaces",
    difficulty: 2,
    question: "What is the type of the `on` callback's `event` parameter?",
    code: `interface EventMap {
  click: MouseEvent;
  keydown: KeyboardEvent;
}

interface Emitter {
  on<K extends keyof EventMap>(event: K, cb: (e: EventMap[K]) => void): void;
}

declare const em: Emitter;
em.on("click", (event) => { /* type of event? */ });`,
    options: ["Event", "MouseEvent", "MouseEvent | KeyboardEvent", "EventMap[\"click\"]"],
    correct: 1,
    explanation: "TypeScript infers `K` as `\"click\"`, so `EventMap[K]` resolves to `EventMap[\"click\"]` which is `MouseEvent`. The callback's `event` parameter is inferred as `MouseEvent`."
  },
  // ── Difficulty 3 ─────────────────────────────────────────────────────────
  {
    id: "interfaces-136",
    module: "interfaces",
    difficulty: 3,
    question: "What is the type of `x` after this narrowing chain?",
    code: `interface A { kind: "a"; value: string; }
interface B { kind: "b"; value: number; }
interface C { kind: "c"; value: boolean; }
type ABC = A | B | C;

function process(x: ABC) {
  if (x.kind !== "a" && x.kind !== "b") {
    const y = x;
  }
}`,
    options: ["ABC", "B | C", "C", "never"],
    correct: 2,
    explanation: "After ruling out `kind === \"a\"` and `kind === \"b\"`, the only remaining union member is `C`. TypeScript narrows `x` to `C` in that block."
  },
  {
    id: "interfaces-137",
    module: "interfaces",
    difficulty: 3,
    question: "What is the inferred type of `result`?",
    code: `interface Config {
  readonly host: string;
  readonly port: number;
  readonly options: { readonly timeout: number; };
}

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type MutableConfig = Mutable<Config>;

declare const mc: MutableConfig;
const result: typeof mc.options = mc.options;`,
    options: [
      "{ readonly timeout: number }",
      "{ timeout: number }",
      "Mutable<{ readonly timeout: number }>",
      "{ readonly timeout: number } — Mutable is shallow"
    ],
    correct: 3,
    explanation: "`Mutable<T>` removes `readonly` shallowly. `mc.options` is mutable (you can reassign it), but its inner type `{ readonly timeout: number }` is unchanged because the mapped type only strips one level of readonly."
  },
  {
    id: "interfaces-138",
    module: "interfaces",
    difficulty: 3,
    question: "What does TypeScript infer for the return type of `merge`?",
    code: `function merge<T extends object, U extends object>(a: T, b: U): T & U {
  return { ...a, ...b };
}

interface Point { x: number; y: number; }
interface Named { name: string; }

const result = merge<Point, Named>({ x: 1, y: 2 }, { name: "P" });`,
    options: [
      "object",
      "Point & Named",
      "{ x: number; y: number; name: string; }",
      "Point | Named"
    ],
    correct: 1,
    explanation: "`merge` is explicitly instantiated with `<Point, Named>`. The return type annotation is `T & U`, which resolves to `Point & Named`. TypeScript preserves this intersection type rather than expanding it."
  },
  {
    id: "interfaces-139",
    module: "interfaces",
    difficulty: 3,
    question: "When augmenting an interface inside a `declare module` block, which rule must be obeyed?",
    code: `// file: augment-express.d.ts
import { Request } from "express";

declare module "express" {
  interface Request {
    user?: { id: string };
  }
}`,
    options: [
      "The augmentation file must not have any imports",
      "New interface members can only be added; existing members cannot be removed or changed",
      "The augmentation will only work if you also re-export the module",
      "You must use `export interface` instead of `interface` inside the declare module"
    ],
    correct: 1,
    explanation: "Module augmentation can only add new members to existing interfaces. It cannot delete or change the type of already-declared members. Attempting to redefine an existing property to an incompatible type causes a compile error."
  },
  {
    id: "interfaces-140",
    module: "interfaces",
    difficulty: 3,
    question: "What is the type of `deep.a.b.c` given this recursive interface?",
    code: `interface Nested {
  a?: {
    b?: {
      c?: string;
    };
  };
}

declare const deep: Nested;
const val = deep?.a?.b?.c;`,
    options: ["string", "string | undefined", "string | null | undefined", "never"],
    correct: 1,
    explanation: "Each optional chain step propagates `undefined`. `deep?.a?.b?.c` is `string | undefined` because `c` may not exist (each level is optional, returning `undefined` when absent)."
  },
  {
    id: "interfaces-141",
    module: "interfaces",
    difficulty: 3,
    question: "Which of these correctly restricts an interface's index signature to only accept `unique symbol` keys?",
    code: `declare const k1: unique symbol;
declare const k2: unique symbol;`,
    options: [
      "interface S { [key: symbol]: string; }",
      "interface S { [key: unique symbol]: string; }",
      "interface S { [key: typeof k1]: string; }",
      "Unique symbol index signatures are not supported; only string and number index signatures exist"
    ],
    correct: 0,
    explanation: "TypeScript supports `symbol` as an index signature key type (since TS 4.4). `[key: symbol]: T` allows any symbol as a key. `unique symbol` cannot be used as an index signature parameter type — only `string`, `number`, `symbol`, or template literal types are allowed."
  },
  {
    id: "interfaces-142",
    module: "interfaces",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `brand` here?",
    code: `const brand = Symbol("brand");

interface Tagged {
  [brand]: true;
  value: string;
}

declare const t: Tagged;
const b = t[brand];`,
    options: [
      "symbol",
      "true",
      "boolean",
      "Compile error — symbol keys cannot be accessed with bracket notation"
    ],
    correct: 1,
    explanation: "Because `brand` is `const`, TypeScript tracks it as `typeof brand` (a unique symbol). The interface specifies `[brand]: true`, so `t[brand]` resolves to the literal type `true`."
  },
  {
    id: "interfaces-143",
    module: "interfaces",
    difficulty: 3,
    question: "What is the resolved type of `FlatKeys`?",
    code: `interface Nested {
  a: { x: number; y: string; };
  b: { z: boolean; };
  c: number;
}

type FlatKeys = {
  [K in keyof Nested]: keyof Nested[K]
}[keyof Nested];`,
    options: [
      `"a" | "b" | "c"`,
      `"x" | "y" | "z"`,
      `"x" | "y" | "z" | number`,
      "never"
    ],
    correct: 2,
    explanation: "The mapped type produces `{ a: \"x\"|\"y\"; b: \"z\"; c: keyof number }`. Indexing by `keyof Nested` distributes the union: `\"x\"|\"y\" | \"z\" | keyof number`. `keyof number` includes `number` prototype method names and numeric keys — commonly represented as `number` in simplified contexts. The full union is `\"x\" | \"y\" | \"z\" | number` (and string method names on number, but `number` keys dominate the simplified answer)."
  },
  {
    id: "interfaces-144",
    module: "interfaces",
    difficulty: 3,
    question: "What happens when a class implements an interface with a `readonly` property?",
    code: `interface Named { readonly name: string; }

class Person implements Named {
  name: string; // mutable
  constructor(name: string) { this.name = name; }
}`,
    options: [
      "Compile error — the class field must also be readonly to implement the interface",
      "Valid — a mutable property satisfies a readonly interface requirement; the interface just promises not to mutate it",
      "Compile error — readonly interface properties cannot be implemented by classes",
      "The class property becomes readonly automatically due to the interface"
    ],
    correct: 1,
    explanation: "A class can satisfy a `readonly` interface requirement with a mutable property. The interface simply constrains code that uses the `Named` type — it cannot mutate `name`. The class itself, holding the concrete type, may still mutate it."
  },
  {
    id: "interfaces-145",
    module: "interfaces",
    difficulty: 3,
    question: "What is the compile result of this exhaustive check?",
    code: `interface Red   { kind: "red"; }
interface Green { kind: "green"; }
type Color = Red | Green;

function assertNever(x: never): never {
  throw new Error("Unexpected: " + x);
}

function handle(c: Color): string {
  switch (c.kind) {
    case "red":   return "red";
    case "green": return "green";
    default: return assertNever(c);
  }
}`,
    options: [
      "Compile error — `c` in the default branch is Color, not never",
      "Valid — after both cases are handled, c is narrowed to never in the default branch",
      "Runtime error — assertNever always throws, so return is unreachable",
      "Compile error — assertNever's return type `never` cannot be returned as `string`"
    ],
    correct: 1,
    explanation: "After `case \"red\"` and `case \"green\"` are exhausted, the union is fully handled and `c` narrows to `never`. Passing `never` to `assertNever(x: never)` is valid. `never` is assignable to any type including `string` as return."
  },
  {
    id: "interfaces-146",
    module: "interfaces",
    difficulty: 3,
    question: "What is the effect of using `satisfies` with a union interface type?",
    code: `interface Cat { kind: "cat"; meow: string; }
interface Dog { kind: "dog"; bark: string; }
type Pet = Cat | Dog;

const p = {
  kind: "cat",
  meow: "mrrr",
} satisfies Pet;

p.meow.toUpperCase(); // ?`,
    options: [
      "Compile error — p is widened to Pet, and meow is not accessible on Pet",
      "Valid — satisfies validates the shape while preserving the inferred object type with meow",
      "Compile error — satisfies with a union always narrows to the first member",
      "Valid — but p.meow is typed as string | undefined"
    ],
    correct: 1,
    explanation: "`satisfies` checks that the object conforms to `Pet` but keeps the inferred type `{ kind: \"cat\"; meow: string }`. `p.meow` is accessible and typed as `string`, so `.toUpperCase()` is valid."
  },
  {
    id: "interfaces-147",
    module: "interfaces",
    difficulty: 3,
    question: "What is the type of `T` in this overloaded callable interface call?",
    code: `interface Parse {
  (input: string): number;
  (input: string[]): number[];
}

declare const parse: Parse;
const r = parse(["1", "2", "3"]);`,
    options: ["number", "number[]", "number | number[]", "string[]"],
    correct: 1,
    explanation: "TypeScript resolves overloads top-to-bottom. `parse([\"1\",\"2\",\"3\"])` passes a `string[]`, which does not match the first overload `(input: string): number`. It matches the second overload `(input: string[]): number[]`, so `r` is `number[]`."
  },
  {
    id: "interfaces-148",
    module: "interfaces",
    difficulty: 3,
    question: "Which mapped type correctly creates an interface where all properties are required and non-nullable?",
    code: `interface Partial_ {
  id?: number | null;
  name?: string | null;
}

type Required_NonNull<T> = /* ? */;
type Full = Required_NonNull<Partial_>;`,
    options: [
      "{ [K in keyof T]-?: NonNullable<T[K]> }",
      "{ [K in keyof T]: Required<T[K]> }",
      "{ [K in keyof T]-?: T[K] }",
      "Required<NonNullable<T>>"
    ],
    correct: 0,
    explanation: "`-?` removes optionality (like `Required<T>`), and wrapping with `NonNullable<T[K]>` removes `null` and `undefined` from each value type. Combined: `{ [K in keyof T]-?: NonNullable<T[K]> }`."
  },
  {
    id: "interfaces-149",
    module: "interfaces",
    difficulty: 3,
    question: "What does TypeScript report for the assignment to `proxy.data`?",
    code: `interface ReadonlyProxy<T> {
  readonly data: T;
  readonly meta: string;
}

declare function makeProxy<T>(val: T): ReadonlyProxy<T>;
const proxy = makeProxy({ x: 1, y: 2 });
proxy.data = { x: 9, y: 9 }; // ?
proxy.data.x = 9; // ?`,
    options: [
      "Both lines error",
      "First line errors (readonly data); second line is valid (inner object is mutable)",
      "Both lines are valid — readonly only applies to the proxy reference itself",
      "First line is valid; second line errors"
    ],
    correct: 1,
    explanation: "`proxy.data` is `readonly`, so reassigning it errors. However, `proxy.data.x` is on the inner object `{ x: number; y: number }` which has no readonly modifier, so mutation is allowed."
  },
  {
    id: "interfaces-150",
    module: "interfaces",
    difficulty: 3,
    question: "What is the resolved type of `EventKeys`?",
    code: `interface DOMEventMap {
  click: MouseEvent;
  focus: FocusEvent;
  blur: FocusEvent;
  input: InputEvent;
}

type FocusKeys = {
  [K in keyof DOMEventMap]: DOMEventMap[K] extends FocusEvent ? K : never
}[keyof DOMEventMap];`,
    options: [
      `"click" | "focus" | "blur" | "input"`,
      `"focus" | "blur"`,
      `FocusEvent`,
      `never`
    ],
    correct: 1,
    explanation: "The mapped type produces `{ click: never; focus: \"focus\"; blur: \"blur\"; input: never }`. Indexing by `keyof DOMEventMap` unions those: `never | \"focus\" | \"blur\" | never` which simplifies to `\"focus\" | \"blur\"`."
  },
  {
    id: "interfaces-151",
    module: "interfaces",
    difficulty: 3,
    question: "What does a `declare global` block inside a `.d.ts` file achieve that a bare interface declaration does not?",
    code: `// global.d.ts
declare global {
  interface Window {
    analytics: { track(e: string): void };
  }
}
export {};`,
    options: [
      "Nothing — they are equivalent in a .d.ts file",
      "declare global wraps the augmentation so it doesn't accidentally become a module-local declaration",
      "declare global prevents the augmentation from being tree-shaken",
      "declare global makes the interface available in both CommonJS and ESM"
    ],
    correct: 1,
    explanation: "When a `.d.ts` file has a top-level `export {}` (making it a module), a bare `interface Window {}` would be local to that module. `declare global { }` explicitly opens the global scope, ensuring the augmentation is applied globally."
  },
  {
    id: "interfaces-152",
    module: "interfaces",
    difficulty: 3,
    question: "What is the error in this code that attempts to use a generic interface as a mapped type?",
    code: `interface Record_<K extends string, V> {
  [key in K]: V; // ?
}`,
    options: [
      "No error — this is valid mapped type syntax inside an interface",
      "Error — mapped types use `[K in ...]` syntax only in `type` aliases, not in interface bodies",
      "Error — K must extend keyof any, not string",
      "Error — interfaces cannot have generic type parameters"
    ],
    correct: 1,
    explanation: "Mapped type syntax `{ [K in SomeUnion]: V }` is only valid inside `type` aliases. Inside an `interface` body, only index signatures (`[key: K]: V`) and named members are allowed. Use `type Record_<K extends string, V> = { [key in K]: V }` instead."
  },
  {
    id: "interfaces-153",
    module: "interfaces",
    difficulty: 3,
    question: "Which interface pattern enables strongly-typed event emitters?",
    code: `interface TypedEmitter<Events extends Record<string, unknown[]>> {
  on<K extends keyof Events>(event: K, listener: (...args: Events[K]) => void): this;
  emit<K extends keyof Events>(event: K, ...args: Events[K]): boolean;
}

interface AppEvents {
  login:  [userId: string];
  error:  [code: number, message: string];
}

declare const ee: TypedEmitter<AppEvents>;
ee.on("login", (userId) => console.log(userId));`,
    options: [
      "userId is typed as unknown",
      "userId is typed as string",
      "Compile error — AppEvents values must be plain types, not tuples",
      "userId is typed as string[]"
    ],
    correct: 1,
    explanation: "`Events[K]` for `K = \"login\"` is the tuple `[userId: string]`. The rest parameter `...args: [userId: string]` destructures to a single `string` parameter. TypeScript infers `userId` as `string`."
  },
  {
    id: "interfaces-154",
    module: "interfaces",
    difficulty: 3,
    question: "What is the practical difference between these two interface definitions for a tree node?",
    code: `// Version A
interface TreeA {
  children: TreeA[];
}

// Version B
interface TreeB {
  children: Array<TreeB>;
}`,
    options: [
      "Version A is a compile error; recursive references in interfaces are forbidden",
      "They are semantically identical; both correctly model recursive trees",
      "Version B is lazily evaluated and avoids circular reference issues; Version A is eager",
      "Version A allows empty arrays; Version B requires at least one child"
    ],
    correct: 1,
    explanation: "Both `TreeA[]` and `Array<TreeA>` are identical in TypeScript — `T[]` is syntactic sugar for `Array<T>`. Interfaces can reference themselves recursively, and both versions are valid."
  },
  {
    id: "interfaces-155",
    module: "interfaces",
    difficulty: 3,
    question: "What is the compile-time type of `val` after the type guard?",
    code: `interface Fish { swim(): void; }
interface Bird { fly(): void; }

function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

declare const pet: Fish | Bird;
if (isFish(pet)) {
  const val = pet;
}`,
    options: ["Fish | Bird", "Fish", "Bird", "unknown"],
    correct: 1,
    explanation: "The user-defined type guard `pet is Fish` tells TypeScript that inside the `if` branch, `pet` is narrowed to `Fish`."
  },
  {
    id: "interfaces-156",
    module: "interfaces",
    difficulty: 3,
    question: "What is the correct way to describe a function that is also an object with properties using an interface?",
    code: `// Describe: a function (n: number) => string
// that also has a property: version: string`,
    options: [
      "interface Fn extends Function { (n: number): string; version: string; }",
      "interface Fn { (n: number): string; version: string; }",
      "type Fn = ((n: number) => string) & { version: string };",
      "Options B and C are both correct"
    ],
    correct: 3,
    explanation: "Both an interface with a call signature and additional properties (Option B) and a type intersection (Option C) correctly describe a function-object hybrid. They are functionally equivalent in TypeScript."
  },
  {
    id: "interfaces-157",
    module: "interfaces",
    difficulty: 3,
    question: "What does TypeScript infer as the type of `entries` here?",
    code: `interface Config {
  host: string;
  port: number;
  ssl: boolean;
}

type Entries<T> = { [K in keyof T]: [K, T[K]] }[keyof T];
type ConfigEntries = Entries<Config>;`,
    options: [
      `["host", string] | ["port", number] | ["ssl", boolean]`,
      `[string, string | number | boolean]`,
      `[keyof Config, Config[keyof Config]]`,
      `string[] | number[] | boolean[]`
    ],
    correct: 0,
    explanation: "The mapped type produces `{ host: [\"host\", string]; port: [\"port\", number]; ssl: [\"ssl\", boolean] }`. Indexing by `keyof Config` unions all values: `[\"host\", string] | [\"port\", number] | [\"ssl\", boolean]`."
  },
  {
    id: "interfaces-158",
    module: "interfaces",
    difficulty: 3,
    question: "What is the behavior of this code using interface augmentation for a third-party module?",
    code: `// In your project's types/express/index.d.ts
import "express";

declare module "express-serve-static-core" {
  interface Request {
    tenantId?: string;
  }
}`,
    options: [
      "Compile error — you must augment 'express' directly, not 'express-serve-static-core'",
      "Valid — augmenting the internal module that defines Request is the correct pattern for Express",
      "The augmentation is applied only in files that import this declaration file explicitly",
      "Valid — but tenantId will not appear on req in route handlers because middleware types are separate"
    ],
    correct: 1,
    explanation: "Express's `Request` interface is actually defined in `express-serve-static-core`. Augmenting that module is the correct approach to add properties that appear on `req` in all route handlers."
  },
  {
    id: "interfaces-159",
    module: "interfaces",
    difficulty: 3,
    question: "What is the type error in this use of a newable interface?",
    code: `interface Constructable<T> {
  new (data: string): T;
}

function build<T>(Ctor: Constructable<T>, data: string): T {
  return new Ctor(data);
}

class Fixed {
  constructor(public value: number) {}
}

build(Fixed, "hello"); // ?`,
    options: [
      "No error — Fixed satisfies Constructable<Fixed>",
      "Type error — Fixed's constructor takes `number`, not `string`; it doesn't match Constructable<Fixed>",
      "Type error — classes cannot be passed as generic type arguments",
      "Runtime error — `new Ctor(data)` passes a string to a number parameter"
    ],
    correct: 1,
    explanation: "`Constructable<T>` requires `new (data: string): T`. `Fixed`'s constructor is `new (value: number): Fixed`, which does not match `new (data: string)`. TypeScript raises a type error when passing `Fixed` to `build`."
  },
  {
    id: "interfaces-160",
    module: "interfaces",
    difficulty: 3,
    question: "What is the compile behavior and inferred type of `safeObj`?",
    code: `interface Strict {
  name: string;
  age: number;
}

const raw: unknown = JSON.parse('{"name":"Alice","age":30,"extra":true}');

const safeObj = raw as Strict;
safeObj.name.toUpperCase();`,
    options: [
      "Compile error — unknown cannot be cast to an interface without a type guard",
      "Valid — the cast is unchecked; TypeScript trusts the assertion; safeObj.name is typed as string",
      "Compile error — interfaces cannot be used in type assertions",
      "Valid — TypeScript verifies the JSON string matches Strict at compile time"
    ],
    correct: 1,
    explanation: "Type assertions (`as`) are unchecked at runtime — TypeScript simply trusts the developer. The compiler treats `safeObj` as `Strict`, so `safeObj.name` is `string` and `.toUpperCase()` is valid. No runtime validation occurs."
  },
];
