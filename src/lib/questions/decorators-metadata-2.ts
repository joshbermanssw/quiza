import { Question } from "@/types";

export const decoratorsMetadataQuestions2: Question[] = [
  {
    id: "decorators-metadata-041",
    module: "decorators-metadata",
    difficulty: 1,
    question: "In the TC39 Stage 3 decorator proposal, what is the second argument passed to a class decorator?",
    code: `function myDecorator(value: Function, context: ClassDecoratorContext) {
  console.log(context.kind); // ?
}

@myDecorator
class Foo {}`,
    options: [
      "A ClassDecoratorContext object with kind, name, and addInitializer",
      "The class prototype",
      "A PropertyDescriptor for the class",
      "undefined — class decorators only receive the constructor"
    ],
    correct: 0,
    explanation: "In the Stage 3 decorator proposal, every decorator receives two arguments: the decorated value and a context object. For class decorators the context is a `ClassDecoratorContext` which has `kind: 'class'`, an optional `name`, and an `addInitializer` method."
  },
  {
    id: "decorators-metadata-042",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What is `context.kind` for a Stage 3 method decorator?",
    code: `function log(fn: Function, context: ClassMethodDecoratorContext) {
  console.log(context.kind);
  return fn;
}

class Calc {
  @log
  add(a: number, b: number) { return a + b; }
}`,
    options: [
      "\"method\"",
      "\"function\"",
      "\"accessor\"",
      "\"property\""
    ],
    correct: 0,
    explanation: "The `context.kind` property identifies what kind of element is being decorated. For a method decorator it is always the string `\"method\"`. Other valid values include `\"class\"`, `\"field\"`, `\"getter\"`, `\"setter\"`, and `\"accessor\"`."
  },
  {
    id: "decorators-metadata-043",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What does `context.addInitializer` allow you to do in a Stage 3 decorator?",
    code: `function bound(fn: Function, context: ClassMethodDecoratorContext) {
  context.addInitializer(function(this: any) {
    this[context.name as string] = fn.bind(this);
  });
  return fn;
}`,
    options: [
      "Register a function that runs during class instance initialization",
      "Add a new method to the class prototype",
      "Define metadata that persists after tree-shaking",
      "Defer decorator application until the first method call"
    ],
    correct: 0,
    explanation: "`context.addInitializer` registers a callback that is called during class instantiation (or, for static members, during class definition). This is the Stage 3 mechanism for code that previously required running inside the decorator before returning — it runs with `this` set to the new instance."
  },
  {
    id: "decorators-metadata-044",
    module: "decorators-metadata",
    difficulty: 1,
    question: "How is a Stage 3 field decorator different from a legacy property decorator?",
    code: `// Stage 3 field decorator
function double(_: undefined, context: ClassFieldDecoratorContext) {
  return function(this: any, initialValue: number) {
    return initialValue * 2;
  };
}

class Config {
  @double
  timeout = 5;
}`,
    options: [
      "It can return an initializer function that replaces the field's initial value",
      "It receives the PropertyDescriptor for the field",
      "It receives the target prototype and property name only",
      "It cannot observe the initial value of the field"
    ],
    correct: 0,
    explanation: "A Stage 3 field decorator may return an initializer function. That function is called with the original initial value and `this` set to the new instance; whatever it returns becomes the field's actual starting value. This is fundamentally more powerful than legacy property decorators, which had no way to intercept the initializer."
  },
  {
    id: "decorators-metadata-045",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What TypeScript keyword introduces a class auto-accessor?",
    code: `class Person {
  accessor name: string = "Alice";
}`,
    options: [
      "accessor",
      "auto",
      "observed",
      "reactive"
    ],
    correct: 0,
    explanation: "The `accessor` keyword (added alongside the Stage 3 decorator proposal) declares an auto-accessor: the compiler automatically generates a private backing field plus a getter and setter pair. This allows accessor decorators to wrap the get/set logic cleanly."
  },
  {
    id: "decorators-metadata-046",
    module: "decorators-metadata",
    difficulty: 1,
    question: "Which well-known symbol is used to store decorator metadata on a class in the Stage 3 proposal?",
    options: [
      "Symbol.metadata",
      "Symbol.decoratorMetadata",
      "Symbol.reflect",
      "Symbol.annotations"
    ],
    correct: 0,
    explanation: "The Stage 3 decorator proposal introduces `Symbol.metadata` as the well-known symbol under which metadata is stored on classes. Each class gets a `[Symbol.metadata]` object that decorators can populate via `context.metadata`."
  },
  {
    id: "decorators-metadata-047",
    module: "decorators-metadata",
    difficulty: 1,
    question: "When does `addInitializer` run for a static method decorator?",
    code: `function track(_: Function, context: ClassMethodDecoratorContext) {
  context.addInitializer(function(this: any) {
    console.log("runs when?");
  });
}

class Service {
  @track
  static create() {}
}`,
    options: [
      "Once, when the class definition is evaluated",
      "Each time the static method is called",
      "When the first instance of Service is created",
      "When the module is first imported"
    ],
    correct: 0,
    explanation: "For static members, `addInitializer` callbacks run once during class definition (with `this` set to the class constructor itself), not per-instance. For non-static members they run on each new instance during construction."
  },
  {
    id: "decorators-metadata-048",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What does `context.static` tell you inside a Stage 3 decorator?",
    options: [
      "Whether the decorated element is a static class member",
      "Whether the class itself is sealed",
      "Whether the decorator is applied at the top level",
      "Whether the method has no side effects"
    ],
    correct: 0,
    explanation: "`context.static` is a boolean available on method, getter, setter, field, and accessor decorator contexts. It is `true` when the decorated member is declared with the `static` keyword and `false` for instance members."
  },
  {
    id: "decorators-metadata-049",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What does `context.private` indicate in a Stage 3 decorator context?",
    code: `function log(_: unknown, context: ClassFieldDecoratorContext) {
  if (context.private) {
    console.log("private field");
  }
}

class Box {
  @log
  accessor #value = 0;
}`,
    options: [
      "The decorated member uses JavaScript private field syntax (#name)",
      "The member has the TypeScript `private` keyword modifier",
      "The decorator itself is not exported",
      "The class has a private constructor"
    ],
    correct: 0,
    explanation: "`context.private` is `true` only when the member is a true JavaScript private field (using `#` syntax). TypeScript's `private` keyword is erased at runtime and does NOT set `context.private` to `true`."
  },
  {
    id: "decorators-metadata-050",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What are the three arguments a Stage 3 accessor decorator receives?",
    code: `function reactive(
  target: ClassAccessorDecoratorTarget<unknown, number>,
  context: ClassAccessorDecoratorContext
) { /* ... */ }

class Counter {
  @reactive
  accessor count = 0;
}`,
    options: [
      "A target object with get/set/init, and a context object",
      "The class constructor, the property name, and a PropertyDescriptor",
      "The getter function, the setter function, and the context",
      "The class prototype, the key, and the initial value"
    ],
    correct: 0,
    explanation: "An accessor decorator receives a `target` of type `ClassAccessorDecoratorTarget<This, Value>` — an object with `get`, `set`, and `init` methods — plus a `ClassAccessorDecoratorContext`. The decorator may return a `ClassAccessorDecoratorResult` with replacement `get`, `set`, and/or `init`."
  },
  {
    id: "decorators-metadata-051",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What must a Stage 3 method decorator return if it wants to replace the method?",
    code: `function memoize(fn: (...args: any[]) => any, context: ClassMethodDecoratorContext) {
  const cache = new Map();
  return function(this: any, ...args: any[]) {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn.apply(this, args));
    return cache.get(key);
  };
}`,
    options: [
      "A new function with the same signature",
      "A PropertyDescriptor with a value property",
      "A class that extends the original",
      "Nothing — method decorators cannot replace methods in Stage 3"
    ],
    correct: 0,
    explanation: "In the Stage 3 proposal a method decorator replaces the method by returning a new function. The returned function must be compatible with the original. Returning `undefined` (or nothing) leaves the original method unchanged."
  },
  {
    id: "decorators-metadata-052",
    module: "decorators-metadata",
    difficulty: 1,
    question: "Which `context` property gives you the name of the decorated class member at runtime?",
    options: [
      "context.name",
      "context.key",
      "context.propertyKey",
      "context.identifier"
    ],
    correct: 0,
    explanation: "`context.name` is the name of the decorated element. For public members it is a `string`; for private fields it is a `string` prefixed with `#`. It replaces the `propertyKey` parameter of legacy decorators."
  },
  {
    id: "decorators-metadata-053",
    module: "decorators-metadata",
    difficulty: 1,
    question: "What is the value of `context.kind` for a decorator applied to a `get` accessor?",
    code: `function track(_: Function, context: any) {
  console.log(context.kind);
}

class Temp {
  #celsius = 0;
  @track
  get fahrenheit() { return this.#celsius * 9/5 + 32; }
}`,
    options: [
      "\"getter\"",
      "\"accessor\"",
      "\"method\"",
      "\"get\""
    ],
    correct: 0,
    explanation: "Stage 3 distinguishes between auto-accessors (`kind: 'accessor'`) and manually written getters/setters. A `get` accessor has `context.kind === 'getter'` and a `set` accessor has `context.kind === 'setter'`."
  },
  {
    id: "decorators-metadata-054",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What does the following Stage 3 auto-accessor decorator print when `new Box().value` is read?",
    code: `function logged(
  target: ClassAccessorDecoratorTarget<Box, number>,
  _: ClassAccessorDecoratorContext
): ClassAccessorDecoratorResult<Box, number> {
  return {
    get(this: Box) {
      const v = target.get.call(this);
      console.log("get:", v);
      return v;
    },
    set(this: Box, val: number) {
      console.log("set:", val);
      target.set.call(this, val);
    },
  };
}

class Box {
  @logged
  accessor value = 42;
}

const b = new Box();
b.value;`,
    options: [
      "get: 42",
      "set: 42  then  get: 42",
      "get: undefined",
      "Nothing — the decorator does not intercept reads"
    ],
    correct: 0,
    explanation: "The `init` is not overridden, so the backing field is set to 42 silently. Reading `b.value` calls the replacement getter, which calls `target.get.call(this)` (returning 42) and logs `\"get: 42\"`. The `set` path is never triggered here."
  },
  {
    id: "decorators-metadata-055",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the purpose of the `init` function in a `ClassAccessorDecoratorResult`?",
    code: `function double(
  target: ClassAccessorDecoratorTarget<any, number>,
  _: ClassAccessorDecoratorContext
): ClassAccessorDecoratorResult<any, number> {
  return {
    init(value: number) { return value * 2; },
  };
}

class Cfg {
  @double
  accessor timeout = 5;
}

console.log(new Cfg().timeout); // ?`,
    options: [
      "Transform the initial value stored in the backing field — outputs 10",
      "Transform the value every time the getter is called — outputs 10",
      "It is called during class definition, not instantiation — outputs 5",
      "Replace the setter — outputs 5"
    ],
    correct: 0,
    explanation: "The `init` function returned from an accessor decorator is called during instance initialization with the declared initial value; its return value becomes the value stored in the private backing field. So `timeout` starts as `5 * 2 = 10`."
  },
  {
    id: "decorators-metadata-056",
    module: "decorators-metadata",
    difficulty: 2,
    question: "Which of the following correctly uses `context.metadata` to attach metadata in a Stage 3 decorator?",
    code: `function role(r: string) {
  return function(_: unknown, context: ClassMethodDecoratorContext) {
    (context.metadata as Record<string, string[]>)[context.name as string] = [r];
  };
}

@role("admin")   // ← this won't compile — why?`,
    options: [
      "@role is applied to the class but role's decorator targets a method, causing a type mismatch",
      "context.metadata is read-only",
      "Decorator factories are not allowed in Stage 3",
      "context.name is undefined for class decorators"
    ],
    correct: 0,
    explanation: "`role` returns a `ClassMethodDecoratorContext`-compatible decorator, but here it is applied directly to the class. TypeScript will reject this because a class decorator must accept a `ClassDecoratorContext`, not a `ClassMethodDecoratorContext`. The shape of the context object differs."
  },
  {
    id: "decorators-metadata-057",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What does `Symbol.metadata` look like on a subclass relative to its parent in the Stage 3 proposal?",
    code: `function tag(_: unknown, ctx: ClassDecoratorContext) {
  (ctx.metadata as any).tag = ctx.name;
}

@tag
class Animal {}

@tag
class Dog extends Animal {}

console.log(Object.getPrototypeOf(Dog[Symbol.metadata]) === Animal[Symbol.metadata]); // ?`,
    options: [
      "true — the subclass metadata object's prototype is the parent's metadata object",
      "false — each class gets an isolated metadata object with no inheritance",
      "true — but only when using reflect-metadata",
      "ReferenceError — Symbol.metadata is not defined in TypeScript 5"
    ],
    correct: 0,
    explanation: "The Stage 3 proposal specifies that each class's `[Symbol.metadata]` object has its parent class's `[Symbol.metadata]` as its prototype, forming a prototype chain. This allows metadata to be inherited unless explicitly overridden, just like prototype inheritance for methods."
  },
  {
    id: "decorators-metadata-058",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the output of this Stage 3 field decorator code?",
    code: `function clamp(min: number, max: number) {
  return function(_: undefined, ctx: ClassFieldDecoratorContext) {
    return function(this: any, initial: number) {
      return Math.min(Math.max(initial, min), max);
    };
  };
}

class Volume {
  @clamp(0, 100)
  level = 150;
}

console.log(new Volume().level);`,
    options: [
      "100",
      "150",
      "0",
      "undefined"
    ],
    correct: 0,
    explanation: "The field decorator returns an initializer function. When `new Volume()` runs, the initializer is called with the declared initial value `150`. `Math.min(Math.max(150, 0), 100)` = `Math.min(150, 100)` = `100`. So `level` is clamped to `100`."
  },
  {
    id: "decorators-metadata-059",
    module: "decorators-metadata",
    difficulty: 2,
    question: "Which TypeScript version first shipped stable support for the TC39 Stage 3 decorator syntax (without `experimentalDecorators`)?",
    options: [
      "TypeScript 5.0",
      "TypeScript 4.9",
      "TypeScript 4.7",
      "TypeScript 5.2"
    ],
    correct: 0,
    explanation: "TypeScript 5.0 introduced support for the TC39 Stage 3 decorator proposal as the new default decorator behavior. The legacy `experimentalDecorators` mode still exists but the two modes are incompatible and cannot be mixed in a single compilation."
  },
  {
    id: "decorators-metadata-060",
    module: "decorators-metadata",
    difficulty: 2,
    question: "In the Stage 3 proposal, what does `context.access` provide for a field decorator?",
    code: `function observe(_: undefined, ctx: ClassFieldDecoratorContext) {
  return function(this: any, value: any) {
    ctx.access.get; // ?
    return value;
  };
}`,
    options: [
      "An object with get/set functions to read and write the field on any instance",
      "A reference to the field's PropertyDescriptor",
      "The initial value of the field",
      "A Proxy around the field"
    ],
    correct: 0,
    explanation: "`context.access` is an object that has `get(instance)` and/or `set(instance, value)` methods, allowing decorators to read or write the decorated member on any instance without knowing its name. For private fields this is the only external way to access the value."
  },
  {
    id: "decorators-metadata-061",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What happens if a Stage 3 field decorator returns something other than a function or `undefined`?",
    code: `function bad(_: undefined, _ctx: ClassFieldDecoratorContext) {
  return 42; // ← number, not a function
}

class Foo {
  @bad
  x = 1;
}`,
    options: [
      "A TypeError is thrown at class definition time",
      "The field is initialized to 42",
      "The return value is silently ignored",
      "TypeScript emits a compile-time error only, no runtime effect"
    ],
    correct: 0,
    explanation: "The Stage 3 spec requires that a field decorator either returns a function (used as the new initializer) or `undefined`. Any other return value causes a `TypeError` to be thrown when the class definition is evaluated — not just a compile-time warning."
  },
  {
    id: "decorators-metadata-062",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is a mixin decorator and what TypeScript pattern does it use?",
    code: `type Constructor<T = {}> = new (...args: any[]) => T;

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    timestamp = Date.now();
  };
}

function Activatable<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    isActive = false;
    activate() { this.isActive = true; }
  };
}

class User {
  name = "";
}

const TimestampedUser = Timestamped(User);
const ActivatableTimestampedUser = Activatable(TimestampedUser);`,
    options: [
      "A function that takes a base class and returns an extended class, composing behaviors without multi-inheritance",
      "A decorator that merges two class prototypes directly at runtime",
      "A parameterized class decorator that replaces the entire constructor chain",
      "A TypeScript-only compile-time construct with no runtime representation"
    ],
    correct: 0,
    explanation: "Mixin decorators are higher-order functions following the `<TBase extends Constructor>(Base: TBase) => class extends Base { ... }` pattern. They compose behaviors by returning a new class that extends the provided base, enabling multiple-inheritance-like composition without actual multiple inheritance."
  },
  {
    id: "decorators-metadata-063",
    module: "decorators-metadata",
    difficulty: 2,
    question: "In a dependency injection container using decorators, what does the `@Injectable` decorator typically store and where?",
    code: `import 'reflect-metadata';

function Injectable(): ClassDecorator {
  return (target) => {
    const params = Reflect.getMetadata('design:paramtypes', target) ?? [];
    Reflect.defineMetadata('injectable:params', params, target);
  };
}

@Injectable()
class AuthService {
  constructor(private db: DatabaseService) {}
}`,
    options: [
      "The constructor parameter types, stored as metadata on the class constructor",
      "The class instance, stored in a global singleton registry",
      "The class name, stored in a WeakMap keyed by the class",
      "The decorator arguments, stored as a static property on the class"
    ],
    correct: 0,
    explanation: "With `emitDecoratorMetadata` enabled, TypeScript emits `design:paramtypes` metadata containing the constructor parameter types as an array of constructor references. `@Injectable` reads this and re-stores it so the DI container can resolve and inject dependencies automatically."
  },
  {
    id: "decorators-metadata-064",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the correct way to compose multiple validation decorators so they all run on a single property?",
    code: `class CreateUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  username: string = "";
}`,
    options: [
      "Stack them — each decorator is applied bottom-up, accumulating validation rules in metadata",
      "Wrap them in a single ValidateAll([IsString(), MinLength(3), MaxLength(20)]) call",
      "Only the last (top) decorator is active; earlier ones are overwritten",
      "Compose them into one decorator using a pipe function before applying"
    ],
    correct: 0,
    explanation: "Multiple validation decorators can be stacked on a property. They are applied bottom-up, each one typically appending to a metadata array keyed to that property on the class. The validation runner then reads all accumulated rules from the metadata and checks them."
  },
  {
    id: "decorators-metadata-065",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What constraint must a TypeScript Stage 3 class decorator satisfy to be type-safe when it returns a new class?",
    code: `function withId<T extends abstract new (...args: any[]) => {}>(
  Base: T,
  _: ClassDecoratorContext
) {
  return class extends Base {
    id = crypto.randomUUID();
  };
}

@withId
class Product { name = ""; }

// Is Product.id accessible?`,
    options: [
      "Yes — TypeScript 5.2+ infers the augmented type from the decorator's return type",
      "No — TypeScript never infers added properties from class decorators",
      "Only if the decorator is generic and explicitly annotated with the added properties",
      "Only when experimentalDecorators is enabled"
    ],
    correct: 0,
    explanation: "TypeScript 5.2 introduced the ability to infer types added by class decorators. When the decorator function is typed to return a class that extends the input, TypeScript merges the added properties into the decorated class's type. So `new Product().id` is typed as `string`."
  },
  {
    id: "decorators-metadata-066",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What does `context.access.get` do when called inside an `addInitializer` callback?",
    code: `function logInitial(_: undefined, ctx: ClassFieldDecoratorContext) {
  ctx.addInitializer(function(this: any) {
    const val = ctx.access.get(this);
    console.log("initial:", val);
  });
}

class Config {
  @logInitial
  timeout = 30;
}

new Config(); // ?`,
    options: [
      "Reads the already-initialized field value — logs \"initial: 30\"",
      "Throws because the field is not yet initialized when addInitializer runs",
      "Returns undefined because addInitializer runs before field initializers",
      "Logs \"initial: undefined\" because access.get only works after construction"
    ],
    correct: 0,
    explanation: "`addInitializer` callbacks run after all field initializers for that class have been applied (for instance initializers). So by the time the callback fires, `timeout` is already `30` and `ctx.access.get(this)` correctly returns `30`."
  },
  {
    id: "decorators-metadata-067",
    module: "decorators-metadata",
    difficulty: 2,
    question: "What is the runtime effect of using the `accessor` keyword without any decorator?",
    code: `class Slider {
  accessor position = 0;
}

const s = new Slider();
s.position = 5;
console.log(s.position);`,
    options: [
      "Creates a private backing field and public get/set — prints 5",
      "Creates a plain public field — prints 5 but with no getter/setter",
      "Throws a TypeError because accessor requires a decorator",
      "Compiles but position is read-only — throws on assignment"
    ],
    correct: 0,
    explanation: "The `accessor` keyword always compiles to a private backing field (`#position`) with a public getter and setter, regardless of whether a decorator is applied. The decorator is optional. The output is `5` — the setter stores the value and the getter returns it."
  },
  {
    id: "decorators-metadata-068",
    module: "decorators-metadata",
    difficulty: 2,
    question: "Which of these best describes `context.metadata` thread-safety across multiple decorators on the same class?",
    code: `function a(_: unknown, ctx: ClassMethodDecoratorContext) {
  (ctx.metadata as any).from = "a";
}
function b(_: unknown, ctx: ClassMethodDecoratorContext) {
  (ctx.metadata as any).from = "b";
}

class Svc {
  @a
  @b
  run() {}
}

console.log((Svc[Symbol.metadata] as any).from); // ?`,
    options: [
      "\"a\" — decorators run bottom-up so @b writes first then @a overwrites",
      "\"b\" — decorators run top-down so @a writes first then @b overwrites",
      "undefined — metadata writes are isolated per decorator",
      "A TypeError because two decorators cannot share the same metadata object"
    ],
    correct: 0,
    explanation: "All decorators on the same class share the same `context.metadata` object. They are applied bottom-up: `b` runs first (writes `from: 'b'`), then `a` runs (overwrites with `from: 'a'`). The final value is `\"a\"`."
  },
  {
    id: "decorators-metadata-069",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the output of this addInitializer ordering test?",
    code: `const log: string[] = [];

function d1(_: unknown, ctx: ClassDecoratorContext) {
  ctx.addInitializer(() => log.push("d1 init"));
}
function d2(_: unknown, ctx: ClassDecoratorContext) {
  ctx.addInitializer(() => log.push("d2 init"));
}

@d1
@d2
class App {}

new App();
console.log(log.join(", "));`,
    options: [
      "\"d2 init, d1 init\"",
      "\"d1 init, d2 init\"",
      "\"d1 init\" only — d2 initializer is overwritten",
      "The order is non-deterministic"
    ],
    correct: 0,
    explanation: "Class decorators are applied bottom-up: `d2` runs first (registering its initializer), then `d1` runs (registering its initializer). Initializers are flushed in the order they were registered — i.e., also bottom-up. So `d2 init` fires before `d1 init`."
  },
  {
    id: "decorators-metadata-070",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What does `context.access` enable for private class fields that no other mechanism provides?",
    code: `function expose(ctx: ClassFieldDecoratorContext) {
  return ctx.access; // { get(o): T, set(o, v): void }
}

class Counter {
  @((_: undefined, ctx: ClassFieldDecoratorContext<Counter, number>) => {
    (Counter as any).__access = ctx.access;
  })
  #count = 0;
}

const c = new Counter();
(Counter as any).__access.set(c, 99);
console.log((Counter as any).__access.get(c)); // ?`,
    options: [
      "99 — context.access is the only way to externally read/write a private # field",
      "0 — private fields cannot be mutated externally even via decorators",
      "TypeError — access.set throws for private fields",
      "undefined — context.access.get returns undefined for private fields"
    ],
    correct: 0,
    explanation: "`context.access` provides closure-captured getter and setter functions created by the engine before the field is made private. They are the only sanctioned external interface to a `#private` field after class definition. This is intentionally designed for DI, serialization, and testing frameworks."
  },
  {
    id: "decorators-metadata-071",
    module: "decorators-metadata",
    difficulty: 3,
    question: "How can you implement a type-safe DI token pattern using TypeScript decorators and `Symbol`?",
    code: `const TOKEN = Symbol("HttpClient");

interface IHttpClient { get(url: string): Promise<any>; }

function Inject(token: symbol) {
  return function(_: undefined, ctx: ClassFieldDecoratorContext) {
    ctx.addInitializer(function(this: any) {
      this[ctx.name as string] = container.resolve(token);
    });
  };
}

class UserService {
  @Inject(TOKEN)
  private client!: IHttpClient;
}`,
    options: [
      "The decorator stores the token and resolves the dependency at instance creation time via addInitializer",
      "The decorator stores the token in reflect-metadata and the container reads design:type at call time",
      "TypeScript automatically maps the symbol to the IHttpClient type via declaration merging",
      "The pattern requires experimentalDecorators because Stage 3 field decorators cannot access this"
    ],
    correct: 0,
    explanation: "The `@Inject(TOKEN)` factory returns a field decorator. It uses `ctx.addInitializer` to schedule a callback that runs during instance construction, resolves the token from a container, and assigns it to the field by name. This is a fully Stage 3-compatible DI pattern requiring no `emitDecoratorMetadata`."
  },
  {
    id: "decorators-metadata-072",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the output of this decorator return-type constraint test?",
    code: `function ensureString(
  fn: (...args: any[]) => any,
  _: ClassMethodDecoratorContext
) {
  return function(this: any, ...args: any[]) {
    const result = fn.apply(this, args);
    if (typeof result !== "string") throw new TypeError("must return string");
    return result;
  };
}

class Formatter {
  @ensureString
  format(n: number): string {
    return n as unknown as any; // returns number at runtime
  }
}

try {
  new Formatter().format(42);
  console.log("ok");
} catch (e: any) {
  console.log(e.message);
}`,
    options: [
      "\"must return string\"",
      "\"ok\"",
      "A compile-time error — the decorator return type is incompatible",
      "\"42\""
    ],
    correct: 0,
    explanation: "The type cast bypasses TypeScript's checks so no compile error occurs. At runtime, `format` returns the number `42`. The decorator wrapper checks `typeof result !== 'string'`, which is `true`, so it throws `TypeError('must return string')`. The catch block logs the message."
  },
  {
    id: "decorators-metadata-073",
    module: "decorators-metadata",
    difficulty: 3,
    question: "Why does the following Stage 3 decorator cause a TypeScript compile error?",
    code: `function uppercase(
  value: (this: any) => string,
  context: ClassGetterDecoratorContext
) {
  return function(this: any): string {
    return value.call(this).toUpperCase();
  };
}

class Greeter {
  @uppercase
  get greeting(): number { // ← return type is number
    return 42 as unknown as number;
  }
}`,
    options: [
      "The decorator signature expects the getter to return string, but greeting returns number — type mismatch",
      "Stage 3 getter decorators cannot return a replacement function",
      "The accessor keyword is required before greeting",
      "context.kind should be 'accessor', not 'getter'"
    ],
    correct: 0,
    explanation: "TypeScript checks that the decorated value's type matches the decorator's first parameter type. `uppercase` declares it decorates `(this: any) => string`, but `greeting` has return type `number`. TypeScript emits a type error because `() => number` is not assignable to `() => string`."
  },
  {
    id: "decorators-metadata-074",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is printed by this metadata inheritance example?",
    code: `function mark(label: string) {
  return function(_: unknown, ctx: ClassDecoratorContext) {
    (ctx.metadata as any).label = label;
  };
}

@mark("animal")
class Animal {}

@mark("dog")
class Dog extends Animal {}

console.log((Dog[Symbol.metadata] as any).label);
console.log((Animal[Symbol.metadata] as any).label);`,
    options: [
      "\"dog\" then \"animal\"",
      "\"dog\" then \"dog\"",
      "\"animal\" then \"animal\"",
      "undefined then \"animal\""
    ],
    correct: 0,
    explanation: "`Dog[Symbol.metadata]` is a new object whose prototype is `Animal[Symbol.metadata]`. `@mark('dog')` writes `label: 'dog'` on `Dog`'s own metadata object. `Animal[Symbol.metadata]` has its own `label: 'animal'` property. So the reads return `'dog'` and `'animal'` respectively."
  },
  {
    id: "decorators-metadata-075",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What does this mixin + decorator composition produce?",
    code: `type Ctor<T = {}> = new (...a: any[]) => T;

function Serializable<B extends Ctor>(Base: B) {
  return class extends Base {
    serialize() { return JSON.stringify(this); }
  };
}

function entity(_: Function, ctx: ClassDecoratorContext) {
  (ctx.metadata as any).isEntity = true;
}

@entity
class Product extends Serializable(class { name = ""; price = 0; }) {}

console.log((Product[Symbol.metadata] as any).isEntity);
console.log(new Product().serialize());`,
    options: [
      "true  then  {\"name\":\"\",\"price\":0}",
      "undefined  then  {}",
      "true  then  TypeError (serialize is not a function)",
      "false  then  {\"name\":\"\",\"price\":0}"
    ],
    correct: 0,
    explanation: "`Serializable` wraps an anonymous base class adding `serialize`. `Product` extends that, then `@entity` sets `isEntity: true` on `Product[Symbol.metadata]`. A new `Product` inherits `serialize`, and `JSON.stringify` picks up the own enumerable properties from the anonymous base."
  },
  {
    id: "decorators-metadata-076",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What subtle bug exists in this validation decorator when validators share state?",
    code: `const rules: string[] = [];

function validate(rule: string) {
  return function(_: undefined, _ctx: ClassFieldDecoratorContext) {
    rules.push(rule);
  };
}

class FormA {
  @validate("required")
  name: string = "";
}

class FormB {
  @validate("email")
  email: string = "";
}

console.log(rules); // ?`,
    options: [
      "[\"required\", \"email\"] — rules is module-level so all classes share it, causing cross-contamination",
      "[\"required\"] — each class resets the shared array",
      "[\"email\"] — later class overwrites earlier entries",
      "[] — field decorators run lazily, not at class definition"
    ],
    correct: 0,
    explanation: "The `rules` array is declared at module scope and never reset. Every `@validate` call pushes into the same array regardless of class. The correct pattern stores rules per-class using a `WeakMap` or `Map` keyed by the target class, often accessed via `ctx.metadata`."
  },
  {
    id: "decorators-metadata-077",
    module: "decorators-metadata",
    difficulty: 3,
    question: "How does the Stage 3 proposal handle a decorator that is applied to both the getter and setter of the same property name?",
    code: `function track(fn: Function, ctx: ClassGetterDecoratorContext | ClassSetterDecoratorContext) {
  return function(this: any, ...args: any[]) {
    console.log(ctx.kind, ctx.name);
    return (fn as any).apply(this, args);
  };
}

class Temp {
  #c = 0;
  @track get celsius() { return this.#c; }
  @track set celsius(v: number) { this.#c = v; }
}`,
    options: [
      "Each accessor is decorated independently — two separate decorator calls with kind 'getter' and 'setter'",
      "Only the getter decorator is applied; the setter shares it automatically",
      "TypeScript raises an error — the same decorator cannot be applied to both get and set",
      "The accessor keyword must be used instead; individual get/set cannot be decorated in Stage 3"
    ],
    correct: 0,
    explanation: "In Stage 3, individual `get` and `set` accessors can each be independently decorated. They are treated as separate elements with `kind: 'getter'` and `kind: 'setter'`. The decorators run independently and can return independent replacement functions. Using `accessor` is a different, auto-paired approach."
  },
  {
    id: "decorators-metadata-078",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the correct way to write a fully type-safe Stage 3 method decorator that preserves the original method's generic signature?",
    code: `function measure<This, Args extends any[], Return>(
  fn: (this: This, ...args: Args) => Return,
  _: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>
): (this: This, ...args: Args) => Return {
  return function(this: This, ...args: Args): Return {
    const start = performance.now();
    const result = fn.apply(this, args);
    console.log(performance.now() - start);
    return result;
  };
}

class Search {
  @measure
  find<T>(items: T[], pred: (x: T) => boolean): T[] {
    return items.filter(pred);
  }
}`,
    options: [
      "Using generic type parameters on the decorator function that capture This, Args, and Return",
      "Using overloads — one overload per method signature the decorator supports",
      "Casting the return value to `any` inside the decorator to avoid inference issues",
      "Using ClassMethodDecoratorContext<any, any> to accept all method shapes"
    ],
    correct: 0,
    explanation: "The fully type-safe pattern binds the decorator's generic parameters `This`, `Args`, and `Return` to the actual method's `this` type, parameter types, and return type via `ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>`. TypeScript infers these at each decoration site, preserving the method's generic signature."
  },
  {
    id: "decorators-metadata-079",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What is the correct TypeScript 5.2+ way to read metadata written by decorators from outside the class?",
    code: `function route(path: string) {
  return function(_: Function, ctx: ClassDecoratorContext) {
    (ctx.metadata as Record<string, string>).path = path;
  };
}

@route("/users")
class UserController {}

// Outside — how do you read 'path'?`,
    options: [
      "(UserController[Symbol.metadata] as Record<string, string>).path",
      "Reflect.getMetadata('path', UserController)",
      "UserController.metadata.path",
      "Symbol.metadata is write-only; you must use Reflect.getMetadata"
    ],
    correct: 0,
    explanation: "In the Stage 3 proposal, metadata is stored on `Class[Symbol.metadata]`. You access it by indexing the class with `Symbol.metadata`. `Reflect.getMetadata` is a separate legacy API from the `reflect-metadata` polyfill and has no relationship to `Symbol.metadata`."
  },
  {
    id: "decorators-metadata-080",
    module: "decorators-metadata",
    difficulty: 3,
    question: "What ordering guarantee exists between field initializers and `addInitializer` callbacks registered by field decorators on the same class?",
    code: `const order: string[] = [];

function track(_: undefined, ctx: ClassFieldDecoratorContext) {
  ctx.addInitializer(function(this: any) {
    order.push("init:" + String(ctx.name));
  });
  return function(this: any, v: any) {
    order.push("field:" + String(ctx.name));
    return v;
  };
}

class Demo {
  @track a = 1;
  @track b = 2;
}

new Demo();
console.log(order.join(", "));`,
    options: [
      "\"field:a, field:b, init:b, init:a\" — fields first top-to-bottom, then initializers bottom-up",
      "\"init:a, field:a, init:b, field:b\" — interleaved per-field",
      "\"field:a, init:a, field:b, init:b\" — each field's decorator initializer runs immediately after its field",
      "\"init:a, init:b, field:a, field:b\" — all addInitializer callbacks precede field initializers"
    ],
    correct: 0,
    explanation: "Field initializer functions (returned by the decorator) run in declaration order as the fields are initialized: `field:a` then `field:b`. `addInitializer` callbacks are collected and run after all field initializers, in the order they were registered (which is bottom-up for stacked decorators, but here each field has one decorator so they are also bottom-up by field order): `init:b` then `init:a`."
  },
];
