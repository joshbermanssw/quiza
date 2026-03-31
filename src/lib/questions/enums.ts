import { Question } from "@/types";

export const enumsQuestions: Question[] = [
  {
    id: "enums-001",
    module: "enums",
    difficulty: 1,
    question: "What is the default starting value for a numeric enum member?",
    code: `enum Direction {
  Up,
  Down,
  Left,
  Right
}`,
    options: ["-1", "0", "1", "undefined"],
    correct: 1,
    explanation: "Numeric enum members start at 0 by default. So Direction.Up === 0, Direction.Down === 1, and so on."
  },
  {
    id: "enums-002",
    module: "enums",
    difficulty: 1,
    question: "What is the value of `Status.Active` in this enum?",
    code: `enum Status {
  Inactive,
  Active,
  Pending
}`,
    options: ["0", "1", "2", "'Active'"],
    correct: 1,
    explanation: "Numeric enums auto-increment from 0. Inactive === 0, Active === 1, Pending === 2."
  },
  {
    id: "enums-003",
    module: "enums",
    difficulty: 1,
    question: "How do you declare a string enum in TypeScript?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}`,
    options: [
      "By assigning string values to each member",
      "By adding the `string` keyword before `enum`",
      "By wrapping member names in quotes",
      "String enums are not supported in TypeScript"
    ],
    correct: 0,
    explanation: "String enums are declared by assigning a string literal value to each member. Every member must be explicitly initialized with a string."
  },
  {
    id: "enums-004",
    module: "enums",
    difficulty: 1,
    question: "What does `Color.Green` evaluate to at runtime?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

console.log(Color.Green);`,
    options: ["1", "'Green'", "'GREEN'", "undefined"],
    correct: 2,
    explanation: "String enum members evaluate to their assigned string value. Color.Green === 'GREEN'."
  },
  {
    id: "enums-005",
    module: "enums",
    difficulty: 1,
    question: "What is printed by this code?",
    code: `enum Direction {
  Up = 10,
  Down,
  Left,
  Right
}

console.log(Direction.Left);`,
    options: ["2", "10", "12", "undefined"],
    correct: 2,
    explanation: "When you set an initializer, subsequent members auto-increment from that value. Up=10, Down=11, Left=12, Right=13."
  },
  {
    id: "enums-006",
    module: "enums",
    difficulty: 1,
    question: "Which keyword is used to declare an enum in TypeScript?",
    options: ["enum", "Enum", "type enum", "interface enum"],
    correct: 0,
    explanation: "The `enum` keyword is used to declare enumerations in TypeScript."
  },
  {
    id: "enums-007",
    module: "enums",
    difficulty: 1,
    question: "What is the value of `Fruit.Banana`?",
    code: `enum Fruit {
  Apple = 5,
  Banana,
  Cherry
}`,
    options: ["1", "5", "6", "7"],
    correct: 2,
    explanation: "After Apple is initialized to 5, subsequent members auto-increment. Banana === 6, Cherry === 7."
  },
  {
    id: "enums-008",
    module: "enums",
    difficulty: 1,
    question: "Do numeric enums support reverse mapping?",
    code: `enum Role {
  Admin = 1,
  User,
  Guest
}

console.log(Role[2]);`,
    options: [
      "No, reverse mapping is not supported",
      "Yes — this prints 'User'",
      "Yes — this prints 2",
      "It throws a runtime error"
    ],
    correct: 1,
    explanation: "Numeric enums generate reverse mappings at runtime. Role[2] === 'User' because Role.User === 2."
  },
  {
    id: "enums-009",
    module: "enums",
    difficulty: 1,
    question: "What is a `const enum`?",
    code: `const enum Direction {
  Up,
  Down,
  Left,
  Right
}

const d = Direction.Up;`,
    options: [
      "An enum whose values cannot be changed after declaration",
      "An enum whose usages are inlined as literal values by the compiler",
      "An enum that can only hold constant expressions",
      "An enum declared in a .d.ts file"
    ],
    correct: 1,
    explanation: "A `const enum` is fully erased at compile time. Each usage is replaced with its literal numeric value. The compiled JS will have `const d = 0` instead of `Direction.Up`."
  },
  {
    id: "enums-010",
    module: "enums",
    difficulty: 1,
    question: "Which of these is a valid heterogeneous enum?",
    options: [
      `enum Mixed { A = 0, B = "B" }`,
      `enum Mixed { A = true, B = false }`,
      `enum Mixed { A = [], B = {} }`,
      `enum Mixed { A = null, B = undefined }`
    ],
    correct: 0,
    explanation: "Heterogeneous enums mix numeric and string values. TypeScript allows combining numbers and strings in a single enum, though this is generally discouraged."
  },
  {
    id: "enums-011",
    module: "enums",
    difficulty: 1,
    question: "What is printed?",
    code: `enum Bool {
  No = 0,
  Yes = "YES"
}

console.log(Bool.No, Bool.Yes);`,
    options: ["0 'YES'", "'No' 'YES'", "0 1", "undefined undefined"],
    correct: 0,
    explanation: "This is a heterogeneous enum. Bool.No evaluates to the number 0 and Bool.Yes evaluates to the string 'YES'."
  },
  {
    id: "enums-012",
    module: "enums",
    difficulty: 1,
    question: "Can enum members reference other members from the same enum?",
    code: `enum FileAccess {
  Read = 1,
  Write = 2,
  ReadWrite = Read | Write
}`,
    options: [
      "No, this is a compile error",
      "Yes, but only for string enums",
      "Yes, this is valid — ReadWrite equals 3",
      "Yes, but only with const enums"
    ],
    correct: 2,
    explanation: "Enum members can reference previously declared members of the same enum. Read | Write evaluates to 1 | 2 === 3."
  },
  {
    id: "enums-013",
    module: "enums",
    difficulty: 1,
    question: "What is the type of `Direction.Up` in this declaration?",
    code: `enum Direction {
  Up,
  Down
}

let d: Direction = Direction.Up;`,
    options: ["number", "string", "Direction", "0"],
    correct: 2,
    explanation: "The variable `d` is typed as `Direction`. While the runtime value is a number, the TypeScript type system treats it as the enum type `Direction`."
  },
  {
    id: "enums-014",
    module: "enums",
    difficulty: 1,
    question: "Do string enums support reverse mapping?",
    code: `enum Color {
  Red = "RED"
}

console.log(Color["RED"]);`,
    options: [
      "Yes — this prints 'Red'",
      "No — this prints undefined",
      "No — this is a compile error",
      "Yes — this prints 'RED'"
    ],
    correct: 1,
    explanation: "String enums do NOT generate reverse mappings. Only numeric enum members have reverse mappings. Color['RED'] is undefined at runtime."
  },
  {
    id: "enums-015",
    module: "enums",
    difficulty: 1,
    question: "What does TypeScript compile a regular (non-const) enum to in JavaScript?",
    options: [
      "A frozen object literal",
      "An IIFE that populates a bidirectional object",
      "A class with static properties",
      "A Map object"
    ],
    correct: 1,
    explanation: "TypeScript compiles regular enums to an immediately-invoked function expression (IIFE) that creates an object with both forward (name→value) and reverse (value→name) mappings for numeric members."
  },
  {
    id: "enums-016",
    module: "enums",
    difficulty: 1,
    question: "What is the value of `Season[0]` for this enum?",
    code: `enum Season {
  Spring,
  Summer,
  Autumn,
  Winter
}`,
    options: ["undefined", "0", "'Spring'", "null"],
    correct: 2,
    explanation: "Numeric enums create reverse mappings. Season[0] === 'Spring' because Spring is the member at index 0."
  },
  {
    id: "enums-017",
    module: "enums",
    difficulty: 1,
    question: "Which is a correct way to use an enum member as a function parameter type?",
    code: `enum Status {
  Active,
  Inactive
}`,
    options: [
      `function setStatus(s: Status) {}`,
      `function setStatus(s: enum Status) {}`,
      `function setStatus(s: typeof Status) {}`,
      `function setStatus(s: keyof Status) {}`
    ],
    correct: 0,
    explanation: "You use the enum name directly as a type annotation. `s: Status` means the parameter must be a value of the Status enum."
  },
  {
    id: "enums-018",
    module: "enums",
    difficulty: 2,
    question: "Does this code compile without errors?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue
}`,
    options: [
      "Yes — Blue defaults to 2",
      "Yes — Blue defaults to 'Blue'",
      "No — string enum members must all have initializers",
      "No — you cannot mix strings and auto-incremented numbers"
    ],
    correct: 2,
    explanation: "In a string enum, every member must have an explicit string initializer. TypeScript cannot auto-increment string values, so omitting an initializer after a string member is a compile error."
  },
  {
    id: "enums-019",
    module: "enums",
    difficulty: 2,
    question: "What is printed?",
    code: `const enum Size {
  Small = 1,
  Medium,
  Large
}

const s: Size = Size.Medium;
console.log(s);`,
    options: ["'Medium'", "1", "2", "Size.Medium"],
    correct: 2,
    explanation: "const enum usages are inlined at compile time. Size.Medium becomes the literal 2 in the compiled JavaScript, so console.log prints 2."
  },
  {
    id: "enums-020",
    module: "enums",
    difficulty: 2,
    question: "What is the result of this comparison?",
    code: `enum A { X = 1 }
enum B { X = 1 }

const result = A.X === B.X;`,
    options: [
      "false — they are different enum types",
      "true — the numeric values are equal",
      "Compile error — cannot compare different enum types",
      "undefined"
    ],
    correct: 1,
    explanation: "TypeScript compiles numeric enum comparisons to their underlying number values. At runtime, A.X === 1 and B.X === 1, so the comparison is true. Note: TypeScript does warn about comparing two different enum types with ===."
  },
  {
    id: "enums-021",
    module: "enums",
    difficulty: 2,
    question: "What is the purpose of a bit flag enum pattern?",
    code: `enum Permission {
  Read  = 1 << 0,  // 1
  Write = 1 << 1,  // 2
  Exec  = 1 << 2   // 4
}

const userPerms = Permission.Read | Permission.Write;`,
    options: [
      "To restrict enum values to powers of 2 only",
      "To combine multiple flags into a single value using bitwise OR",
      "To improve runtime performance",
      "To enable reverse mapping for const enums"
    ],
    correct: 1,
    explanation: "Bit flag enums use powers of 2 so that multiple flags can be combined with bitwise OR and individually tested with bitwise AND. userPerms === 3, which encodes both Read and Write permissions."
  },
  {
    id: "enums-022",
    module: "enums",
    difficulty: 2,
    question: "How do you check if a specific flag is set in a bit flag enum?",
    code: `enum Permission {
  Read  = 1,
  Write = 2,
  Exec  = 4
}

const perms = Permission.Read | Permission.Exec; // 5`,
    options: [
      `perms === Permission.Read`,
      `perms.includes(Permission.Read)`,
      `(perms & Permission.Read) !== 0`,
      `perms.has(Permission.Read)`
    ],
    correct: 2,
    explanation: "Use the bitwise AND operator (&) to test if a flag is set. `(perms & Permission.Read) !== 0` returns true when the Read bit is present in perms."
  },
  {
    id: "enums-023",
    module: "enums",
    difficulty: 2,
    question: "What is an ambient enum declaration used for?",
    code: `declare enum Env {
  Development,
  Staging,
  Production
}`,
    options: [
      "To declare an enum that only exists in type-checking, not at runtime",
      "To describe the shape of an enum that is defined elsewhere (e.g., in external JS)",
      "To create an enum that auto-generates documentation",
      "To declare an enum whose members cannot be reassigned"
    ],
    correct: 1,
    explanation: "Ambient enums (declared with `declare enum`) describe enums that are defined in external code. They provide type information without emitting any JavaScript."
  },
  {
    id: "enums-024",
    module: "enums",
    difficulty: 2,
    question: "What is the key difference between `declare enum` and `declare const enum`?",
    options: [
      "declare const enum members are inlined; declare enum assumes the object exists at runtime",
      "declare const enum emits JavaScript; declare enum does not",
      "declare enum supports reverse mapping; declare const enum does not",
      "There is no difference — they are identical"
    ],
    correct: 0,
    explanation: "With `declare const enum`, usages are inlined as literals. With `declare enum`, the compiler assumes the enum object will exist at runtime and generates property accesses. This matters when the external enum may not be shaped as TypeScript expects."
  },
  {
    id: "enums-025",
    module: "enums",
    difficulty: 2,
    question: "Can you add new members to an existing enum declaration in the same file?",
    code: `enum Color { Red }
enum Color { Blue }`,
    options: [
      "Yes — enums support declaration merging",
      "No — this is a duplicate identifier error",
      "Yes — but only if one declaration uses const",
      "Yes — but members from both declarations must be numeric"
    ],
    correct: 1,
    explanation: "Unlike interfaces and namespaces, enums do not support declaration merging. Declaring the same enum name twice in the same block is a compile error."
  },
  {
    id: "enums-026",
    module: "enums",
    difficulty: 2,
    question: "What does the `keyof typeof` pattern give you for an enum?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN"
}

type DirectionKey = keyof typeof Direction;`,
    options: [
      `"UP" | "DOWN"`,
      `"Up" | "Down"`,
      `Direction.Up | Direction.Down`,
      `string`
    ],
    correct: 1,
    explanation: "`typeof Direction` gives the type of the enum object itself, and `keyof` extracts its keys. The keys are the member names ('Up' | 'Down'), not the values."
  },
  {
    id: "enums-027",
    module: "enums",
    difficulty: 2,
    question: "What is printed?",
    code: `enum E {
  A,
  B,
  C = 10,
  D
}

console.log(E.B, E.D);`,
    options: ["1 11", "1 10", "2 11", "1 3"],
    correct: 0,
    explanation: "A=0, B=1. C resets to 10. D auto-increments to 11. So E.B === 1 and E.D === 11."
  },
  {
    id: "enums-028",
    module: "enums",
    difficulty: 2,
    question: "Which statement about computed enum members is correct?",
    code: `enum FileAccess {
  None,
  Read    = 1 << 1,
  Write   = 1 << 2,
  ReadWrite = Read | Write,
  G = '123'.length
}`,
    options: [
      "Computed members must appear before constant members",
      "A member after a computed member must have an initializer",
      "Computed members are only allowed in const enums",
      "Computed members cannot reference other enum members"
    ],
    correct: 1,
    explanation: "After a computed member, TypeScript cannot infer auto-incremented values, so the next member must have an explicit initializer. Otherwise it is a compile error."
  },
  {
    id: "enums-029",
    module: "enums",
    difficulty: 2,
    question: "What is the TypeScript type of a specific enum member used as a type?",
    code: `enum Direction {
  Up,
  Down
}

type T = Direction.Up;
const x: T = Direction.Up;`,
    options: [
      "number",
      "Direction",
      "0",
      "Direction.Up — a unique literal type"
    ],
    correct: 3,
    explanation: "Individual enum members can be used as types. `Direction.Up` as a type is a unique literal type that only accepts Direction.Up (the value 0). It is narrower than the full Direction type."
  },
  {
    id: "enums-030",
    module: "enums",
    difficulty: 2,
    question: "Can a `const enum` be used with computed members?",
    code: `const enum Flags {
  Read = 1,
  Write = 2,
  ReadWrite = Read | Write,
  Computed = '123'.length
}`,
    options: [
      "Yes — all expressions are allowed",
      "No — const enums only allow constant expressions; '123'.length is not allowed",
      "No — const enums cannot reference other members",
      "Yes — but only when using --isolatedModules"
    ],
    correct: 1,
    explanation: "const enum members must be constant expressions (literals, arithmetic, bitwise operations, or references to other const enum members). Property accesses like '123'.length are not constant expressions and are not allowed."
  },
  {
    id: "enums-031",
    module: "enums",
    difficulty: 2,
    question: "What happens when you assign a raw number to a variable typed as a numeric enum?",
    code: `enum Status {
  Active = 1,
  Inactive = 2
}

const s: Status = 99;`,
    options: [
      "Compile error — 99 is not a member of Status",
      "No error — TypeScript accepts any number for numeric enum types",
      "No error — but only for values in range",
      "Runtime error when the value is accessed"
    ],
    correct: 1,
    explanation: "TypeScript allows assigning any number to a numeric enum type without an error. This is a known design decision (and sometimes criticized). String enum types are more strictly enforced."
  },
  {
    id: "enums-032",
    module: "enums",
    difficulty: 2,
    question: "What is the key advantage of a string enum over a numeric enum?",
    options: [
      "String enums compile to smaller JavaScript output",
      "String enum values are meaningful and debuggable at runtime",
      "String enums support reverse mapping",
      "String enums can be used with bitwise operators"
    ],
    correct: 1,
    explanation: "String enum values are human-readable at runtime, making debugging and logging much easier. Numeric enum values are just numbers, which are opaque without access to the original source."
  },
  {
    id: "enums-033",
    module: "enums",
    difficulty: 2,
    question: "What happens when you use `Object.values()` on a numeric enum object?",
    code: `enum Direction {
  Up,
  Down
}

console.log(Object.values(Direction));`,
    options: [
      `["Up", "Down"]`,
      `[0, 1]`,
      `["Up", "Down", 0, 1]`,
      `[0, 1, "Up", "Down"]`
    ],
    correct: 2,
    explanation: "Numeric enums generate a bidirectional object. The compiled object has both {Up: 0, Down: 1, 0: 'Up', 1: 'Down'}. Object.values() returns all values: ['Up', 'Down', 0, 1] (or [0, 1, 'Up', 'Down'] depending on key insertion order)."
  },
  {
    id: "enums-034",
    module: "enums",
    difficulty: 2,
    question: "What is the correct way to get all string enum values as a union type?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}`,
    options: [
      `type ColorValues = keyof typeof Color`,
      `type ColorValues = \`\${Color}\``,
      `type ColorValues = Color[keyof Color]`,
      `type ColorValues = ValueOf<Color>`
    ],
    correct: 1,
    explanation: "Template literal types using an enum type produce a union of the enum's string values: `type T = \\`\\${Color}\\`` gives 'RED' | 'GREEN' | 'BLUE'. Alternatively, `Color[keyof typeof Color]` also works but option B is the idiomatic approach shown."
  },
  {
    id: "enums-035",
    module: "enums",
    difficulty: 2,
    question: "What is the output?",
    code: `enum E {
  X = 1 << 0,
  Y = 1 << 1,
  Z = 1 << 2
}

console.log(E.X | E.Y | E.Z);`,
    options: ["3", "4", "7", "6"],
    correct: 2,
    explanation: "E.X=1, E.Y=2, E.Z=4. Bitwise OR: 1 | 2 | 4 = 7."
  },
  {
    id: "enums-036",
    module: "enums",
    difficulty: 3,
    question: "What does TypeScript emit for `const enum` usage when `--isolatedModules` is enabled?",
    options: [
      "The same inlined literals as normal compilation",
      "An error — const enums are not allowed with --isolatedModules",
      "The full enum object like a regular enum",
      "An empty object {}"
    ],
    correct: 1,
    explanation: "With --isolatedModules (used by tools like esbuild and Babel), each file is transpiled independently without type information. const enums from other files cannot be inlined, so TypeScript reports an error. You must use regular enums or declare const enums from external definitions."
  },
  {
    id: "enums-037",
    module: "enums",
    difficulty: 3,
    question: "Which of the following is a valid use of an enum in a discriminated union?",
    code: `enum ShapeKind {
  Circle,
  Square
}

interface Circle {
  kind: ShapeKind.Circle;
  radius: number;
}

interface Square {
  kind: ShapeKind.Square;
  sideLength: number;
}

type Shape = Circle | Square;`,
    options: [
      "Invalid — enum members cannot be used as types in interfaces",
      "Valid — ShapeKind.Circle is a literal type that enables narrowing",
      "Valid — but only if ShapeKind is a const enum",
      "Invalid — discriminated unions require string literals"
    ],
    correct: 1,
    explanation: "Enum member types (like ShapeKind.Circle) are unique literal types that TypeScript uses for discriminated union narrowing. This is a valid and common pattern."
  },
  {
    id: "enums-038",
    module: "enums",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN"
}

console.log(Direction[Direction.Up]);`,
    options: ["'Up'", "'UP'", "undefined", "Compile error"],
    correct: 2,
    explanation: "String enums do not have reverse mappings. Direction.Up is 'UP', and Direction['UP'] is undefined because the compiled enum object only has keys 'Up' and 'Down', not 'UP' or 'DOWN'."
  },
  {
    id: "enums-039",
    module: "enums",
    difficulty: 3,
    question: "What is the difference between using an enum vs a union type for a set of constants?",
    code: `// Enum approach
enum Direction { Up = "UP", Down = "DOWN" }

// Union type approach
type Direction2 = "UP" | "DOWN";`,
    options: [
      "Enums exist at runtime as objects; union types are erased and only exist at compile time",
      "Union types support reverse mapping; enums do not",
      "Enums are always faster than union types at runtime",
      "There is no difference — they compile to the same JavaScript"
    ],
    correct: 0,
    explanation: "Enums compile to JavaScript objects that exist at runtime. Union types are purely a compile-time construct and leave no trace in the emitted JavaScript. This is a key architectural tradeoff."
  },
  {
    id: "enums-040",
    module: "enums",
    difficulty: 3,
    question: "What is the result of this exhaustiveness check?",
    code: `enum Shape { Circle, Square, Triangle }

function area(s: Shape): number {
  switch (s) {
    case Shape.Circle:   return 1;
    case Shape.Square:   return 2;
    default:
      const _: never = s;
      return _;
  }
}`,
    options: [
      "Compiles fine — all cases are handled",
      "Compile error — Shape.Triangle is not handled, so s is assignable to never in the default branch fails",
      "Runtime error when Shape.Triangle is passed",
      "The function returns undefined for Shape.Triangle"
    ],
    correct: 1,
    explanation: "The `never` trick enforces exhaustiveness. Since Shape.Triangle is not handled, the default branch is reachable with s typed as Shape.Triangle. Assigning Shape.Triangle to `never` is a compile error, correctly flagging the unhandled case."
  },
  {
    id: "enums-041",
    module: "enums",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `enum Color {
  Red = 1,
  Green = 1,
  Blue = 2
}

console.log(Color[1]);`,
    options: ["'Red'", "'Green'", "Compile error — duplicate values", "'Red' or 'Green' depending on JS engine"],
    correct: 1,
    explanation: "TypeScript allows duplicate enum values. When two members share the same value, the reverse mapping points to the last member with that value. Green overwrites Red in the reverse mapping, so Color[1] === 'Green'."
  },
  {
    id: "enums-042",
    module: "enums",
    difficulty: 3,
    question: "Can you use a const enum across module boundaries in a `.d.ts` file?",
    code: `// lib.d.ts
declare const enum Status {
  Active = 1,
  Inactive = 2
}

// consumer.ts
import { Status } from './lib';
const s = Status.Active;`,
    options: [
      "Yes — the values are inlined at compile time",
      "No — const enums in .d.ts files are not inlined; it depends on the --preserveConstEnums flag",
      "Yes — but only if the consumer uses --isolatedModules",
      "No — you cannot import const enums from declaration files at all"
    ],
    correct: 0,
    explanation: "When a const enum is declared in a .d.ts file, TypeScript inlines the values at each usage site in the consuming file. Status.Active becomes the literal 1 in the compiled output."
  },
  {
    id: "enums-043",
    module: "enums",
    difficulty: 3,
    question: "What does the `--preserveConstEnums` compiler flag do?",
    options: [
      "Prevents const enum values from being inlined; emits the full enum object",
      "Makes all enums behave as const enums",
      "Preserves enum member names in compiled output for debugging",
      "Prevents numeric enums from generating reverse mappings"
    ],
    correct: 0,
    explanation: "With --preserveConstEnums, the TypeScript compiler still inlines const enum usages, but also emits the full JavaScript enum object declaration. This aids debugging without changing the runtime behavior of inline usage."
  },
  {
    id: "enums-044",
    module: "enums",
    difficulty: 3,
    question: "What is the type error in this code?",
    code: `enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE"
}

function process(s: Status) {}

process("ACTIVE");`,
    options: [
      "No error — string values are compatible with string enums",
      "Error — string literals are not assignable to string enum types",
      "Error — the function expects a number, not a string",
      "No error — TypeScript accepts string literals for string enums"
    ],
    correct: 1,
    explanation: "String enums are strictly typed. The string literal 'ACTIVE' is not assignable to the Status enum type, even though it matches the value of Status.Active. You must pass Status.Active explicitly."
  },
  {
    id: "enums-045",
    module: "enums",
    difficulty: 3,
    question: "What is printed?",
    code: `const enum Flags {
  A = 1,
  B = 2,
  AB = A | B
}

const x = Flags.AB;
console.log(x);`,
    options: ["Flags.AB", "3", "12", "Compile error — const enums cannot use bitwise OR"],
    correct: 1,
    explanation: "const enum members are inlined at compile time. A | B === 1 | 2 === 3. The compiled JS for `const x = Flags.AB` becomes `const x = 3`, so 3 is printed."
  },
  {
    id: "enums-046",
    module: "enums",
    difficulty: 3,
    question: "What happens when you use `Object.keys()` on a numeric enum?",
    code: `enum Status {
  Active,
  Inactive
}

console.log(Object.keys(Status));`,
    options: [
      `["Active", "Inactive"]`,
      `["0", "1"]`,
      `["0", "1", "Active", "Inactive"]`,
      `["Active", "Inactive", "0", "1"]`
    ],
    correct: 2,
    explanation: "Numeric enums compile to an object with both forward and reverse mappings: {0: 'Active', 1: 'Inactive', Active: 0, Inactive: 1}. Object.keys() returns all enumerable keys. Numeric string keys come first per ECMAScript spec: ['0', '1', 'Active', 'Inactive']."
  },
  {
    id: "enums-047",
    module: "enums",
    difficulty: 3,
    question: "What is the correct type to represent 'the type of the enum constructor object itself' (not the enum value type)?",
    code: `enum Color {
  Red,
  Green,
  Blue
}`,
    options: [
      `Color`,
      `typeof Color`,
      `keyof Color`,
      `InstanceType<Color>`
    ],
    correct: 1,
    explanation: "`Color` as a type refers to the values (Red | Green | Blue). `typeof Color` refers to the type of the enum object/namespace itself, which has the shape `{ Red: 0, Green: 1, Blue: 2 }`. Use this when passing the enum constructor as a value."
  },
  {
    id: "enums-048",
    module: "enums",
    difficulty: 3,
    question: "What is the output?",
    code: `enum Weird {
  A = <any>'hello',
  B
}

console.log(Weird.B);`,
    options: ["NaN", "1", "Compile error", "undefined"],
    correct: 0,
    explanation: "Casting a string to any bypasses type checking. At runtime, auto-incrementing a string ('hello') with +1 produces NaN. This demonstrates why computed/casted members are dangerous in enums."
  },
  {
    id: "enums-049",
    module: "enums",
    difficulty: 3,
    question: "Which pattern correctly narrows an enum type in a type guard?",
    code: `enum Role {
  Admin = "ADMIN",
  User = "USER"
}

function isAdmin(role: Role): role is Role.Admin {
  return role === Role.Admin;
}`,
    options: [
      "Invalid — enum member types cannot be used in type predicates",
      "Valid — Role.Admin is a valid narrower type for the type predicate",
      "Invalid — type predicates only work with class instance types",
      "Valid — but only if Role is a numeric enum"
    ],
    correct: 1,
    explanation: "Enum member types can be used in type predicates (type guards). `role is Role.Admin` narrows the type to the specific enum member literal type Role.Admin. This is fully valid TypeScript."
  },
  {
    id: "enums-050",
    module: "enums",
    difficulty: 3,
    question: "What is the safest way to iterate over all members of a string enum?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT"
}`,
    options: [
      `Object.keys(Direction).forEach(k => console.log(k))`,
      `Object.values(Direction).forEach(v => console.log(v))`,
      `for (const d in Direction) { console.log(d) }`,
      `Direction.forEach(d => console.log(d))`
    ],
    correct: 1,
    explanation: "For string enums, Object.values(Direction) returns the string values ['UP', 'DOWN', 'LEFT', 'RIGHT'] without any reverse-mapping noise (string enums don't have reverse mappings). Object.keys() gives member names. Object.values() gives the actual string values, which is typically what you want."
  }
];
