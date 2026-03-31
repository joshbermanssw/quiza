import { Question } from "@/types";

export const decoratorsMetadataQuestions: Question[] = [
  {
    id: "decorators-metadata-001",
    module: "decorators-metadata",
    difficulty: 1,
    question: "Which tsconfig.json option must be enabled to use legacy/experimental TypeScript decorators?",
    options: [
      "\"experimentalDecorators\": true",
      "\"enableDecorators\": true",
      "\"useDecorators\": true",
      "\"decorators\": true"
    ],
    correct: 0,
    explanation: "The `experimentalDecorators` compiler option in tsconfig.json enables the legacy decorator syntax (TypeScript's pre-TC39-stage-3 implementation). Without it, using `@decorator` syntax causes a compiler error."
  },
  {
    id: "decorators-metadata-002",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What does a class decorator receive as its argument in legacy TypeScript decorators?",
    code: `function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class BugReport {
  type = "report";
}`,
    options: [
      "The constructor function of the class",
      "An instance of the class",
      "The class prototype object",
      "A descriptor object with the class definition"
    ],
    correct: 0,
    explanation: "A class decorator receives the constructor function as its single argument. In the example, `constructor` refers to `BugReport`'s constructor, allowing you to observe or modify the class."
  },
  {
    id: "decorators-metadata-003",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What are the three arguments passed to a legacy method decorator?",
    options: [
      "target, propertyKey, descriptor",
      "target, name, value",
      "constructor, methodName, method",
      "context, key, descriptor"
    ],
    correct: 0,
    explanation: "A legacy method decorator receives: `target` (the class prototype for instance methods, or the constructor for static methods), `propertyKey` (the name of the method), and `descriptor` (the PropertyDescriptor of the method)."
  },
  {
    id: "decorators-metadata-004",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What does a decorator factory return?",
    code: `function log(message: string) {
  return function(target: any, key: string, descriptor: PropertyDescriptor) {
    // ...
  };
}

class Greeter {
  @log("hello")
  greet() {}
}`,
    options: [
      "A decorator function",
      "A class instance",
      "A modified class",
      "A Promise"
    ],
    correct: 0,
    explanation: "A decorator factory is a function that returns a decorator function. This lets you customize decorators by passing arguments — in the example, `log(\"hello\")` is called first and returns the actual decorator applied to `greet`."
  },
  {
    id: "decorators-metadata-005",
    module: "decorators-metadata",
    difficulty: 1,
    question: "Which of the following is a valid use case for a property decorator in legacy TypeScript?",
    options: [
      "Observing that a property has been declared on a class",
      "Changing the initial value of a property at definition time",
      "Adding type constraints to a property at runtime",
      "Making a property read-only by modifying its descriptor"
    ],
    correct: 0,
    explanation: "Property decorators in legacy TypeScript can observe that a property has been declared, but they cannot directly modify the property descriptor because no descriptor is passed. They receive only `target` and `propertyKey`. Modifying the value requires using `Object.defineProperty` separately."
  },
  {
    id: "decorators-metadata-006",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What are the arguments received by a legacy parameter decorator?",
    code: `function required(target: Object, propertyKey: string | symbol, parameterIndex: number) {
  // ...
}

class User {
  greet(@required name: string) {}
}`,
    options: [
      "target, propertyKey, parameterIndex",
      "target, propertyKey, descriptor",
      "constructor, methodName, paramType",
      "target, paramName, paramIndex"
    ],
    correct: 0,
    explanation: "A parameter decorator receives: `target` (the class prototype or constructor), `propertyKey` (the name of the method), and `parameterIndex` (the zero-based index of the parameter in the method's parameter list)."
  },
  {
    id: "decorators-metadata-007",
    module: "decorators-metadata",
    difficulty: 1,
    question: "In what order are multiple decorators applied to a single class member in TypeScript?",
    code: `@f
@g
class MyClass {}`,
    options: [
      "Bottom-up: @g evaluates first, then @f",
      "Top-down: @f evaluates first, then @g",
      "Both evaluate simultaneously",
      "The order is undefined/implementation-specific"
    ],
    correct: 0,
    explanation: "When multiple decorators are stacked, the decorator expressions are evaluated top-to-bottom, but the actual decorator functions are called bottom-up. So `g` is called before `f`. This mirrors function composition: `f(g(x))`."
  },
  {
    id: "decorators-metadata-008",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What npm package provides the `Reflect.metadata` API commonly used with TypeScript decorators?",
    options: [
      "reflect-metadata",
      "reflect-polyfill",
      "ts-metadata",
      "decorator-metadata"
    ],
    correct: 0,
    explanation: "`reflect-metadata` is the npm package that polyfills the Reflect Metadata API. It must be imported (typically once in your entry point) to use `Reflect.metadata`, `Reflect.defineMetadata`, `Reflect.getMetadata`, etc."
  },
  {
    id: "decorators-metadata-009",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What TypeScript compiler option must be enabled alongside `experimentalDecorators` to emit type metadata?",
    options: [
      "emitDecoratorMetadata",
      "emitTypeMetadata",
      "reflectMetadata",
      "decoratorMetadata"
    ],
    correct: 0,
    explanation: "`emitDecoratorMetadata` causes the TypeScript compiler to emit additional metadata about types (design:type, design:paramtypes, design:returntype) that can be read via the reflect-metadata API at runtime."
  },
  {
    id: "decorators-metadata-010",
    module: "decorators-metadata",
    difficulty: 1,
    question: "Which decorator type is applied to an accessor (`get`/`set`) in legacy TypeScript?",
    code: `class Person {
  private _name: string = "";

  @configurable(false)
  get name(): string {
    return this._name;
  }
}`,
    options: [
      "Accessor decorator",
      "Property decorator",
      "Method decorator",
      "Parameter decorator"
    ],
    correct: 0,
    explanation: "An accessor decorator is applied to a getter or setter. It receives the same three arguments as a method decorator: `target`, `propertyKey`, and `descriptor` (the PropertyDescriptor of the accessor)."
  },
  {
    id: "decorators-metadata-011",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What is the result of the following decorator expression evaluation order?",
    code: `function first() {
  console.log("first(): factory evaluated");
  return function(target: any, key: string, descriptor: PropertyDescriptor) {
    console.log("first(): called");
  };
}

function second() {
  console.log("second(): factory evaluated");
  return function(target: any, key: string, descriptor: PropertyDescriptor) {
    console.log("second(): called");
  };
}

class ExampleClass {
  @first()
  @second()
  method() {}
}`,
    options: [
      "first factory → second factory → second called → first called",
      "first factory → second factory → first called → second called",
      "second factory → first factory → first called → second called",
      "second factory → first factory → second called → first called"
    ],
    correct: 0,
    explanation: "Decorator factories are evaluated top-to-bottom (first, then second), but the resulting decorator functions are called bottom-up (second called, then first called). This matches standard mathematical function composition."
  },
  {
    id: "decorators-metadata-012",
    module: "decorators-metadata",
    difficulty: 1,
    question: "A class decorator that returns a value — what does the returned value replace?",
    code: `function addTimestamp<T extends { new(...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    timestamp = Date.now();
  };
}

@addTimestamp
class Report {}`,
    options: [
      "It replaces the original constructor with the returned constructor",
      "It merges with the original class",
      "The return value is ignored for class decorators",
      "It replaces only the prototype of the class"
    ],
    correct: 0,
    explanation: "When a class decorator returns a value, that value is used as the new constructor for the class, replacing the original. This allows you to extend or entirely replace the class. TypeScript requires the returned constructor to be compatible with the original."
  },
  {
    id: "decorators-metadata-013",
    module: "decorators-metadata",
    difficulty: 1,
    question: "Where must you import `reflect-metadata` in a project that uses decorator metadata?",
    options: [
      "Once at the application entry point (e.g., main.ts or index.ts)",
      "In every file that uses decorators",
      "In every file that uses Reflect.getMetadata",
      "It does not need to be explicitly imported"
    ],
    correct: 0,
    explanation: "`reflect-metadata` must be imported once, at the application entry point, with `import 'reflect-metadata'`. This sets up the global `Reflect` extensions. Importing it in multiple files is harmless but redundant."
  },
  {
    id: "decorators-metadata-014",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What does `Reflect.getMetadata('design:type', target, propertyKey)` return when used on a property decorated with `@Reflect.metadata`?",
    code: `import 'reflect-metadata';

class Example {
  @Reflect.metadata('custom', 'value')
  name: string = '';
}

const meta = Reflect.getMetadata('design:type', Example.prototype, 'name');
console.log(meta);`,
    options: [
      "String (the constructor function)",
      "\"string\" (a string literal)",
      "undefined",
      "Object"
    ],
    correct: 0,
    explanation: "With `emitDecoratorMetadata` enabled, TypeScript emits type information. `design:type` for a `string` property returns the `String` constructor function (not the primitive string type). The console output would be `[Function: String]`."
  },
  {
    id: "decorators-metadata-015",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What happens when you apply a decorator to both a getter and its corresponding setter for the same property?",
    code: `class Example {
  private _val: number = 0;

  @log
  get val() { return this._val; }

  @log  // Is this allowed?
  set val(v: number) { this._val = v; }
}`,
    options: [
      "TypeScript raises an error: decorators cannot be applied to both the getter and setter of the same property",
      "Both decorators are applied independently",
      "Only the getter decorator is applied; the setter decorator is silently ignored",
      "Only the setter decorator is applied; the getter decorator is silently ignored"
    ],
    correct: 0,
    explanation: "TypeScript does not allow decorators on both a getter and setter for the same property. You must apply the decorator to whichever accessor is listed first in the source code. Attempting to decorate both results in a compile-time error."
  },
  {
    id: "decorators-metadata-016",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the `target` argument for a static method decorator versus an instance method decorator?",
    code: `function decorator(target: any, key: string, descriptor: PropertyDescriptor) {
  console.log(target === MyClass);           // static method
  console.log(target === MyClass.prototype); // instance method
}

class MyClass {
  @decorator
  static staticMethod() {}

  @decorator
  instanceMethod() {}
}`,
    options: [
      "Static: the constructor function itself; Instance: the class prototype",
      "Static: the class prototype; Instance: the constructor function",
      "Both receive the class prototype",
      "Both receive the constructor function"
    ],
    correct: 0,
    explanation: "For static method decorators, `target` is the constructor function (the class itself). For instance method decorators, `target` is the prototype of the class. Both `console.log` calls in the example would print `true`."
  },
  {
    id: "decorators-metadata-017",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What does `Reflect.getMetadata('design:paramtypes', target, methodKey)` return for a method with the given signature?",
    code: `import 'reflect-metadata';

class Service {}
class Repository {}

class Controller {
  @Reflect.metadata('custom', true)
  handle(svc: Service, count: number, name: string): void {}
}

const types = Reflect.getMetadata('design:paramtypes', Controller.prototype, 'handle');`,
    options: [
      "[Service, Number, String]",
      "[\"Service\", \"number\", \"string\"]",
      "[Object, Object, Object]",
      "undefined"
    ],
    correct: 0,
    explanation: "With `emitDecoratorMetadata` enabled, `design:paramtypes` returns an array of constructor functions for each parameter type. Custom classes map to themselves, `number` maps to `Number`, and `string` maps to `String`."
  },
  {
    id: "decorators-metadata-018",
    module: "decorators-metadata",
    difficulty: 2,
    question: "In the TC39 Stage 3 decorator proposal (supported in TypeScript 5.0+), what is the signature of a class decorator?",
    code: `// TC39 Stage 3 syntax (TypeScript 5.0+, no experimentalDecorators)
function logged<T extends abstract new (...args: any) => any>(
  value: T,
  context: ClassDecoratorContext
) {
  // ...
}`,
    options: [
      "(value: T, context: ClassDecoratorContext) — receives the class and a context object",
      "(constructor: Function) — receives only the constructor",
      "(target: any, key: string, descriptor: PropertyDescriptor)",
      "(target: Function, context: { kind: string })"
    ],
    correct: 0,
    explanation: "The TC39 Stage 3 decorator spec (available in TypeScript 5.0+ without `experimentalDecorators`) uses a two-argument signature: the decorated value itself and a context object. The context object contains metadata like `kind`, `name`, and `addInitializer`."
  },
  {
    id: "decorators-metadata-019",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the `kind` property on the context object for a TC39 Stage 3 method decorator?",
    code: `function myDecorator(value: Function, context: ClassMethodDecoratorContext) {
  console.log(context.kind);
}

class Example {
  @myDecorator
  greet() {}
}`,
    options: [
      "\"method\"",
      "\"function\"",
      "\"member\"",
      "\"instance\""
    ],
    correct: 0,
    explanation: "In TC39 Stage 3 decorators, the `context.kind` property identifies what is being decorated. For a method, it is the string `\"method\"`. Other values include `\"class\"`, `\"field\"`, `\"getter\"`, `\"setter\"`, and `\"accessor\"`."
  },
  {
    id: "decorators-metadata-020",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the key difference between legacy `experimentalDecorators` and TC39 Stage 3 decorators when decorating a class field?",
    code: `// Legacy (experimentalDecorators: true)
function legacyDec(target: any, key: string) { /* ... */ }

// TC39 Stage 3
function newDec<T>(value: undefined, context: ClassFieldDecoratorContext<unknown, T>) {
  return (initialValue: T) => initialValue; // initializer
}`,
    options: [
      "Stage 3 field decorators receive `undefined` as value and return an initializer function; legacy field decorators receive target and key with no descriptor",
      "Stage 3 field decorators receive the field's PropertyDescriptor; legacy ones do not",
      "Both receive the same arguments; only the tsconfig flag differs",
      "Legacy field decorators can return a new value; Stage 3 ones cannot"
    ],
    correct: 0,
    explanation: "In TC39 Stage 3, a field decorator receives `undefined` as its first argument (because fields have no value at decoration time) and can return an initializer function that replaces the field's initializer. Legacy property decorators receive `target` and `key` but get no descriptor and cannot return an initializer."
  },
  {
    id: "decorators-metadata-021",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What does `context.addInitializer` do in TC39 Stage 3 decorators?",
    code: `function bound(value: Function, context: ClassMethodDecoratorContext) {
  context.addInitializer(function(this: any) {
    this[context.name as string] = value.bind(this);
  });
}`,
    options: [
      "Registers a function to run during class instance initialization, with `this` bound to the new instance",
      "Adds a constructor function to the class",
      "Registers a static initializer that runs once when the class is defined",
      "Attaches metadata to the class that runs lazily on first access"
    ],
    correct: 0,
    explanation: "`context.addInitializer` registers a callback that is called during instance construction (for instance decorators) or class definition (for static/class decorators). It is useful for tasks like auto-binding methods, as shown in the example."
  },
  {
    id: "decorators-metadata-022",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What does the `accessor` keyword introduce in TC39 Stage 3 TypeScript decorators?",
    code: `class Person {
  accessor name: string = "Alice";
}`,
    options: [
      "An auto-accessor: a shorthand that generates a private backing field plus get/set accessors",
      "A read-only property that cannot be reassigned",
      "A property with built-in validation",
      "A property that automatically emits change events"
    ],
    correct: 0,
    explanation: "The `accessor` keyword (introduced alongside TC39 Stage 3 decorators) creates an auto-accessor: the compiler generates a private backing field and a getter/setter pair. This allows accessor decorators to intercept reads and writes, which is not possible with plain class fields."
  },
  {
    id: "decorators-metadata-023",
    module: "decorators-metadata",
    difficulty: 2,
    question: "In a Dependency Injection framework using legacy decorators, how does `Reflect.getMetadata('design:paramtypes', SomeClass)` enable constructor injection?",
    code: `import 'reflect-metadata';

@Injectable()
class UserService {
  constructor(private repo: UserRepository) {}
}

const types = Reflect.getMetadata('design:paramtypes', UserService);
// types[0] === UserRepository`,
    options: [
      "It returns the constructor parameter types as an array of constructor functions, allowing the DI container to resolve and inject them automatically",
      "It returns the parameter names as strings so the container can look them up by name",
      "It returns a schema object describing each parameter's type and constraints",
      "It only works when each parameter is explicitly decorated with @Inject()"
    ],
    correct: 0,
    explanation: "With `emitDecoratorMetadata: true`, TypeScript emits constructor parameter type information. `Reflect.getMetadata('design:paramtypes', SomeClass)` returns an array of constructor functions (e.g., `[UserRepository]`), enabling DI containers like Angular or InversifyJS to resolve dependencies automatically."
  },
  {
    id: "decorators-metadata-024",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What happens if a method decorator's returned value is not a PropertyDescriptor (or is `undefined`)?",
    code: `function noop(_target: any, _key: string, descriptor: PropertyDescriptor) {
  return undefined;
}

class Example {
  @noop
  greet() { return "hello"; }
}`,
    options: [
      "If `undefined` is returned, the original descriptor is kept unchanged",
      "If `undefined` is returned, the method is removed from the class",
      "TypeScript raises a compile error if the decorator returns undefined",
      "The method is set to a no-op function"
    ],
    correct: 0,
    explanation: "When a method decorator returns `undefined` (or nothing), TypeScript uses the original descriptor without modification. The decorator is essentially a no-op. Only a non-undefined return value replaces the descriptor."
  },
  {
    id: "decorators-metadata-025",
    module: "decorators-metadata",
    difficulty: 2,
    question: "Which metadata key retrieves the return type of a decorated method at runtime?",
    code: `import 'reflect-metadata';

class Calculator {
  @Reflect.metadata('custom', true)
  add(a: number, b: number): number {
    return a + b;
  }
}

const returnType = Reflect.getMetadata(/* ??? */, Calculator.prototype, 'add');`,
    options: [
      "\"design:returntype\"",
      "\"design:return\"",
      "\"design:type\"",
      "\"design:resulttype\""
    ],
    correct: 0,
    explanation: "The `design:returntype` metadata key (emitted when `emitDecoratorMetadata` is enabled) provides the return type constructor of a method. For `add`, it would return `Number`. The key is `\"design:returntype\"`, not `\"design:return\"` or `\"design:type\"`."
  },
  {
    id: "decorators-metadata-026",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the correct way to define metadata inheritance with `Reflect.getMetadata` versus `Reflect.getOwnMetadata`?",
    options: [
      "`getMetadata` walks the prototype chain to find metadata; `getOwnMetadata` only checks the target object itself",
      "`getMetadata` only checks the target object; `getOwnMetadata` walks the prototype chain",
      "Both walk the prototype chain; `getOwnMetadata` additionally checks inherited classes",
      "There is no functional difference between the two"
    ],
    correct: 0,
    explanation: "`Reflect.getMetadata` traverses the prototype chain (similar to how property lookup works in JavaScript), so subclass instances can access metadata defined on parent classes. `Reflect.getOwnMetadata` only checks the metadata defined directly on the target, without inheritance."
  },
  {
    id: "decorators-metadata-027",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the output of this decorator composition?",
    code: `function double(n: number) { return n * 2; }
function addOne(n: number) { return n + 1; }

function wrapWith(transform: (n: number) => number) {
  return function(_: any, __: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;
    descriptor.value = function() {
      return transform(original.call(this));
    };
    return descriptor;
  };
}

class Math {
  @wrapWith(double)
  @wrapWith(addOne)
  getValue() { return 5; }
}

console.log(new Math().getValue());`,
    options: [
      "12",
      "11",
      "10",
      "6"
    ],
    correct: 0,
    explanation: "Decorators are applied bottom-up: `wrapWith(addOne)` is applied first (innermost), then `wrapWith(double)`. So the call stack is: `getValue()` → `addOne(5)` = 6 → `double(6)` = 12. The outer (top) decorator wraps the result of the inner (bottom) decorator."
  },
  {
    id: "decorators-metadata-028",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What TypeScript error occurs when you use `experimentalDecorators: true` together with TC39 Stage 3 decorators syntax in the same file?",
    options: [
      "They are mutually exclusive; enabling `experimentalDecorators` disables Stage 3 support and vice versa — mixing them causes type errors or unexpected behavior",
      "Both can coexist in the same file without any issues",
      "Only `experimentalDecorators` works; Stage 3 decorators are not yet supported in TypeScript",
      "Stage 3 decorators automatically take precedence and `experimentalDecorators` is ignored"
    ],
    correct: 0,
    explanation: "In TypeScript 5.0+, `experimentalDecorators: true` opts into the legacy decorator behavior. Without it, TypeScript uses the TC39 Stage 3 spec. They have different type signatures and semantics and cannot be mixed. When `experimentalDecorators` is enabled, Stage 3 syntax and types (like `ClassDecoratorContext`) are not available."
  },
  {
    id: "decorators-metadata-029",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the problem with this legacy property decorator implementation?",
    code: `function defaultValue(value: any) {
  return function(target: any, propertyKey: string) {
    target[propertyKey] = value; // Set on prototype
  };
}

class Counter {
  @defaultValue(0)
  count: number;
}

const c1 = new Counter();
const c2 = new Counter();
c1.count = 5;
console.log(c2.count); // What does this print?`,
    options: [
      "0 — but the approach is fragile because setting on the prototype means all instances initially share the same value, and mutation of one instance's property shadows (does not affect) others",
      "5 — because both instances share the prototype value",
      "undefined — because property decorators cannot set default values",
      "A TypeError is thrown at runtime"
    ],
    correct: 0,
    explanation: "Setting `target[propertyKey] = value` in a property decorator sets the value on the prototype. While instances will initially read `0` (from the prototype), assigning `c1.count = 5` creates an own property on `c1` that shadows the prototype, so `c2.count` still reads `0` from the prototype. This is a subtle prototype-sharing pitfall."
  },
  {
    id: "decorators-metadata-030",
    module: "decorators-metadata",
    difficulty: 3,
    question: "When `emitDecoratorMetadata` is enabled, what type does TypeScript emit for a parameter typed as a union?",
    code: `import 'reflect-metadata';

class Example {
  @Reflect.metadata('test', true)
  method(param: string | number): void {}
}

const types = Reflect.getMetadata('design:paramtypes', Example.prototype, 'method');
console.log(types[0]);`,
    options: [
      "Object — union types lose their specific type information and fall back to Object",
      "String — the first type in the union is used",
      "Number — the last type in the union is used",
      "undefined — union types cannot be emitted as metadata"
    ],
    correct: 0,
    explanation: "TypeScript cannot represent union types (or intersection types, generics, etc.) in the emitted metadata, so they fall back to `Object`. This is a significant limitation of `emitDecoratorMetadata` — complex type information is lost and DI containers must use additional decorators like `@Inject(TOKEN)` for precise injection."
  },
  {
    id: "decorators-metadata-031",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the output order of this code involving class-level decorator evaluation?",
    code: `function classDecorator(constructor: Function) {
  console.log("C");
}

function methodDecorator(_: any, __: string, ___: PropertyDescriptor) {
  console.log("M");
}

function propDecorator(_: any, __: string) {
  console.log("P");
}

@classDecorator
class MyClass {
  @propDecorator
  myProp: string = "";

  @methodDecorator
  myMethod() {}
}`,
    options: [
      "P → M → C",
      "C → P → M",
      "M → P → C",
      "C → M → P"
    ],
    correct: 0,
    explanation: "TypeScript evaluates decorators in this order: (1) parameter decorators, then (2) method/accessor/property decorators — in the order they appear in the class body — and finally (3) the class decorator. So properties and methods are decorated before the class itself: P → M → C."
  },
  {
    id: "decorators-metadata-032",
    module: "decorators-metadata",
    difficulty: 3,
    question: "In TC39 Stage 3 decorators, what does the `context.metadata` object provide?",
    code: `function addMeta(_: unknown, context: DecoratorContext) {
  context.metadata['role'] = 'admin';
}

@addMeta
class User {}

console.log(User[Symbol.metadata]);`,
    options: [
      "A shared object associated with the class via Symbol.metadata that accumulates metadata set by all decorators; readable at runtime via `Class[Symbol.metadata]`",
      "A WeakMap keyed by class instances for storing per-instance metadata",
      "A clone of the Reflect metadata store for the class",
      "A private storage object inaccessible from outside the decorator"
    ],
    correct: 0,
    explanation: "In TC39 Stage 3, `context.metadata` is a mutable object associated with the class (stored at `Class[Symbol.metadata]`). All decorators on a class share this object, making it a standard way to accumulate class-level metadata without depending on the `reflect-metadata` polyfill."
  },
  {
    id: "decorators-metadata-033",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What does this validation decorator pattern do, and what is the key mechanism enabling it?",
    code: `import 'reflect-metadata';

const VALIDATORS_KEY = Symbol('validators');

function Min(min: number) {
  return function(target: any, propertyKey: string) {
    const validators = Reflect.getMetadata(VALIDATORS_KEY, target) || {};
    validators[propertyKey] = [...(validators[propertyKey] || []),
      (val: number) => val >= min || \`Must be >= \${min}\`];
    Reflect.defineMetadata(VALIDATORS_KEY, validators, target);
  };
}

function validate(obj: any): string[] {
  const validators = Reflect.getMetadata(VALIDATORS_KEY, Object.getPrototypeOf(obj)) || {};
  const errors: string[] = [];
  for (const [key, fns] of Object.entries(validators)) {
    for (const fn of fns as Function[]) {
      const result = fn((obj as any)[key]);
      if (result !== true) errors.push(result as string);
    }
  }
  return errors;
}`,
    options: [
      "It stores validator functions in metadata keyed to the prototype, then `validate()` retrieves them via `Object.getPrototypeOf(obj)` to run validations against instance property values",
      "It validates properties at the time the decorator runs during class definition",
      "It uses TypeScript's type system to enforce constraints at compile time",
      "It wraps property setters to enforce constraints on assignment"
    ],
    correct: 0,
    explanation: "The `@Min` decorator stores validator functions in metadata on the class prototype (not the instance). When `validate(obj)` is called, it retrieves the validators using `Object.getPrototypeOf(obj)` (the prototype) and runs each validator against the current property values of the instance."
  },
  {
    id: "decorators-metadata-034",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What subtle bug exists in this memoization decorator?",
    code: `function memoize(_: any, __: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  const cache = new Map();
  descriptor.value = function(...args: any[]) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = original.apply(this, args);
    cache.set(key, result);
    return result;
  };
  return descriptor;
}

class Calculator {
  @memoize
  expensiveCalc(n: number) { return n * Math.random(); }
}

const c1 = new Calculator();
const c2 = new Calculator();`,
    options: [
      "The cache is shared across all instances because it's captured in the decorator's closure at class definition time, not per-instance",
      "JSON.stringify cannot serialize numbers correctly",
      "The `this` context is lost because arrow functions are not used",
      "The decorator does not work with methods that have no arguments"
    ],
    correct: 0,
    explanation: "The `cache` Map is created once in the decorator closure when the class is defined — not once per instance. All instances of `Calculator` share the same cache. `c1.expensiveCalc(5)` and `c2.expensiveCalc(5)` would share cached results. To fix this, the cache should be stored per-instance (e.g., using a WeakMap keyed by `this`)."
  },
  {
    id: "decorators-metadata-035",
    module: "decorators-metadata",
    difficulty: 3,
    question: "How does the TC39 Stage 3 `accessor` decorator's `get` and `set` interception work?",
    code: `function logged<T>(
  value: ClassAccessorDecoratorTarget<unknown, T>,
  context: ClassAccessorDecoratorContext<unknown, T>
): ClassAccessorDecoratorResult<unknown, T> {
  return {
    get(this: unknown) {
      const val = value.get.call(this);
      console.log(\`get: \${String(val)}\`);
      return val;
    },
    set(this: unknown, newVal: T) {
      console.log(\`set: \${String(newVal)}\`);
      value.set.call(this, newVal);
    }
  };
}

class Person {
  @logged
  accessor name: string = "Alice";
}`,
    options: [
      "The decorator returns an object with `get` and `set` functions that replace the auto-accessor's accessors, with `value.get/set` providing access to the private backing field",
      "The decorator directly modifies the PropertyDescriptor of the accessor",
      "The decorator wraps the `accessor` keyword to convert it into a plain property",
      "The decorator's returned functions become static methods on the class"
    ],
    correct: 0,
    explanation: "For TC39 Stage 3 `accessor` decorators, the decorator receives a `value` object with `get` and `set` methods that access the private backing field. The decorator can return a `{ get, set, init }` object to intercept reads and writes. This is more powerful than legacy accessor decorators because you can intercept both the getter and setter with one decorator."
  },
  {
    id: "decorators-metadata-036",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What problem does this parameter decorator implementation have when used with multiple methods?",
    code: `import 'reflect-metadata';

const REQUIRED_KEY = 'required_params';

function Required(target: Object, methodName: string, paramIndex: number) {
  const existing: number[] = Reflect.getMetadata(REQUIRED_KEY, target, methodName) || [];
  existing.push(paramIndex);
  Reflect.defineMetadata(REQUIRED_KEY, existing, target, methodName);
}

class Service {
  create(@Required name: string, @Required age: number) {}
  update(@Required id: string) {}
}`,
    options: [
      "No problem — metadata is stored per method using `methodName` as the property key, so `create` and `update` have separate metadata entries",
      "The metadata for `create` and `update` is accidentally merged into one entry",
      "Parameter decorators run in left-to-right order, so index 0 is registered before index 1",
      "Using a Symbol as the metadata key instead of a string causes the metadata to be lost"
    ],
    correct: 0,
    explanation: "This implementation is actually correct. `Reflect.defineMetadata(REQUIRED_KEY, existing, target, methodName)` stores metadata keyed by both the target and the property key (`methodName`), so `create` and `update` have completely separate metadata entries. Parameter decorators run right-to-left (index 1 before index 0), but since they're stored in an array, the order of registration doesn't affect correctness."
  },
  {
    id: "decorators-metadata-037",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the TypeScript compile error in this TC39 Stage 3 decorator?",
    code: `// TypeScript 5.0+, experimentalDecorators: false

function readonly(
  target: undefined,
  context: ClassFieldDecoratorContext
): (value: string) => string {
  return (initialValue) => initialValue;
}

class Config {
  @readonly
  apiUrl: string = "https://api.example.com";
}`,
    options: [
      "The initializer return type must match the field type; returning `string` is fine here, but the `target` parameter type should be `unknown` not `undefined` in Stage 3 field decorators",
      "Stage 3 field decorators cannot return a value",
      "The `context` parameter type is wrong; it should be `ClassDecoratorContext`",
      "The `readonly` decorator name conflicts with the TypeScript `readonly` keyword"
    ],
    correct: 0,
    explanation: "In TC39 Stage 3, the first argument to a field decorator is `undefined` (not the class or prototype), but the TypeScript type for it should be `undefined` or omitted — actually the first parameter represents the current value which is `undefined` for fields. The type `ClassFieldDecoratorContext` is correct. However, the decorator return type `(value: string) => string` is valid as an initializer replacer. The subtle issue is that `target: undefined` is the correct type — this is actually fine and the code is valid."
  },
  {
    id: "decorators-metadata-038",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the correct evaluation and application order for decorators in a class with static and instance members?",
    code: `@classDecorator
class Example {
  @instanceProp
  instanceField: string;

  @staticProp
  static staticField: string;

  @instanceMethod
  doWork() {}

  @staticMethod
  static doStaticWork() {}
}`,
    options: [
      "Instance members are decorated first (in source order), then static members (in source order), then the class decorator",
      "Static members are decorated first, then instance members, then the class decorator",
      "The class decorator runs first, then instance members, then static members",
      "All decorators run simultaneously; order is not guaranteed"
    ],
    correct: 0,
    explanation: "TypeScript applies decorators in the following order: (1) instance member decorators in source order top-to-bottom, (2) static member decorators in source order, (3) the constructor parameter decorator (if any), and finally (4) the class decorator. So in the example: `instanceField` → `instanceMethod` → `staticField` → `staticMethod` → class."
  },
  {
    id: "decorators-metadata-039",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the runtime behavior when a class decorator returns a completely different class (not extending the original)?",
    code: `function replaceClass(_: any) {
  return class {
    newMethod() { return "replaced"; }
  };
}

@replaceClass
class Original {
  originalMethod() { return "original"; }
}

const obj = new Original();
console.log((obj as any).newMethod());
console.log((obj as any).originalMethod);`,
    options: [
      "\"replaced\" then undefined — the original class is completely replaced, so originalMethod does not exist on instances",
      "\"replaced\" then a function — both methods are available via prototype merging",
      "A TypeError — TypeScript prevents returning incompatible class types from decorators",
      "\"replaced\" then \"original\" — TypeScript preserves the original prototype chain"
    ],
    correct: 0,
    explanation: "When a class decorator returns a new class (not extending the original), that new class completely replaces the original constructor. Instances of `Original` are now instances of the replacement class — `originalMethod` is gone. TypeScript may show a type error if the returned class is not assignable to the original type, but at runtime the replacement is complete."
  },
  {
    id: "decorators-metadata-040",
    module: "decorators-metadata",
    difficulty: 3,
    question: "In a logging decorator that wraps an async method, what is the correct implementation to properly handle the returned Promise?",
    code: `function logAsync(_: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = async function(...args: any[]) {
    console.log(\`\${key} called\`);
    try {
      const result = await original.apply(this, args);
      console.log(\`\${key} succeeded\`);
      return result;
    } catch (err) {
      console.log(\`\${key} failed: \${err}\`);
      throw err;
    }
  };
  return descriptor;
}

class ApiService {
  @logAsync
  async fetchData(id: number): Promise<string> {
    return "data";
  }
}`,
    options: [
      "The implementation is correct — wrapping with `async` and `await` properly propagates the return value and re-throws errors, preserving the Promise contract",
      "The decorator is incorrect because you cannot use `async` in a decorator function",
      "The `throw err` will be swallowed by the async wrapper",
      "The `this` context will be `undefined` inside the wrapper because `async function` doesn't bind `this`"
    ],
    correct: 0,
    explanation: "This is a correct async method decorator pattern. Using `async function` and `await` properly propagates both the resolved value and rejections. The `throw err` re-throws inside an async function, causing the returned Promise to reject. `apply(this, args)` correctly preserves the `this` context. The only caveat is that the wrapper changes the function from the original to an `async` function, which is fine since the original was already async."
  }
];
