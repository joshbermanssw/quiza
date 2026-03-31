import { Question } from "@/types";

export const typeAliasesUnionsQuestions: Question[] = [
  {
    id: "type-aliases-unions-001",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What keyword is used to define a type alias in TypeScript?",
    code: `___ Point = { x: number; y: number };`,
    options: ["interface", "type", "alias", "typedef"],
    correct: 1,
    explanation: "The `type` keyword is used to create type aliases in TypeScript. `interface` creates an interface (a related but distinct construct), while `alias` and `typedef` are not valid TypeScript keywords."
  },
  {
    id: "type-aliases-unions-002",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which symbol is used to create a union type in TypeScript?",
    code: `type StringOrNumber = string ___ number;`,
    options: ["&", "|", "+", "||"],
    correct: 1,
    explanation: "The pipe `|` operator creates a union type, meaning a value can be one of several types. `&` creates intersection types, `+` and `||` are not used for type composition."
  },
  {
    id: "type-aliases-unions-003",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the type of the variable `x` after this declaration?",
    code: `type ID = string | number;
const x: ID = 42;`,
    options: ["string", "number", "string | number", "42"],
    correct: 2,
    explanation: "The declared type of `x` is `ID`, which is the alias for `string | number`. TypeScript tracks the declared type, not the specific literal value assigned. The value `42` satisfies the union because it is a `number`."
  },
  {
    id: "type-aliases-unions-004",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which of the following is a valid literal type in TypeScript?",
    options: [
      `type Direction = \"north\" | \"south\" | \"east\" | \"west\";`,
      `type Direction = north | south | east | west;`,
      `type Direction = (north, south, east, west);`,
      `type Direction = <\"north\" | \"south\">;`
    ],
    correct: 0,
    explanation: "String literal types use quoted string values. `\"north\" | \"south\" | \"east\" | \"west\"` creates a type that only allows those exact string values. Unquoted identifiers without `type` declarations would be interpreted as type references, not literals."
  },
  {
    id: "type-aliases-unions-005",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What does this code print?",
    code: `type Color = \"red\" | \"green\" | \"blue\";

function paint(c: Color): void {
  console.log(c);
}

paint(\"red\");`,
    options: ["red", "Color", "string", "Compiler error"],
    correct: 0,
    explanation: "The function accepts a `Color` type, which includes `\"red\"`. At runtime, TypeScript types are erased, and the function simply logs the string `\"red\"`."
  },
  {
    id: "type-aliases-unions-006",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which assignment causes a compiler error?",
    code: `type Status = \"open\" | \"closed\" | \"pending\";
let s: Status;`,
    options: [
      `s = \"open\";`,
      `s = \"closed\";`,
      `s = \"archived\";`,
      `s = \"pending\";`
    ],
    correct: 2,
    explanation: "`\"archived\"` is not a member of the `Status` union type. TypeScript will report a type error because the value is not assignable to `\"open\" | \"closed\" | \"pending\"`."
  },
  {
    id: "type-aliases-unions-007",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the result of this code?",
    code: `type Num = number;
const a: Num = 5;
const b: number = a;
console.log(b);`,
    options: ["5", "Compiler error: Num is not assignable to number", "undefined", "Num"],
    correct: 0,
    explanation: "Type aliases are purely structural. `Num` is exactly the same type as `number` — they are interchangeable. The value `5` is printed without any error."
  },
  {
    id: "type-aliases-unions-008",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "How many types does a union `A | B | C` represent?",
    options: ["1", "2", "3", "It depends on whether A, B, C overlap"],
    correct: 2,
    explanation: "A union `A | B | C` represents three constituent types. A value of this union type must be assignable to at least one of `A`, `B`, or `C`. The union itself is one type composed of three members."
  },
  {
    id: "type-aliases-unions-009",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What does TypeScript infer as the type of `result`?",
    code: `function getVal(flag: boolean) {
  if (flag) return \"hello\";
  return 42;
}
const result = getVal(true);`,
    options: ["string", "number", "string | number", "boolean"],
    correct: 2,
    explanation: "TypeScript infers the return type of `getVal` as `string | number` because it can return either a string or a number depending on the input. `result` therefore has type `string | number`."
  },
  {
    id: "type-aliases-unions-010",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which statement about type aliases is TRUE?",
    options: [
      "Type aliases create a new distinct type",
      "Type aliases are just another name for the same type",
      "Type aliases can only be used with primitive types",
      "Type aliases are checked nominally, not structurally"
    ],
    correct: 1,
    explanation: "Type aliases do not create new distinct types — they are simply alternative names for existing types. TypeScript uses structural typing, so `type A = { x: number }` and `type B = { x: number }` are interchangeable."
  },
  {
    id: "type-aliases-unions-011",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the type of `val` in the else branch?",
    code: `type Thing = string | number;

function process(val: Thing) {
  if (typeof val === \"string\") {
    // val is string here
  } else {
    // val is ??? here
  }
}`,
    options: ["Thing", "string | number", "number", "unknown"],
    correct: 2,
    explanation: "After the `typeof val === \"string\"` check, TypeScript narrows `val` to `string` in the if-branch. In the else-branch, `string` is excluded, so `val` is narrowed to `number`."
  },
  {
    id: "type-aliases-unions-012",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is a numeric literal type?",
    code: `type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
const roll: DiceRoll = 4;`,
    options: [
      "A type that accepts any number",
      "A type restricted to specific numeric values",
      "A type that converts strings to numbers",
      "A type alias for the number primitive"
    ],
    correct: 1,
    explanation: "Numeric literal types restrict a value to specific numbers. `DiceRoll` only allows the values 1 through 6. Assigning `7` would be a compiler error."
  },
  {
    id: "type-aliases-unions-013",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which of the following correctly aliases an object type?",
    options: [
      `type Person = { name: string; age: number };`,
      `type Person = (name: string, age: number);`,
      `type Person = [name: string, age: number];`,
      `type Person = <name: string, age: number>;`
    ],
    correct: 0,
    explanation: "Object type aliases use curly braces with property names and their types separated by semicolons or commas. The other forms represent tuple types, function parameter lists, or generic syntax — none of which define an object type."
  },
  {
    id: "type-aliases-unions-014",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Does this code compile without error?",
    code: `type Greeting = string;

const g: Greeting = \"hello\";
const s: string = g;`,
    options: [
      "Yes, type aliases are structurally compatible",
      "No, Greeting is not assignable to string",
      "No, string is not assignable to Greeting",
      "No, type aliases cannot be used as values"
    ],
    correct: 0,
    explanation: "Type aliases are purely structural — `Greeting` and `string` refer to the exact same type. Assigning between them in either direction compiles without error."
  },
  {
    id: "type-aliases-unions-015",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the `boolean` type equivalent to as a union?",
    options: [
      "`true | false`",
      "`0 | 1`",
      "`\"true\" | \"false\"`",
      "`yes | no`"
    ],
    correct: 0,
    explanation: "In TypeScript, `boolean` is essentially shorthand for the union `true | false`. This is why you can use boolean literal types in discriminated unions and conditional type checks."
  },
  {
    id: "type-aliases-unions-016",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What happens when you access a property that only exists on one member of a union?",
    code: `type A = { x: number };
type B = { y: string };
type AB = A | B;

function f(val: AB) {
  console.log(val.x);
}`,
    options: [
      "Logs the value of x",
      "Logs undefined if val is type B",
      "Compiler error: x does not exist on type B",
      "Compiler error: unions cannot have properties accessed"
    ],
    correct: 2,
    explanation: "TypeScript only allows accessing properties that exist on ALL members of a union. Since `x` does not exist on type `B`, accessing `val.x` is a compiler error. You must narrow the type first."
  },
  {
    id: "type-aliases-unions-017",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which property can be safely accessed on a `string | number` union without narrowing?",
    options: [
      "`.length`",
      "`.toFixed()`",
      "`.toString()`",
      "`.slice()`"
    ],
    correct: 2,
    explanation: "`.toString()` exists on both `string` and `number`, so it can be accessed without narrowing. `.length` only exists on `string`, `.toFixed()` only on `number`, and `.slice()` only on `string`."
  },
  {
    id: "type-aliases-unions-018",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What does `type Never = string & number` evaluate to?",
    options: ["string", "number", "string | number", "never"],
    correct: 3,
    explanation: "The intersection of `string` and `number` is `never` because no value can simultaneously be both a primitive string and a primitive number. `never` represents an impossible type."
  },
  {
    id: "type-aliases-unions-019",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the output of this code?",
    code: `type Pair = [string, number];
const p: Pair = [\"hello\", 42];
console.log(p[0]);`,
    options: ["hello", "42", "string", "Compiler error"],
    correct: 0,
    explanation: "A tuple type alias assigns specific types to indexed positions. `p[0]` has type `string` and the value `\"hello\"` is printed at runtime."
  },
  {
    id: "type-aliases-unions-020",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Can a type alias reference itself?",
    code: `type Tree = {
  value: number;
  children?: Tree[];
};`,
    options: [
      "No, type aliases cannot be recursive",
      "Yes, but only through object properties",
      "Yes, but only in arrays",
      "No, only interfaces can be recursive"
    ],
    correct: 1,
    explanation: "Type aliases can be recursive when self-references appear within object property types or array types. Direct self-reference like `type X = X` is not allowed, but `type Tree = { children?: Tree[] }` is valid."
  },
  {
    id: "type-aliases-unions-021",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is the type of `x` after narrowing?",
    code: `function f(x: string | null) {
  if (x !== null) {
    // x is ??? here
  }
}`,
    options: ["string | null", "null", "string", "unknown"],
    correct: 2,
    explanation: "The check `x !== null` narrows out the `null` branch. Inside the if block, TypeScript knows `x` cannot be `null`, so it narrows the type to `string`."
  },
  {
    id: "type-aliases-unions-022",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "What is a boolean literal type useful for?",
    code: `type IsLoading = true;
const loading: IsLoading = true;`,
    options: [
      "Nothing — boolean literals are not valid types",
      "Restricting a value to exactly true or false",
      "Restricting a value to only true",
      "Creating a type that accepts any truthy value"
    ],
    correct: 2,
    explanation: "The literal type `true` restricts a variable to only hold the value `true`. It cannot be `false` or any other value. This is useful in discriminated unions and conditional types."
  },
  {
    id: "type-aliases-unions-023",
    module: "type-aliases-unions",
    difficulty: 1,
    question: "Which of the following is NOT a valid use of the `type` keyword?",
    options: [
      `type Callback = () => void;`,
      `type MaybeString = string | undefined;`,
      `type MyClass = class { x: number };`,
      `type Matrix = number[][];`
    ],
    correct: 2,
    explanation: "`type` cannot be used with class expressions. You can alias a class type by using `typeof MyClass` or declaring the class separately, but `type MyClass = class { ... }` is not valid TypeScript syntax."
  },
  {
    id: "type-aliases-unions-024",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the type of `result` after this intersection?",
    code: `type A = { name: string };
type B = { age: number };
type AB = A & B;

const result: AB = { name: \"Alice\", age: 30 };`,
    options: [
      "{ name: string } | { age: number }",
      "{ name: string; age: number }",
      "{ name: string } & { age: number } (not combinable)",
      "Compiler error: cannot intersect object types"
    ],
    correct: 1,
    explanation: "Intersection types combine all properties from both types. `A & B` results in an object type that must have both `name: string` and `age: number`. This is equivalent to `{ name: string; age: number }`."
  },
  {
    id: "type-aliases-unions-025",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is a discriminated union?",
    options: [
      "A union where all members share a common literal property used to distinguish them",
      "A union type that excludes certain types",
      "A union where only one type is allowed at a time",
      "A union type with more than two members"
    ],
    correct: 0,
    explanation: "A discriminated union (also called a tagged union) is a pattern where each union member has a common property with a unique literal type. TypeScript uses this 'discriminant' property to narrow the union to the correct member."
  },
  {
    id: "type-aliases-unions-026",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does TypeScript narrow `shape` to inside the `case \"circle\"` block?",
    code: `type Circle = { kind: \"circle\"; radius: number };
type Square = { kind: \"square\"; side: number };
type Shape = Circle | Square;

function area(shape: Shape) {
  switch (shape.kind) {
    case \"circle\":
      // shape is ??? here
      return Math.PI * shape.radius ** 2;
  }
}`,
    options: ["Shape", "Circle | Square", "Circle", "{ kind: \"circle\" }"],
    correct: 2,
    explanation: "When `shape.kind === \"circle\"`, TypeScript narrows `shape` to the `Circle` type because that is the only union member where `kind` is the literal `\"circle\"`. This allows safe access to `shape.radius`."
  },
  {
    id: "type-aliases-unions-027",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is wrong with this discriminated union?",
    code: `type Cat = { type: \"cat\"; lives: number };
type Dog = { type: \"dog\"; breed: string };
type Bird = { legs: 2; canFly: boolean };
type Animal = Cat | Dog | Bird;`,
    options: [
      "Nothing is wrong",
      "Bird is missing the `type` discriminant property, so exhaustive narrowing won't work correctly",
      "All members must have the same properties",
      "Union types cannot have more than two members"
    ],
    correct: 1,
    explanation: "For a discriminated union to work correctly, all members should share the same discriminant property. `Bird` lacks a `type` property, so switch/narrowing on `type` won't be able to distinguish `Bird` from the others, breaking exhaustiveness checks."
  },
  {
    id: "type-aliases-unions-028",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does the `in` operator do when used for type narrowing?",
    code: `type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if (\"swim\" in animal) {
    animal.swim();
  }
}`,
    options: [
      "Checks if swim is in scope",
      "Narrows animal to Fish because only Fish has swim",
      "Checks the runtime prototype chain",
      "Creates a new property called swim"
    ],
    correct: 1,
    explanation: "The `in` operator checks whether a property exists on an object. TypeScript uses this as a type guard: if `\"swim\" in animal` is true, TypeScript narrows `animal` to the types in the union that have a `swim` property — in this case, `Fish`."
  },
  {
    id: "type-aliases-unions-029",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the key difference between `type` and `interface` for object types?",
    options: [
      "Interfaces can be extended; type aliases cannot",
      "Type aliases support declaration merging; interfaces do not",
      "Interfaces support declaration merging; type aliases do not",
      "Type aliases are faster at compile time"
    ],
    correct: 2,
    explanation: "The most important distinction is that interfaces support declaration merging (defining the same interface name twice merges them), while type aliases do not. Interfaces can also be extended with `extends`, though type aliases can use `&` for a similar effect."
  },
  {
    id: "type-aliases-unions-030",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does `type alias` allow that `interface` does not?",
    options: [
      "Defining optional properties",
      "Aliasing union types like `type ID = string | number`",
      "Adding methods",
      "Using generics"
    ],
    correct: 1,
    explanation: "Type aliases can name any type, including primitives, unions, intersections, tuples, and mapped types. Interfaces can only describe object shapes. You cannot write `interface ID = string | number`."
  },
  {
    id: "type-aliases-unions-031",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the result of this exhaustiveness check?",
    code: `type Shape = \"circle\" | \"square\" | \"triangle\";

function describe(s: Shape): string {
  switch (s) {
    case \"circle\": return \"round\";
    case \"square\": return \"boxy\";
    default:
      const _: never = s;
      return \"unknown\";
  }
}`,
    options: [
      "Compiler error: triangle is not handled",
      "Compiles fine, triangle falls into default and _: never causes an error",
      "Compiles fine because default handles triangle",
      "Compiler error: never cannot be assigned"
    ],
    correct: 1,
    explanation: "When `s` reaches the `default` branch, its type is narrowed to `\"triangle\"` (the unhandled member). Assigning `s` to `_: never` causes a compiler error because `\"triangle\"` is not assignable to `never`. This is the exhaustiveness check pattern."
  },
  {
    id: "type-aliases-unions-032",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the type of `x.value` in this code?",
    code: `type Box<T> = { value: T };
type StringBox = Box<string>;

const x: StringBox = { value: \"hello\" };`,
    options: ["T", "string", "Box<string>", "unknown"],
    correct: 1,
    explanation: "When the generic `Box<T>` is instantiated with `string`, the type parameter `T` is replaced by `string`. So `StringBox` is `{ value: string }` and `x.value` has type `string`."
  },
  {
    id: "type-aliases-unions-033",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What happens when you assign a `string` to a `string | number` variable, then try to use it as a `number`?",
    code: `let x: string | number = \"hello\";
const len: number = x.toFixed(2);`,
    options: [
      "Runtime error: toFixed is not a function",
      "Compiler error: toFixed does not exist on type string | number",
      "Returns NaN",
      "Compiler error: string is not assignable to number"
    ],
    correct: 1,
    explanation: "TypeScript only allows calling methods that exist on ALL members of a union. `.toFixed()` only exists on `number`, not `string`, so accessing it on `string | number` is a compiler error."
  },
  {
    id: "type-aliases-unions-034",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the type of `val` after this type guard?",
    code: `function isString(x: unknown): x is string {
  return typeof x === \"string\";
}

function f(val: string | number) {
  if (isString(val)) {
    // val is ??? here
  }
}`,
    options: ["unknown", "string | number", "string", "number"],
    correct: 2,
    explanation: "A user-defined type guard with the `x is string` return type tells TypeScript to narrow the type when the function returns `true`. Inside the if block, `val` is narrowed to `string`."
  },
  {
    id: "type-aliases-unions-035",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the result of intersecting a type with `never`?",
    code: `type T = string & never;`,
    options: ["string", "never", "string | never", "unknown"],
    correct: 1,
    explanation: "`never` is the bottom type — it has no values. Intersecting any type with `never` yields `never`, because there are no values that are simultaneously of that type and `never`."
  },
  {
    id: "type-aliases-unions-036",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the result of unioning a type with `never`?",
    code: `type T = string | never;`,
    options: ["never", "string | never", "string", "unknown"],
    correct: 2,
    explanation: "`never` contributes nothing to a union because it has no values. `string | never` simplifies to just `string`. This is analogous to the identity element in set theory (empty set union A = A)."
  },
  {
    id: "type-aliases-unions-037",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "Which code correctly uses a discriminated union to handle different action types?",
    code: `type Action =
  | { type: \"INCREMENT\"; amount: number }
  | { type: \"RESET\" };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case \"INCREMENT\":
      return state + action.amount;
    case \"RESET\":
      return 0;
  }
}`,
    options: [
      "Compiler error: action.amount may not exist",
      "Compiler error: switch on strings is not allowed",
      "This is valid and type-safe",
      "Compiler error: missing default case"
    ],
    correct: 2,
    explanation: "This is a correct discriminated union pattern. After narrowing on `action.type`, TypeScript knows in the `\"INCREMENT\"` case that `action` is `{ type: \"INCREMENT\"; amount: number }`, making `action.amount` safe to access."
  },
  {
    id: "type-aliases-unions-038",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What type does TypeScript infer for `merged`?",
    code: `type X = { a: string };
type Y = { b: number };
const merged: X & Y = { a: \"hi\", b: 5 };`,
    options: [
      "X | Y",
      "{ a: string } & { b: number }",
      "{ a: string; b: number }",
      "Compiler error: cannot merge types"
    ],
    correct: 2,
    explanation: "An intersection type `X & Y` is structurally equivalent to an object with all properties from both `X` and `Y`. TypeScript treats `{ a: string } & { b: number }` as `{ a: string; b: number }` for property access purposes."
  },
  {
    id: "type-aliases-unions-039",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the type of `x` in the if block?",
    code: `function f(x: string | number | boolean) {
  if (typeof x === \"string\" || typeof x === \"number\") {
    // x is ???
  }
}`,
    options: [
      "string",
      "number",
      "string | number",
      "string | number | boolean"
    ],
    correct: 2,
    explanation: "The compound condition `typeof x === \"string\" || typeof x === \"number\"` narrows `x` to `string | number` inside the if block. The `boolean` branch is excluded because neither condition matches `boolean`."
  },
  {
    id: "type-aliases-unions-040",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the correct way to make a recursive JSON type alias?",
    code: `type JSONValue = ___`,
    options: [
      `string | number | boolean | null | JSONValue[] | { [key: string]: JSONValue }`,
      `string | number | boolean | null | Array | Object`,
      `string | number | boolean | null | JSONValue | JSONValue`,
      `primitive | collection`
    ],
    correct: 0,
    explanation: "A JSON value can be a string, number, boolean, null, an array of JSON values, or an object mapping string keys to JSON values. The self-reference in the array and object forms is what makes it recursive."
  },
  {
    id: "type-aliases-unions-041",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "When does TypeScript use 'widening' on literal types?",
    code: `let x = \"hello\";
const y = \"hello\";`,
    options: [
      "Both x and y have type string",
      "Both x and y have type \"hello\"",
      "x has type string; y has type \"hello\"",
      "x has type \"hello\"; y has type string"
    ],
    correct: 2,
    explanation: "When you use `let`, TypeScript widens literal types to their base type (so `\"hello\"` becomes `string`) because the variable can be reassigned. With `const`, the value cannot change, so TypeScript preserves the narrow literal type `\"hello\"`."
  },
  {
    id: "type-aliases-unions-042",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does `as const` do to a union of literals?",
    code: `const directions = [\"north\", \"south\", \"east\", \"west\"] as const;
type Direction = typeof directions[number];`,
    options: [
      "Direction is string",
      "Direction is string[]",
      "Direction is \"north\" | \"south\" | \"east\" | \"west\"",
      "Direction is readonly string[]"
    ],
    correct: 2,
    explanation: "`as const` makes the array a readonly tuple of string literals. `typeof directions[number]` then creates a union of all element types: `\"north\" | \"south\" | \"east\" | \"west\"`."
  },
  {
    id: "type-aliases-unions-043",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is the effect of this intersection on conflicting property types?",
    code: `type A = { x: string };
type B = { x: number };
type C = A & B;

const c: C = { x: ??? };`,
    options: [
      "x must be string",
      "x must be number",
      "x must be string | number",
      "x must be string & number, which is never — so C is effectively unusable"
    ],
    correct: 3,
    explanation: "When two types intersect and share a property with incompatible types, that property becomes `string & number`, which is `never`. This makes `C` effectively unsatisfiable — you cannot create a valid value for `c`."
  },
  {
    id: "type-aliases-unions-044",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is `keyof` when applied to a union type?",
    code: `type A = { x: number; y: number };
type B = { y: string; z: boolean };
type K = keyof (A | B);`,
    options: [
      "\"x\" | \"y\" | \"z\"",
      "\"y\"",
      "\"x\" | \"z\"",
      "never"
    ],
    correct: 1,
    explanation: "`keyof (A | B)` gives the keys that are common to ALL members of the union — i.e., the intersection of their key sets. Only `\"y\"` exists in both `A` and `B`, so the result is `\"y\"`."
  },
  {
    id: "type-aliases-unions-045",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What does this type alias produce?",
    code: `type Nullable<T> = T | null;
type MaybeString = Nullable<string>;`,
    options: [
      "string",
      "null",
      "string | null",
      "string | undefined"
    ],
    correct: 2,
    explanation: "The generic type alias `Nullable<T>` expands to `T | null`. When instantiated with `string`, `MaybeString` becomes `string | null`."
  },
  {
    id: "type-aliases-unions-046",
    module: "type-aliases-unions",
    difficulty: 2,
    question: "What is 'type narrowing'?",
    options: [
      "Declaring a type with fewer properties",
      "The process TypeScript uses to refine a broad type to a more specific type based on control flow",
      "Casting a type to a narrower type using `as`",
      "Removing properties from an intersection type"
    ],
    correct: 1,
    explanation: "Type narrowing is TypeScript's ability to refine the type of a variable within a block of code based on type guards, equality checks, `typeof`, `instanceof`, and other control flow analysis. It moves from a broader type (like `string | number`) to a more specific one (like `string`)."
  },
  {
    id: "type-aliases-unions-047",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the output of this template literal type?",
    code: `type Greeting = \`Hello, \${string}!\`;
const g: Greeting = \`Hello, World!\`;`,
    options: [
      "Compiler error: template literal types only accept literal strings",
      "Compiler error: Greeting is not a valid type",
      "Compiles fine — any string in the interpolation position is valid",
      "Compiler error: backtick strings are not assignable to template literal types"
    ],
    correct: 2,
    explanation: "Template literal types with `${string}` in the interpolation position match any string in that slot. `\"Hello, World!\"` satisfies `Hello, ${string}!` because `\"World\"` is a valid `string`."
  },
  {
    id: "type-aliases-unions-048",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this conditional type evaluate to?",
    code: `type IsString<T> = T extends string ? \"yes\" : \"no\";
type A = IsString<string>;
type B = IsString<number>;`,
    options: [
      "A = \"yes\", B = \"yes\"",
      "A = \"yes\", B = \"no\"",
      "A = \"no\", B = \"yes\"",
      "A = string, B = number"
    ],
    correct: 1,
    explanation: "The conditional type `T extends string ? \"yes\" : \"no\"` checks if `T` is assignable to `string`. `string extends string` is true → `A = \"yes\"`. `number extends string` is false → `B = \"no\"`."
  },
  {
    id: "type-aliases-unions-049",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What happens when a conditional type is applied to a union type (distributivity)?",
    code: `type IsString<T> = T extends string ? \"yes\" : \"no\";
type Result = IsString<string | number>;`,
    options: [
      "\"yes\"",
      "\"no\"",
      "\"yes\" | \"no\"",
      "boolean"
    ],
    correct: 2,
    explanation: "Conditional types distribute over union types when the type parameter appears 'naked' (not wrapped). `IsString<string | number>` becomes `IsString<string> | IsString<number>` = `\"yes\" | \"no\"`."
  },
  {
    id: "type-aliases-unions-050",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this recursive type alias represent?",
    code: `type NestedArray<T> = T | NestedArray<T>[];`,
    options: [
      "An array of T",
      "A value that is either T or an arbitrarily nested array of T",
      "A tuple of T values",
      "Compiler error: recursive type aliases are not allowed"
    ],
    correct: 1,
    explanation: "`NestedArray<T>` is either the value `T` itself, or an array whose elements are also `NestedArray<T>`. This represents values like `1`, `[1]`, `[[1, 2], 3]`, etc. — arbitrary nesting depth."
  },
  {
    id: "type-aliases-unions-051",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does the `Extract` utility type do?",
    code: `type T = Extract<string | number | boolean, string | number>;`,
    options: [
      "T = boolean",
      "T = string | number | boolean",
      "T = string | number",
      "Compiler error"
    ],
    correct: 2,
    explanation: "`Extract<T, U>` produces the types in `T` that are assignable to `U`. From `string | number | boolean`, extracting `string | number` yields `string | number` (boolean is excluded)."
  },
  {
    id: "type-aliases-unions-052",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does the `Exclude` utility type do?",
    code: `type T = Exclude<string | number | boolean, boolean>;`,
    options: [
      "T = boolean",
      "T = string | number",
      "T = string | number | boolean",
      "T = never"
    ],
    correct: 1,
    explanation: "`Exclude<T, U>` removes from `T` all types assignable to `U`. Excluding `boolean` from `string | number | boolean` leaves `string | number`."
  },
  {
    id: "type-aliases-unions-053",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this template literal type union produce?",
    code: `type EventName = \`on\${'Click' | 'Focus' | 'Blur'}\`;`,
    options: [
      "string",
      "\"onClick\" | \"onFocus\" | \"onBlur\"",
      "\"on\" | \"Click\" | \"Focus\" | \"Blur\"",
      "Compiler error: template literals cannot contain unions"
    ],
    correct: 1,
    explanation: "TypeScript distributes union types in template literal type interpolations. The result is a union of all combinations: `\"onClick\" | \"onFocus\" | \"onBlur\"`."
  },
  {
    id: "type-aliases-unions-054",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this conditional type return for a tuple?",
    code: `type Head<T extends any[]> = T extends [infer H, ...any[]] ? H : never;
type Result = Head<[string, number, boolean]>;`,
    options: ["string", "number", "boolean", "never"],
    correct: 0,
    explanation: "The pattern `[infer H, ...any[]]` matches any non-empty array and binds the first element to `H`. For `[string, number, boolean]`, `H` is inferred as `string`, so `Result = string`."
  },
  {
    id: "type-aliases-unions-055",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the effect of wrapping a type parameter in a tuple to prevent distributivity?",
    code: `type IsNever<T> = [T] extends [never] ? true : false;
type A = IsNever<never>;
type B = IsNever<string>;`,
    options: [
      "A = never, B = never",
      "A = true, B = false",
      "A = false, B = false",
      "A = true | false, B = false"
    ],
    correct: 1,
    explanation: "Wrapping `T` in `[T]` prevents distributive behavior. `[never] extends [never]` is `true`. For `string`, `[string] extends [never]` is `false`. Without the tuple wrapper, `IsNever<never>` would return `never` due to distribution."
  },
  {
    id: "type-aliases-unions-056",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the type of `result` here?",
    code: `type UnionToIntersection<U> =
  (U extends any ? (x: U) => void : never) extends (x: infer I) => void
    ? I
    : never;

type Result = UnionToIntersection<{ a: string } | { b: number }>;`,
    options: [
      "{ a: string } | { b: number }",
      "{ a: string } & { b: number }",
      "{ a: string; b: number }",
      "never"
    ],
    correct: 1,
    explanation: "The `UnionToIntersection` utility converts a union to an intersection using contravariant position inference. The union `{ a: string } | { b: number }` becomes `{ a: string } & { b: number }`. Options B and C are structurally the same, but B is the precise type-level representation."
  },
  {
    id: "type-aliases-unions-057",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "Does this code compile?",
    code: `type EventMap = {
  click: MouseEvent;
  keydown: KeyboardEvent;
};

type Handler<T extends keyof EventMap> = (e: EventMap[T]) => void;

const onClick: Handler<\"click\"> = (e) => {
  console.log(e.clientX);
};`,
    options: [
      "Yes, e is MouseEvent and clientX is valid",
      "No, Handler cannot use keyof in the constraint",
      "No, EventMap[T] is not valid syntax",
      "No, e.clientX does not exist on MouseEvent"
    ],
    correct: 0,
    explanation: "This is a valid use of indexed access types with a generic constraint. `Handler<\"click\">` resolves to `(e: MouseEvent) => void`, and `MouseEvent` has `clientX`, so the code compiles."
  },
  {
    id: "type-aliases-unions-058",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the result of this mapped type over a union?",
    code: `type Wrap<T> = T extends any ? { value: T } : never;
type Result = Wrap<string | number>;`,
    options: [
      "{ value: string | number }",
      "{ value: string } | { value: number }",
      "{ value: string } & { value: number }",
      "never"
    ],
    correct: 1,
    explanation: "Because `T extends any` is a conditional type with a 'naked' type parameter, it distributes over the union. `Wrap<string | number>` becomes `Wrap<string> | Wrap<number>` = `{ value: string } | { value: number }`."
  },
  {
    id: "type-aliases-unions-059",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does the `infer` keyword do in a conditional type?",
    code: `type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;`,
    options: [
      "Declares a type variable to be inferred from the matched type",
      "Asserts the type of a value",
      "Creates a new generic constraint",
      "Marks a type as inferred (computed) rather than declared"
    ],
    correct: 0,
    explanation: "`infer` introduces a new type variable within the `extends` clause that TypeScript infers from the matched structure. Here, `R` captures the return type of the function type `T`. It can only be used within conditional type `extends` clauses."
  },
  {
    id: "type-aliases-unions-060",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the result of this template literal union multiplication?",
    code: `type Side = \"top\" | \"bottom\";
type Axis = \"left\" | \"right\";
type Corner = \`\${Side}-\${Axis}\`;`,
    options: [
      "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "\"top-left\" | \"top-right\" | \"bottom-left\" | \"bottom-right\"",
      "string",
      "Compiler error: unions cannot be used in template literals"
    ],
    correct: 1,
    explanation: "TypeScript generates the Cartesian product of all union combinations in template literal types. `Side` has 2 members and `Axis` has 2 members, so `Corner` has 4 members: all combinations of `top/bottom` with `left/right`."
  },
  {
    id: "type-aliases-unions-061",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does `NonNullable<T>` do?",
    code: `type T = NonNullable<string | null | undefined>;`,
    options: [
      "T = string | null",
      "T = string | undefined",
      "T = string",
      "T = never"
    ],
    correct: 2,
    explanation: "`NonNullable<T>` removes `null` and `undefined` from a type. It is implemented as `T extends null | undefined ? never : T`. Applied to `string | null | undefined`, both `null` and `undefined` are excluded, leaving `string`."
  },
  {
    id: "type-aliases-unions-062",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the type of `x` after assignment narrowing here?",
    code: `let x: string | number | null = getVal();

if (x == null) {
  // x is null | undefined here
} else {
  // x is ???
}`,
    options: [
      "string | number | null",
      "string | number",
      "string",
      "number"
    ],
    correct: 1,
    explanation: "The loose equality check `x == null` is true for both `null` and `undefined`. In the else branch, TypeScript narrows away both `null` and `undefined`, leaving `string | number`."
  },
  {
    id: "type-aliases-unions-063",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the issue with this recursive type alias?",
    code: `type Bad = Bad;`,
    options: [
      "No issue — recursive aliases are always valid",
      "Compiler error: a type alias cannot directly refer to itself without indirection",
      "Runtime error: infinite recursion",
      "Compiler warning: circular alias detected"
    ],
    correct: 1,
    explanation: "A type alias that directly refers to itself with no indirection (no object wrapper, array, or generic instantiation) is a circular reference that TypeScript rejects with an error. Self-references must go through a layer of indirection."
  },
  {
    id: "type-aliases-unions-064",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this `satisfies` operator check?",
    code: `type Colors = \"red\" | \"green\" | \"blue\";
type Palette = Record<Colors, string>;

const palette = {
  red: \"#FF0000\",
  green: \"#00FF00\",
  blue: \"#0000FF\",
} satisfies Palette;`,
    options: [
      "Casts palette to Palette, widening all literal types",
      "Verifies palette matches Palette while preserving the literal types of its values",
      "Creates a new variable of type Palette",
      "Compiler error: satisfies is not valid with type aliases"
    ],
    correct: 1,
    explanation: "`satisfies` validates that the expression conforms to the type but does not change the inferred type. The literal types of values like `\"#FF0000\"` are preserved, unlike a direct type annotation which would widen them to `string`."
  },
  {
    id: "type-aliases-unions-065",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this conditional type return for `never`?",
    code: `type Check<T> = T extends string ? \"yes\" : \"no\";
type Result = Check<never>;`,
    options: [
      "\"yes\"",
      "\"no\"",
      "never",
      "\"yes\" | \"no\""
    ],
    correct: 2,
    explanation: "When a distributive conditional type is applied to `never`, the distribution produces no branches — the result is `never`. This is because `never` is an empty union, and distributing over an empty union yields `never`."
  },
  {
    id: "type-aliases-unions-066",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "How do you create a type that represents a read-only discriminated union member?",
    code: `type Circle = Readonly<{ kind: \"circle\"; radius: number }>;`,
    options: [
      "This is not possible with type aliases",
      "Use Readonly<T> — it makes all properties of the object type readonly",
      "Readonly only works with interfaces",
      "Readonly<T> only affects the top-level type, not nested objects"
    ],
    correct: 1,
    explanation: "`Readonly<T>` is a built-in mapped type that adds `readonly` to all properties of `T`. When applied to `{ kind: \"circle\"; radius: number }`, both `kind` and `radius` become readonly. Note that it is shallow — nested objects are not made readonly."
  },
  {
    id: "type-aliases-unions-067",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this type-level pattern implement?",
    code: `type Flatten<T> = T extends Array<infer Item> ? Item : T;
type A = Flatten<string[]>;
type B = Flatten<number>;`,
    options: [
      "A = string[], B = number[]",
      "A = string, B = number",
      "A = string, B = never",
      "A = string | number, B = number"
    ],
    correct: 1,
    explanation: "`Flatten` unwraps one layer of array. For `string[]`, `T extends Array<infer Item>` matches with `Item = string`, so `A = string`. For `number`, it does not extend `Array<infer Item>`, so the else branch returns `T` unchanged: `B = number`."
  },
  {
    id: "type-aliases-unions-068",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the result of this indexed access on a union?",
    code: `type A = { tag: \"a\"; value: string };
type B = { tag: \"b\"; value: number };
type AB = A | B;

type ValueType = AB[\"value\"];`,
    options: [
      "string",
      "number",
      "string | number",
      "Compiler error: value does not exist on all members"
    ],
    correct: 2,
    explanation: "When you use an indexed access type on a union, TypeScript accesses the property on each member and unions the results. Both `A` and `B` have `value`, so `AB[\"value\"]` = `string | number`."
  },
  {
    id: "type-aliases-unions-069",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What does this template literal type utility produce?",
    code: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type Person = { name: string; age: number };
type PersonGetters = Getters<Person>;`,
    options: [
      "{ name: () => string; age: () => number }",
      "{ getName: () => string; getAge: () => number }",
      "{ get_name: () => string; get_age: () => number }",
      "Compiler error: as clauses cannot use template literals"
    ],
    correct: 1,
    explanation: "The mapped type remaps keys using `as` with a template literal type. `Capitalize` uppercases the first letter of a string. So `name` becomes `getName` and `age` becomes `getAge`, each with a getter signature."
  },
  {
    id: "type-aliases-unions-070",
    module: "type-aliases-unions",
    difficulty: 3,
    question: "What is the type of `result` and why?",
    code: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};

type Config = { server: { host: string; port: number } };
type ReadonlyConfig = DeepReadonly<Config>;

declare const cfg: ReadonlyConfig;
cfg.server.host = \"localhost\";`,
    options: [
      "Compiles fine — DeepReadonly only freezes the top level",
      "Compiler error: Cannot assign to 'host' because it is a read-only property",
      "Runtime error: object is frozen",
      "Compiles with a warning about mutating readonly properties"
    ],
    correct: 1,
    explanation: "`DeepReadonly` recursively applies `readonly` to all nested object properties. `cfg.server` is `DeepReadonly<{ host: string; port: number }>`, making `host` readonly. Attempting to assign to `cfg.server.host` is a compiler error."
  },
];
