import { Question } from "@/types";

export const enumsQuestions2: Question[] = [
  // ─── Difficulty 1 (17 questions: 051–067) ────────────────────────────────

  {
    id: "enums-051",
    module: "enums",
    difficulty: 1,
    question: "What is the value of `Color.Blue` in this string enum?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

console.log(Color.Blue);`,
    options: ["2", "'Blue'", "'BLUE'", "undefined"],
    correct: 2,
    explanation: "String enum members evaluate to the string literal assigned to them. Color.Blue === 'BLUE'."
  },
  {
    id: "enums-052",
    module: "enums",
    difficulty: 1,
    question: "Which of the following correctly accesses an enum member by its name as a string?",
    code: `enum Direction {
  Up,
  Down,
  Left,
  Right
}`,
    options: [
      "Direction['Up']",
      "Direction.get('Up')",
      "Direction->Up",
      "Direction::Up"
    ],
    correct: 0,
    explanation: "Enum members can be accessed with bracket notation using the member name as a string, just like a regular JavaScript object property: Direction['Up'] === 0."
  },
  {
    id: "enums-053",
    module: "enums",
    difficulty: 1,
    question: "What is the runtime type of a numeric enum value?",
    code: `enum Status {
  Active,
  Inactive
}

console.log(typeof Status.Active);`,
    options: ["'enum'", "'object'", "'number'", "'string'"],
    correct: 2,
    explanation: "Numeric enum members are plain numbers at runtime. typeof Status.Active === 'number'."
  },
  {
    id: "enums-054",
    module: "enums",
    difficulty: 1,
    question: "What is the runtime type of a string enum value?",
    code: `enum Color {
  Red = "RED"
}

console.log(typeof Color.Red);`,
    options: ["'enum'", "'Color'", "'number'", "'string'"],
    correct: 3,
    explanation: "String enum members are plain strings at runtime. typeof Color.Red === 'string'."
  },
  {
    id: "enums-055",
    module: "enums",
    difficulty: 1,
    question: "Is this assignment valid in TypeScript?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN"
}

const d: Direction = Direction.Up;`,
    options: [
      "Yes — Direction.Up is assignable to Direction",
      "No — string enums are not assignable to variables",
      "No — you must use the string value 'UP' directly",
      "Yes — but only with an explicit type cast"
    ],
    correct: 0,
    explanation: "Enum members are valid values of their enum type. Direction.Up is of type Direction, so assigning it to a Direction variable is perfectly valid."
  },
  {
    id: "enums-056",
    module: "enums",
    difficulty: 1,
    question: "What does a `const enum` NOT emit in the compiled JavaScript output?",
    options: [
      "Inline literal values at each usage site",
      "The enum object declaration itself",
      "Type information",
      "Comments"
    ],
    correct: 1,
    explanation: "A `const enum` is fully erased at compile time. Unlike a regular enum, it does not emit an enum object in the JavaScript output. Each usage is replaced with the literal value."
  },
  {
    id: "enums-057",
    module: "enums",
    difficulty: 1,
    question: "What is printed?",
    code: `enum Planet {
  Mercury = 1,
  Venus,
  Earth,
  Mars
}

console.log(Planet.Earth);`,
    options: ["2", "3", "4", "'Earth'"],
    correct: 1,
    explanation: "Mercury starts at 1. Venus = 2, Earth = 3, Mars = 4. So Planet.Earth === 3."
  },
  {
    id: "enums-058",
    module: "enums",
    difficulty: 1,
    question: "Can you use an enum as a TypeScript type annotation?",
    code: `enum Suit {
  Hearts,
  Diamonds,
  Clubs,
  Spades
}

let card: Suit;`,
    options: [
      "No — enums are values, not types",
      "Yes — the enum name serves as both a value and a type",
      "Only with the typeof keyword",
      "Only for const enums"
    ],
    correct: 1,
    explanation: "In TypeScript, an enum name serves dual purpose: as a runtime value (the enum object) and as a compile-time type (the set of enum member values). `let card: Suit` is valid and restricts card to Suit enum values."
  },
  {
    id: "enums-059",
    module: "enums",
    difficulty: 1,
    question: "What is the output?",
    code: `enum E {
  A = 3,
  B = 3,
  C = 4
}

console.log(E.A === E.B);`,
    options: ["false", "true", "Compile error — duplicate values not allowed", "undefined"],
    correct: 1,
    explanation: "TypeScript allows duplicate enum values. E.A and E.B are both 3 at runtime, so E.A === E.B is true. TypeScript does not enforce unique values."
  },
  {
    id: "enums-060",
    module: "enums",
    difficulty: 1,
    question: "Which statement about enum member values is correct?",
    options: [
      "All enum members must have unique values",
      "Enum members can share values; TypeScript allows duplicates",
      "Only const enums allow duplicate values",
      "Duplicate values cause a runtime exception"
    ],
    correct: 1,
    explanation: "TypeScript enums allow multiple members to share the same value. This is by design, though it can cause surprising behavior in reverse mappings where the last member with a given value wins."
  },
  {
    id: "enums-061",
    module: "enums",
    difficulty: 1,
    question: "What is the value of `HTTP.NotFound`?",
    code: `enum HTTP {
  OK = 200,
  Created = 201,
  BadRequest = 400,
  NotFound = 404,
  InternalServerError = 500
}`,
    options: ["4", "403", "404", "405"],
    correct: 2,
    explanation: "HTTP.NotFound is explicitly initialized to 404. Enum members with explicit initializers always use that value regardless of the previous member."
  },
  {
    id: "enums-062",
    module: "enums",
    difficulty: 1,
    question: "Does TypeScript allow an enum to have no members?",
    code: `enum Empty {}`,
    options: [
      "Yes — this compiles fine and creates an empty object",
      "No — an enum must have at least one member",
      "Yes — but only as a const enum",
      "No — this is a syntax error"
    ],
    correct: 0,
    explanation: "TypeScript allows empty enums syntactically. The compiled output is an empty object. While unusual, it is valid TypeScript."
  },
  {
    id: "enums-063",
    module: "enums",
    difficulty: 1,
    question: "How do you reference a specific enum member as a type (not a value)?",
    code: `enum Status {
  Active,
  Inactive
}`,
    options: [
      "type T = Status.Active",
      "type T = typeof Status.Active",
      "type T = Status['Active']",
      "type T = Status.Active as type"
    ],
    correct: 0,
    explanation: "You can reference an individual enum member as a type using dot notation: `type T = Status.Active`. This creates a literal type that only accepts that specific enum member value."
  },
  {
    id: "enums-064",
    module: "enums",
    difficulty: 1,
    question: "What is printed?",
    code: `enum Weekday {
  Mon = 1,
  Tue,
  Wed,
  Thu,
  Fri
}

console.log(Weekday[3]);`,
    options: ["3", "'Thu'", "'Wed'", "undefined"],
    correct: 2,
    explanation: "Numeric enums have reverse mappings. Mon=1, Tue=2, Wed=3. So Weekday[3] === 'Wed'."
  },
  {
    id: "enums-065",
    module: "enums",
    difficulty: 1,
    question: "Can a numeric enum member be initialized with a negative number?",
    code: `enum Temperature {
  Freezing = -10,
  Cold = 0,
  Warm = 20
}`,
    options: [
      "No — enum values must be non-negative",
      "Yes — any numeric literal is valid",
      "Yes — but only if it is the first member",
      "No — only const enums can use negative values"
    ],
    correct: 1,
    explanation: "Enum members can be initialized with any numeric literal including negative numbers. Temperature.Freezing === -10 is perfectly valid TypeScript."
  },
  {
    id: "enums-066",
    module: "enums",
    difficulty: 1,
    question: "What is the difference between `enum` and `const enum` in terms of the emitted JavaScript?",
    options: [
      "They emit identical JavaScript",
      "const enum emits an object; regular enum does not",
      "Regular enum emits an object; const enum inlines values and emits no object",
      "const enum emits a class; regular enum emits an object"
    ],
    correct: 2,
    explanation: "A regular `enum` compiles to a JavaScript IIFE that builds an object. A `const enum` emits no object at all — every usage is replaced with the literal value inline in the compiled output."
  },
  {
    id: "enums-067",
    module: "enums",
    difficulty: 1,
    question: "What is the value of `Role[1]` in this numeric enum?",
    code: `enum Role {
  Guest = 0,
  User = 1,
  Admin = 2
}`,
    options: ["1", "'User'", "'Admin'", "undefined"],
    correct: 1,
    explanation: "Numeric enums create reverse mappings. Role[1] accesses the reverse mapping and returns the member name 'User', because Role.User === 1."
  },

  // ─── Difficulty 2 (17 questions: 068–084) ────────────────────────────────

  {
    id: "enums-068",
    module: "enums",
    difficulty: 2,
    question: "What does `Object.keys()` return when called on a string enum?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

console.log(Object.keys(Color));`,
    options: [
      `["Red", "Green", "Blue"]`,
      `["RED", "GREEN", "BLUE"]`,
      `["Red", "Green", "Blue", "RED", "GREEN", "BLUE"]`,
      `["0", "1", "2", "Red", "Green", "Blue"]`
    ],
    correct: 0,
    explanation: "String enums do not generate reverse mappings, so the compiled object has only forward mappings: {Red: 'RED', Green: 'GREEN', Blue: 'BLUE'}. Object.keys() returns ['Red', 'Green', 'Blue'] — the member names."
  },
  {
    id: "enums-069",
    module: "enums",
    difficulty: 2,
    question: "What does `Object.entries()` return for a string enum?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN"
}

console.log(Object.entries(Direction));`,
    options: [
      `[["Up", "UP"], ["Down", "DOWN"]]`,
      `[["UP", "Up"], ["DOWN", "Down"]]`,
      `[["0", "Up"], ["1", "Down"]]`,
      `[["Up", 0], ["Down", 1]]`
    ],
    correct: 0,
    explanation: "String enums compile to a plain object with member names as keys and string literals as values. Object.entries() returns [['Up', 'UP'], ['Down', 'DOWN']] — no reverse mappings since this is a string enum."
  },
  {
    id: "enums-070",
    module: "enums",
    difficulty: 2,
    question: "How would you get only the string values (not the reverse-mapping number keys) when iterating a numeric enum?",
    code: `enum Status {
  Active,
  Inactive,
  Pending
}`,
    options: [
      "Object.keys(Status)",
      "Object.values(Status).filter(v => typeof v === 'string')",
      "Object.entries(Status)",
      "for...in loop over Status"
    ],
    correct: 1,
    explanation: "Because numeric enums include reverse mappings, Object.values() returns both strings and numbers. Filtering by typeof === 'string' isolates the member names: ['Active', 'Inactive', 'Pending']."
  },
  {
    id: "enums-071",
    module: "enums",
    difficulty: 2,
    question: "What is the result of this type expression?",
    code: `enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE"
}

type StatusKey = keyof typeof Status;`,
    options: [
      `"ACTIVE" | "INACTIVE"`,
      `"Active" | "Inactive"`,
      `Status`,
      `string`
    ],
    correct: 1,
    explanation: "`typeof Status` is the type of the enum object itself. `keyof typeof Status` extracts the keys of that object, which are the member names: 'Active' | 'Inactive' (not the values)."
  },
  {
    id: "enums-072",
    module: "enums",
    difficulty: 2,
    question: "What does the following type produce?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

type ColorValue = \`\${Color}\`;`,
    options: [
      `"Color"`,
      `"Red" | "Green" | "Blue"`,
      `"RED" | "GREEN" | "BLUE"`,
      `string`
    ],
    correct: 2,
    explanation: "Template literal types distribute over union types. `\\`\\${Color}\\`` converts each enum member value to its string representation. Since these are already string values 'RED', 'GREEN', 'BLUE', the result is 'RED' | 'GREEN' | 'BLUE'."
  },
  {
    id: "enums-073",
    module: "enums",
    difficulty: 2,
    question: "What does the following type produce for a numeric enum?",
    code: `enum Direction {
  Up,
  Down,
  Left,
  Right
}

type D = \`\${Direction}\`;`,
    options: [
      `"Up" | "Down" | "Left" | "Right"`,
      `"0" | "1" | "2" | "3"`,
      `Direction`,
      `number`
    ],
    correct: 1,
    explanation: "Template literal types convert numeric enum values to their string representations. Since Direction.Up === 0 etc., `\\`\\${Direction}\\`` produces '0' | '1' | '2' | '3'."
  },
  {
    id: "enums-074",
    module: "enums",
    difficulty: 2,
    question: "What is the `as const` object equivalent of a string enum?",
    code: `const Direction = {
  Up: "UP",
  Down: "DOWN",
  Left: "LEFT",
  Right: "RIGHT"
} as const;

type Direction = typeof Direction[keyof typeof Direction];`,
    options: [
      "It is identical to a string enum in all ways",
      "It produces a union type of the values ('UP' | 'DOWN' | 'LEFT' | 'RIGHT') but has no named enum type",
      "It creates a runtime enum object with reverse mappings",
      "It cannot be used as a parameter type"
    ],
    correct: 1,
    explanation: "The `as const` object pattern is a common alternative to string enums. `typeof Direction[keyof typeof Direction]` produces 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'. Unlike an enum, it is a plain object with no special TypeScript type, making it more flexible with tools that don't support enums."
  },
  {
    id: "enums-075",
    module: "enums",
    difficulty: 2,
    question: "Which is true about enum vs `as const` object: type compatibility with string literals?",
    code: `enum Color { Red = "RED" }
const Colors = { Red: "RED" } as const;
type ColorsType = typeof Colors[keyof typeof Colors];

function useColor(c: Color) {}
function useColors(c: ColorsType) {}

useColor("RED");   // line A
useColors("RED");  // line B`,
    options: [
      "Both line A and line B compile",
      "Neither line A nor line B compile",
      "Line A errors; line B compiles",
      "Line B errors; line A compiles"
    ],
    correct: 2,
    explanation: "String enum types (Color) are nominal: 'RED' is not assignable to Color even though it matches the value. The `as const` union type (ColorsType = 'RED') is structural: the string literal 'RED' is directly assignable. This is a key behavioral difference."
  },
  {
    id: "enums-076",
    module: "enums",
    difficulty: 2,
    question: "What is the purpose of using an enum member type (e.g. `Status.Active`) as a discriminant in a union?",
    code: `enum Status { Active, Inactive }

type ActiveUser = { status: Status.Active; name: string };
type InactiveUser = { status: Status.Inactive; lastSeen: Date };
type User = ActiveUser | InactiveUser;

function handle(u: User) {
  if (u.status === Status.Active) {
    console.log(u.name); // narrowed to ActiveUser
  }
}`,
    options: [
      "It allows the enum to be used in a switch statement",
      "The literal member type acts as a unique tag enabling TypeScript to narrow the union to the correct variant",
      "It prevents assigning numeric values to the status field",
      "It is purely a documentation convention with no type-checking benefit"
    ],
    correct: 1,
    explanation: "Each enum member used as a property type creates a unique discriminant. TypeScript narrows the union based on the status check — inside the if block, u is narrowed to ActiveUser and u.name is accessible."
  },
  {
    id: "enums-077",
    module: "enums",
    difficulty: 2,
    question: "Can an enum member name shadow a variable in the enclosing scope?",
    code: `const Up = 'direction-up';

enum Direction {
  Up = "UP",
  Down = "DOWN"
}

console.log(Up);`,
    options: [
      "'UP'",
      "'direction-up'",
      "Compile error — Up is declared twice",
      "undefined"
    ],
    correct: 1,
    explanation: "The enum member `Direction.Up` and the variable `Up` are in different namespaces. The variable `Up` is accessed directly and equals 'direction-up'. Enum members must be accessed via their namespace: `Direction.Up`."
  },
  {
    id: "enums-078",
    module: "enums",
    difficulty: 2,
    question: "What is printed?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN"
}

const keys = Object.keys(Direction) as Array<keyof typeof Direction>;
console.log(keys);`,
    options: [
      `["UP", "DOWN"]`,
      `["Up", "Down"]`,
      `["0", "1", "Up", "Down"]`,
      `["Up", "Down", "UP", "DOWN"]`
    ],
    correct: 1,
    explanation: "String enums compile to objects with only forward mappings (no reverse mappings). The keys are the member names 'Up' and 'Down'. The cast to `Array<keyof typeof Direction>` is a common pattern to get typed keys."
  },
  {
    id: "enums-079",
    module: "enums",
    difficulty: 2,
    question: "Which approach correctly uses an enum value in a template literal type?",
    code: `enum EventType {
  Click = "click",
  Focus = "focus"
}`,
    options: [
      `type Handler = \`on\${EventType}\``,
      `type Handler = \`on\${keyof EventType}\``,
      `type Handler = \`on\${typeof EventType}\``,
      `type Handler = \`on\${EventType.Click}\``
    ],
    correct: 0,
    explanation: "`\\`on\\${EventType}\\`` distributes the template literal over all enum member values, producing 'onclick' | 'onfocus'. This is how you build event handler name unions from string enums."
  },
  {
    id: "enums-080",
    module: "enums",
    difficulty: 2,
    question: "What is the type of variable `x` after this narrowing?",
    code: `enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
  Pending = "PENDING"
}

function check(s: Status) {
  if (s === Status.Active || s === Status.Inactive) {
    const x = s;
  }
}`,
    options: [
      "Status",
      "Status.Active",
      "Status.Active | Status.Inactive",
      "string"
    ],
    correct: 2,
    explanation: "Inside the if block, TypeScript narrows `s` based on the equality checks. After the `||` condition, `x` is inferred as `Status.Active | Status.Inactive`, a narrower type than the full Status union."
  },
  {
    id: "enums-081",
    module: "enums",
    difficulty: 2,
    question: "How does TypeScript treat a numeric enum vs a string enum when checking assignability from a plain literal?",
    code: `enum NumE { A = 1 }
enum StrE { A = "a" }

const n: NumE = 1;    // line A
const s: StrE = "a";  // line B`,
    options: [
      "Both lines compile without error",
      "Both lines produce type errors",
      "Line A compiles; line B is a type error",
      "Line B compiles; line A is a type error"
    ],
    correct: 2,
    explanation: "Numeric enum types accept raw number assignments (line A compiles). String enum types are nominal and do not accept raw string literals even if the value matches (line B errors). This asymmetry is a well-known TypeScript quirk."
  },
  {
    id: "enums-082",
    module: "enums",
    difficulty: 2,
    question: "What happens at runtime when you iterate a numeric enum with `for...in`?",
    code: `enum Dir {
  Up,
  Down
}

for (const key in Dir) {
  console.log(key);
}`,
    options: [
      "Logs: Up, Down",
      "Logs: 0, 1",
      "Logs: 0, 1, Up, Down",
      "Logs: Up, Down, 0, 1"
    ],
    correct: 2,
    explanation: "Numeric enums compile to bidirectional objects. `for...in` iterates over all enumerable string keys. For `{0: 'Up', 1: 'Down', Up: 0, Down: 1}`, it logs '0', '1', 'Up', 'Down' (numeric string keys first per ECMAScript)."
  },
  {
    id: "enums-083",
    module: "enums",
    difficulty: 2,
    question: "What is a practical use of `typeof Direction[keyof typeof Direction]`?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT"
}

type DirectionValue = typeof Direction[keyof typeof Direction];`,
    options: [
      "It extracts the member names as a union: 'Up' | 'Down' | 'Left' | 'Right'",
      "It extracts the member values as a union: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'",
      "It is equivalent to the Direction enum type",
      "It produces `string`"
    ],
    correct: 1,
    explanation: "`typeof Direction` is the type of the enum object. Indexing it with `keyof typeof Direction` ('Up' | 'Down' | ...) looks up the value types, which are the string literal values: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'."
  },
  {
    id: "enums-084",
    module: "enums",
    difficulty: 2,
    question: "What is the key advantage of `as const` objects over enums when using tools like Babel or esbuild?",
    options: [
      "`as const` objects support reverse mapping; enums do not",
      "`as const` objects are plain JavaScript and work with single-file transpilers; const enums across modules may fail with --isolatedModules",
      "`as const` objects generate smaller bundles in all cases",
      "`as const` objects allow string literal assignment; enums enforce nominal types"
    ],
    correct: 1,
    explanation: "Tools like Babel and esbuild transpile files in isolation without full type information. `const enum` across module boundaries fails under --isolatedModules because values cannot be inlined. `as const` objects are plain JS and have no such limitation."
  },

  // ─── Difficulty 3 (16 questions: 085–100) ────────────────────────────────

  {
    id: "enums-085",
    module: "enums",
    difficulty: 3,
    question: "What compile error does this exhaustive switch produce?",
    code: `enum Color { Red, Green, Blue }

function describe(c: Color): string {
  switch (c) {
    case Color.Red:   return "red";
    case Color.Green: return "green";
    default:
      const _exhaustive: never = c;
      return _exhaustive;
  }
}`,
    options: [
      "No error — all cases are covered",
      "Error: Color.Blue is not handled, so c is Color.Blue in default, not assignable to never",
      "Error: the default branch is unreachable",
      "Error: never cannot be returned from a string function"
    ],
    correct: 1,
    explanation: "In the default branch, c has been narrowed to Color.Blue (the unhandled member). Assigning Color.Blue to `never` is a type error, correctly surfacing the missing case. This is the standard exhaustiveness check pattern."
  },
  {
    id: "enums-086",
    module: "enums",
    difficulty: 3,
    question: "What does this generic constraint accomplish?",
    code: `function getEnumValues<T extends Record<string, string | number>>(
  enumObj: T
): Array<T[keyof T]> {
  return Object.values(enumObj) as Array<T[keyof T]>;
}`,
    options: [
      "It restricts the function to only work with const enums",
      "It accepts any object whose values are strings or numbers, returning a typed array of those values",
      "It prevents the function from accepting numeric enums",
      "It only works with string enums because of the string constraint"
    ],
    correct: 1,
    explanation: "The constraint `T extends Record<string, string | number>` matches both numeric and string enum objects. The return type `Array<T[keyof T]>` is the union of all value types. This generic utility works with any enum-like object."
  },
  {
    id: "enums-087",
    module: "enums",
    difficulty: 3,
    question: "What is the result of this mapped type over an enum?",
    code: `enum Permission {
  Read = "READ",
  Write = "WRITE",
  Delete = "DELETE"
}

type PermissionFlags = {
  [K in keyof typeof Permission]: boolean;
};`,
    options: [
      "{ READ: boolean; WRITE: boolean; DELETE: boolean }",
      "{ Read: boolean; Write: boolean; Delete: boolean }",
      "{ read: boolean; write: boolean; delete: boolean }",
      "Compile error — cannot use keyof on an enum"
    ],
    correct: 1,
    explanation: "`keyof typeof Permission` produces the union of member names: 'Read' | 'Write' | 'Delete'. The mapped type iterates over those keys, producing `{ Read: boolean; Write: boolean; Delete: boolean }`."
  },
  {
    id: "enums-088",
    module: "enums",
    difficulty: 3,
    question: "What is printed?",
    code: `enum Status {
  Active = 10,
  Inactive = 20
}

const values = Object.values(Status);
const numbers = values.filter((v): v is number => typeof v === 'number');
console.log(numbers);`,
    options: [
      "[10, 20]",
      "['Active', 'Inactive']",
      "[10, 20, 'Active', 'Inactive']",
      "[]"
    ],
    correct: 0,
    explanation: "Object.values() on a numeric enum returns both numbers and reverse-mapped strings. Filtering for typeof === 'number' isolates [10, 20]. The type predicate `v is number` correctly narrows the type."
  },
  {
    id: "enums-089",
    module: "enums",
    difficulty: 3,
    question: "When is it incorrect to use `const enum` in a library's public API?",
    options: [
      "Never — const enums are always safe in public APIs",
      "When consumers compile with --isolatedModules or use transpile-only tools, they cannot inline the values",
      "Only when the library targets ES2015 or lower",
      "Only when the library uses declaration merging"
    ],
    correct: 1,
    explanation: "Library authors should avoid `const enum` in public APIs because consumers using Babel, esbuild, or --isolatedModules cannot inline cross-file const enum values. Using regular enums or `as const` objects is safer for published packages."
  },
  {
    id: "enums-090",
    module: "enums",
    difficulty: 3,
    question: "What does this code produce?",
    code: `enum Direction {
  Up = "UP",
  Down = "DOWN"
}

type DirectionRoute = \`/api/\${Lowercase<\`\${Direction}\`>}\`;`,
    options: [
      `"/api/UP" | "/api/DOWN"`,
      `"/api/up" | "/api/down"`,
      `"/api/Direction"`,
      "Compile error — Lowercase cannot be applied to enum types"
    ],
    correct: 1,
    explanation: "`\\`\\${Direction}\\`` produces 'UP' | 'DOWN'. Wrapping with `Lowercase<...>` converts to 'up' | 'down'. The outer template literal prepends '/api/', giving '/api/up' | '/api/down'."
  },
  {
    id: "enums-091",
    module: "enums",
    difficulty: 3,
    question: "What does this type utility produce for the given enum?",
    code: `enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
  Pending = "PENDING"
}

type StatusUnion = \`\${Status}\`;
type PrefixedStatus = \`status:\${StatusUnion}\`;`,
    options: [
      `"status:Active" | "status:Inactive" | "status:Pending"`,
      `"status:ACTIVE" | "status:INACTIVE" | "status:PENDING"`,
      `"status:Status"`,
      `string`
    ],
    correct: 1,
    explanation: "`\\`\\${Status}\\`` resolves to 'ACTIVE' | 'INACTIVE' | 'PENDING' (the string enum values). `\\`status:\\${StatusUnion}\\`` then prepends 'status:' to each, producing 'status:ACTIVE' | 'status:INACTIVE' | 'status:PENDING'."
  },
  {
    id: "enums-092",
    module: "enums",
    difficulty: 3,
    question: "What TypeScript error occurs in this cross-module scenario?",
    code: `// math.ts
export const enum Op {
  Add = "ADD",
  Sub = "SUB"
}

// main.ts (compiled with --isolatedModules)
import { Op } from './math';
const op = Op.Add;`,
    options: [
      "No error — const enums are always safe to import",
      "Error: const enum members are not supported by the single-file transpilation used with --isolatedModules",
      "Error: you cannot export const enums",
      "Error: Op.Add must be accessed as Op['Add']"
    ],
    correct: 1,
    explanation: "With --isolatedModules, each file is transpiled independently. The compiler cannot inline Op.Add because it does not read the Op definition from math.ts during transpilation of main.ts. TypeScript raises an error to prevent broken output."
  },
  {
    id: "enums-093",
    module: "enums",
    difficulty: 3,
    question: "What is the result of using an enum in a generic constraint like this?",
    code: `enum Role { Admin, User, Guest }

function isValidRole<T extends Role>(value: T): value is T {
  return Object.values(Role).includes(value as Role);
}`,
    options: [
      "Compile error — enums cannot be used in generic constraints",
      "The function accepts only values of the Role enum type and acts as a type guard",
      "The function accepts any number since Role is a numeric enum",
      "The constraint T extends Role is equivalent to T extends number"
    ],
    correct: 1,
    explanation: "`T extends Role` constrains T to be assignable to the Role type (i.e., one of the Role enum members). The function acts as a runtime type guard while the generic preserves the specific member type of the argument."
  },
  {
    id: "enums-094",
    module: "enums",
    difficulty: 3,
    question: "How can you safely iterate only over the named members of a numeric enum without the reverse-mapped keys?",
    code: `enum Status {
  Active,
  Inactive,
  Pending
}`,
    options: [
      "Object.keys(Status).forEach(k => console.log(k))",
      "Object.keys(Status).filter(k => isNaN(Number(k))).forEach(k => console.log(k))",
      "Object.values(Status).forEach(v => console.log(v))",
      "for (const k in Status) { if (typeof k === 'string') console.log(k) }"
    ],
    correct: 1,
    explanation: "Numeric enum objects have both name keys ('Active') and reverse-mapped numeric string keys ('0'). Filtering keys where `isNaN(Number(k))` is true keeps only the non-numeric string keys (the member names), effectively excluding reverse-mapped entries."
  },
  {
    id: "enums-095",
    module: "enums",
    difficulty: 3,
    question: "What does `declare module` merging accomplish when combined with an enum?",
    code: `// original.ts
enum Permission {
  Read = 1,
  Write = 2
}

// extension.ts
declare global {
  namespace Permission {
    // cannot add members here
  }
}`,
    options: [
      "You can add new members to the Permission enum via namespace merging",
      "You cannot extend enum members through declaration merging; enums do not merge with namespaces in the same way interfaces do",
      "You can add method types to the Permission namespace",
      "This creates a duplicate identifier error"
    ],
    correct: 1,
    explanation: "Unlike interfaces, enum member sets are closed and cannot be extended via declaration merging. You cannot add new enum members through any form of merging. The enum's value set is fixed at its definition."
  },
  {
    id: "enums-096",
    module: "enums",
    difficulty: 3,
    question: "What is the output of this advanced narrowing code?",
    code: `enum Phase { A = 1, B = 2, C = 3 }

function process(p: Phase) {
  if (p === Phase.A) {
    return "phase-a";
  }
  const rest: Phase.B | Phase.C = p;
  return rest;
}

console.log(process(Phase.B));`,
    options: [
      "'phase-a'",
      "2",
      "Phase.B",
      "Compile error"
    ],
    correct: 1,
    explanation: "After the `if (p === Phase.A)` branch, TypeScript narrows `p` to `Phase.B | Phase.C`. The assignment to `rest` is valid. process(Phase.B) does not enter the if block, so `rest` is Phase.B (value 2) and it is returned. console.log prints 2."
  },
  {
    id: "enums-097",
    module: "enums",
    difficulty: 3,
    question: "What does this utility type compute?",
    code: `enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

type EnumRecord<E extends string> = {
  [K in E]: string;
};

type ColorRecord = EnumRecord<Color>;`,
    options: [
      "{ Red: string; Green: string; Blue: string }",
      "{ RED: string; GREEN: string; BLUE: string }",
      "Compile error — enum types cannot be used as mapped type keys",
      "{ [x: string]: string }"
    ],
    correct: 1,
    explanation: "The mapped type iterates over `E`, which is instantiated as the Color enum (the union of string values 'RED' | 'GREEN' | 'BLUE'). The resulting type has those values as keys: `{ RED: string; GREEN: string; BLUE: string }`."
  },
  {
    id: "enums-098",
    module: "enums",
    difficulty: 3,
    question: "What is the relationship between an enum type and the `never` type in exhaustiveness checking?",
    code: `enum Light { Red, Yellow, Green }

function assertNever(x: never): never {
  throw new Error("Unexpected: " + x);
}

function act(l: Light): string {
  switch (l) {
    case Light.Red:    return "stop";
    case Light.Yellow: return "slow";
    case Light.Green:  return "go";
    default: return assertNever(l);
  }
}`,
    options: [
      "The default branch is dead code and produces a compile warning",
      "In the default branch all cases are handled so l is narrowed to never; passing it to assertNever compiles cleanly",
      "Compile error — assertNever cannot accept an enum value",
      "Runtime error — the switch always falls through to default"
    ],
    correct: 1,
    explanation: "After all three members are handled, the default branch is only reachable if a new member is added. At that point, l is narrowed to never (the remaining unhandled members). When all cases are handled, l is truly never and assertNever(l) compiles without error. Adding a new Light member would cause a compile error here."
  },
  {
    id: "enums-099",
    module: "enums",
    difficulty: 3,
    question: "What does this code demonstrate about enum value widening?",
    code: `enum Status { Active = "ACTIVE", Inactive = "INACTIVE" }

function getStatus(): Status {
  return Status.Active;
}

const s = getStatus();
// type of s is: Status`,
    options: [
      "The type is widened to string because the function returns a string value",
      "The type remains Status — function return types preserve enum types, not string literals",
      "The type is narrowed to Status.Active because only that value is returned",
      "The type is 'ACTIVE' — the string literal is inferred"
    ],
    correct: 1,
    explanation: "When a function is annotated with return type `Status`, the return value is typed as `Status` (the full enum type), not narrowed to `Status.Active`. TypeScript honors the declared return type rather than inferring the specific literal from the body."
  },
  {
    id: "enums-100",
    module: "enums",
    difficulty: 3,
    question: "What is the key behavioral difference between these two patterns at runtime?",
    code: `// Pattern A: enum
enum DirectionEnum {
  Up = "UP",
  Down = "DOWN"
}

// Pattern B: as const object
const DirectionConst = {
  Up: "UP",
  Down: "DOWN"
} as const;`,
    options: [
      "Pattern A generates a JavaScript object; Pattern B is erased at compile time",
      "Both generate identical JavaScript objects at runtime",
      "Pattern A creates a sealed object; Pattern B creates a mutable object",
      "Pattern B generates a JavaScript object identical to Pattern A; Pattern A additionally enforces nominal typing at compile time"
    ],
    correct: 3,
    explanation: "Both patterns produce a plain JavaScript object at runtime with the same shape. The difference is purely at the TypeScript type level: the enum type is nominal (string literals are not directly assignable), while the `as const` union type is structural (string literals matching the values are assignable). Runtime behavior is identical."
  }
];
