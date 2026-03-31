import { Question } from "@/types";

export const classesQuestions: Question[] = [
  {
    id: "classes-001",
    module: "classes",
    difficulty: 1,
    question: "What keyword is used to define a class in TypeScript?",
    code: `___ Animal {
  name: string;
}`,
    options: ["class", "type", "interface", "struct"],
    correct: 0,
    explanation: "The `class` keyword declares a class in TypeScript, just as in JavaScript ES6+."
  },
  {
    id: "classes-002",
    module: "classes",
    difficulty: 1,
    question: "What is the special method called when a new instance of a class is created?",
    code: `class Dog {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}`,
    options: ["constructor", "init", "create", "new"],
    correct: 0,
    explanation: "The `constructor` method is a special method that runs automatically when a new instance is created with `new`."
  },
  {
    id: "classes-003",
    module: "classes",
    difficulty: 1,
    question: "What is the output of this code?",
    code: `class Greeter {
  message: string;
  constructor(msg: string) {
    this.message = msg;
  }
  greet() {
    return "Hello, " + this.message;
  }
}
const g = new Greeter("world");
console.log(g.greet());`,
    options: ["Hello, world", "Hello, msg", "undefined", "Compiler error"],
    correct: 0,
    explanation: "The constructor sets `this.message = msg`, so `greet()` returns `'Hello, world'`."
  },
  {
    id: "classes-004",
    module: "classes",
    difficulty: 1,
    question: "Which access modifier makes a class member accessible only within the class itself?",
    options: ["private", "protected", "readonly", "internal"],
    correct: 0,
    explanation: "`private` restricts access to within the declaring class only. `protected` also allows subclasses."
  },
  {
    id: "classes-005",
    module: "classes",
    difficulty: 1,
    question: "What does the `public` access modifier do in TypeScript?",
    code: `class Car {
  public make: string;
  constructor(make: string) {
    this.make = make;
  }
}
const c = new Car("Toyota");
console.log(c.make);`,
    options: [
      "Makes the member accessible from anywhere — this prints 'Toyota'",
      "Makes the member read-only",
      "Makes the member only accessible within the class",
      "Causes a compiler error because `public` is invalid"
    ],
    correct: 0,
    explanation: "`public` is the default visibility in TypeScript. Members are accessible from anywhere. `c.make` prints `'Toyota'`."
  },
  {
    id: "classes-006",
    module: "classes",
    difficulty: 1,
    question: "What is the default access modifier for class members in TypeScript if none is specified?",
    code: `class Point {
  x: number;
  y: number;
}`,
    options: ["public", "private", "protected", "internal"],
    correct: 0,
    explanation: "When no access modifier is written, TypeScript treats the member as `public` by default."
  },
  {
    id: "classes-007",
    module: "classes",
    difficulty: 1,
    question: "What does `readonly` prevent on a class property?",
    code: `class Circle {
  readonly radius: number;
  constructor(r: number) {
    this.radius = r;
  }
}
const c = new Circle(5);
c.radius = 10; // ?`,
    options: [
      "Reassignment after construction — this line is a compiler error",
      "Reading the value outside the class",
      "Using the property in the constructor",
      "Nothing — `readonly` has no effect on class properties"
    ],
    correct: 0,
    explanation: "`readonly` properties can only be assigned in their declaration or in the constructor. Any later assignment is a compiler error."
  },
  {
    id: "classes-008",
    module: "classes",
    difficulty: 1,
    question: "What keyword is used to create a subclass in TypeScript?",
    code: `class Animal { }
class Dog ___ Animal { }`,
    options: ["extends", "implements", "inherits", "super"],
    correct: 0,
    explanation: "The `extends` keyword creates a subclass that inherits from a parent class."
  },
  {
    id: "classes-009",
    module: "classes",
    difficulty: 1,
    question: "What does `super()` do inside a subclass constructor?",
    code: `class Animal {
  constructor(public name: string) {}
}
class Dog extends Animal {
  constructor(name: string) {
    super(name);
  }
}`,
    options: [
      "Calls the parent class constructor",
      "Calls the parent class's static methods",
      "Returns the parent class instance",
      "Defines a new parent class"
    ],
    correct: 0,
    explanation: "`super()` inside a constructor calls the parent class's constructor, which is required before accessing `this` in a derived class."
  },
  {
    id: "classes-010",
    module: "classes",
    difficulty: 1,
    question: "What will this code print?",
    code: `class Animal {
  move() {
    console.log("Moving");
  }
}
class Dog extends Animal {
  bark() {
    console.log("Woof");
  }
}
const d = new Dog();
d.move();`,
    options: ["Moving", "Woof", "undefined", "Compiler error"],
    correct: 0,
    explanation: "`Dog` inherits the `move()` method from `Animal`, so `d.move()` prints `'Moving'`."
  },
  {
    id: "classes-011",
    module: "classes",
    difficulty: 1,
    question: "What does the `static` keyword do for a class member?",
    code: `class MathHelper {
  static PI = 3.14159;
}
console.log(MathHelper.PI);`,
    options: [
      "Makes the member belong to the class itself, not instances",
      "Makes the member read-only",
      "Makes the member private",
      "Prevents the member from being inherited"
    ],
    correct: 0,
    explanation: "`static` members belong to the class constructor, not instances. You access them via the class name: `MathHelper.PI`."
  },
  {
    id: "classes-012",
    module: "classes",
    difficulty: 1,
    question: "Which keyword is used to implement an interface on a class?",
    code: `interface Printable {
  print(): void;
}
class Document ___ Printable {
  print() { console.log("printing"); }
}`,
    options: ["implements", "extends", "uses", "with"],
    correct: 0,
    explanation: "The `implements` keyword declares that a class satisfies an interface's contract."
  },
  {
    id: "classes-013",
    module: "classes",
    difficulty: 1,
    question: "What is a parameter property in TypeScript?",
    code: `class Person {
  constructor(public name: string, private age: number) {}
}`,
    options: [
      "A shorthand that declares and initializes a class property directly in the constructor parameter list",
      "A property that can only be set via parameters",
      "A read-only property defined by constructor arguments",
      "A static property initialized from constructor arguments"
    ],
    correct: 0,
    explanation: "Parameter properties use access modifiers in the constructor signature to simultaneously declare and initialize class properties, eliminating boilerplate."
  },
  {
    id: "classes-014",
    module: "classes",
    difficulty: 1,
    question: "What does `get` define in a TypeScript class?",
    code: `class Temperature {
  private _celsius: number = 0;
  get fahrenheit(): number {
    return this._celsius * 9/5 + 32;
  }
}`,
    options: [
      "A getter accessor — a method called like a property",
      "A static method",
      "A read-only property alias",
      "A constructor shorthand"
    ],
    correct: 0,
    explanation: "A `get` accessor defines a getter — a function that is invoked when the property is read, but called without parentheses."
  },
  {
    id: "classes-015",
    module: "classes",
    difficulty: 1,
    question: "What will this code output?",
    code: `class Counter {
  static count = 0;
  constructor() {
    Counter.count++;
  }
}
new Counter();
new Counter();
console.log(Counter.count);`,
    options: ["2", "0", "1", "Compiler error"],
    correct: 0,
    explanation: "`Counter.count` is shared across all instances. After two `new Counter()` calls, it equals `2`."
  },
  {
    id: "classes-016",
    module: "classes",
    difficulty: 1,
    question: "Can a TypeScript class have multiple constructors with different signatures?",
    code: `class Box {
  constructor(width: number) {}
  constructor(width: number, height: number) {}
}`,
    options: [
      "No — TypeScript does not support multiple constructor declarations without a single implementation signature",
      "Yes — TypeScript supports constructor overloading with multiple declarations",
      "Yes — only if the constructors have different parameter counts",
      "No — classes cannot have more than one constructor at all"
    ],
    correct: 0,
    explanation: "TypeScript does not allow two constructor implementations. You can have overload signatures but must provide a single implementation that handles all cases."
  },
  {
    id: "classes-017",
    module: "classes",
    difficulty: 1,
    question: "What happens if a derived class constructor does not call `super()` before accessing `this`?",
    code: `class Base {
  constructor(public id: number) {}
}
class Derived extends Base {
  constructor() {
    this.id = 1; // before super()
    super(1);
  }
}`,
    options: [
      "Compiler error: 'super' must be called before accessing 'this'",
      "Runtime error only",
      "Works fine — order doesn't matter",
      "The `this.id` assignment is silently ignored"
    ],
    correct: 0,
    explanation: "TypeScript enforces that `super()` is called before any reference to `this` in a derived constructor. This is a compile-time error."
  },
  {
    id: "classes-018",
    module: "classes",
    difficulty: 1,
    question: "What is the output of this code?",
    code: `class Shape {
  area(): number {
    return 0;
  }
}
class Square extends Shape {
  constructor(private side: number) {
    super();
  }
  area(): number {
    return this.side * this.side;
  }
}
const s = new Square(4);
console.log(s.area());`,
    options: ["16", "0", "4", "Compiler error"],
    correct: 0,
    explanation: "`Square` overrides `area()` and returns `side * side`. For side = 4, the result is 16."
  },
  {
    id: "classes-019",
    module: "classes",
    difficulty: 1,
    question: "What is a class expression in TypeScript?",
    code: `const Greeter = class {
  greet() { return "Hello"; }
};`,
    options: [
      "A class defined as part of an expression and assigned to a variable",
      "A class that can only be used once",
      "An anonymous function that acts like a class",
      "A class defined inside another class"
    ],
    correct: 0,
    explanation: "A class expression defines a class inline as part of an expression. It can be anonymous or named, and is assigned to a variable."
  },
  {
    id: "classes-020",
    module: "classes",
    difficulty: 1,
    question: "What will TypeScript report for this code?",
    code: `class Vehicle {
  private speed: number = 0;
}
class Car extends Vehicle {
  accelerate() {
    this.speed += 10; // accessing parent private
  }
}`,
    options: [
      "Compiler error: property 'speed' is private and only accessible within class 'Vehicle'",
      "No error — subclasses can access private members",
      "Runtime error when accelerate() is called",
      "No error — speed becomes protected automatically"
    ],
    correct: 0,
    explanation: "`private` members are only accessible within the declaring class. Subclasses cannot access them — use `protected` instead."
  },
  {
    id: "classes-021",
    module: "classes",
    difficulty: 1,
    question: "What is the purpose of `abstract` class in TypeScript?",
    options: [
      "To define a class that cannot be instantiated directly and may contain abstract methods",
      "To define a class with all private members",
      "To define a class that cannot be extended",
      "To define a class with no constructor"
    ],
    correct: 0,
    explanation: "Abstract classes serve as base classes. They cannot be instantiated directly with `new` and can declare abstract methods that subclasses must implement."
  },
  {
    id: "classes-022",
    module: "classes",
    difficulty: 1,
    question: "What is the output of this code?",
    code: `class Animal {
  constructor(public name: string) {}
  toString() {
    return \`Animal: \${this.name}\`;
  }
}
const a = new Animal("Cat");
console.log(a.name);`,
    options: ["Cat", "Animal: Cat", "undefined", "Compiler error"],
    correct: 0,
    explanation: "The parameter property `public name: string` declares and initializes `this.name`. Accessing `a.name` returns `'Cat'`."
  },
  {
    id: "classes-023",
    module: "classes",
    difficulty: 1,
    question: "Can a class implement multiple interfaces in TypeScript?",
    code: `interface Flyable { fly(): void; }
interface Swimmable { swim(): void; }
class Duck implements Flyable, Swimmable {
  fly() { console.log("flying"); }
  swim() { console.log("swimming"); }
}`,
    options: [
      "Yes — a class can implement multiple interfaces separated by commas",
      "No — a class can only implement one interface",
      "Yes — but only if the interfaces share no method names",
      "No — use extends for multiple interfaces"
    ],
    correct: 0,
    explanation: "TypeScript allows a class to implement multiple interfaces using a comma-separated list: `implements A, B, C`."
  },
  {
    id: "classes-024",
    module: "classes",
    difficulty: 1,
    question: "What does `set` define in a TypeScript class?",
    code: `class Temperature {
  private _val: number = 0;
  set value(v: number) {
    if (v < 0) throw new Error("negative");
    this._val = v;
  }
}`,
    options: [
      "A setter accessor — a method invoked when a property is assigned",
      "A static initializer",
      "A read-only property",
      "A constructor parameter"
    ],
    correct: 0,
    explanation: "A `set` accessor defines a setter — a function that runs when you assign to the property: `obj.value = 5`. It can include validation logic."
  },
  {
    id: "classes-025",
    module: "classes",
    difficulty: 1,
    question: "What will this code output?",
    code: `class Foo {
  x = 10;
  getX = () => this.x;
}
const foo = new Foo();
const { getX } = foo;
console.log(getX());`,
    options: ["10", "undefined", "Compiler error", "null"],
    correct: 0,
    explanation: "Arrow function class fields capture `this` at instance creation time, so `getX` retains the correct `this` even when destructured. It prints `10`."
  },
  {
    id: "classes-026",
    module: "classes",
    difficulty: 1,
    question: "What is the result of calling `new` on an abstract class?",
    code: `abstract class Shape {
  abstract area(): number;
}
const s = new Shape();`,
    options: [
      "Compiler error: cannot create an instance of an abstract class",
      "Runtime error when area() is called",
      "An instance with no area() method",
      "Works fine — abstract is just a hint"
    ],
    correct: 0,
    explanation: "TypeScript prevents direct instantiation of abstract classes at compile time. You must extend the class and implement all abstract members."
  },
  {
    id: "classes-027",
    module: "classes",
    difficulty: 1,
    question: "What happens when a method is defined in both a parent class and a child class with the same name?",
    code: `class Animal {
  speak() { return "..."; }
}
class Dog extends Animal {
  speak() { return "Woof"; }
}
const d = new Dog();
console.log(d.speak());`,
    options: ["Woof", "...", "Compiler error", "Both methods run"],
    correct: 0,
    explanation: "The child class method overrides the parent's. `d.speak()` resolves to `Dog.prototype.speak`, which returns `'Woof'`."
  },
  {
    id: "classes-028",
    module: "classes",
    difficulty: 2,
    question: "What is the difference between `private` and `#` (ECMAScript private fields) in TypeScript?",
    code: `class A {
  private x = 1;
  #y = 2;
}`,
    options: [
      "`private` is erased at runtime (JS has no enforcement); `#` is a true hard-private ECMAScript field enforced at runtime",
      "They are exactly the same — `#` is just shorthand for `private`",
      "`private` is enforced at runtime; `#` is only a TypeScript compile-time check",
      "`#` fields cannot be accessed in methods; `private` fields can"
    ],
    correct: 0,
    explanation: "TypeScript's `private` is purely a compile-time check — it disappears in JS output. ECMAScript `#` fields are truly private at runtime and cannot be accessed even via casting."
  },
  {
    id: "classes-029",
    module: "classes",
    difficulty: 2,
    question: "What does `protected` allow that `private` does not?",
    code: `class Base {
  protected id = 42;
}
class Child extends Base {
  showId() {
    console.log(this.id); // is this allowed?
  }
}`,
    options: [
      "Access from within subclasses — this code compiles fine",
      "Access from anywhere outside the class hierarchy",
      "Access from sibling classes",
      "Nothing — `protected` and `private` behave identically"
    ],
    correct: 0,
    explanation: "`protected` members are accessible within the class and all subclasses. `private` is restricted to the declaring class only."
  },
  {
    id: "classes-030",
    module: "classes",
    difficulty: 2,
    question: "What will this code output?",
    code: `class Base {
  greet() { return "Hello from Base"; }
}
class Child extends Base {
  greet() {
    return super.greet() + " and Child";
  }
}
console.log(new Child().greet());`,
    options: [
      "Hello from Base and Child",
      "Hello from Base",
      "and Child",
      "Compiler error"
    ],
    correct: 0,
    explanation: "`super.greet()` calls the parent's `greet()` method. The child concatenates the result, producing `'Hello from Base and Child'`."
  },
  {
    id: "classes-031",
    module: "classes",
    difficulty: 2,
    question: "What does the `override` keyword enforce in TypeScript?",
    code: `class Base {
  greet() { return "hi"; }
}
class Child extends Base {
  override greet() { return "hello"; }
  override typo() { return "oops"; } // ?
}`,
    options: [
      "The second `override` causes a compiler error because `typo()` does not exist in the base class",
      "Both overrides are valid — `override` is just documentation",
      "`override` prevents the method from being further overridden",
      "`override` makes the method private in the parent"
    ],
    correct: 0,
    explanation: "The `override` keyword requires that the method actually exists in a base class. Overriding a non-existent method is a compile-time error."
  },
  {
    id: "classes-032",
    module: "classes",
    difficulty: 2,
    question: "What is the type of `this` in a generic class method?",
    code: `class Container<T> {
  constructor(private value: T) {}
  getValue(): T {
    return this.value;
  }
}
const c = new Container<number>(42);
const v = c.getValue();`,
    options: [
      "`v` is inferred as `number`",
      "`v` is inferred as `unknown`",
      "`v` is inferred as `T`",
      "Compiler error — generic classes cannot have methods"
    ],
    correct: 0,
    explanation: "When `Container` is instantiated as `Container<number>`, the type parameter `T` is bound to `number`, so `getValue()` returns `number`."
  },
  {
    id: "classes-033",
    module: "classes",
    difficulty: 2,
    question: "What will TypeScript report for this code?",
    code: `class Foo {
  readonly name: string;
  rename(newName: string) {
    this.name = newName; // outside constructor
  }
}`,
    options: [
      "Compiler error: cannot assign to 'name' because it is a read-only property",
      "No error — readonly only applies to instances, not methods",
      "Runtime error when rename() is called",
      "No error — the assignment is silently ignored"
    ],
    correct: 0,
    explanation: "`readonly` properties can only be assigned in their declaration or in the constructor. Assigning in any other method is a compile-time error."
  },
  {
    id: "classes-034",
    module: "classes",
    difficulty: 2,
    question: "Which of the following correctly declares a static method?",
    code: `class Logger {
  static log(msg: string): void {
    console.log(msg);
  }
}`,
    options: [
      "This is correct — static methods are called on the class: `Logger.log('hi')`",
      "Incorrect — static methods must return a value",
      "Incorrect — static methods cannot have parameters",
      "Incorrect — you must use `Logger.prototype.log` to call it"
    ],
    correct: 0,
    explanation: "Static methods belong to the class itself. They are called on the class: `Logger.log('hi')`, not on instances."
  },
  {
    id: "classes-035",
    module: "classes",
    difficulty: 2,
    question: "What does an abstract method require from a subclass?",
    code: `abstract class Animal {
  abstract makeSound(): string;
}
class Dog extends Animal {
  // must implement makeSound()?
}`,
    options: [
      "Yes — the subclass must implement makeSound() or also be abstract, otherwise it's a compiler error",
      "No — abstract methods have a default empty implementation",
      "Yes — but only if the subclass is also marked abstract",
      "No — subclasses can optionally implement abstract methods"
    ],
    correct: 0,
    explanation: "A concrete (non-abstract) subclass must implement all abstract methods from its abstract parent. Failing to do so is a compile-time error."
  },
  {
    id: "classes-036",
    module: "classes",
    difficulty: 2,
    question: "What is the output of this code?",
    code: `class Animal {
  constructor(public name: string) {}
}
class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }
}
const d = new Dog("Rex", "Husky");
console.log(d.name, d.breed);`,
    options: ["Rex Husky", "undefined undefined", "Rex undefined", "Compiler error"],
    correct: 0,
    explanation: "`super(name)` initializes the `name` property from the parent. `breed` is a parameter property on `Dog`. Both print correctly."
  },
  {
    id: "classes-037",
    module: "classes",
    difficulty: 2,
    question: "Can a TypeScript class extend another class AND implement an interface simultaneously?",
    code: `interface Serializable { serialize(): string; }
class Entity { id = 1; }
class User extends Entity implements Serializable {
  serialize() { return JSON.stringify(this); }
}`,
    options: [
      "Yes — a class can both extend a class and implement interfaces",
      "No — `extends` and `implements` cannot be combined",
      "Yes — but `extends` must come after `implements`",
      "No — only interfaces can extend other types"
    ],
    correct: 0,
    explanation: "TypeScript allows `class X extends Y implements A, B`. The `extends` clause must come before `implements`."
  },
  {
    id: "classes-038",
    module: "classes",
    difficulty: 2,
    question: "What is this type polymorphism — what does `this` return type enable?",
    code: `class Builder {
  private items: string[] = [];
  add(item: string): this {
    this.items.push(item);
    return this;
  }
}
class SpecialBuilder extends Builder {
  build() { return "done"; }
}
const sb = new SpecialBuilder().add("x").add("y");`,
    options: [
      "Fluent / method chaining that preserves the derived type — `sb` is typed as `SpecialBuilder`",
      "A reference to the static class type",
      "An abstract method marker",
      "A way to prevent method overriding"
    ],
    correct: 0,
    explanation: "Using `this` as a return type enables polymorphic `this`. When called on `SpecialBuilder`, `add()` returns `SpecialBuilder`, preserving the full type for chaining."
  },
  {
    id: "classes-039",
    module: "classes",
    difficulty: 2,
    question: "What will TypeScript report for this code?",
    code: `interface Greetable {
  greet(): string;
  name: string;
}
class Hello implements Greetable {
  greet() { return "Hello!"; }
  // name property is missing
}`,
    options: [
      "Compiler error: class 'Hello' incorrectly implements interface 'Greetable' — property 'name' is missing",
      "No error — missing properties are optional when implementing interfaces",
      "Runtime error when name is accessed",
      "No error — greet() is sufficient to satisfy the interface"
    ],
    correct: 0,
    explanation: "A class must implement all required members of an interface. Missing `name` causes a compile-time error."
  },
  {
    id: "classes-040",
    module: "classes",
    difficulty: 2,
    question: "What is the output of this code?",
    code: `class Outer {
  private secret = 42;
  reveal(other: Outer) {
    return other.secret;
  }
}
const a = new Outer();
const b = new Outer();
console.log(a.reveal(b));`,
    options: ["42", "Compiler error — cannot access private of another instance", "undefined", "null"],
    correct: 0,
    explanation: "TypeScript's `private` is class-scoped, not instance-scoped. One instance of a class can access private members of another instance of the same class."
  },
  {
    id: "classes-041",
    module: "classes",
    difficulty: 2,
    question: "What does `static` inheritance mean in TypeScript?",
    code: `class Base {
  static create() { return new this(); }
}
class Derived extends Base {}
const d = Derived.create();`,
    options: [
      "Static members are inherited — `Derived.create()` is accessible and `new this()` creates a `Derived` instance",
      "Static members are not inherited — `Derived.create()` is a compiler error",
      "Static members are inherited but `new this()` always creates a `Base` instance",
      "Static methods cannot use `new this()`"
    ],
    correct: 0,
    explanation: "Static members are inherited in TypeScript. `Derived.create()` works, and `new this()` inside a static method refers to the class it is called on — `Derived`."
  },
  {
    id: "classes-042",
    module: "classes",
    difficulty: 2,
    question: "What will this code output?",
    code: `class Person {
  constructor(
    private firstName: string,
    private lastName: string
  ) {}
  get fullName(): string {
    return \`\${this.firstName} \${this.lastName}\`;
  }
}
const p = new Person("John", "Doe");
console.log(p.fullName);`,
    options: ["John Doe", "undefined undefined", "Compiler error", "John"],
    correct: 0,
    explanation: "The getter `fullName` reads the private fields set by parameter properties and returns the interpolated string `'John Doe'`."
  },
  {
    id: "classes-043",
    module: "classes",
    difficulty: 2,
    question: "What is the correct way to call a static method from within an instance method of the same class?",
    code: `class Formatter {
  static format(s: string) { return s.toUpperCase(); }
  process(s: string) {
    return _____.format(s);
  }
}`,
    options: [
      "Formatter.format(s) — reference the class by name",
      "this.format(s) — instance methods can call static methods via `this`",
      "super.format(s) — use super to access static methods",
      "static.format(s) — the `static` keyword acts as a reference"
    ],
    correct: 0,
    explanation: "Static methods are accessed via the class name. Inside an instance method, use `Formatter.format(s)` or `(this.constructor as typeof Formatter).format(s)`."
  },
  {
    id: "classes-044",
    module: "classes",
    difficulty: 2,
    question: "What will TypeScript report for this?",
    code: `abstract class Shape {
  abstract area(): number;
  describe() {
    return \`Area is \${this.area()}\`;
  }
}
class Circle extends Shape {
  constructor(private r: number) { super(); }
  area() { return Math.PI * this.r ** 2; }
}
console.log(new Circle(5).describe());`,
    options: [
      "No error — this is valid. describe() can call abstract method area()",
      "Compiler error — abstract methods cannot be called in non-abstract methods",
      "Runtime error when describe() is called",
      "Compiler error — abstract classes cannot have non-abstract methods"
    ],
    correct: 0,
    explanation: "Abstract classes can have both abstract and concrete methods. Concrete methods can call abstract methods — they will be resolved at runtime via the concrete subclass."
  },
  {
    id: "classes-045",
    module: "classes",
    difficulty: 2,
    question: "What is the type of `d` after this code?",
    code: `class Animal {
  move() {}
}
class Dog extends Animal {
  bark() {}
}
const d: Animal = new Dog();`,
    options: [
      "The variable `d` has type `Animal` but holds a `Dog` instance at runtime",
      "The variable `d` has type `Dog`",
      "Compiler error — cannot assign `Dog` to `Animal`",
      "The variable `d` has type `Animal | Dog`"
    ],
    correct: 0,
    explanation: "`Dog` is a subtype of `Animal`, so assignment is valid. TypeScript types `d` as `Animal` — accessing `d.bark()` would be an error without a type assertion or narrowing."
  },
  {
    id: "classes-046",
    module: "classes",
    difficulty: 2,
    question: "What is a mixin in TypeScript's class context?",
    options: [
      "A pattern that uses functions and `extends` expressions to compose behavior into classes",
      "A TypeScript-specific keyword for multiple inheritance",
      "A class that can only be instantiated once",
      "An interface applied directly to a class constructor"
    ],
    correct: 0,
    explanation: "TypeScript mixins are implemented as functions that take a class constructor and return a new class extending it, enabling composition of behaviors without classical multiple inheritance."
  },
  {
    id: "classes-047",
    module: "classes",
    difficulty: 2,
    question: "What does `noImplicitOverride` compiler option do?",
    options: [
      "Requires the `override` keyword when overriding a base class method",
      "Prevents overriding of any base class method",
      "Automatically adds `override` to all subclass methods",
      "Disallows inheritance entirely"
    ],
    correct: 0,
    explanation: "When `noImplicitOverride` is enabled, you must use the `override` keyword on any method that overrides a base class method. This prevents accidental overrides."
  },
  {
    id: "classes-048",
    module: "classes",
    difficulty: 2,
    question: "What will this code output?",
    code: `class Base {
  x = 1;
}
class Child extends Base {
  x = 2;
}
const c = new Child();
console.log(c.x);`,
    options: ["2", "1", "undefined", "Compiler error"],
    correct: 0,
    explanation: "The child class field `x = 2` runs after the parent's `x = 1` initialization, overwriting it. The final value is `2`."
  },
  {
    id: "classes-049",
    module: "classes",
    difficulty: 2,
    question: "What is the correct way to define a getter without a corresponding setter?",
    code: `class Rect {
  constructor(private w: number, private h: number) {}
  get area(): number {
    return this.w * this.h;
  }
}
const r = new Rect(3, 4);
r.area = 100; // ?`,
    options: [
      "Compiler error: cannot assign to 'area' because it is a read-only property",
      "Works fine — the setter is optional and the assignment is ignored",
      "Runtime error on assignment",
      "No error — the area is silently recalculated"
    ],
    correct: 0,
    explanation: "A getter without a setter creates a read-only property. Attempting to assign to it is a compile-time error."
  },
  {
    id: "classes-050",
    module: "classes",
    difficulty: 2,
    question: "Which statement about class expressions is TRUE?",
    code: `const MyClass = class InternalName {
  whoAmI() { return InternalName.name; }
};
console.log(MyClass.name);
// console.log(InternalName); // would this work?`,
    options: [
      "`MyClass.name` is 'InternalName'. `InternalName` is not accessible outside the expression.",
      "`MyClass.name` is 'MyClass'. `InternalName` is also accessible outside.",
      "Compiler error — named class expressions are not allowed.",
      "`MyClass.name` is empty string. Class expressions have no name."
    ],
    correct: 0,
    explanation: "In a named class expression, the name (`InternalName`) is only accessible inside the class body. Outside, only the variable (`MyClass`) is in scope."
  },
  {
    id: "classes-051",
    module: "classes",
    difficulty: 2,
    question: "What will TypeScript infer as the type of `result`?",
    code: `class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}
const stack = new Stack<string>();
stack.push("hello");
const result = stack.pop();`,
    options: ["string | undefined", "string", "unknown", "T"],
    correct: 0,
    explanation: "`pop()` is typed as `T | undefined`. With `T = string`, the return type is `string | undefined`."
  },
  {
    id: "classes-052",
    module: "classes",
    difficulty: 2,
    question: "What will this code output?",
    code: `class Logger {
  static instances = 0;
  constructor() {
    Logger.instances++;
  }
  static reset() {
    Logger.instances = 0;
  }
}
new Logger(); new Logger(); new Logger();
Logger.reset();
console.log(Logger.instances);`,
    options: ["0", "3", "1", "Compiler error"],
    correct: 0,
    explanation: "After three instantiations, `Logger.instances` is 3. `Logger.reset()` sets it back to 0."
  },
  {
    id: "classes-053",
    module: "classes",
    difficulty: 2,
    question: "What is the purpose of `declare` in a class body?",
    code: `class Foo {
  declare name: string;
}`,
    options: [
      "It declares the property for TypeScript's type system without emitting any initialization code in the JS output",
      "It makes the property abstract",
      "It marks the property as externally declared and read-only",
      "It is equivalent to `abstract` for properties"
    ],
    correct: 0,
    explanation: "`declare` on a class field tells TypeScript the property exists (for type checking) without emitting any runtime code. Useful when a base class handles initialization."
  },
  {
    id: "classes-054",
    module: "classes",
    difficulty: 2,
    question: "What does `implements` verify at compile time?",
    code: `interface Shape {
  area(): number;
}
class Triangle implements Shape {
  area() { return 42; }
}`,
    options: [
      "That `Triangle` has all members required by `Shape` with compatible types",
      "That `Triangle` inherits the implementation of `area()` from `Shape`",
      "That `Triangle` cannot add any members beyond those in `Shape`",
      "That `Triangle` is the only class that can implement `Shape`"
    ],
    correct: 0,
    explanation: "`implements` is a compile-time check. It verifies structural compatibility but provides no runtime mechanism and does not inherit any implementation."
  },
  {
    id: "classes-055",
    module: "classes",
    difficulty: 3,
    question: "What will this code output?",
    code: `class Base {
  constructor(public val: number) {}
}
class Child extends Base {
  double = this.val * 2;
  constructor(val: number) {
    super(val);
  }
}
console.log(new Child(5).double);`,
    options: ["10", "0", "undefined", "Compiler error"],
    correct: 0,
    explanation: "Class field initializers run after `super()` completes. When `double = this.val * 2` runs, `this.val` is already `5`, so `double` is `10`."
  },
  {
    id: "classes-056",
    module: "classes",
    difficulty: 3,
    question: "What is the type error in this mixin pattern?",
    code: `type Constructor<T = {}> = new (...args: any[]) => T;
function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    timestamp = Date.now();
  };
}
class User { name = "Alice"; }
const TimestampedUser = Timestamped(User);
const u = new TimestampedUser();
console.log(u.name, u.timestamp);`,
    options: [
      "No error — this is valid mixin syntax and both `name` and `timestamp` are accessible",
      "Compiler error — mixins cannot access base class properties",
      "Compiler error — `Constructor<T>` cannot use `any[]` args",
      "Runtime error — mixins do not preserve base class fields"
    ],
    correct: 0,
    explanation: "This is the standard TypeScript mixin pattern. `Timestamped(User)` returns a new class with both `name` (from `User`) and `timestamp` (from the mixin), with no type errors."
  },
  {
    id: "classes-057",
    module: "classes",
    difficulty: 3,
    question: "What happens to class field declarations when targeting ES2022 with `useDefineForClassFields: true`?",
    code: `class Base {
  constructor() {
    this.setup();
  }
  setup() { console.log("Base setup"); }
}
class Child extends Base {
  value = 42;
  setup() { console.log("Child setup, value:", this.value); }
}
new Child();`,
    options: [
      "Prints 'Child setup, value: undefined' — class fields run after super() returns, so `value` is not yet set when setup() runs",
      "Prints 'Child setup, value: 42' — fields are initialized before the constructor body",
      "Prints 'Base setup' — overridden methods don't run during super()",
      "Compiler error — setup() cannot be called during construction"
    ],
    correct: 0,
    explanation: "With `useDefineForClassFields: true`, child class fields are initialized after `super()` returns. When `Base`'s constructor calls `setup()`, the child override runs, but `this.value` is not yet initialized, so it is `undefined`."
  },
  {
    id: "classes-058",
    module: "classes",
    difficulty: 3,
    question: "What will TypeScript report for this code?",
    code: `class Animal {
  #name: string;
  constructor(name: string) { this.#name = name; }
}
class Dog extends Animal {
  getName() {
    return this.#name; // accessing parent's # field
  }
}`,
    options: [
      "Compiler error: property '#name' is not accessible outside class 'Animal'",
      "No error — subclasses can access parent ECMAScript private fields",
      "Runtime error only — TypeScript allows it but JS throws",
      "No error — `#` fields are inherited"
    ],
    correct: 0,
    explanation: "ECMAScript `#` private fields are hard-private. They are not accessible in subclasses — not via inheritance or any other mechanism. This is a compile-time (and runtime) error."
  },
  {
    id: "classes-059",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `class Foo {
  static x = 1;
  x = 2;
  test() {
    console.log(this.x, Foo.x);
  }
}
new Foo().test();`,
    options: ["2 1", "1 1", "2 2", "1 2"],
    correct: 0,
    explanation: "`this.x` accesses the instance property (value `2`). `Foo.x` accesses the static property (value `1`). They are independent."
  },
  {
    id: "classes-060",
    module: "classes",
    difficulty: 3,
    question: "What is the type error in this code?",
    code: `abstract class AbstractLogger {
  abstract log(msg: string): void;
  logTwice(msg: string) {
    this.log(msg);
    this.log(msg);
  }
}
class FileLogger extends AbstractLogger {
  log(msg: string) { /* write to file */ }
}
const logger: AbstractLogger = new FileLogger();
logger.logTwice("hello");`,
    options: [
      "No error — this is valid polymorphism through an abstract class reference",
      "Compiler error — cannot use abstract class as a type annotation",
      "Compiler error — abstract methods cannot be called through abstract references",
      "Runtime error — abstract classes have no prototype chain"
    ],
    correct: 0,
    explanation: "While you cannot instantiate an abstract class, you can use it as a type. `logger` is typed as `AbstractLogger`, which has `logTwice`. The concrete `FileLogger` provides `log()`."
  },
  {
    id: "classes-061",
    module: "classes",
    difficulty: 3,
    question: "What does this generic constraint on a class constructor enable?",
    code: `function create<T>(ctor: new () => T): T {
  return new ctor();
}
class Foo { x = 1; }
const f = create(Foo);`,
    options: [
      "`f` is typed as `Foo` — the constraint `new () => T` ensures `ctor` is a zero-argument constructor",
      "`f` is typed as `unknown` — generic factories lose type information",
      "Compiler error — `new` cannot appear in a generic constraint",
      "`f` is typed as `new () => Foo`"
    ],
    correct: 0,
    explanation: "The constraint `new () => T` declares that `ctor` must be a constructor taking no arguments and returning `T`. TypeScript infers `T = Foo`, so `f` is typed as `Foo`."
  },
  {
    id: "classes-062",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `class EventEmitter {
  private handlers: Map<string, Function[]> = new Map();
  on(event: string, handler: Function) {
    const list = this.handlers.get(event) ?? [];
    list.push(handler);
    this.handlers.set(event, list);
  }
  emit(event: string) {
    (this.handlers.get(event) ?? []).forEach(h => h());
  }
}
const ee = new EventEmitter();
ee.on("click", () => console.log("A"));
ee.on("click", () => console.log("B"));
ee.emit("click");`,
    options: ["A then B", "B then A", "Only A", "Compiler error"],
    correct: 0,
    explanation: "Handlers are stored in insertion order in an array. `emit` calls them in order — `A` first, then `B`."
  },
  {
    id: "classes-063",
    module: "classes",
    difficulty: 3,
    question: "What will TypeScript report for this getter/setter pair?",
    code: `class Temperature {
  private _celsius = 0;
  get value(): number { return this._celsius; }
  set value(v: string) { this._celsius = parseFloat(v); }
}`,
    options: [
      "Compiler error: 'get' and 'set' accessor must have the same type",
      "No error — getter and setter can have different types",
      "No error — the setter type takes priority",
      "No error — the getter type takes priority"
    ],
    correct: 0,
    explanation: "Since TypeScript 4.3, getter and setter can have different types, but the setter's type must be assignable to the getter's type or vice versa. A `string` setter with a `number` getter is still an error in most configurations unless `string` is assignable to `number`."
  },
  {
    id: "classes-064",
    module: "classes",
    difficulty: 3,
    question: "What does this pattern achieve?",
    code: `class Singleton {
  private static instance: Singleton;
  private constructor() {}
  static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}`,
    options: [
      "The Singleton pattern — `private constructor` prevents external instantiation; only `getInstance()` can create the instance",
      "The Factory pattern — `getInstance()` creates new instances with a private constructor",
      "The Prototype pattern — instances are cloned via `getInstance()`",
      "A compile error — `private constructor` is not valid TypeScript"
    ],
    correct: 0,
    explanation: "A `private constructor` prevents `new Singleton()` from outside the class. The static `getInstance()` method controls instance creation, implementing the Singleton pattern."
  },
  {
    id: "classes-065",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `class A {
  foo() { return this.bar(); }
  bar() { return "A"; }
}
class B extends A {
  bar() { return "B"; }
}
console.log(new B().foo());`,
    options: ["B", "A", "Compiler error", "undefined"],
    correct: 0,
    explanation: "Method calls use dynamic dispatch. `new B().foo()` calls `A.foo`, which calls `this.bar()`. Since `this` is a `B` instance, it resolves to `B.bar()`, returning `'B'`."
  },
  {
    id: "classes-066",
    module: "classes",
    difficulty: 3,
    question: "What will TypeScript report for this override?",
    code: `class Base {
  method(x: number): number { return x; }
}
class Child extends Base {
  method(x: string): string { return x; }
}`,
    options: [
      "Compiler error: property 'method' in type 'Child' is not assignable to the same property in base type 'Base'",
      "No error — method overriding allows changing the signature",
      "No error — TypeScript uses structural typing so different signatures are fine",
      "Compiler error only if `noImplicitOverride` is enabled"
    ],
    correct: 0,
    explanation: "Overriding a method with an incompatible signature violates the Liskov Substitution Principle, which TypeScript enforces. `Child.method` must be assignable to `Base.method`."
  },
  {
    id: "classes-067",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `class Base {
  protected value = 10;
}
class Child extends Base {
  increment() { this.value++; }
  getValue() { return this.value; }
}
const c = new Child();
c.increment();
c.increment();
console.log(c.getValue());`,
    options: ["12", "10", "11", "Compiler error"],
    correct: 0,
    explanation: "`protected` allows subclasses to access `value`. Two calls to `increment()` add 2, making `value` = 12."
  },
  {
    id: "classes-068",
    module: "classes",
    difficulty: 3,
    question: "What does the `InstanceType<T>` utility type return for a class?",
    code: `class Foo { x = 1; }
type FooInstance = InstanceType<typeof Foo>;`,
    options: [
      "`FooInstance` is equivalent to `Foo` — the instance type of the class",
      "`FooInstance` is `typeof Foo` — the constructor type",
      "`FooInstance` is `new () => Foo` — a constructor signature",
      "`FooInstance` is `object`"
    ],
    correct: 0,
    explanation: "`InstanceType<typeof Foo>` extracts the instance type from a constructor type. It is equivalent to writing the class name as a type: `Foo`."
  },
  {
    id: "classes-069",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  static compare(a: Animal, b: Animal) {
    return a.name.localeCompare(b.name);
  }
}
const animals = [new Animal("Zebra"), new Animal("Ant"), new Animal("Bear")];
animals.sort(Animal.compare);
console.log(animals[0].name);`,
    options: ["Ant", "Zebra", "Bear", "Compiler error"],
    correct: 0,
    explanation: "`Animal.compare` sorts alphabetically. After sorting, `animals[0]` is `'Ant'`, the first alphabetically."
  },
  {
    id: "classes-070",
    module: "classes",
    difficulty: 3,
    question: "What will TypeScript report for this abstract class usage?",
    code: `abstract class Plugin {
  abstract name: string;
  abstract execute(): void;
}
class MyPlugin extends Plugin {
  name = "MyPlugin";
  execute() { console.log("running"); }
}
function run(p: Plugin) { p.execute(); }
run(new MyPlugin());`,
    options: [
      "No error — this is valid. Abstract class used as parameter type, concrete class passed",
      "Compiler error — cannot use abstract class as a parameter type",
      "Compiler error — `abstract name: string` requires a getter, not a field",
      "Runtime error — abstract class references throw at runtime"
    ],
    correct: 0,
    explanation: "Abstract classes can be used as types for parameters and variables. You just cannot use `new` on them directly. Passing a concrete subclass is perfectly valid."
  },
  {
    id: "classes-071",
    module: "classes",
    difficulty: 3,
    question: "What is the difference between these two approaches to private members?",
    code: `class A {
  private x = 1;
  isEqual(other: A) { return this.x === other.x; }
}
class B {
  #y = 1;
  isEqual(other: B) { return this.#y === other.#y; }
}`,
    options: [
      "Both compile. But `A`'s `private` is erased at runtime; `B`'s `#y` is enforced by the JS engine and inaccessible via `(other as any).y`",
      "Only `A` compiles; `B` has an error because `#y` of `other` is inaccessible",
      "Both are identical — TypeScript compiles them the same way",
      "Only `B` compiles; TypeScript forbids accessing `private` on a different instance"
    ],
    correct: 0,
    explanation: "TypeScript `private` is class-scoped (instances of the same class can access each other's private members). ECMAScript `#` fields are instance-specific but accessible via `other.#y` within the same class. Both compile fine. The key difference is runtime enforcement."
  },
  {
    id: "classes-072",
    module: "classes",
    difficulty: 3,
    question: "What will this code output?",
    code: `class Base {
  greet = () => "Base";
}
class Child extends Base {
  greet = () => "Child";
}
const c: Base = new Child();
console.log(c.greet());`,
    options: ["Child", "Base", "Compiler error", "undefined"],
    correct: 0,
    explanation: "Class field arrow functions are own properties, not prototype methods. Child's `greet` field overrides Base's. The variable type is `Base` but the runtime value is a `Child` instance, so `'Child'` is printed."
  },
  {
    id: "classes-073",
    module: "classes",
    difficulty: 3,
    question: "What TypeScript error does this code produce?",
    code: `class ReadOnlyPoint {
  constructor(
    readonly x: number,
    readonly y: number
  ) {}
  translate(dx: number, dy: number): ReadOnlyPoint {
    return new ReadOnlyPoint(this.x + dx, this.y + dy);
  }
}
const p = new ReadOnlyPoint(1, 2);
const q = p.translate(3, 4);
q.x = 10;`,
    options: [
      "Compiler error on `q.x = 10`: cannot assign to 'x' because it is a read-only property",
      "No error — `q` is a new instance so readonly is reset",
      "Compiler error on `translate()`: cannot use `this.x` in a method",
      "No error — readonly only applies to the original instance `p`"
    ],
    correct: 0,
    explanation: "`readonly` applies to all instances of the class, not just the original. `q.x = 10` is a compile-time error regardless of how `q` was created."
  },
  {
    id: "classes-074",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code involving static blocks?",
    code: `class Config {
  static debug: boolean;
  static {
    Config.debug = process.env.NODE_ENV !== "production";
  }
}
// Assuming NODE_ENV is not set (undefined)
console.log(Config.debug);`,
    options: [
      "true — because `undefined !== 'production'` is true",
      "false — because debug defaults to false",
      "undefined — static blocks run asynchronously",
      "Compiler error — static blocks are not valid TypeScript"
    ],
    correct: 0,
    explanation: "Static initialization blocks run when the class is evaluated. `undefined !== 'production'` is `true`, so `Config.debug` is `true`."
  },
  {
    id: "classes-075",
    module: "classes",
    difficulty: 3,
    question: "What will TypeScript report for this code?",
    code: `class Base {
  protected static create() { return new this(); }
}
class Derived extends Base {
  extra = 42;
}
const d = Derived.create();
console.log(d.extra);`,
    options: [
      "Compiler error: property 'extra' does not exist on type 'Base'",
      "No error — `create()` returns `Derived` when called on `Derived`",
      "42 — TypeScript correctly infers the return type",
      "Compiler error — protected static methods cannot be inherited"
    ],
    correct: 0,
    explanation: "`create()` is typed as returning `Base` (the return type of `new this()` in the base class context). Even though the runtime value is `Derived`, TypeScript types `d` as `Base`, so `d.extra` is a type error."
  },
  {
    id: "classes-076",
    module: "classes",
    difficulty: 3,
    question: "What is the result of structural typing with classes in TypeScript?",
    code: `class Cat {
  name: string = "";
  meow() {}
}
class Dog {
  name: string = "";
  meow() {}
}
function takeCat(c: Cat) {}
takeCat(new Dog());`,
    options: [
      "No error — TypeScript uses structural typing; `Dog` has the same shape as `Cat`",
      "Compiler error — `Dog` is not assignable to `Cat` because they are different classes",
      "Compiler error — nominal typing applies to classes",
      "Runtime error — wrong prototype chain"
    ],
    correct: 0,
    explanation: "TypeScript uses structural (duck) typing for classes. Since `Dog` has all the same members as `Cat`, it is structurally compatible and can be passed where `Cat` is expected."
  },
  {
    id: "classes-077",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `class Node<T> {
  constructor(
    public value: T,
    public next: Node<T> | null = null
  ) {}
}
const list = new Node(1, new Node(2, new Node(3)));
let current: Node<number> | null = list;
let sum = 0;
while (current !== null) {
  sum += current.value;
  current = current.next;
}
console.log(sum);`,
    options: ["6", "3", "1", "Compiler error"],
    correct: 0,
    explanation: "The linked list has nodes with values 1, 2, 3. The while loop sums them: `1 + 2 + 3 = 6`."
  },
  {
    id: "classes-078",
    module: "classes",
    difficulty: 3,
    question: "What does `satisfies` do differently from type annotation when used with a class instance?",
    code: `class Config {
  port = 3000;
  host = "localhost";
}
const config = new Config();
const port = config.port;`,
    options: [
      "`port` is inferred as `number` — class fields have literal or widened types based on the declaration",
      "`port` is inferred as `3000` — numeric literals are always narrowed in classes",
      "`port` is `string` — class fields always become strings",
      "Compiler error — accessing properties of class instances requires type assertions"
    ],
    correct: 0,
    explanation: "Class field `port = 3000` has type `number` (not the literal `3000`) because class property declarations widen numeric literals. `config.port` is typed as `number`."
  },
  {
    id: "classes-079",
    module: "classes",
    difficulty: 3,
    question: "What will TypeScript report for this accessor keyword usage (TypeScript 4.9+)?",
    code: `class Person {
  accessor name: string;
  constructor(name: string) {
    this.name = name;
  }
}`,
    options: [
      "No error — the `accessor` keyword auto-generates a getter/setter backed by a private field",
      "Compiler error — `accessor` is not a valid TypeScript keyword",
      "No error — `accessor` is equivalent to writing `public`",
      "Compiler error — `accessor` fields cannot be used with constructors"
    ],
    correct: 0,
    explanation: "The `accessor` keyword (added in TypeScript 4.9 as part of the TC39 decorator proposal) auto-generates a getter and setter backed by a private storage field. It's valid syntax when decorators are configured."
  },
  {
    id: "classes-080",
    module: "classes",
    difficulty: 3,
    question: "What is the output of this code?",
    code: `function Serializable<T extends new (...args: any[]) => {}>(Base: T) {
  return class extends Base {
    serialize() {
      return JSON.stringify(this);
    }
  };
}
@Serializable
class User {
  constructor(public name: string, public age: number) {}
}
const u = new User("Alice", 30);
console.log(typeof (u as any).serialize);`,
    options: [
      "function — the mixin adds a `serialize` method to the User class",
      "undefined — decorators don't modify the class prototype",
      "Compiler error — class decorators cannot add methods",
      "object — serialize returns an object"
    ],
    correct: 0,
    explanation: "The `Serializable` decorator is a class decorator implemented as a mixin. It wraps `User` with a new class that adds `serialize()`. Instances of the decorated `User` have `serialize` as a method (type: `function`)."
  },
];
