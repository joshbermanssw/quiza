import { Question } from "@/types";

export const interfacesQuestions: Question[] = [
  // ── Difficulty 1 ─────────────────────────────────────────────────────────
  {
    id: "interfaces-001",
    module: "interfaces",
    difficulty: 1,
    question: "Which keyword is used to declare an interface in TypeScript?",
    code: `___ Animal {\n  name: string;\n}`,
    options: ["type", "interface", "class", "struct"],
    correct: 1,
    explanation: "The `interface` keyword declares a named contract that describes the shape of an object."
  },
  {
    id: "interfaces-002",
    module: "interfaces",
    difficulty: 1,
    question: "What does the `?` after a property name signify in an interface?",
    code: `interface Config {\n  host: string;\n  port?: number;\n}`,
    options: [
      "The property is readonly",
      "The property is optional",
      "The property can be null",
      "The property type is unknown"
    ],
    correct: 1,
    explanation: "A trailing `?` marks a property as optional, meaning it may be absent from objects that satisfy the interface."
  },
  {
    id: "interfaces-003",
    module: "interfaces",
    difficulty: 1,
    question: "What does `readonly` on an interface property prevent?",
    code: `interface Point {\n  readonly x: number;\n  readonly y: number;\n}\nconst p: Point = { x: 1, y: 2 };\np.x = 5; // ?`,
    options: [
      "Declaring the property",
      "Reading the property",
      "Assigning to the property after initialisation",
      "Passing the object to a function"
    ],
    correct: 2,
    explanation: "`readonly` properties can be set during object literal creation but cannot be reassigned afterwards. The assignment `p.x = 5` is a compile error."
  },
  {
    id: "interfaces-004",
    module: "interfaces",
    difficulty: 1,
    question: "Which of the following correctly implements a TypeScript interface on a class?",
    options: [
      "class Dog extends Animal {}",
      "class Dog implements Animal {}",
      "class Dog: Animal {}",
      "class Dog satisfies Animal {}"
    ],
    correct: 1,
    explanation: "The `implements` keyword is used to declare that a class fulfils the contract of an interface."
  },
  {
    id: "interfaces-005",
    module: "interfaces",
    difficulty: 1,
    question: "What is the result of the following code?",
    code: `interface User {\n  name: string;\n}\nconst u: User = { name: "Alice", age: 30 };`,
    options: [
      "Compiles fine; extra properties are ignored",
      "Compile error: Object literal may only specify known properties",
      "Runtime error at property access",
      "u.age is typed as any"
    ],
    correct: 1,
    explanation: "TypeScript performs excess property checking on object literals assigned directly to a typed variable. The unknown `age` property triggers a compile error."
  },
  {
    id: "interfaces-006",
    module: "interfaces",
    difficulty: 1,
    question: "How do you extend one interface with another in TypeScript?",
    code: `interface Shape {\n  color: string;\n}\ninterface Circle ___ Shape {\n  radius: number;\n}`,
    options: ["implements", "extends", "inherits", "with"],
    correct: 1,
    explanation: "An interface uses the `extends` keyword to inherit members from one or more other interfaces."
  },
  {
    id: "interfaces-007",
    module: "interfaces",
    difficulty: 1,
    question: "What is the type of `value` in the index signature below?",
    code: `interface Dict {\n  [key: string]: number;\n}\nconst d: Dict = {};\nconst value = d["score"];`,
    options: ["string", "number", "number | undefined", "any"],
    correct: 1,
    explanation: "An index signature `[key: string]: number` tells TypeScript that every string-keyed property returns `number`. Without `noUncheckedIndexedAccess`, the return type is `number` (not `number | undefined`)."
  },
  {
    id: "interfaces-008",
    module: "interfaces",
    difficulty: 1,
    question: "Can a TypeScript interface describe the type of a function?",
    code: `interface Greeter {\n  (name: string): string;\n}`,
    options: [
      "No — only classes and objects can be described by interfaces",
      "Yes — call signatures describe function shapes",
      "Yes — but only arrow functions",
      "No — use `type` instead"
    ],
    correct: 1,
    explanation: "An interface can contain a call signature, making it describe a callable (function) type as well as any additional properties."
  },
  {
    id: "interfaces-009",
    module: "interfaces",
    difficulty: 1,
    question: "What happens when you declare two interfaces with the same name in the same scope?",
    code: `interface Box { width: number; }\ninterface Box { height: number; }\nconst b: Box = { width: 10, height: 20 };`,
    options: [
      "Compile error: duplicate identifier",
      "The second declaration overrides the first",
      "The declarations are merged into a single interface",
      "Only the first declaration is used"
    ],
    correct: 2,
    explanation: "TypeScript performs declaration merging on interfaces with the same name. The resulting type has all members from every declaration."
  },
  {
    id: "interfaces-010",
    module: "interfaces",
    difficulty: 1,
    question: "Which statement about interfaces and `type` aliases is TRUE at a basic level?",
    options: [
      "Interfaces can describe primitive types directly",
      "Type aliases cannot be used to describe objects",
      "Interfaces support declaration merging; type aliases do not",
      "Type aliases support `implements`; interfaces do not"
    ],
    correct: 2,
    explanation: "A key difference is that interfaces can be re-opened and merged via additional declarations, while `type` aliases are closed and will error on duplicate names."
  },
  {
    id: "interfaces-011",
    module: "interfaces",
    difficulty: 1,
    question: "What does this interface declaration describe?",
    code: `interface StringArray {\n  [index: number]: string;\n}`,
    options: [
      "An object whose keys are strings and values are numbers",
      "An array-like object where numeric indices map to strings",
      "A string with a numeric length property",
      "A function that takes a number and returns a string"
    ],
    correct: 1,
    explanation: "A numeric index signature `[index: number]: string` describes array-like structures where elements accessed by numeric index are strings."
  },
  {
    id: "interfaces-012",
    module: "interfaces",
    difficulty: 1,
    question: "A class that `implements` an interface must:",
    options: [
      "Only provide public properties — methods are optional",
      "Provide all non-optional members declared in the interface",
      "Use the exact same property names and types, plus no extras",
      "Also extend the interface"
    ],
    correct: 1,
    explanation: "A class must provide concrete implementations for every required (non-optional) member declared by the interface. Additional members are allowed."
  },
  {
    id: "interfaces-013",
    module: "interfaces",
    difficulty: 1,
    question: "What is the output type of calling `greet` below?",
    code: `interface Greeter {\n  greet(name: string): void;\n}\nclass Hello implements Greeter {\n  greet(name: string) {\n    console.log("Hello, " + name);\n  }\n}`,
    options: ["string", "void", "undefined", "never"],
    correct: 1,
    explanation: "The interface declares `greet` as returning `void`. The implementing method returns `void` (implicitly `undefined`), which satisfies the contract."
  },
  {
    id: "interfaces-014",
    module: "interfaces",
    difficulty: 1,
    question: "Which value is valid for a property typed `string | undefined` via an interface?",
    code: `interface Profile {\n  nickname?: string;\n}`,
    options: [
      "Only a string value",
      "Only undefined",
      "A string, undefined, or the property omitted entirely",
      "null"
    ],
    correct: 2,
    explanation: "An optional property `nickname?` is equivalent to `nickname: string | undefined`. The property may be a string, explicitly set to `undefined`, or simply omitted."
  },
  {
    id: "interfaces-015",
    module: "interfaces",
    difficulty: 1,
    question: "Can an interface extend multiple interfaces at once?",
    code: `interface A { a: number; }\ninterface B { b: number; }\ninterface C extends A, B { c: number; }`,
    options: [
      "No — TypeScript only supports single inheritance for interfaces",
      "Yes — interfaces can extend multiple interfaces",
      "Yes — but only if the parent interfaces have no overlapping members",
      "No — use intersection types instead"
    ],
    correct: 1,
    explanation: "TypeScript interfaces support multiple inheritance via `extends A, B`. The resulting interface `C` contains members from `A`, `B`, and its own declaration."
  },
  {
    id: "interfaces-016",
    module: "interfaces",
    difficulty: 1,
    question: "What is wrong with this code?",
    code: `interface ReadonlyPoint {\n  readonly x: number;\n  readonly y: number;\n}\nfunction move(p: ReadonlyPoint) {\n  p.x += 1;\n}`,
    options: [
      "Nothing — readonly is only enforced outside functions",
      "Compile error: cannot assign to 'x' because it is a read-only property",
      "Runtime error when move is called",
      "Nothing — the parameter is a copy so mutation is safe"
    ],
    correct: 1,
    explanation: "`readonly` is enforced anywhere TypeScript can see the type, including inside functions. Attempting to assign to `p.x` inside `move` is a compile error."
  },
  {
    id: "interfaces-017",
    module: "interfaces",
    difficulty: 1,
    question: "Which TypeScript utility type creates a version of an interface where all properties are optional?",
    options: ["Required<T>", "Partial<T>", "Readonly<T>", "Pick<T, K>"],
    correct: 1,
    explanation: "`Partial<T>` produces a type identical to `T` but with every property marked optional. It is implemented internally using mapped types."
  },
  {
    id: "interfaces-018",
    module: "interfaces",
    difficulty: 1,
    question: "Is this assignment valid? Why or why not?",
    code: `interface Animal { name: string; }\nconst obj = { name: "Cat", sound: "meow" };\nconst a: Animal = obj;`,
    options: [
      "Invalid — extra properties always cause errors",
      "Valid — excess property checking only applies to fresh object literals",
      "Invalid — obj must be explicitly cast",
      "Valid — TypeScript ignores extra properties at all times"
    ],
    correct: 1,
    explanation: "Excess property checking is triggered only for fresh object literals assigned directly to a typed location. Assigning a previously-typed variable bypasses this check."
  },
  {
    id: "interfaces-019",
    module: "interfaces",
    difficulty: 1,
    question: "What does this code print?",
    code: `interface Counter {\n  count: number;\n  increment(): void;\n}\nconst c: Counter = {\n  count: 0,\n  increment() { this.count++; }\n};\nc.increment();\nconsole.log(c.count);`,
    options: ["0", "1", "undefined", "Compile error"],
    correct: 1,
    explanation: "The object satisfies `Counter`. Calling `increment()` increases `count` from 0 to 1, which is then logged."
  },
  {
    id: "interfaces-020",
    module: "interfaces",
    difficulty: 1,
    question: "Which statement correctly declares a generic interface?",
    options: [
      "interface Box(T) { value: T; }",
      "interface Box<T> { value: T; }",
      "interface Box[T] { value: T; }",
      "generic interface Box<T> { value: T; }"
    ],
    correct: 1,
    explanation: "Generic parameters on interfaces are declared with angle brackets: `interface Box<T> { value: T; }`."
  },
  {
    id: "interfaces-021",
    module: "interfaces",
    difficulty: 1,
    question: "What does the `implements` keyword NOT guarantee?",
    options: [
      "That all required members are present",
      "That the types of members match the interface",
      "That the class can be used wherever the interface type is expected",
      "That private class members are visible via the interface"
    ],
    correct: 3,
    explanation: "`implements` only checks the public surface. Private and protected members of the class are invisible through the interface type."
  },
  {
    id: "interfaces-022",
    module: "interfaces",
    difficulty: 1,
    question: "Can an interface have a method signature with an optional parameter?",
    code: `interface Logger {\n  log(message: string, level?: string): void;\n}`,
    options: [
      "No — optional parameters are only valid in function declarations",
      "Yes — optional parameters work in interface method signatures",
      "Yes — but only if the interface has no index signature",
      "No — use overloads instead"
    ],
    correct: 1,
    explanation: "Interface method signatures support optional parameters just like standalone function signatures."
  },
  {
    id: "interfaces-023",
    module: "interfaces",
    difficulty: 1,
    question: "What is the purpose of this pattern?",
    code: `interface Serializable {\n  serialize(): string;\n  deserialize(data: string): void;\n}`,
    options: [
      "It declares a class with two methods",
      "It defines a contract that any implementing type must provide both methods",
      "It creates two standalone functions",
      "It describes a union type"
    ],
    correct: 1,
    explanation: "Interfaces define contracts. Any class or object claiming to satisfy `Serializable` must implement both `serialize` and `deserialize`."
  },
  {
    id: "interfaces-024",
    module: "interfaces",
    difficulty: 1,
    question: "Is it possible to use an interface as a type annotation for a variable?",
    code: `interface Color { r: number; g: number; b: number; }\nlet red: Color = { r: 255, g: 0, b: 0 };`,
    options: [
      "No — interfaces can only be used with classes",
      "Yes — interfaces are valid type annotations for any binding",
      "Yes — but only for const declarations",
      "No — use a type alias for variables"
    ],
    correct: 1,
    explanation: "Interfaces are first-class type names in TypeScript and can annotate variables, parameters, return types, and more."
  },
  {
    id: "interfaces-025",
    module: "interfaces",
    difficulty: 1,
    question: "Which of the following adds a property to an existing interface via declaration merging?",
    code: `// file a.ts\ninterface Window { myLib: object; }\n// file b.ts\ninterface Window { version: string; }`,
    options: [
      "This is a redeclaration error",
      "Only the last declaration wins",
      "Both files contribute members to the merged Window interface",
      "Only the first declaration is used"
    ],
    correct: 2,
    explanation: "Declaration merging combines multiple interface declarations with the same name. Both `myLib` and `version` become members of the merged `Window` type."
  },
  {
    id: "interfaces-026",
    module: "interfaces",
    difficulty: 1,
    question: "What does TypeScript infer as the return type of the function below?",
    code: `interface Area {\n  compute(): number;\n}\nfunction makeArea(): Area {\n  return { compute: () => 42 };\n}`,
    options: ["number", "Area", "{ compute: () => number }", "void"],
    correct: 1,
    explanation: "The explicit return type annotation `Area` is used. TypeScript checks that the returned object satisfies `Area` and types `makeArea` as `() => Area`."
  },
  {
    id: "interfaces-027",
    module: "interfaces",
    difficulty: 1,
    question: "Which interface property syntax describes a method using shorthand notation?",
    options: [
      "run: () => void;",
      "run(): void;",
      "function run(): void;",
      "method run: void;"
    ],
    correct: 1,
    explanation: "`run(): void;` is the shorthand method signature. It is semantically similar to `run: () => void;` but there are subtle differences in how `this` and overloads behave."
  },

  // ── Difficulty 2 ─────────────────────────────────────────────────────────
  {
    id: "interfaces-028",
    module: "interfaces",
    difficulty: 2,
    question: "What is the difference between these two interface member declarations?",
    code: `interface A {\n  fn(): void;       // method shorthand\n  fn: () => void;   // property with function type\n}`,
    options: [
      "They are completely identical in all situations",
      "The shorthand form allows overloads; the property form does not",
      "The property form is readonly; the shorthand is not",
      "The shorthand form cannot be made optional"
    ],
    correct: 1,
    explanation: "Method shorthand signatures can be overloaded by adding multiple signatures of the same name. Property-style function types cannot be overloaded in an interface and also behave differently with `strictFunctionTypes`."
  },
  {
    id: "interfaces-029",
    module: "interfaces",
    difficulty: 2,
    question: "What is a hybrid type in TypeScript?",
    code: `interface Counter {\n  (start: number): string;\n  interval: number;\n  reset(): void;\n}`,
    options: [
      "A type that is both an interface and a class",
      "An object that is simultaneously callable and has properties/methods",
      "A union of two different interfaces",
      "An interface that extends both a class and another interface"
    ],
    correct: 1,
    explanation: "A hybrid type combines a call signature with properties or methods, describing objects that work as both functions and objects — common in older JavaScript libraries."
  },
  {
    id: "interfaces-030",
    module: "interfaces",
    difficulty: 2,
    question: "What happens when an interface extends a class in TypeScript?",
    code: `class Control {\n  private state: any;\n}\ninterface SelectableControl extends Control {\n  select(): void;\n}`,
    options: [
      "Compile error — interfaces cannot extend classes",
      "The interface inherits only the public members of the class",
      "The interface inherits all members including private ones, so only subclasses of Control can implement it",
      "The interface inherits only static members of the class"
    ],
    correct: 2,
    explanation: "When an interface extends a class, it inherits all members including private and protected ones. Because private members are not shareable, only direct subclasses of `Control` can satisfy `SelectableControl`."
  },
  {
    id: "interfaces-031",
    module: "interfaces",
    difficulty: 2,
    question: "Does this code compile? What does `noUncheckedIndexedAccess` change?",
    code: `interface Lookup {\n  [key: string]: string;\n}\nconst l: Lookup = {};\nconst val: string = l["missing"];`,
    options: [
      "Always compiles fine; val is guaranteed to be a string",
      "Compile error regardless of compiler options",
      "Compiles without noUncheckedIndexedAccess; errors with it because val would be string | undefined",
      "Compiles without noUncheckedIndexedAccess; errors with it because string index signatures are disallowed"
    ],
    correct: 2,
    explanation: "By default the index signature returns `string`. With `noUncheckedIndexedAccess` enabled the return type widens to `string | undefined`, making the assignment to `string` a type error."
  },
  {
    id: "interfaces-032",
    module: "interfaces",
    difficulty: 2,
    question: "Which of the following is NOT allowed in a valid interface with an index signature?",
    code: `interface Broken {\n  [key: string]: number;\n  name: string; // ?\n}`,
    options: [
      "Having both an index signature and named properties",
      "Having a named property whose type is not assignable to the index signature value type",
      "Having a numeric index signature alongside a string index signature",
      "Having an optional named property"
    ],
    correct: 1,
    explanation: "When a string index signature is present, all named properties must have types that are assignable to the index signature's value type. Here `name: string` is not assignable to `number`, causing a compile error."
  },
  {
    id: "interfaces-033",
    module: "interfaces",
    difficulty: 2,
    question: "What is the result of this merged interface usage?",
    code: `interface Clocks {\n  alarm: string;\n}\ninterface Clocks {\n  alarm: number; // same property, different type\n}`,
    options: [
      "The second declaration overrides the first; alarm is number",
      "Compile error: subsequent property declarations must have the same type",
      "alarm becomes string | number via merging",
      "alarm becomes never because the types conflict"
    ],
    correct: 1,
    explanation: "When merging interface declarations that share a non-function member name, all declarations of that member must have identical types. A type mismatch is a compile error."
  },
  {
    id: "interfaces-034",
    module: "interfaces",
    difficulty: 2,
    question: "In declaration merging of interfaces with function overloads, which order do the overloads appear in the merged type?",
    code: `// First declaration\ninterface Document {\n  createElement(tag: "canvas"): HTMLCanvasElement;\n}\n// Second declaration\ninterface Document {\n  createElement(tag: "div"): HTMLDivElement;\n  createElement(tag: string): HTMLElement;\n}`,
    options: [
      "Alphabetically by tag name",
      "Later declarations' overloads appear before earlier ones in the merged type",
      "Earlier declarations' overloads come first",
      "The order is undefined"
    ],
    correct: 1,
    explanation: "For merged interface overloads, members of later declarations are placed before earlier ones. An exception: single-string-literal overloads always bubble to the top within their group."
  },
  {
    id: "interfaces-035",
    module: "interfaces",
    difficulty: 2,
    question: "What is wrong with this attempt to implement an interface?",
    code: `interface Resizable {\n  resize(factor: number): void;\n}\nclass Box implements Resizable {\n  resize(factor: string) { } // string instead of number\n}`,
    options: [
      "Nothing — parameter types can differ in implementations",
      "Compile error: property 'resize' in type 'Box' is not assignable to the same property in 'Resizable'",
      "Runtime error when resize is called with a number",
      "TypeScript widens the type to string | number automatically"
    ],
    correct: 1,
    explanation: "The implementing method's parameter type must be compatible with the interface signature. `string` is not assignable to `number`, so this is a compile error."
  },
  {
    id: "interfaces-036",
    module: "interfaces",
    difficulty: 2,
    question: "Does TypeScript's structural typing mean that an explicit `implements` clause is required for type compatibility?",
    code: `interface Flyable { fly(): void; }\nclass Bird {\n  fly() { console.log("flap"); }\n}\nconst f: Flyable = new Bird();`,
    options: [
      "Yes — without implements, the assignment fails",
      "No — structural compatibility is sufficient even without implements",
      "Only in strict mode is implements required",
      "The assignment works but Bird won't type-check inside functions expecting Flyable"
    ],
    correct: 1,
    explanation: "TypeScript uses structural typing. `Bird` has a `fly(): void` method, so it structurally satisfies `Flyable` without needing an explicit `implements Flyable` clause."
  },
  {
    id: "interfaces-037",
    module: "interfaces",
    difficulty: 2,
    question: "What does the `construct signature` in this interface describe?",
    code: `interface ClockConstructor {\n  new (hour: number, minute: number): ClockInterface;\n}`,
    options: [
      "A function that returns a ClockInterface",
      "A constructor that can be called with new to create a ClockInterface",
      "A factory method on ClockInterface",
      "A class that extends ClockInterface"
    ],
    correct: 1,
    explanation: "A `new(...)` signature is a construct signature, describing a constructor function. Values satisfying `ClockConstructor` can be called with `new` and must return a `ClockInterface`."
  },
  {
    id: "interfaces-038",
    module: "interfaces",
    difficulty: 2,
    question: "What is the difference between `interface` and `type` when extending?",
    code: `// interface\ninterface A extends B { }\n// type\ntype A = B & { extraProp: string };`,
    options: [
      "They are entirely equivalent in every situation",
      "interface extends checks for conflicts at definition time; intersection types (&) do not — conflicts silently become never",
      "type aliases support extends; interfaces do not",
      "interface extends allows multiple bases; type aliases do not"
    ],
    correct: 1,
    explanation: "When an interface extends another with a conflicting property type, TypeScript raises an error immediately. With intersection types, conflicting property types result in `never` for that property without an immediate error at the alias definition."
  },
  {
    id: "interfaces-039",
    module: "interfaces",
    difficulty: 2,
    question: "What does TypeScript infer for `result` in this generic interface usage?",
    code: `interface Transformer<In, Out> {\n  transform(input: In): Out;\n}\nfunction use<T>(t: Transformer<string, T>): T {\n  return t.transform("hello");\n}\nconst result = use({ transform: (s: string) => s.length });`,
    options: ["string", "number", "unknown", "any"],
    correct: 1,
    explanation: "TypeScript infers `Out` as `number` because `s.length` returns `number`. So `T` is inferred as `number` and `result` is typed `number`."
  },
  {
    id: "interfaces-040",
    module: "interfaces",
    difficulty: 2,
    question: "Can a `type` alias participate in declaration merging?",
    options: [
      "Yes — both interfaces and type aliases support merging",
      "No — type aliases cannot be redeclared; doing so is a compile error",
      "Yes — but only in .d.ts declaration files",
      "No — but type aliases can be augmented with module augmentation"
    ],
    correct: 1,
    explanation: "Unlike interfaces, `type` aliases are closed. Declaring a `type` alias with the same name twice in the same scope is a compile error."
  },
  {
    id: "interfaces-041",
    module: "interfaces",
    difficulty: 2,
    question: "What is the compile result of this excess property check bypass?",
    code: `interface Options {\n  width?: number;\n}\nfunction setup(opts: Options) {}\nsetup({ width: 100, verbose: true });`,
    options: [
      "Compiles fine — excess properties are ignored in function calls",
      "Compile error — object literals passed directly are subject to excess property checking",
      "Runtime error — verbose is undefined",
      "Compiles with a warning, not an error"
    ],
    correct: 1,
    explanation: "An object literal passed directly as a function argument triggers excess property checking. `verbose` is not in `Options`, so this is a compile error."
  },
  {
    id: "interfaces-042",
    module: "interfaces",
    difficulty: 2,
    question: "What is the practical effect of adding an index signature to bypass excess property checking?",
    code: `interface Options {\n  width?: number;\n  [key: string]: unknown;\n}`,
    options: [
      "It removes the type safety of the width property",
      "It allows additional arbitrary string properties of type unknown, bypassing excess property checking",
      "It makes all properties optional",
      "It causes a compile error because named properties must match the index type"
    ],
    correct: 1,
    explanation: "An index signature `[key: string]: unknown` permits any additional string-keyed properties, effectively disabling excess property checking for that interface. `width` is still typed as `number | undefined`."
  },
  {
    id: "interfaces-043",
    module: "interfaces",
    difficulty: 2,
    question: "What does `Readonly<User>` produce compared to an interface with all `readonly` properties?",
    code: `interface User { name: string; age: number; }\ntype ROUser = Readonly<User>;`,
    options: [
      "They are semantically equivalent — both prevent reassignment of top-level properties",
      "Readonly<T> also makes nested objects immutable",
      "Readonly<T> makes the variable binding const, not the properties",
      "They differ: interface readonly prevents deletion; Readonly<T> does not"
    ],
    correct: 0,
    explanation: "`Readonly<T>` maps over all top-level properties and marks them `readonly`. This is semantically equivalent to writing each property with `readonly` manually. Neither approach provides deep immutability."
  },
  {
    id: "interfaces-044",
    module: "interfaces",
    difficulty: 2,
    question: "What is the output of this code?",
    code: `interface Mergeable { x: number; }\ninterface Mergeable { y: number; }\nconst m: Mergeable = { x: 1, y: 2 };\nconsole.log(m.x + m.y);`,
    options: ["Compile error", "undefined", "NaN", "3"],
    correct: 3,
    explanation: "The two `Mergeable` declarations merge into `{ x: number; y: number; }`. The object satisfies the merged type and `1 + 2` equals `3`."
  },
  {
    id: "interfaces-045",
    module: "interfaces",
    difficulty: 2,
    question: "Which statement is correct about implementing an interface with a private property?",
    code: `interface HasName {\n  name: string;\n}\nclass Person implements HasName {\n  private name: string = "Alice";\n}`,
    options: [
      "Compiles fine — private satisfies the interface contract",
      "Compile error — interface property 'name' must be public in implementing class",
      "Compiles fine but name is inaccessible via the interface type",
      "Compile error — interface properties cannot be private"
    ],
    correct: 1,
    explanation: "Interface members implicitly describe public shape. Marking the implementing property `private` makes it invisible outside the class, meaning it does not satisfy the `name: string` contract. TypeScript raises a compile error."
  },
  {
    id: "interfaces-046",
    module: "interfaces",
    difficulty: 2,
    question: "What is the effect of a numeric index signature vs a string index signature?",
    code: `interface Mixed {\n  [n: number]: string;\n  [s: string]: string | number;\n}`,
    options: [
      "Compile error — you cannot have both index signatures",
      "The numeric index return type must be assignable to the string index return type",
      "The string index return type must be a subtype of the numeric return type",
      "Both signatures are independent with no constraints between them"
    ],
    correct: 1,
    explanation: "JavaScript converts numeric keys to strings before lookup. Therefore the numeric index return type must be a subtype of the string index return type to maintain consistency."
  },
  {
    id: "interfaces-047",
    module: "interfaces",
    difficulty: 2,
    question: "How should you model a function that also carries a property in TypeScript?",
    code: `interface Validator {\n  (value: string): boolean;\n  errorMessage: string;\n}`,
    options: [
      "Use a class with a static call method",
      "Use a hybrid interface with a call signature and a property",
      "Use a type alias for the function and separately declare the property",
      "This is not possible in TypeScript"
    ],
    correct: 1,
    explanation: "Hybrid interfaces combine call signatures with properties, perfectly modelling functions that carry additional data — a common pattern in libraries like jQuery."
  },
  {
    id: "interfaces-048",
    module: "interfaces",
    difficulty: 2,
    question: "What compile error occurs here and why?",
    code: `interface ReadonlyMap {\n  readonly [key: string]: string;\n}\nconst m: ReadonlyMap = {};\nm["key"] = "value";`,
    options: [
      "No error — readonly index signatures are not enforced",
      "Compile error: index signature in type 'ReadonlyMap' only permits reading",
      "Runtime error: object is frozen",
      "Compile error: string index signatures cannot be readonly"
    ],
    correct: 1,
    explanation: "A `readonly` index signature prevents writes through the interface type. Assigning `m[\"key\"] = \"value\"` is a compile error."
  },
  {
    id: "interfaces-049",
    module: "interfaces",
    difficulty: 2,
    question: "Does TypeScript allow an interface to extend a `type` alias?",
    code: `type Base = { id: number };\ninterface Extended extends Base {\n  name: string;\n}`,
    options: [
      "No — interfaces can only extend other interfaces",
      "Yes — interfaces can extend type aliases that describe object types",
      "Yes — but only if the type alias has no union or intersection",
      "No — use intersection types instead"
    ],
    correct: 1,
    explanation: "Interfaces can `extends` type aliases as long as the alias resolves to an object-like type (no union). `Base = { id: number }` is a plain object type, so `Extended extends Base` is valid."
  },
  {
    id: "interfaces-050",
    module: "interfaces",
    difficulty: 2,
    question: "What is the type of `config.port` when accessed through this interface?",
    code: `interface ServerConfig {\n  host: string;\n  port?: number;\n}\nfunction start(config: ServerConfig) {\n  const p = config.port;\n}`,
    options: ["number", "number | undefined", "number | null", "undefined"],
    correct: 1,
    explanation: "Optional properties have type `T | undefined`. Here `port?: number` means `config.port` is `number | undefined`."
  },
  {
    id: "interfaces-051",
    module: "interfaces",
    difficulty: 2,
    question: "What is the structural difference between these two declarations?",
    code: `interface Fn1 { (x: number): string; }\ntype Fn2 = (x: number) => string;`,
    options: [
      "Fn1 uses a call signature; Fn2 uses an arrow function type — they are structurally identical",
      "Fn1 can be extended; Fn2 cannot — otherwise structurally identical",
      "Fn1 allows overloads by adding more call signatures; Fn2 does not",
      "All of the above"
    ],
    correct: 3,
    explanation: "All three statements are true: they are structurally identical, interface forms can be extended, and you can add multiple call signatures to an interface for overloads, while `type Fn2 = ...` cannot be reopened."
  },
  {
    id: "interfaces-052",
    module: "interfaces",
    difficulty: 2,
    question: "What is the result of using `as` to cast away excess property checking?",
    code: `interface Options { color: string; }\nconst opts = { color: "red", extra: 123 } as Options;`,
    options: [
      "Compile error — as cannot be used to bypass excess property checking",
      "Compiles fine — the cast silences the excess property error",
      "Runtime error — extra is stripped from the object",
      "Compile error — opts is not assignable to Options even with as"
    ],
    correct: 1,
    explanation: "A type assertion (`as Options`) bypasses excess property checking. The object at runtime still has `extra: 123`, but TypeScript stops complaining about it."
  },
  {
    id: "interfaces-053",
    module: "interfaces",
    difficulty: 2,
    question: "In a generic interface, what constrains `T` in this declaration?",
    code: `interface Repository<T extends { id: number }> {\n  findById(id: number): T | undefined;\n  save(entity: T): void;\n}`,
    options: [
      "T must be exactly { id: number }",
      "T must have at least an id property of type number",
      "T must extend the number primitive",
      "T has no constraint — extends here is optional syntax"
    ],
    correct: 1,
    explanation: "`T extends { id: number }` is a generic constraint. Any type used for `T` must structurally include an `id: number` property, but may have additional properties."
  },
  {
    id: "interfaces-054",
    module: "interfaces",
    difficulty: 2,
    question: "What is emitted in the JavaScript output for an interface declaration?",
    code: `interface Shape {\n  area(): number;\n}`,
    options: [
      "An empty class named Shape",
      "An object named Shape with no properties",
      "Nothing — interfaces are erased at compile time",
      "A JSDoc comment describing the Shape type"
    ],
    correct: 2,
    explanation: "Interfaces exist only at compile time for type checking. They produce zero JavaScript output — they are completely erased during compilation."
  },

  // ── Difficulty 3 ─────────────────────────────────────────────────────────
  {
    id: "interfaces-055",
    module: "interfaces",
    difficulty: 3,
    question: "Why does this code produce a compile error?",
    code: `interface Animal {\n  name: string;\n}\ninterface Dog extends Animal {\n  name: number; // override attempt\n}`,
    options: [
      "Interfaces cannot extend other interfaces",
      "Interfaces cannot override inherited properties",
      "Interface 'Dog' incorrectly extends 'Animal' — type 'number' is not assignable to type 'string' for property 'name'",
      "You must use type aliases to narrow inherited property types"
    ],
    correct: 2,
    explanation: "When an interface extends another and redeclares an inherited property with an incompatible type, TypeScript raises a compile error. The child's type for `name` must be assignable to the parent's `string`."
  },
  {
    id: "interfaces-056",
    module: "interfaces",
    difficulty: 3,
    question: "What is the precise type of `data` after the narrowing below?",
    code: `interface Success { status: "ok"; data: string; }\ninterface Failure { status: "error"; message: string; }\ntype Result = Success | Failure;\nfunction handle(r: Result) {\n  if (r.status === "ok") {\n    const data = r.data;\n  }\n}`,
    options: ["string | undefined", "string", "unknown", "never"],
    correct: 1,
    explanation: "Inside the `if` branch, `r` is narrowed to `Success` via discriminant narrowing on the literal type `\"ok\"`. Therefore `r.data` is `string`."
  },
  {
    id: "interfaces-057",
    module: "interfaces",
    difficulty: 3,
    question: "What happens when `noPropertyAccessFromIndexSignature` is enabled?",
    code: `interface Env {\n  [key: string]: string;\n  NODE_ENV: string;\n}\nconst e: Env = { NODE_ENV: "prod" };\nconst a = e.NODE_ENV;  // dot access\nconst b = e["UNKNOWN"]; // bracket access`,
    options: [
      "No change — both accesses compile fine",
      "Dot access to known properties is still fine; dot access to index-signature-only keys requires bracket notation",
      "All dot access is forbidden; everything must use bracket notation",
      "Bracket access is forbidden for known properties"
    ],
    correct: 1,
    explanation: "With `noPropertyAccessFromIndexSignature`, accessing index-signature-covered keys via dot notation (e.g., `e.UNKNOWN`) requires bracket notation instead. Known declared properties like `NODE_ENV` are still accessible via dot."
  },
  {
    id: "interfaces-058",
    module: "interfaces",
    difficulty: 3,
    question: "What is the result of this covariance vs contravariance scenario with interface method vs property function?",
    code: `interface WithMethod {\n  fn(x: string | number): void;\n}\ninterface WithProperty {\n  fn: (x: string | number) => void;\n}\nfunction takesString(x: string): void {}\nconst m: WithMethod = { fn: takesString };  // (A)\nconst p: WithProperty = { fn: takesString }; // (B)`,
    options: [
      "Both (A) and (B) compile fine",
      "(A) compiles fine; (B) is a compile error under strictFunctionTypes",
      "(B) compiles fine; (A) is a compile error under strictFunctionTypes",
      "Both (A) and (B) are compile errors"
    ],
    correct: 1,
    explanation: "Under `strictFunctionTypes`, function-type properties are checked contravariantly. `(x: string) => void` is not assignable to `(x: string | number) => void` (stricter parameter), so (B) errors. Method shorthand signatures are bivariant for historical compatibility, so (A) compiles."
  },
  {
    id: "interfaces-059",
    module: "interfaces",
    difficulty: 3,
    question: "What is the type of `item` in the following generic interface usage?",
    code: `interface Stack<T> {\n  push(item: T): void;\n  pop(): T | undefined;\n  peek(): T | undefined;\n}\nfunction top<T>(stack: Stack<T>): T | undefined {\n  return stack.peek();\n}\nconst numStack: Stack<number> = {\n  push(_) {},\n  pop() { return 42; },\n  peek() { return 42; }\n};\nconst item = top(numStack);`,
    options: ["number", "number | undefined", "unknown", "T | undefined"],
    correct: 1,
    explanation: "`top<number>(numStack)` returns `T | undefined` with `T = number`, so `item` is `number | undefined`."
  },
  {
    id: "interfaces-060",
    module: "interfaces",
    difficulty: 3,
    question: "Why does this interface merging with module augmentation compile?",
    code: `// lodash.d.ts (external)\ninterface LoDashStatic {\n  chunk<T>(array: T[], size: number): T[][];\n}\n// my-augment.ts\ndeclare module "lodash" {\n  interface LoDashStatic {\n    myCustomHelper(): void;\n  }\n}`,
    options: [
      "It doesn't — you cannot augment ambient module interfaces",
      "Module augmentation opens the module scope and merges new declarations into existing interfaces via declaration merging",
      "It replaces the original LoDashStatic with a new one that has both methods",
      "Only interfaces in the global scope can be augmented"
    ],
    correct: 1,
    explanation: "Module augmentation allows you to re-open a module's declarations. The `interface LoDashStatic` inside `declare module \"lodash\"` merges with the existing declaration, adding `myCustomHelper` without modifying the original `.d.ts`."
  },
  {
    id: "interfaces-061",
    module: "interfaces",
    difficulty: 3,
    question: "What is the exact type error in this code?",
    code: `interface Printable {\n  print(): void;\n}\ninterface Loggable {\n  log(): void;\n}\ninterface PrintableLogger extends Printable, Loggable {\n  print(): string; // override return type\n}`,
    options: [
      "Compile error: Interface 'PrintableLogger' cannot extend both Printable and Loggable",
      "Compile error: print() return type 'string' is not assignable to return type 'void' from Printable",
      "No error — void is assignable to string",
      "No error — child interfaces can narrow return types"
    ],
    correct: 1,
    explanation: "When overriding an inherited method, the child's return type must be assignable to the parent's. `string` is not assignable to `void`, so this produces a compile error."
  },
  {
    id: "interfaces-062",
    module: "interfaces",
    difficulty: 3,
    question: "What does this pattern achieve and what are its type safety implications?",
    code: `interface EventMap {\n  click: MouseEvent;\n  keydown: KeyboardEvent;\n}\nfunction on<K extends keyof EventMap>(\n  event: K,\n  handler: (e: EventMap[K]) => void\n): void {}`,
    options: [
      "It provides a loosely-typed event handler — handler receives any",
      "It enforces that the handler receives the correct event type for each event name",
      "It only works for the two events listed and fails for others at runtime",
      "It uses conditional types to narrow event types"
    ],
    correct: 1,
    explanation: "By constraining `K extends keyof EventMap` and typing the handler as `(e: EventMap[K]) => void`, TypeScript links the event name to the correct event object type. Calling `on(\"click\", e => e.clientX)` gives `e` as `MouseEvent` with full intellisense."
  },
  {
    id: "interfaces-063",
    module: "interfaces",
    difficulty: 3,
    question: "What is the subtle issue with this interface self-reference?",
    code: `interface Tree<T> {\n  value: T;\n  children: Tree<T>[];\n}`,
    options: [
      "Recursive interfaces are not allowed in TypeScript",
      "children must be ReadonlyArray<Tree<T>>",
      "There is no issue — recursive generic interfaces are valid",
      "The type will cause infinite recursion at runtime"
    ],
    correct: 2,
    explanation: "TypeScript supports recursive interface definitions. `Tree<T>` referencing itself in `children` is perfectly valid and commonly used to model tree-shaped data."
  },
  {
    id: "interfaces-064",
    module: "interfaces",
    difficulty: 3,
    question: "What error occurs when a class uses `implements` with a construct signature interface?",
    code: `interface Newable {\n  new(x: number): object;\n}\nclass MyClass implements Newable {\n  constructor(x: number) {}\n}`,
    options: [
      "No error — MyClass correctly implements Newable",
      "Compile error: Class 'MyClass' incorrectly implements interface 'Newable'",
      "Compile error: construct signatures are not allowed in interfaces",
      "Runtime error when MyClass is instantiated"
    ],
    correct: 1,
    explanation: "Construct signatures in interfaces describe constructor functions (the class itself), not class instances. A class cannot `implements` an interface with a construct signature — the class's constructor does not live on its instance side."
  },
  {
    id: "interfaces-065",
    module: "interfaces",
    difficulty: 3,
    question: "What is the result of this intersection vs interface extension comparison?",
    code: `interface A { x: string; }\ninterface B { x: number; }\n\ntype AB = A & B;         // intersection\ninterface C extends A { x: number; } // extension`,
    options: [
      "Both produce a type where x is string | number",
      "AB gives x as never; C is a compile error",
      "AB is a compile error; C gives x as number",
      "Both are compile errors"
    ],
    correct: 1,
    explanation: "Intersection `A & B` produces `x: string & number` which simplifies to `never` — no value can be both. Interface extension with an incompatible property type is a compile error at definition time."
  },
  {
    id: "interfaces-066",
    module: "interfaces",
    difficulty: 3,
    question: "What does TypeScript infer for the return type of the factory below, and why?",
    code: `interface Plugin {\n  name: string;\n  init(): void;\n}\nfunction createPlugin(name: string): Plugin {\n  let initialized = false;\n  return {\n    name,\n    init() { initialized = true; },\n    extra() {} // extra method\n  };\n}`,
    options: [
      "Compile error: object literal may only specify known properties",
      "The return type is inferred as the full object shape with extra()",
      "The return type is Plugin as declared; extra() is silently dropped",
      "Compile error only if strictNullChecks is enabled"
    ],
    correct: 0,
    explanation: "The returned object literal is checked against `Plugin` due to the explicit return type annotation. Excess property checking applies to object literals returned from functions with explicit return types. `extra()` is not in `Plugin`, causing a compile error."
  },
  {
    id: "interfaces-067",
    module: "interfaces",
    difficulty: 3,
    question: "What is the difference in assignability between these two readonly patterns?",
    code: `interface Mutable { items: string[]; }\ninterface Immutable { readonly items: readonly string[]; }\n\nconst m: Mutable = { items: [] };\nconst i: Immutable = m; // (A)\nconst m2: Mutable = i as Mutable; // (B)`,
    options: [
      "Both (A) and (B) compile fine",
      "(A) is fine; (B) requires a cast because readonly is not assignable to mutable",
      "(A) is a compile error; (B) is fine",
      "Both require explicit casts"
    ],
    correct: 1,
    explanation: "A `readonly` property is assignable to a mutable one at the top level but not the reverse without a cast. Here `m` (mutable) is assignable to `i` (readonly) — widening to readonly is safe. But assigning readonly back to mutable requires `as Mutable`."
  },
  {
    id: "interfaces-068",
    module: "interfaces",
    difficulty: 3,
    question: "Which statement about `interface` vs `abstract class` is accurate?",
    options: [
      "Both can contain implementation code (method bodies)",
      "Interfaces can contain implementation code; abstract classes cannot",
      "Abstract classes can contain implementation code; interfaces cannot (no method bodies)",
      "They are interchangeable — use whichever reads better"
    ],
    correct: 2,
    explanation: "Abstract classes can provide concrete method implementations (shared behaviour) alongside abstract members. Interfaces are purely structural contracts with no implementation code."
  },
  {
    id: "interfaces-069",
    module: "interfaces",
    difficulty: 3,
    question: "What does TypeScript do with conflicting overloads during interface merging?",
    code: `interface Converter {\n  convert(x: string): number;\n}\ninterface Converter {\n  convert(x: number): string;\n  convert(x: string): number; // duplicate\n}`,
    options: [
      "Compile error: duplicate overload signatures",
      "The merged type has three overloads — order follows merging rules, duplicates are allowed",
      "Only the last declaration of each overload signature is kept",
      "Duplicate overloads collapse into a single signature"
    ],
    correct: 1,
    explanation: "Declaration merging simply combines all overload signatures from all declarations. Duplicate signatures are technically permitted; TypeScript will try each in order during overload resolution."
  },
  {
    id: "interfaces-070",
    module: "interfaces",
    difficulty: 3,
    question: "Why does this mapped type from an interface preserve optionality?",
    code: `interface User {\n  name: string;\n  age?: number;\n}\ntype Nullable<T> = { [K in keyof T]: T[K] | null };\ntype NullableUser = Nullable<User>;`,
    options: [
      "It doesn't — all properties become required in the mapped type",
      "Mapped types over keyof preserve the optional modifier by default (modifiers are copied)",
      "Only readonly is preserved; optionality is dropped",
      "The ? modifier is only preserved with +? or -? syntax"
    ],
    correct: 1,
    explanation: "When mapping over `keyof T`, TypeScript copies modifiers (`?` and `readonly`) from the source type by default. `age?` remains optional in `NullableUser` unless explicitly removed with `-?`."
  },
  {
    id: "interfaces-071",
    module: "interfaces",
    difficulty: 3,
    question: "What is the correct way to type `this` in an interface method?",
    code: `interface Builder {\n  setName(name: string): this;\n  build(): object;\n}`,
    options: [
      "this is not a valid return type in interface methods",
      "this refers to the interface type itself — always Builder",
      "this is a polymorphic type that resolves to the actual implementing type at the call site",
      "this must be replaced with a generic parameter"
    ],
    correct: 2,
    explanation: "Returning `this` from a method is a polymorphic `this` type. When a class implements `Builder` and you call `setName`, the return type is the concrete class, enabling fluent builder chains without losing type information."
  },
  {
    id: "interfaces-072",
    module: "interfaces",
    difficulty: 3,
    question: "What is the type error in this code involving an interface with an index signature and a method?",
    code: `interface Broken {\n  [key: string]: string;\n  greet(): void; // method returning void\n}`,
    options: [
      "No error — methods are exempt from index signature constraints",
      "Compile error: property 'greet' of type '() => void' is not assignable to string index type 'string'",
      "Compile error: index signatures cannot coexist with methods",
      "Runtime error when greet is accessed via string index"
    ],
    correct: 1,
    explanation: "All explicitly declared properties (including methods) must have types assignable to the index signature value type. `() => void` is not assignable to `string`, causing a compile error."
  },
  {
    id: "interfaces-073",
    module: "interfaces",
    difficulty: 3,
    question: "When does excess property checking apply to function return values?",
    code: `interface Minimal { x: number; }\nfunction getPoint(): Minimal {\n  return { x: 1, y: 2 }; // (A)\n}\nconst pt: Minimal = { x: 1, y: 2 }; // (B)`,
    options: [
      "Neither (A) nor (B) triggers excess property checking",
      "Both (A) and (B) trigger excess property checking",
      "Only (B) triggers it; return values are not checked",
      "(A) triggers it because the object literal is freshly created in the return statement"
    ],
    correct: 1,
    explanation: "Excess property checking applies to any fresh object literal assigned to a contextually-typed location — whether a variable assignment or a function return statement. Both (A) and (B) produce compile errors for the extra `y` property."
  },
  {
    id: "interfaces-074",
    module: "interfaces",
    difficulty: 3,
    question: "What is the practical outcome of using `interface` to augment the global `Window` object?",
    code: `// globals.d.ts\ninterface Window {\n  analytics: { track(event: string): void };\n}`,
    options: [
      "It creates a new Window type that replaces the browser's Window",
      "It merges with the existing global Window interface, adding the analytics property",
      "It only applies inside the file where it is declared",
      "It causes a redeclaration error with lib.dom.d.ts"
    ],
    correct: 1,
    explanation: "Declaring `interface Window { ... }` in a `.d.ts` file (or a global script file) merges with TypeScript's built-in `Window` interface from `lib.dom.d.ts`, safely adding the `analytics` property without modifying library files."
  },
  {
    id: "interfaces-075",
    module: "interfaces",
    difficulty: 3,
    question: "What does this code demonstrate about interface compatibility with optional properties?",
    code: `interface Full { a: string; b: string; }\ninterface Partial { a: string; b?: string; }\nconst f: Full = { a: "x", b: "y" };\nconst p: Partial = f; // (A)\nconst f2: Full = p as Full; // (B)`,
    options: [
      "Both compile fine because Full and Partial are structurally compatible in both directions",
      "(A) is fine — Full satisfies Partial since it has all required fields; (B) requires a cast because Partial doesn't guarantee b",
      "(A) requires a cast; (B) is fine",
      "Both require casts"
    ],
    correct: 1,
    explanation: "`Full` has `b: string` which satisfies `b?: string` in `Partial`, so assignment (A) is valid. But `Partial` has `b` as optional (`string | undefined`), so assigning to `Full` (where `b` must be `string`) requires an explicit cast."
  },
  {
    id: "interfaces-076",
    module: "interfaces",
    difficulty: 3,
    question: "What is the `satisfies` operator's advantage over a type annotation for interface checking?",
    code: `interface Palette {\n  [key: string]: string | [number, number, number];\n}\nconst palette = {\n  red: [255, 0, 0],\n  green: "#00ff00",\n} satisfies Palette;`,
    options: [
      "satisfies is identical to a type annotation in all respects",
      "satisfies validates the value against the interface but infers the narrowest type for the variable — so palette.red is [number, number, number], not string | [number, number, number]",
      "satisfies prevents excess property checking",
      "satisfies is only valid for primitive types"
    ],
    correct: 1,
    explanation: "`satisfies` checks compatibility without widening. With a type annotation `const palette: Palette = ...`, `palette.red` would be `string | [number, number, number]`. With `satisfies`, TypeScript keeps the inferred literal type, so `palette.red` is `[number, number, number]`."
  },
  {
    id: "interfaces-077",
    module: "interfaces",
    difficulty: 3,
    question: "What is the type of `result` and why?",
    code: `interface Parser<T> {\n  parse(input: string): T;\n  stringify(value: T): string;\n}\nfunction roundtrip<T>(p: Parser<T>, value: T): T {\n  return p.parse(p.stringify(value));\n}\nconst jsonParser: Parser<unknown> = JSON;\nconst result = roundtrip(jsonParser, { count: 42 });`,
    options: [
      "{ count: number }",
      "unknown",
      "any",
      "object"
    ],
    correct: 1,
    explanation: "`jsonParser` is typed as `Parser<unknown>`, so `T` is inferred as `unknown`. `roundtrip` returns `T`, therefore `result` is `unknown`."
  },
  {
    id: "interfaces-078",
    module: "interfaces",
    difficulty: 3,
    question: "What happens when a class field and interface property differ only in `readonly`?",
    code: `interface Iface { readonly id: number; }\nclass Impl implements Iface {\n  id: number = 0; // mutable field\n}`,
    options: [
      "Compile error: mutable field does not satisfy readonly interface property",
      "Compiles fine — the class can be less restrictive than the interface",
      "Compiles fine — but accessing id via Iface makes it readonly",
      "B and C are both correct"
    ],
    correct: 3,
    explanation: "A mutable class field satisfies a `readonly` interface property — the class is allowed to be less restrictive internally. When accessed via the `Iface` type, `id` appears `readonly`, preventing external mutation through that reference."
  },
  {
    id: "interfaces-079",
    module: "interfaces",
    difficulty: 3,
    question: "What is the structural typing implication of this empty interface?",
    code: `interface Empty {}\nconst n: Empty = 42;\nconst s: Empty = "hello";\nconst o: Empty = { anything: true };`,
    options: [
      "Compile error — only object types satisfy Empty",
      "Compile error — Empty requires exactly zero properties",
      "All three assignments are valid because every type has at least the zero properties required by Empty",
      "Only the object literal is valid; primitives do not satisfy interfaces"
    ],
    correct: 2,
    explanation: "An empty interface `{}` requires no properties. In TypeScript's structural type system, every type (including primitives in non-strict object contexts) satisfies `{}`. This is why `unknown` is preferred over `{}` for \"any value\"."
  },
  {
    id: "interfaces-080",
    module: "interfaces",
    difficulty: 3,
    question: "What subtle difference exists between these two generic interface constraints?",
    code: `function f1<T extends object>(x: T): T { return x; }\nfunction f2<T extends {}>(x: T): T { return x; }`,
    options: [
      "They are identical — object and {} are the same constraint",
      "T extends object excludes primitive types; T extends {} accepts primitives because {} includes all non-null/undefined types",
      "T extends {} excludes all types; T extends object excludes primitives",
      "T extends object accepts null and undefined; T extends {} does not"
    ],
    correct: 1,
    explanation: "`object` is a type that excludes primitives (number, string, boolean, symbol, bigint). `{}` describes any non-null, non-undefined value and therefore accepts primitives. `f2<number>(42)` compiles but `f1<number>(42)` does not."
  },
];
