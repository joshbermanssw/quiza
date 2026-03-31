import { Question } from "@/types";

export const classesQuestions2: Question[] = [
  // ── Difficulty 1 ──────────────────────────────────────────────────────────
  {
    id: "classes-081",
    module: "classes",
    difficulty: 1,
    question: "What does `typeof ClassName` refer to in TypeScript?",
    code: `class Counter {
  static count = 0;
  increment() { Counter.count++; }
}

function reset(ctor: typeof Counter) {
  ctor.count = 0;
}`,
    options: [
      "The type of instances of Counter",
      "The type of the Counter constructor function itself",
      "A string literal 'Counter'",
      "The type of Counter.prototype"
    ],
    correct: 1,
    explanation: "`typeof Counter` refers to the constructor type — the type of the class itself rather than its instances. It includes static members and the `new` signature."
  },
  {
    id: "classes-082",
    module: "classes",
    difficulty: 1,
    question: "Which access modifier makes a member visible only within the class body?",
    code: `class BankAccount {
  ___ balance: number = 0;

  deposit(amount: number) {
    this.balance += amount;
  }
}`,
    options: ["public", "protected", "private", "readonly"],
    correct: 2,
    explanation: "`private` restricts access to the class body only. `protected` additionally allows subclasses; `public` is open to all."
  },
  {
    id: "classes-083",
    module: "classes",
    difficulty: 1,
    question: "What happens when you access a class field before the class constructor runs in a subclass?",
    code: `class Base {
  value = 10;
  constructor() {
    console.log(this.value);
  }
}

class Child extends Base {
  value = 42;
}

new Child();`,
    options: [
      "Prints 42",
      "Prints 10",
      "Prints undefined",
      "Throws a ReferenceError"
    ],
    correct: 2,
    explanation: "Fields are initialized in declaration order. When `Base`'s constructor runs, `Child`'s field initializer (`value = 42`) has not yet executed, so `this.value` is `undefined` at that point."
  },
  {
    id: "classes-084",
    module: "classes",
    difficulty: 1,
    question: "What is a class expression?",
    code: `const Animal = class {
  speak() { return 'generic sound'; }
};

const dog = new Animal();`,
    options: [
      "A class defined inside a function",
      "A class assigned to a variable via an expression, rather than a declaration",
      "An abstract class",
      "A class with no constructor"
    ],
    correct: 1,
    explanation: "A class expression assigns a class literal to a variable. Like function expressions, the class name is optional and the binding is not hoisted like a class declaration."
  },
  {
    id: "classes-085",
    module: "classes",
    difficulty: 1,
    question: "What is the difference between `private` (TypeScript keyword) and `#` (ECMAScript private field)?",
    code: `class A {
  private tsPrivate = 1;
  #hardPrivate = 2;
}

const a = new A();
// (a as any).tsPrivate  → ?
// (a as any).#hardPrivate → ?`,
    options: [
      "Both are accessible at runtime via `any` cast",
      "`private` is erased at runtime so it is accessible via `any` cast; `#` is enforced at runtime and not accessible outside the class",
      "`#` fields are accessible via `any` cast but `private` is not",
      "There is no difference at runtime"
    ],
    correct: 1,
    explanation: "TypeScript's `private` is a compile-time-only check. At runtime the property is a normal property accessible via `any`. ECMAScript `#` fields are truly private at runtime using WeakMap-backed storage."
  },
  {
    id: "classes-086",
    module: "classes",
    difficulty: 1,
    question: "What does the `override` keyword do in TypeScript?",
    code: `class Animal {
  move() { return 'moving'; }
}

class Dog extends Animal {
  override move() { return 'running'; }
}`,
    options: [
      "It prevents subclasses from further overriding the method",
      "It causes a compile error if the method does not exist in the base class",
      "It makes the method final",
      "It is only valid on abstract methods"
    ],
    correct: 1,
    explanation: "The `override` keyword (introduced in TS 4.3) signals intent to override a base class method. TypeScript errors if no matching member exists in the base class, catching typos and stale overrides."
  },
  {
    id: "classes-087",
    module: "classes",
    difficulty: 1,
    question: "What is an abstract class in TypeScript?",
    code: `abstract class Shape {
  abstract area(): number;
  describe() { return \`Area: \${this.area()}\`; }
}`,
    options: [
      "A class that can only have static members",
      "A class that cannot be instantiated directly and may contain abstract method signatures",
      "A class with all optional properties",
      "A class that implements an interface"
    ],
    correct: 1,
    explanation: "Abstract classes cannot be instantiated with `new` directly. They can contain both concrete implementations and `abstract` method signatures that subclasses must implement."
  },
  {
    id: "classes-088",
    module: "classes",
    difficulty: 1,
    question: "What is a static method?",
    code: `class MathUtils {
  static add(a: number, b: number) {
    return a + b;
  }
}

MathUtils.add(1, 2); // 3`,
    options: [
      "A method called on instances",
      "A method called on the class itself, not on instances",
      "A method that cannot be overridden",
      "A method defined in the constructor"
    ],
    correct: 1,
    explanation: "Static methods belong to the class constructor itself. They are called as `ClassName.method()` and do not have access to instance properties via `this`."
  },
  {
    id: "classes-089",
    module: "classes",
    difficulty: 1,
    question: "What does `readonly` on a class property enforce?",
    code: `class Point {
  readonly x: number;
  constructor(x: number) { this.x = x; }
}

const p = new Point(5);
p.x = 10; // ?`,
    options: [
      "Compile error — cannot assign to a readonly property",
      "Runtime error",
      "Assignment is allowed; readonly is only advisory",
      "The property becomes undefined"
    ],
    correct: 0,
    explanation: "`readonly` prevents assignment outside the constructor (and field initializers). TypeScript emits a compile error if you try to assign to it after construction."
  },
  {
    id: "classes-090",
    module: "classes",
    difficulty: 1,
    question: "What does the `implements` keyword enforce?",
    code: `interface Printable {
  print(): void;
}

class Document implements Printable {
  print() { console.log('printing'); }
}`,
    options: [
      "The class inherits default implementations from the interface",
      "TypeScript checks that the class satisfies the shape described by the interface",
      "The class cannot have additional members beyond those in the interface",
      "The class automatically becomes abstract"
    ],
    correct: 1,
    explanation: "`implements` is a type-level check only. TypeScript verifies the class conforms to the interface's shape. No runtime code is emitted; implementations are not inherited."
  },
  {
    id: "classes-091",
    module: "classes",
    difficulty: 1,
    question: "Can a class implement multiple interfaces in TypeScript?",
    code: `interface Flyable { fly(): void; }
interface Swimmable { swim(): void; }

class Duck implements Flyable, Swimmable {
  fly() {}
  swim() {}
}`,
    options: [
      "No, only one interface can be implemented",
      "Yes, using a comma-separated list after `implements`",
      "Yes, but only if the interfaces share no members",
      "Only if the interfaces extend each other"
    ],
    correct: 1,
    explanation: "TypeScript allows a class to implement any number of interfaces by listing them separated by commas after `implements`."
  },
  {
    id: "classes-092",
    module: "classes",
    difficulty: 1,
    question: "What is a getter in a TypeScript class?",
    code: `class Circle {
  constructor(private radius: number) {}

  get area() {
    return Math.PI * this.radius ** 2;
  }
}

const c = new Circle(5);
c.area; // accessed like a property`,
    options: [
      "A method prefixed with `get` that is called with parentheses",
      "An accessor property accessed without parentheses that executes a function body",
      "A readonly static field",
      "A constructor parameter"
    ],
    correct: 1,
    explanation: "Getters are defined with `get` and accessed like properties (without `()`). TypeScript compiles them to `Object.defineProperty` accessor descriptors."
  },
  {
    id: "classes-093",
    module: "classes",
    difficulty: 1,
    question: "What is the purpose of parameter properties in TypeScript constructors?",
    code: `class Person {
  constructor(
    public name: string,
    private age: number
  ) {}
}`,
    options: [
      "They define default values for constructor arguments",
      "They declare and initialize class properties directly from constructor parameters",
      "They make constructor parameters readonly",
      "They restrict which types can be passed to the constructor"
    ],
    correct: 1,
    explanation: "Prefixing a constructor parameter with an access modifier (`public`, `private`, `protected`, `readonly`) creates a class property and assigns the argument to it automatically."
  },
  {
    id: "classes-094",
    module: "classes",
    difficulty: 1,
    question: "What is the output of this code?",
    code: `class Greeter {
  greeting = 'Hello';

  greet = () => {
    return this.greeting;
  };
}

const g = new Greeter();
const fn = g.greet;
console.log(fn());`,
    options: ["undefined", "Hello", "TypeError", "null"],
    correct: 1,
    explanation: "Arrow function class fields capture `this` lexically at construction time. Even when detached from the instance, `fn()` still refers to the correct `this` and returns `'Hello'`."
  },
  {
    id: "classes-095",
    module: "classes",
    difficulty: 1,
    question: "What is the result of checking `instanceof` against a subclass?",
    code: `class Animal {}
class Dog extends Animal {}

const d = new Dog();
console.log(d instanceof Animal);`,
    options: ["false", "true", "undefined", "TypeError"],
    correct: 1,
    explanation: "`instanceof` walks the prototype chain. Since `Dog.prototype` inherits from `Animal.prototype`, `d instanceof Animal` is `true`."
  },
  {
    id: "classes-096",
    module: "classes",
    difficulty: 1,
    question: "What does `super()` do inside a subclass constructor?",
    code: `class Vehicle {
  constructor(public speed: number) {}
}

class Car extends Vehicle {
  constructor(speed: number, public brand: string) {
    super(speed);
  }
}`,
    options: [
      "Calls the parent class's static initializer",
      "Calls the parent class's constructor to initialize inherited members",
      "Creates a new instance of the parent class",
      "Copies the parent's prototype methods"
    ],
    correct: 1,
    explanation: "`super()` invokes the base class constructor. In TypeScript (and JavaScript), it must be called before accessing `this` in a derived constructor."
  },
  {
    id: "classes-097",
    module: "classes",
    difficulty: 1,
    question: "What does TypeScript's structural typing mean for classes?",
    code: `class Cat { meow() {} }
class Dog { meow() {} }

function makeNoise(animal: Cat) {
  animal.meow();
}

makeNoise(new Dog()); // ?`,
    options: [
      "Compile error — Dog is not Cat",
      "No error — Dog has the same shape as Cat",
      "Runtime error",
      "Works only if Dog extends Cat"
    ],
    correct: 1,
    explanation: "TypeScript uses structural typing. Since `Dog` has the same shape as `Cat` (both have `meow()`), a `Dog` instance is assignable where `Cat` is expected, without inheritance."
  },
  {
    id: "classes-098",
    module: "classes",
    difficulty: 1,
    question: "How do you call a static method from within an instance method?",
    code: `class Counter {
  static total = 0;

  increment() {
    ___.total++;
  }
}`,
    options: ["this.total++", "Counter.total++", "super.total++", "static.total++"],
    correct: 1,
    explanation: "Static members belong to the class, not the instance. Inside instance methods, access them via the class name: `Counter.total`. `this` refers to the instance, not the class."
  },
  {
    id: "classes-099",
    module: "classes",
    difficulty: 1,
    question: "What does the `abstract` modifier on a method mean?",
    code: `abstract class Logger {
  abstract log(message: string): void;

  info(msg: string) {
    this.log(\`[INFO] \${msg}\`);
  }
}`,
    options: [
      "The method has a default no-op implementation",
      "The method has no implementation body and must be implemented by concrete subclasses",
      "The method is private to the class hierarchy",
      "The method cannot be called from outside the class"
    ],
    correct: 1,
    explanation: "Abstract methods have no body. Any non-abstract subclass must provide a concrete implementation, otherwise TypeScript reports an error."
  },
  {
    id: "classes-100",
    module: "classes",
    difficulty: 1,
    question: "What is the class instance type vs the class constructor type?",
    code: `class Box { value = 0; }

// Instance type
let b: Box = new Box();

// Constructor type
let ctor: typeof Box = Box;`,
    options: [
      "They are identical",
      "The instance type describes object shape; `typeof Box` describes the constructor including static members",
      "`typeof Box` is always `any`",
      "Instance type includes static members; `typeof Box` does not"
    ],
    correct: 1,
    explanation: "Using `Box` as a type refers to instances. `typeof Box` refers to the constructor itself and carries static members. These are two distinct types in TypeScript."
  },
  {
    id: "classes-101",
    module: "classes",
    difficulty: 1,
    question: "What is the effect of `noImplicitOverride` compiler option?",
    code: `// tsconfig: { "noImplicitOverride": true }
class Base { greet() {} }

class Child extends Base {
  greet() {} // Error without 'override' keyword
}`,
    options: [
      "Disallows any method overriding in subclasses",
      "Requires the `override` keyword when a subclass method shadows a base class method",
      "Makes all overrides implicit",
      "Prevents class inheritance entirely"
    ],
    correct: 1,
    explanation: "With `noImplicitOverride: true`, TypeScript requires you to explicitly mark overriding methods with the `override` keyword, making intent clear and preventing accidental shadowing."
  },
  {
    id: "classes-102",
    module: "classes",
    difficulty: 1,
    question: "Can you use `protected` members in a subclass?",
    code: `class Animal {
  protected name = 'animal';
}

class Dog extends Animal {
  describe() {
    return this.name; // accessible?
  }
}`,
    options: [
      "No — protected is only accessible in the declaring class",
      "Yes — protected is accessible in the declaring class and all subclasses",
      "Only in the constructor of the subclass",
      "Only if the subclass is in the same file"
    ],
    correct: 1,
    explanation: "`protected` members are accessible in the class that declares them and all classes that extend it. They are not accessible from outside the class hierarchy."
  },
  {
    id: "classes-103",
    module: "classes",
    difficulty: 1,
    question: "Which statement about class declarations is correct?",
    code: `// Can you do this?
const p = new Person('Alice');

class Person {
  constructor(public name: string) {}
}`,
    options: [
      "No error — class declarations are hoisted like function declarations",
      "ReferenceError at runtime — class declarations are in the temporal dead zone before their declaration",
      "TypeScript compile error only",
      "Works only if Person is declared in a separate file"
    ],
    correct: 1,
    explanation: "Unlike function declarations, class declarations are NOT fully hoisted. They are in the temporal dead zone until the declaration is reached, causing a `ReferenceError` at runtime if accessed early."
  },
  {
    id: "classes-104",
    module: "classes",
    difficulty: 1,
    question: "What is a mixin in TypeScript?",
    code: `type Constructor<T = {}> = new (...args: any[]) => T;

function Serializable<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    serialize() { return JSON.stringify(this); }
  };
}`,
    options: [
      "A class that extends multiple abstract classes",
      "A pattern where a function takes a class and returns an extended class, composing behavior",
      "A decorator factory",
      "A type alias for union classes"
    ],
    correct: 1,
    explanation: "Mixins are functions that accept a base class constructor and return a new class extending it. This enables composable, reusable behaviors without deep inheritance hierarchies."
  },
  {
    id: "classes-105",
    module: "classes",
    difficulty: 1,
    question: "What is the `this` type in a class method?",
    code: `class Builder {
  value = 0;

  set(v: number): this {
    this.value = v;
    return this;
  }
}

class FancyBuilder extends Builder {
  label = '';
}

new FancyBuilder().set(5); // return type?`,
    options: [
      "Builder",
      "FancyBuilder — the `this` return type is polymorphic",
      "void",
      "any"
    ],
    correct: 1,
    explanation: "Returning `this` as a type is polymorphic — it resolves to the actual concrete type of the object. When called on `FancyBuilder`, `set` returns `FancyBuilder`, enabling fluent builder chaining."
  },
  {
    id: "classes-106",
    module: "classes",
    difficulty: 1,
    question: "What is the output?",
    code: `class Foo {
  x = 1;
  method() { return this.x; }
}

class Bar extends Foo {
  x = 2;
}

const b = new Bar();
console.log(b.method());`,
    options: ["1", "2", "undefined", "TypeError"],
    correct: 1,
    explanation: "`method()` is inherited from `Foo` but called on a `Bar` instance. `this.x` resolves at runtime to the instance's own `x`, which is `2` (Bar's field initializer overwrites the inherited value)."
  },
  {
    id: "classes-107",
    module: "classes",
    difficulty: 1,
    question: "When does TypeScript require `declare` on class fields?",
    code: `class SpecialDiv extends HTMLDivElement {
  declare contentEditable: string;
}`,
    options: [
      "When the field has no initializer and no type annotation",
      "When you want to declare a type annotation for an inherited property without emitting any initialization code",
      "When a field should be excluded from the constructor",
      "For all readonly fields"
    ],
    correct: 1,
    explanation: "`declare` on a class field produces only a type-level declaration with no emitted JavaScript. This is useful when you want to refine the type of an inherited property without accidentally overwriting it with `undefined`."
  },

  // ── Difficulty 2 ──────────────────────────────────────────────────────────
  {
    id: "classes-108",
    module: "classes",
    difficulty: 2,
    question: "What is the field initialization order when a subclass is constructed?",
    code: `class Base {
  a = console.log('Base a') || 1;
  constructor() { console.log('Base ctor'); }
}

class Child extends Base {
  b = console.log('Child b') || 2;
  constructor() {
    super();
    console.log('Child ctor');
  }
}

new Child();`,
    options: [
      "Base a → Base ctor → Child b → Child ctor",
      "Child b → Base a → Base ctor → Child ctor",
      "Base ctor → Base a → Child b → Child ctor",
      "Base a → Child b → Base ctor → Child ctor"
    ],
    correct: 0,
    explanation: "JavaScript (and TypeScript) initialize fields top-to-bottom within each class, interleaved with `super()`. Order: 1) Base fields, 2) Base constructor body, 3) Child fields (after `super()` returns), 4) Child constructor body."
  },
  {
    id: "classes-109",
    module: "classes",
    difficulty: 2,
    question: "What is a static block in TypeScript/JavaScript?",
    code: `class Config {
  static db: string;
  static port: number;

  static {
    Config.db = process.env.DB ?? 'localhost';
    Config.port = Number(process.env.PORT ?? 3000);
  }
}`,
    options: [
      "A block that runs before every constructor call",
      "A one-time initialization block that runs when the class is first evaluated, with access to private members",
      "A block reserved for declaring static properties",
      "Equivalent to a static method named `init`"
    ],
    correct: 1,
    explanation: "Static blocks (ES2022, TS 4.4+) run once when the class is defined. They can access private fields and perform complex multi-step static initialization that field initializers cannot."
  },
  {
    id: "classes-110",
    module: "classes",
    difficulty: 2,
    question: "What does a generic class factory return?",
    code: `function createPair<T, U>(a: T, b: U) {
  return class {
    first: T = a;
    second: U = b;
    swap(): [U, T] { return [this.second, this.first]; }
  };
}

const PairClass = createPair(1, 'hello');
const p = new PairClass();`,
    options: [
      "A plain object literal",
      "A class whose instance has typed `first` and `second` properties inferred from the arguments",
      "A generic type alias",
      "A tuple type"
    ],
    correct: 1,
    explanation: "Generic class factories use closures over type parameters. `createPair(1, 'hello')` returns a class where `T` is `number` and `U` is `string`, fully typed by inference."
  },
  {
    id: "classes-111",
    module: "classes",
    difficulty: 2,
    question: "What does an abstract construct signature represent?",
    code: `abstract class Animal { abstract speak(): string; }

function create<T extends Animal>(
  ctor: abstract new () => T
): T {
  // cannot do: new ctor()
  return null!;
}`,
    options: [
      "A constructor that can be called without `new`",
      "A type describing an abstract class constructor that cannot be directly instantiated but can be used as a type constraint",
      "An overloaded constructor signature",
      "A mixin constructor type"
    ],
    correct: 1,
    explanation: "Abstract construct signatures (`abstract new () => T`) allow a type to describe an abstract class. You cannot call `new` on it, but you can use it for type-level constraints and as parameter types."
  },
  {
    id: "classes-112",
    module: "classes",
    difficulty: 2,
    question: "How do `#` private fields behave during `JSON.stringify`?",
    code: `class User {
  #password = 'secret';
  public name: string;
  constructor(name: string) { this.name = name; }
}

const u = new User('Alice');
console.log(JSON.stringify(u));`,
    options: [
      '{"name":"Alice","#password":"secret"}',
      '{"name":"Alice"}',
      'Throws TypeError',
      '{}'
    ],
    correct: 1,
    explanation: "ECMAScript `#` private fields are not own enumerable properties of the object — they are stored in a private slot. `JSON.stringify` only serializes own enumerable properties, so `#password` is excluded."
  },
  {
    id: "classes-113",
    module: "classes",
    difficulty: 2,
    question: "What is the structural typing gotcha with empty classes?",
    code: `class Cat {}
class Dog {}

let c: Cat = new Dog(); // ?`,
    options: [
      "Compile error — Cat and Dog are different nominal types",
      "No error — both have the same empty shape, so they are structurally compatible",
      "Runtime error",
      "Works only with `any`"
    ],
    correct: 1,
    explanation: "TypeScript uses structural typing. Two empty classes have identical shapes (`{}`), so they are mutually assignable. This surprises developers coming from nominally-typed languages."
  },
  {
    id: "classes-114",
    module: "classes",
    difficulty: 2,
    question: "What happens with TypeScript `private` and structural compatibility?",
    code: `class A { private x = 1; }
class B { private x = 1; }

let a: A = new B(); // ?`,
    options: [
      "No error — both have the same shape",
      "Compile error — private members break structural compatibility unless they originate from the same declaration",
      "Works if you use `as A`",
      "Always allowed for private fields"
    ],
    correct: 1,
    explanation: "TypeScript's `private` keyword does participate in structural compatibility checks. Two classes with a `private` member of the same name are NOT assignable to each other unless the member is declared in the same class hierarchy. This is unlike `#` fields."
  },
  {
    id: "classes-115",
    module: "classes",
    difficulty: 2,
    question: "What is method override variance — can you narrow parameter types in an override?",
    code: `class Printer {
  print(doc: object): void {}
}

class StrictPrinter extends Printer {
  override print(doc: { title: string }): void {}
}`,
    options: [
      "Allowed — narrowing parameters is always safe",
      "TypeScript error — narrowing parameter types in overrides violates the Liskov Substitution Principle",
      "Allowed only with `strictFunctionTypes`",
      "Allowed only for abstract methods"
    ],
    correct: 1,
    explanation: "Narrowing a parameter type in an override means the subclass cannot handle all inputs the base class could. TypeScript flags this as an error because it breaks substitutability: `StrictPrinter` cannot safely replace `Printer`."
  },
  {
    id: "classes-116",
    module: "classes",
    difficulty: 2,
    question: "What does the `Disposable` interface enable with `using` declarations?",
    code: `class Resource implements Disposable {
  [Symbol.dispose]() {
    console.log('cleaned up');
  }
}

{
  using r = new Resource();
  // use r
} // [Symbol.dispose] called here automatically`,
    options: [
      "Automatic garbage collection at end of scope",
      "Deterministic cleanup: `[Symbol.dispose]` is called when the `using` variable goes out of scope",
      "Prevents the object from being passed by reference",
      "Makes the variable readonly within the block"
    ],
    correct: 1,
    explanation: "`using` declarations (TS 5.2, ES2025 Resource Management proposal) call `[Symbol.dispose]()` automatically when the block exits — whether normally or via an exception. This enables deterministic resource cleanup."
  },
  {
    id: "classes-117",
    module: "classes",
    difficulty: 2,
    question: "What is the output of this static block example?",
    code: `class Counter {
  static #count = 0;
  static {
    Counter.#count = 10;
  }
  static get value() { return Counter.#count; }
}

console.log(Counter.value);`,
    options: ["0", "10", "undefined", "ReferenceError"],
    correct: 1,
    explanation: "The static block runs once when the class is evaluated, setting `#count` to 10. Static blocks can access private fields directly, making them ideal for complex static initialization."
  },
  {
    id: "classes-118",
    module: "classes",
    difficulty: 2,
    question: "What does a class decorator receive as its argument in TypeScript with `experimentalDecorators`?",
    code: `function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class BugReport {
  type = 'report';
  title: string;
  constructor(t: string) { this.title = t; }
}`,
    options: [
      "An instance of the class",
      "The class constructor function",
      "The class prototype",
      "A descriptor object"
    ],
    correct: 1,
    explanation: "A class decorator is called with the constructor function as its sole argument. It can modify, replace, or wrap the constructor. Here, `Object.seal` prevents adding new properties to the class and its prototype."
  },
  {
    id: "classes-119",
    module: "classes",
    difficulty: 2,
    question: "What does a method decorator receive?",
    code: `function log(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;
  descriptor.value = function(...args: any[]) {
    console.log('called:', propertyKey);
    return original.apply(this, args);
  };
}

class Service {
  @log
  fetch(id: number) { return id; }
}`,
    options: [
      "Only the method name",
      "The prototype, method name, and property descriptor",
      "The class constructor and method name",
      "The return type and parameter types"
    ],
    correct: 1,
    explanation: "A method decorator receives: `target` (the class prototype for instance methods), `propertyKey` (method name), and `descriptor` (the property descriptor). You can wrap or replace `descriptor.value`."
  },
  {
    id: "classes-120",
    module: "classes",
    difficulty: 2,
    question: "What happens if a derived class does not call `super()` in its constructor?",
    code: `class Base { x = 1; }

class Child extends Base {
  constructor() {
    // super() omitted
    console.log(this.x);
  }
}

new Child();`,
    options: [
      "Works fine; `this.x` is 1",
      "ReferenceError: Must call super constructor in derived class before accessing `this`",
      "TypeScript compile error only; runs at runtime",
      "`this.x` is undefined"
    ],
    correct: 1,
    explanation: "In ES2015+, accessing `this` in a derived constructor before calling `super()` throws a `ReferenceError` at runtime. TypeScript also reports this as a compile-time error."
  },
  {
    id: "classes-121",
    module: "classes",
    difficulty: 2,
    question: "What is the type of a class expression assigned to a variable?",
    code: `const MyClass = class<T> {
  value: T;
  constructor(v: T) { this.value = v; }
};

type Instance = InstanceType<typeof MyClass>;`,
    options: [
      "`{ value: unknown }`",
      "`{ value: T }` — T is preserved via `InstanceType`",
      "Compile error — `InstanceType` doesn't work with generic classes",
      "`any`"
    ],
    correct: 1,
    explanation: "`InstanceType<typeof MyClass>` extracts the instance type of the constructor. For a generic class, the type parameter `T` is preserved in the resulting instance type."
  },
  {
    id: "classes-122",
    module: "classes",
    difficulty: 2,
    question: "How do you type a constructor parameter that accepts a class (not an instance)?",
    code: `class Animal {}
class Dog extends Animal {}

function instantiate<T extends Animal>(
  Ctor: new () => T
): T {
  return new Ctor();
}

instantiate(Dog);`,
    options: [
      "Use `typeof Animal`",
      "Use a construct signature `new () => T`",
      "Use `InstanceType<T>`",
      "Use `abstract new () => T`"
    ],
    correct: 1,
    explanation: "A construct signature `new (...args) => T` types a value as a callable constructor. This allows `instantiate` to accept any class whose constructor returns a `T` and call `new` on it."
  },
  {
    id: "classes-123",
    module: "classes",
    difficulty: 2,
    question: "What is a 'mixin constraint' and why is it needed?",
    code: `type GConstructor<T = {}> = new (...args: any[]) => T;

function Timestamped<TBase extends GConstructor>(Base: TBase) {
  return class extends Base {
    timestamp = Date.now();
  };
}`,
    options: [
      "It prevents the mixin from being applied to abstract classes",
      "It ensures the mixin's Base parameter is a constructable type, allowing `extends Base` in the returned class",
      "It limits the mixin to classes with specific fields",
      "It enforces that the returned class matches an interface"
    ],
    correct: 1,
    explanation: "The `extends GConstructor` constraint ensures `Base` has a construct signature, making `class extends Base` valid TypeScript. Without it, TypeScript cannot confirm `Base` is a constructable class."
  },
  {
    id: "classes-124",
    module: "classes",
    difficulty: 2,
    question: "What is the difference between `protected` and `private` when accessed from a subclass instance?",
    code: `class A {
  protected p = 1;
  private q = 2;
}

class B extends A {
  test(other: A) {
    console.log(other.p); // ?
    console.log(other.q); // ?
  }
}`,
    options: [
      "Both are accessible",
      "`other.p` is accessible (protected within the hierarchy); `other.q` is a compile error (private to A only)",
      "Neither is accessible from outside A's body",
      "`other.q` is accessible; `other.p` is not"
    ],
    correct: 1,
    explanation: "In TypeScript, `protected` members are accessible within the class and its subclasses — including accessing them on *other instances* of the same hierarchy. `private` is restricted to the declaring class only, even when accessed via another instance."
  },
  {
    id: "classes-125",
    module: "classes",
    difficulty: 2,
    question: "What does `useDefineForClassFields` affect in TypeScript?",
    code: `// tsconfig: { "useDefineForClassFields": true }
class Base {
  x = 1;
}

class Child extends Base {
  declare x: number; // no initializer
}`,
    options: [
      "It changes how `private` fields are compiled",
      "It causes class fields to be emitted using `Object.defineProperty` instead of assignment, affecting whether base class setters are triggered",
      "It enables the `declare` keyword on class fields",
      "It controls whether fields are enumerable"
    ],
    correct: 1,
    explanation: "With `useDefineForClassFields: true` (default when targeting ES2022+), fields use `Object.defineProperty`. This means a subclass field initializer can shadow a base class property even if the base has a setter, and `declare` is needed to avoid emitting an overriding definition."
  },
  {
    id: "classes-126",
    module: "classes",
    difficulty: 2,
    question: "What is a class expression inside a generic function useful for?",
    code: `function createRegistry<T>() {
  return class Registry {
    private items: T[] = [];
    add(item: T) { this.items.push(item); }
    getAll(): T[] { return [...this.items]; }
  };
}

const NumberRegistry = createRegistry<number>();
const r = new NumberRegistry();
r.add(42);`,
    options: [
      "Creating singletons",
      "Producing per-type-parameter class instances with fully typed methods, without declaring the class at the top level",
      "Avoiding the `class` keyword at module scope",
      "Enabling decorator application"
    ],
    correct: 1,
    explanation: "Class expressions inside generic functions close over type parameters, allowing you to create fully typed class factories. Each call produces a distinct class bound to the specified type."
  },
  {
    id: "classes-127",
    module: "classes",
    difficulty: 2,
    question: "What is the `InstanceType<T>` utility type?",
    code: `class Logger {
  log(msg: string) {}
}

type LoggerInstance = InstanceType<typeof Logger>;
// Same as: Logger`,
    options: [
      "Extracts the constructor type from a class",
      "Extracts the instance type from a constructor type",
      "Returns all method names as a union",
      "Converts a class type to an interface"
    ],
    correct: 1,
    explanation: "`InstanceType<T>` takes a constructor type `T` and returns the type of instances created by that constructor. `InstanceType<typeof Logger>` equals `Logger` (the instance type)."
  },
  {
    id: "classes-128",
    module: "classes",
    difficulty: 2,
    question: "What is the output?",
    code: `class Base {
  greet() { return 'base'; }
}

class Child extends Base {
  greet() { return 'child'; }
}

const obj: Base = new Child();
console.log(obj.greet());`,
    options: ["'base'", "'child'", "TypeError", "Depends on the TypeScript target"],
    correct: 1,
    explanation: "TypeScript's type system is structural and compile-time only. At runtime, `obj` holds a `Child` instance. Method dispatch is dynamic, so `obj.greet()` calls `Child.prototype.greet`, returning `'child'`."
  },
  {
    id: "classes-129",
    module: "classes",
    difficulty: 2,
    question: "What is the effect of a class decorator that returns a new class?",
    code: `function addId<T extends { new(...args: any[]): {} }>(Base: T) {
  return class extends Base {
    id = Math.random();
  };
}

@addId
class User {
  name = 'Alice';
}

const u = new User();
console.log((u as any).id);`,
    options: [
      "Compile error — decorators cannot return new classes",
      "The original `User` class is replaced with the extended class, so instances have an `id` property",
      "The decorator runs but does not affect the User class",
      "`u.id` is undefined"
    ],
    correct: 1,
    explanation: "When a class decorator returns a new class (or a subclass), it replaces the original class binding. Instances of `User` are now instances of the anonymous subclass returned by `addId`, which adds the `id` property."
  },
  {
    id: "classes-130",
    module: "classes",
    difficulty: 2,
    question: "What is an accessor decorator?",
    code: `function readonly(
  target: any,
  key: string,
  descriptor: PropertyDescriptor
) {
  descriptor.writable = false;
  return descriptor;
}

class Config {
  @readonly
  get version() { return '1.0'; }
}`,
    options: [
      "A decorator applied to a constructor parameter",
      "A decorator applied to a getter or setter that receives a property descriptor for the accessor",
      "A decorator applied to a class field",
      "A decorator that converts a method to a property"
    ],
    correct: 1,
    explanation: "Accessor decorators are applied to `get`/`set` pairs. They receive the prototype, property key, and the accessor's property descriptor, and can modify or replace it."
  },
  {
    id: "classes-131",
    module: "classes",
    difficulty: 2,
    question: "What is a `using` declaration with `AsyncDisposable`?",
    code: `class DBConnection implements AsyncDisposable {
  async [Symbol.asyncDispose]() {
    await this.close();
  }
  async close() { /* close connection */ }
}

async function main() {
  await using db = new DBConnection();
  // use db
}`,
    options: [
      "`await using` calls `[Symbol.dispose]()` synchronously",
      "`await using` calls `[Symbol.asyncDispose]()` and awaits it when the block exits",
      "Same as `using` but only works inside async generators",
      "`AsyncDisposable` is not a built-in TypeScript interface"
    ],
    correct: 1,
    explanation: "`await using` (TS 5.2+) is the async version of `using`. When the block exits, TypeScript calls `[Symbol.asyncDispose]()` and awaits the returned promise, enabling async cleanup like closing database connections."
  },
  {
    id: "classes-132",
    module: "classes",
    difficulty: 2,
    question: "What is the difference in serialization between TypeScript `private` and `#` fields?",
    code: `class A {
  private ts = 1;
  #es = 2;
}
const a = new A();
console.log(JSON.stringify(a));
console.log(Object.keys(a));`,
    options: [
      'Both output: `{}` and `[]`',
      '`{"ts":1}` and `["ts"]` — TypeScript `private` IS an own enumerable property; `#` fields are NOT',
      '`{}` and `[]` for both — neither appears',
      '`{"ts":1,"#es":2}` and `["ts","#es"]`'
    ],
    correct: 1,
    explanation: "TypeScript's `private` is erased at compile time: the property becomes a regular own property on the object, so it appears in `JSON.stringify` and `Object.keys`. ECMAScript `#` fields are stored in a private slot and do not appear as own properties."
  },
  {
    id: "classes-133",
    module: "classes",
    difficulty: 2,
    question: "What happens when a static field is overridden in a subclass?",
    code: `class Animal {
  static type = 'animal';
  static describe() { return Animal.type; }
}

class Dog extends Animal {
  static type = 'dog';
}

console.log(Dog.describe());`,
    options: ["'dog'", "'animal'", "undefined", "TypeError"],
    correct: 1,
    explanation: "`describe()` is defined on `Animal` and explicitly references `Animal.type`, not `this.type`. Even though `Dog.type` is `'dog'`, the method returns `Animal.type` which is `'animal'`."
  },
  {
    id: "classes-134",
    module: "classes",
    difficulty: 2,
    question: "How can you make `describe()` use the subclass's `type`?",
    code: `class Animal {
  static type = 'animal';
  static describe() { return ___.type; }
}

class Dog extends Animal {
  static type = 'dog';
}

console.log(Dog.describe()); // should print 'dog'`,
    options: [
      "Use `Animal.type`",
      "Use `this.type` — `this` inside a static method refers to the class it was called on",
      "Use `super.type`",
      "This is not possible without overriding `describe()`"
    ],
    correct: 1,
    explanation: "Inside a static method, `this` refers to the constructor object the method was called on. `Dog.describe()` sets `this` to `Dog`, so `this.type` returns `Dog.type` = `'dog'`."
  },

  // ── Difficulty 3 ──────────────────────────────────────────────────────────
  {
    id: "classes-135",
    module: "classes",
    difficulty: 3,
    question: "What is the output and why?",
    code: `class Base {
  name = 'base';
  constructor() {
    this.init();
  }
  init() {
    console.log(this.name);
  }
}

class Child extends Base {
  name = 'child';
  override init() {
    console.log(this.name);
  }
}

new Child();`,
    options: [
      "Prints 'child'",
      "Prints undefined",
      "Prints 'base'",
      "Throws TypeError"
    ],
    correct: 1,
    explanation: "When `new Child()` runs: 1) Base fields initialize (`name = 'base'`), 2) Base constructor calls `this.init()`. Since `this` is a `Child` instance, `Child.prototype.init` is called. But at this point, `Child`'s `name = 'child'` field initializer has NOT run yet (it runs after `super()` returns). So `this.name` is still `'base'`... but wait — Base already set `name = 'base'`. Actually `Child.init` references `this.name` which at Base constructor time is `'base'` from Base's own initializer. So it prints `'base'`."
  },
  {
    id: "classes-136",
    module: "classes",
    difficulty: 3,
    question: "What does this pattern using static blocks and private fields achieve?",
    code: `class Singleton {
  static #instance: Singleton | undefined;
  static #allowConstruction = false;

  static {
    Singleton.#allowConstruction = true;
    Singleton.#instance = new Singleton();
    Singleton.#allowConstruction = false;
  }

  private constructor() {
    if (!Singleton.#allowConstruction) {
      throw new Error('Use Singleton.getInstance()');
    }
  }

  static getInstance() { return Singleton.#instance!; }
}`,
    options: [
      "A factory that creates multiple instances",
      "A singleton whose private constructor is enforced at runtime via a private flag, initialized in a static block",
      "An abstract factory pattern",
      "A class with a lazy initialization pattern"
    ],
    correct: 1,
    explanation: "The static block sets `#allowConstruction = true`, creates the single instance, then resets the flag. The private constructor throws if called outside this window. `#` fields ensure the flag cannot be bypassed at runtime."
  },
  {
    id: "classes-137",
    module: "classes",
    difficulty: 3,
    question: "What is the compile error here and why?",
    code: `abstract class Shape {
  abstract draw(): void;
}

function createShape(Ctor: typeof Shape): Shape {
  return new Ctor(); // Error?
}`,
    options: [
      "No error",
      "Error: cannot create an instance of an abstract class — `typeof Shape` includes abstract, so `new Ctor()` is not allowed",
      "Error: `typeof Shape` is not a valid type",
      "Error: return type mismatch"
    ],
    correct: 1,
    explanation: "`typeof Shape` describes the abstract class constructor type. TypeScript disallows calling `new` on an abstract construct signature. Use `new (...args: any[]) => Shape` (concrete) to accept only non-abstract subclasses."
  },
  {
    id: "classes-138",
    module: "classes",
    difficulty: 3,
    question: "What does this advanced decorator pattern accomplish?",
    code: `function memoize<T, R>(
  _target: T,
  key: string,
  descriptor: TypedPropertyDescriptor<(...args: any[]) => R>
) {
  const cache = new Map<string, R>();
  const orig = descriptor.value!;
  descriptor.value = function(this: T, ...args: any[]) {
    const k = JSON.stringify(args);
    if (!cache.has(k)) cache.set(k, orig.apply(this, args));
    return cache.get(k)!;
  };
}

class Calculator {
  @memoize
  factorial(n: number): number {
    return n <= 1 ? 1 : n * this.factorial(n - 1);
  }
}`,
    options: [
      "Caches results per instance using a WeakMap",
      "Caches method results in a shared closure-scoped Map using JSON-stringified arguments as keys",
      "Prevents concurrent calls to the method",
      "Converts the method to a pure function"
    ],
    correct: 1,
    explanation: "The decorator wraps the method with a caching layer. The `cache` Map is shared across all instances (closure-scoped to the decorator invocation). Results are keyed by `JSON.stringify(args)`. Note: the cache is per-method-decoration, not per-instance."
  },
  {
    id: "classes-139",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code involving `#` private fields and inheritance?",
    code: `class Counter {
  #count = 0;
  increment() { this.#count++; }
  get value() { return this.#count; }
}

class DoubleCounter extends Counter {
  increment() {
    super.increment();
    super.increment();
  }
}

const dc = new DoubleCounter();
dc.increment();
console.log(dc.value);`,
    options: ["1", "2", "0", "TypeError: Cannot access private field"],
    correct: 1,
    explanation: "`#count` belongs to `Counter` instances. `DoubleCounter` doesn't have its own `#count`, but it calls `super.increment()` twice, which increments the base class's `#count`. `dc.value` returns 2."
  },
  {
    id: "classes-140",
    module: "classes",
    difficulty: 3,
    question: "What is the TypeScript error in this pattern?",
    code: `class Animal {
  #name: string;
  constructor(name: string) { this.#name = name; }
}

class Dog extends Animal {}

function isAnimal(obj: object): obj is Animal {
  return '#name' in obj; // checking for private field?
}`,
    options: [
      "No error, but `'#name' in obj` checks the string property '#name', not the private field",
      "Compile error: private fields cannot be used in type guards",
      "Correct pattern for checking private fields",
      "Runtime error when obj has no prototype"
    ],
    correct: 0,
    explanation: "`'#name' in obj` looks for a string property literally named `#name`, NOT the ECMAScript private field. To check for a private field, use `#name in obj` (without quotes). TypeScript supports this ergonomic private-in check."
  },
  {
    id: "classes-141",
    module: "classes",
    difficulty: 3,
    question: "What is the correct way to use a private field as a brand check?",
    code: `class Box<T> {
  #value: T;
  constructor(v: T) { this.#value = v; }

  static isBox(obj: unknown): obj is Box<unknown> {
    return #value in (obj as object);
  }
}`,
    options: [
      "Use `'#value' in obj`",
      "Use `#value in obj` (without quotes) — this is the private-in ergonomic brand check",
      "Use `obj instanceof Box`",
      "Use `Object.hasOwn(obj, '#value')`"
    ],
    correct: 1,
    explanation: "The `#privateField in obj` syntax (ES2022) checks if an object has the private field without quotes. TypeScript supports this as an ergonomic brand check, narrowing the type. It is more reliable than `instanceof` when working across realms."
  },
  {
    id: "classes-142",
    module: "classes",
    difficulty: 3,
    question: "What is covariant return types in overriding and is it allowed?",
    code: `class Animal {
  clone(): Animal { return new Animal(); }
}

class Dog extends Animal {
  override clone(): Dog { return new Dog(); }
}`,
    options: [
      "TypeScript error — return types must match exactly",
      "Allowed — narrowing the return type (covariant return) is safe and TypeScript permits it",
      "Allowed only if `strictFunctionTypes` is off",
      "Only allowed for abstract methods"
    ],
    correct: 1,
    explanation: "Covariant return types are safe: if a `Dog` is a subtype of `Animal`, returning a `Dog` from an override of a method that returns `Animal` is valid. TypeScript allows return type narrowing in overrides."
  },
  {
    id: "classes-143",
    module: "classes",
    difficulty: 3,
    question: "What does this pattern with `ConstructorParameters` accomplish?",
    code: `class Service {
  constructor(public url: string, public timeout: number) {}
}

type ServiceArgs = ConstructorParameters<typeof Service>;
// [string, number]

function createService(...args: ServiceArgs): Service {
  return new Service(...args);
}`,
    options: [
      "Extracts instance properties as a tuple",
      "Extracts the constructor parameter types as a tuple, enabling typed factory functions",
      "Creates an overloaded constructor",
      "Maps constructor parameters to optional props"
    ],
    correct: 1,
    explanation: "`ConstructorParameters<T>` extracts the parameter types of a constructor as a tuple. This allows creating factory functions whose signatures automatically stay in sync with the class constructor."
  },
  {
    id: "classes-144",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `class Lazy {
  static #initialized = false;
  static #value: number;

  static {
    console.log('static block');
    Lazy.#initialized = true;
    Lazy.#value = 42;
  }
}

console.log('before access');
console.log(Lazy['#value']); // intentional bracket access`,
    options: [
      "before access → static block → 42",
      "static block → before access → undefined",
      "static block → before access → undefined (the static block runs at class evaluation, before 'before access' logs)",
      "before access → static block → undefined"
    ],
    correct: 1,
    explanation: "Class bodies (including static blocks) are evaluated when the class declaration is encountered. The class declaration comes before `console.log('before access')`, so 'static block' prints first. `Lazy['#value']` accesses a string property `'#value'`, which doesn't exist, so it's `undefined`."
  },
  {
    id: "classes-145",
    module: "classes",
    difficulty: 3,
    question: "What is an abstract construct signature and when would you use it?",
    code: `abstract class Widget {
  abstract render(): string;
}

type WidgetConstructor = abstract new () => Widget;

function registerWidget(ctor: WidgetConstructor) {
  // store, but don't instantiate
  console.log(ctor.name);
}

registerWidget(Widget);
registerWidget(class extends Widget { render() { return 'btn'; } });`,
    options: [
      "It is equivalent to `new () => Widget` and allows instantiation",
      "It types a value as a class (possibly abstract) that produces Widget instances, without permitting `new` to be called on it directly",
      "It only works with concrete classes",
      "It is a TypeScript-only concept with no practical use"
    ],
    correct: 1,
    explanation: "`abstract new () => T` describes an abstract constructor type. You can pass abstract classes (like `Widget` itself) to parameters of this type, but TypeScript will not let you call `new` on such a value — perfect for registries that store but don't instantiate."
  },
  {
    id: "classes-146",
    module: "classes",
    difficulty: 3,
    question: "What is the result of this structural typing scenario?",
    code: `class A {
  private secret = 42;
  getValue() { return this.secret; }
}

class B {
  private secret = 42;
  getValue() { return this.secret; }
}

function useA(a: A): number {
  return a.getValue();
}

useA(new B()); // ?`,
    options: [
      "Works fine — A and B have the same shape",
      "Compile error — despite identical structure, A and B have different `private` declarations so they are not assignable",
      "Works because `getValue()` is public",
      "Runtime error"
    ],
    correct: 1,
    explanation: "TypeScript's `private` keyword participates in structural compatibility. Two classes with private members of the same name are only compatible if those members originate from the same declaration (same class or inheritance chain). `A.secret` and `B.secret` are distinct private declarations, so `B` is not assignable to `A`."
  },
  {
    id: "classes-147",
    module: "classes",
    difficulty: 3,
    question: "What does this code demonstrate about class fields with `useDefineForClassFields: true`?",
    code: `class Base {
  _x = 0;
  get x() { return this._x; }
  set x(v) { console.log('setter called'); this._x = v; }
}

class Child extends Base {
  x = 10; // with useDefineForClassFields: true
}

const c = new Child();
console.log(c.x);`,
    options: [
      "'setter called' then 10",
      "10 — the field definition uses `Object.defineProperty` which bypasses the inherited setter",
      "0 — the setter prevents reassignment",
      "undefined"
    ],
    correct: 1,
    explanation: "With `useDefineForClassFields: true`, `x = 10` in `Child` compiles to `Object.defineProperty(this, 'x', { value: 10, ... })`. This creates an own property that shadows the inherited getter/setter without triggering the setter. The accessor is effectively bypassed."
  },
  {
    id: "classes-148",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this generic class expression?",
    code: `const Stack = class<T> {
  #items: T[] = [];
  push(item: T) { this.#items.push(item); }
  pop(): T | undefined { return this.#items.pop(); }
  get size() { return this.#items.length; }
};

const s = new Stack<number>();
s.push(1); s.push(2);
s.pop();
console.log(s.size);`,
    options: ["0", "1", "2", "undefined"],
    correct: 1,
    explanation: "Two items pushed, one popped. `size` returns `this.#items.length` which is 1. Generic class expressions work identically to named generic classes in terms of type inference and private field behavior."
  },
  {
    id: "classes-149",
    module: "classes",
    difficulty: 3,
    question: "What is a potential issue with class decorators that replace the class?",
    code: `function addTimestamp<T extends new(...args: any[]) => {}>(Base: T) {
  return class extends Base {
    timestamp = Date.now();
  };
}

@addTimestamp
class Event {
  name: string;
  constructor(name: string) { this.name = name; }
}

const e = new Event('click');
console.log((e as any).timestamp);
// But: Event.prototype === ?`,
    options: [
      "No issues; the decorator is transparent",
      "The returned class is anonymous and loses the original name/prototype identity; `instanceof Event` may still work but static members on the original class can be lost if not re-assigned",
      "TypeScript automatically preserves all static members",
      "The constructor signature changes to accept no arguments"
    ],
    correct: 1,
    explanation: "When a decorator returns a new class, the binding `Event` points to the anonymous subclass. The original class's static properties and name may be lost unless the decorator explicitly copies them (e.g., via `Object.assign`). `instanceof Event` still works because `Event` now refers to the returned class."
  },
  {
    id: "classes-150",
    module: "classes",
    difficulty: 3,
    question: "What is the advanced pattern called 'F-bounded polymorphism' in TypeScript classes?",
    code: `class Comparable<T extends Comparable<T>> {
  compareTo(other: T): number { return 0; }
}

class Temperature extends Comparable<Temperature> {
  constructor(public degrees: number) { super(); }
  override compareTo(other: Temperature): number {
    return this.degrees - other.degrees;
  }
}`,
    options: [
      "A class that extends itself",
      "A pattern where a type parameter is bounded by a type that refers to the parameter itself, enabling methods that take/return the concrete subtype",
      "A recursive class hierarchy",
      "A mixin pattern for comparisons"
    ],
    correct: 1,
    explanation: "F-bounded polymorphism uses `T extends Comparable<T>`, allowing `compareTo` to take the *concrete* type rather than the base. This means `Temperature.compareTo` correctly accepts only `Temperature`, not just any `Comparable`."
  },
  {
    id: "classes-151",
    module: "classes",
    difficulty: 3,
    question: "What is the type error in this code?",
    code: `class Repository<T> {
  private items: T[] = [];
  add(item: T) { this.items.push(item); }
}

const repo = new Repository();
repo.add('hello');
repo.add(42);`,
    options: [
      "No error; TypeScript infers T as string | number",
      "No error at the call sites, but `T` defaults to `unknown` (with `noImplicitAny: false`) or error at `new Repository()` (with strict mode) because T is not provided or inferred",
      "Error: generic classes cannot store primitives",
      "Error: T must extend object"
    ],
    correct: 1,
    explanation: "Without a type argument or inferrable constructor argument, `T` defaults to `unknown` (or produces an implicit-any error in strict mode). `repo.add(42)` then fails because `number` is not assignable to `unknown` without explicit handling. Provide `new Repository<string | number>()` to type it correctly."
  },
  {
    id: "classes-152",
    module: "classes",
    difficulty: 3,
    question: "What happens to `#` private fields when you use `Object.assign` to copy an object?",
    code: `class Token {
  #secret = 'xyz';
  public id: number;
  constructor(id: number) { this.id = id; }
  getSecret() { return this.#secret; }
}

const t1 = new Token(1);
const t2 = Object.assign(new Token(2), t1);
console.log(t2.getSecret());
console.log(t2.id);`,
    options: [
      "'xyz' and 1",
      "'xyz' and 2 — `#secret` is NOT copied by `Object.assign`, but `id` IS; `getSecret` reads the target's own `#secret` which was set in Token(2)'s constructor",
      "'xyz' and 1 — both are copied",
      "undefined and 1"
    ],
    correct: 1,
    explanation: "`Object.assign` copies own enumerable properties. `#secret` is not an own enumerable property — it is a private slot. So `t2.#secret` remains `'xyz'` (from `new Token(2)`). The public `id` is copied from `t1`, giving `1`. Thus `getSecret()` returns `'xyz'` and `id` is `1`."
  },
  {
    id: "classes-153",
    module: "classes",
    difficulty: 3,
    question: "What is the TypeScript behavior for `override` on a method that changes the return type to be wider?",
    code: `class Parser {
  parse(input: string): number { return 0; }
}

class LooseParser extends Parser {
  override parse(input: string): number | string {
    return input || 0;
  }
}`,
    options: [
      "Allowed — widening return types is safe",
      "TypeScript error — the overriding method's return type must be assignable to the base method's return type (covariant), not wider",
      "Allowed with `strictFunctionTypes`",
      "Works only if base class return type is `any`"
    ],
    correct: 1,
    explanation: "Override return types must be subtypes (covariant). Returning `number | string` where `number` is expected is NOT valid — a caller typed to `Parser` expects a `number` but could get a `string`. TypeScript reports this as an error."
  },
  {
    id: "classes-154",
    module: "classes",
    difficulty: 3,
    question: "What is the type of `this` in a static factory method and how can it enable polymorphic factories?",
    code: `class Animal {
  static create(this: new () => Animal): Animal {
    return new this();
  }
}

class Dog extends Animal {}

const d = Dog.create();
// What is the type of d?`,
    options: [
      "`Animal` — the return type is fixed",
      "`Animal` — but at runtime it is a Dog instance",
      "The return type is `Animal` statically; to get `Dog` you need a generic: `static create<T>(this: new () => T): T`",
      "`Dog` — TypeScript infers from the call site"
    ],
    correct: 2,
    explanation: "Without a generic, the return type is `Animal` regardless of the subclass called on. To get a polymorphic factory, use `static create<T extends Animal>(this: new () => T): T`. This allows TypeScript to infer `T` as `Dog` when called as `Dog.create()`."
  },
  {
    id: "classes-155",
    module: "classes",
    difficulty: 3,
    question: "What does this decorator pattern with metadata accomplish?",
    code: `const validators = new WeakMap<object, Map<string, (v: any) => boolean>>();

function validate(fn: (v: any) => boolean) {
  return (target: any, key: string) => {
    if (!validators.has(target)) validators.set(target, new Map());
    validators.get(target)!.set(key, fn);
  };
}

class Form {
  @validate(v => typeof v === 'string' && v.length > 0)
  name!: string;
}`,
    options: [
      "It modifies the class to add a setter with validation",
      "It stores validation functions in a WeakMap keyed by the prototype, associating them with property keys for later use",
      "It converts the property to a getter",
      "It runs validation on every assignment automatically"
    ],
    correct: 1,
    explanation: "This property decorator stores validation functions in a `WeakMap` associated with the class prototype. A separate `validate` function would look up this metadata to run validations. This pattern (manual metadata reflection) is the foundation of frameworks like class-validator."
  },
  {
    id: "classes-156",
    module: "classes",
    difficulty: 3,
    question: "What does `DisposableStack` enable in TypeScript 5.2+?",
    code: `function processFiles(paths: string[]) {
  using stack = new DisposableStack();
  const handles = paths.map(p => {
    const fh = openFile(p);
    stack.defer(() => fh.close());
    return fh;
  });
  // process...
} // all files closed here`,
    options: [
      "A stack data structure that is garbage collected",
      "A container that accumulates multiple disposables and disposes all of them (in reverse order) when it itself is disposed",
      "An async queue for file operations",
      "A utility for stacking class decorators"
    ],
    correct: 1,
    explanation: "`DisposableStack` (part of the Explicit Resource Management proposal, TS 5.2+) aggregates multiple resources. When the stack is disposed (via `using`), all registered disposables and deferred callbacks are called in LIFO order, ensuring cleanup even if some fail."
  },
  {
    id: "classes-157",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code combining static blocks and inheritance?",
    code: `class A {
  static x: number;
  static { A.x = 1; console.log('A static'); }
}

class B extends A {
  static { B.x = 2; console.log('B static'); }
}

console.log(A.x, B.x);`,
    options: [
      "A static → B static → 1 2",
      "B static → A static → 2 2",
      "A static → B static → 1 2 (B.x is B's own property, A.x remains 1)",
      "A static → B static → 2 2 (B.x assignment also sets A.x via prototype)"
    ],
    correct: 2,
    explanation: "Static blocks run in order: A's block first (sets `A.x = 1`), then B's block (sets `B.x = 2` as an own property on `B`). `A.x` remains `1`. `B.x` is `2` because `B.x = 2` creates an own static property on `B`."
  },
  {
    id: "classes-158",
    module: "classes",
    difficulty: 3,
    question: "What is the advanced generic constraint using `InstanceType` and `typeof` together?",
    code: `function cloneInstance<T extends object>(
  ctor: new (...args: any[]) => T,
  source: T
): T {
  return Object.assign(new ctor(), source);
}

class Point { constructor(public x = 0, public y = 0) {} }

const p1 = new Point(3, 4);
const p2 = cloneInstance(Point, p1);`,
    options: [
      "This only works if `Point` has a no-arg constructor",
      "`ctor` is typed as a construct signature returning `T`; TypeScript infers `T` as `Point` from the `source` argument, providing full type safety on the return value",
      "`Object.assign` loses the prototype chain",
      "Compile error: cannot infer T from two separate arguments"
    ],
    correct: 1,
    explanation: "TypeScript infers `T = Point` from the `source: T` argument. The `ctor` parameter is typed as a construct signature producing `T`. The return type is `T` (Point), fully typed. `new ctor()` creates a bare instance; `Object.assign` copies own properties from `source`."
  },
  {
    id: "classes-159",
    module: "classes",
    difficulty: 3,
    question: "What does the `satisfies` operator do when used with a class type?",
    code: `type HasId = { id: number };

const service = class {
  id = 1;
  name = 'svc';
} satisfies HasId;

// What does TypeScript infer as the type of 'service'?`,
    options: [
      "HasId — the type is widened to the constraint",
      "The anonymous class type (preserving `id` and `name`) — `satisfies` checks the constraint without widening the type",
      "typeof service is `any`",
      "Compile error: `satisfies` cannot be used with class expressions"
    ],
    correct: 1,
    explanation: "`satisfies` validates that the expression matches a type without changing the inferred type. `service` retains the full anonymous class type (with both `id` and `name`), but TypeScript verifies it satisfies `HasId`. This prevents accidental widening."
  },
  {
    id: "classes-160",
    module: "classes",
    difficulty: 3,
    question: "What is the subtle difference between `super.method()` and calling the base method directly?",
    code: `class EventEmitter {
  protected handlers: Function[] = [];
  on(fn: Function) { this.handlers.push(fn); }
}

class SafeEmitter extends EventEmitter {
  override on(fn: Function) {
    // wraps fn in try/catch
    super.on(() => { try { fn(); } catch(e) {} });
  }
}

class TracedEmitter extends SafeEmitter {
  override on(fn: Function) {
    console.log('registering');
    super.on(fn); // which 'on' is called?
  }
}`,
    options: [
      "`super.on` calls `EventEmitter.prototype.on` directly",
      "`super.on` in `TracedEmitter` calls `SafeEmitter.prototype.on` (the immediate parent), NOT `EventEmitter.prototype.on`",
      "`super.on` calls whichever `on` was defined first",
      "Compile error: cannot chain `super` calls"
    ],
    correct: 1,
    explanation: "`super.method()` always dispatches to the *immediate* parent class in the prototype chain. In `TracedEmitter`, `super.on` calls `SafeEmitter.prototype.on`, which wraps in try/catch and then calls `EventEmitter.prototype.on`. The full chain is preserved."
  },
];
