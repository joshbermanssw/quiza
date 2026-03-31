import { Question } from "@/types";

export const modulesNamespacesQuestions: Question[] = [
  // --- Difficulty 1 ---
  {
    id: "modules-namespaces-001",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does this export statement produce?",
    code: `export const PI = 3.14;
export function circle(r: number) { return PI * r * r; }`,
    options: [
      "A default export and a named export",
      "Two named exports",
      "A namespace export",
      "A re-export"
    ],
    correct: 1,
    explanation: "Both `const PI` and `function circle` are prefixed with `export`, making them named exports. Named exports can be imported by their exact name using `{ PI, circle }` syntax."
  },
  {
    id: "modules-namespaces-002",
    module: "modules-namespaces",
    difficulty: 1,
    question: "Which import syntax correctly brings in a default export?",
    code: `// math.ts
export default function add(a: number, b: number) { return a + b; }`,
    options: [
      "import { add } from './math';",
      "import add from './math';",
      "import * as add from './math';",
      "import { default } from './math';"
    ],
    correct: 1,
    explanation: "Default exports are imported without curly braces: `import add from './math'`. The local name (`add`) can be anything. Using `{ add }` would look for a named export called `add`, not the default."
  },
  {
    id: "modules-namespaces-003",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `import * as ns from './utils'` create?",
    options: [
      "A copy of all exports merged into the current scope",
      "A namespace object `ns` containing all named exports",
      "A dynamic import that resolves at runtime",
      "An alias for the default export"
    ],
    correct: 1,
    explanation: "The namespace import (`* as ns`) creates a module namespace object. All named exports of `./utils` become properties on `ns`. This object is read-only and live-bound to the module's exports."
  },
  {
    id: "modules-namespaces-004",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What is wrong with this code?",
    code: `export default const PI = 3.14;`,
    options: [
      "You cannot export a const as default",
      "`export default` cannot be combined with `const` in a single statement",
      "PI is not a valid identifier for a default export",
      "Nothing is wrong; this is valid TypeScript"
    ],
    correct: 1,
    explanation: "`export default` cannot be combined with `const`, `let`, or `var` declarations in a single statement. You must either `export default 3.14;` (value) or declare first then `export default PI;` separately."
  },
  {
    id: "modules-namespaces-005",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does a barrel file typically look like?",
    code: `// index.ts
export { foo } from './foo';
export { bar } from './bar';
export { baz } from './baz';`,
    options: [
      "A file that imports and immediately re-exports from multiple modules",
      "A file that contains only type declarations",
      "A file that exports a single namespace",
      "A file that uses only default exports"
    ],
    correct: 0,
    explanation: "A barrel file (commonly `index.ts`) aggregates and re-exports symbols from multiple modules in a directory, providing a single convenient import point for consumers."
  },
  {
    id: "modules-namespaces-006",
    module: "modules-namespaces",
    difficulty: 1,
    question: "Which statement imports a module only for its side effects, without binding any exports?",
    options: [
      "import './polyfill';",
      "import {} from './polyfill';",
      "import * from './polyfill';",
      "require('./polyfill');"
    ],
    correct: 0,
    explanation: "`import './polyfill'` is a side-effect import. It executes the module but does not bind any exported names. This is commonly used for polyfills or CSS files."
  },
  {
    id: "modules-namespaces-007",
    module: "modules-namespaces",
    difficulty: 1,
    question: "How do you rename a named import?",
    code: `// logger.ts
export function log(msg: string) { console.log(msg); }`,
    options: [
      "import log as print from './logger';",
      "import { log: print } from './logger';",
      "import { log as print } from './logger';",
      "import { rename(log, print) } from './logger';"
    ],
    correct: 2,
    explanation: "The `as` keyword renames an import: `import { log as print } from './logger'`. After this, `log` is not in scope — only `print` is."
  },
  {
    id: "modules-namespaces-008",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `export { foo as default }` accomplish?",
    options: [
      "It renames the export to `default` as a named export",
      "It re-exports `foo` as the module's default export",
      "It is a syntax error because you cannot use `as default`",
      "It creates a read-only alias of `foo`"
    ],
    correct: 1,
    explanation: "`export { foo as default }` is valid and exports `foo` as the default export of the module. Consumers can then import it with `import foo from '...'` (or any name)."
  },
  {
    id: "modules-namespaces-009",
    module: "modules-namespaces",
    difficulty: 1,
    question: "Which keyword introduces a TypeScript namespace?",
    code: `___ MyLib {
  export function greet(name: string) { return \`Hello, \${name}\`; }
}`,
    options: [
      "module",
      "namespace",
      "package",
      "declare"
    ],
    correct: 1,
    explanation: "The `namespace` keyword declares a TypeScript namespace. `module` was the old syntax (still accepted) but `namespace` is preferred since TypeScript 1.5 to avoid confusion with ES modules."
  },
  {
    id: "modules-namespaces-010",
    module: "modules-namespaces",
    difficulty: 1,
    question: "How do you access a member exported from a namespace?",
    code: `namespace Shapes {
  export interface Circle { radius: number; }
  export function area(c: Circle) { return Math.PI * c.radius ** 2; }
}`,
    options: [
      "import { area } from Shapes;",
      "Shapes.area({ radius: 5 })",
      "area({ radius: 5 })",
      "using Shapes; area({ radius: 5 });"
    ],
    correct: 1,
    explanation: "Namespace members are accessed with dot notation: `Shapes.area(...)`. Unlike ES module imports, namespace members are not brought into the local scope automatically."
  },
  {
    id: "modules-namespaces-011",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `import type { Foo } from './foo'` do differently than `import { Foo } from './foo'`?",
    options: [
      "It imports Foo only if it is an interface or type alias, not a class",
      "It is a type-only import erased at compile time, never emitted as a runtime import",
      "It prevents Foo from being used as a value anywhere in the file",
      "It imports a copy of the type rather than a reference"
    ],
    correct: 1,
    explanation: "`import type` is always erased by the TypeScript compiler and never emitted to JavaScript. This guarantees no runtime dependency on the module, which is useful for avoiding circular dependencies and improving build-tool tree-shaking."
  },
  {
    id: "modules-namespaces-012",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What is the return type of a dynamic import expression?",
    code: `const m = import('./math');`,
    options: [
      "The module object directly",
      "Promise<typeof import('./math')>",
      "any",
      "Module<typeof import('./math')>"
    ],
    correct: 1,
    explanation: "Dynamic `import()` returns a `Promise` that resolves to the module namespace object. TypeScript types this as `Promise<typeof import('./math')>`, giving you full type information on the resolved value."
  },
  {
    id: "modules-namespaces-013",
    module: "modules-namespaces",
    difficulty: 1,
    question: "Which compiler option controls how TypeScript resolves module paths?",
    options: [
      "target",
      "moduleResolution",
      "baseUrl",
      "lib"
    ],
    correct: 1,
    explanation: "`moduleResolution` in `tsconfig.json` controls the algorithm TypeScript uses to find modules. Common values are `node`, `bundler`, `node16`, and `nodenext`."
  },
  {
    id: "modules-namespaces-014",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What happens when two namespace declarations share the same name?",
    code: `namespace Utils { export function log() {} }
namespace Utils { export function warn() {} }`,
    options: [
      "A compile error: duplicate identifier",
      "The second declaration overwrites the first",
      "They merge into a single namespace containing both members",
      "Only the first declaration is kept"
    ],
    correct: 2,
    explanation: "TypeScript namespaces support declaration merging. Multiple `namespace` blocks with the same name are merged into one, combining all their exported members."
  },
  {
    id: "modules-namespaces-015",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `export * from './helpers'` do?",
    options: [
      "Re-exports all named exports from `./helpers`, but not its default export",
      "Re-exports everything including the default export of `./helpers`",
      "Creates a namespace object from `./helpers`",
      "Copies the source of `./helpers` into the current file"
    ],
    correct: 0,
    explanation: "`export *` re-exports all named exports from the specified module. Crucially, it does NOT re-export the default export. To re-export a default you must be explicit: `export { default } from './helpers'`."
  },
  {
    id: "modules-namespaces-016",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `/// <reference path=\"./utils.ts\" />` do?",
    options: [
      "Imports the module at runtime like `import`",
      "Tells the TypeScript compiler to include `utils.ts` in the compilation",
      "Declares an ambient module for `utils.ts`",
      "Creates a namespace alias for `utils.ts`"
    ],
    correct: 1,
    explanation: "Triple-slash reference directives instruct the TypeScript compiler to include another file in the compilation. They are used in scripts (non-module files) and are distinct from ES module `import` statements."
  },
  {
    id: "modules-namespaces-017",
    module: "modules-namespaces",
    difficulty: 1,
    question: "A file has no `import` or `export` statements. How does TypeScript treat it?",
    options: [
      "As an ES module with an empty exports object",
      "As a script, where all declarations are in the global scope",
      "As an ambient module automatically",
      "It is a compiler error to have a file with no imports or exports"
    ],
    correct: 1,
    explanation: "In TypeScript, a file without any top-level `import` or `export` is treated as a script. Its declarations are in the global scope and can conflict with other scripts. Adding `export {}` makes it a module."
  },

  // --- Difficulty 2 ---
  {
    id: "modules-namespaces-018",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does this code output at runtime?",
    code: `// counter.ts
export let count = 0;
export function increment() { count++; }

// main.ts
import { count, increment } from './counter';
increment();
console.log(count);`,
    options: [
      "0 — imports are snapshot copies",
      "1 — imports are live bindings",
      "Compile error: `count` is not writable",
      "undefined — `count` is not exported correctly"
    ],
    correct: 1,
    explanation: "ES module imports are live bindings, not copies. When `increment()` modifies the exported `count` variable in `counter.ts`, the imported `count` binding in `main.ts` reflects the updated value, so `1` is logged."
  },
  {
    id: "modules-namespaces-019",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the error in this code?",
    code: `import { count, increment } from './counter';
count = 10; // ?`,
    options: [
      "No error; imported bindings are writable",
      "TypeError at runtime only; no compile-time error",
      "Compile error: cannot assign to 'count' because it is not a local variable",
      "Compile error: cannot assign to an imported binding"
    ],
    correct: 3,
    explanation: "Imported bindings are read-only. TypeScript will produce a compile error if you try to assign to an imported name. Only the exporting module can update the binding via its own code."
  },
  {
    id: "modules-namespaces-020",
    module: "modules-namespaces",
    difficulty: 2,
    question: "Which `tsconfig.json` setting allows path aliases like `@/components`?",
    options: [
      "moduleResolution: 'bundler'",
      "paths in compilerOptions",
      "rootDir",
      "typeRoots"
    ],
    correct: 1,
    explanation: "The `paths` compiler option maps module specifiers to file locations. For example: `{ \"@/*\": [\"./src/*\"] }`. Note that `paths` requires `baseUrl` to be set and is a TypeScript-only feature — the bundler must be separately configured."
  },
  {
    id: "modules-namespaces-021",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does `export * as utils from './utils'` produce?",
    options: [
      "A named export `utils` that is a namespace object of all `./utils` exports",
      "A re-export of all `./utils` exports at the top level",
      "A default export named `utils`",
      "A compile error: `export * as` is not valid syntax"
    ],
    correct: 0,
    explanation: "`export * as utils from './utils'` (ES2020 / TypeScript 3.8) creates a named export `utils` that is the module namespace object of `./utils`. Consumers import it as `import { utils } from '...'` and access members via `utils.foo`."
  },
  {
    id: "modules-namespaces-022",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does this ambient module declaration accomplish?",
    code: `// global.d.ts
declare module '*.svg' {
  const content: string;
  export default content;
}`,
    options: [
      "It imports all SVG files at compile time",
      "It tells TypeScript that importing any `.svg` file yields a module with a default string export",
      "It converts SVG files to TypeScript modules",
      "It declares a namespace for SVG utilities"
    ],
    correct: 1,
    explanation: "Wildcard ambient module declarations (`declare module '*.svg'`) tell TypeScript how to type imports that match a pattern. Without this, TypeScript would error when you `import logo from './logo.svg'`. The declaration only affects the type checker."
  },
  {
    id: "modules-namespaces-023",
    module: "modules-namespaces",
    difficulty: 2,
    question: "How can you use a dynamic import to implement code splitting?",
    code: `async function loadChart() {
  const { Chart } = await import('./chart');
  return new Chart();
}`,
    options: [
      "You cannot; dynamic imports are resolved at compile time",
      "The module is loaded lazily when `loadChart` is called, not at startup",
      "The entire bundle is still loaded upfront; `await` just delays execution",
      "This will cause a type error because dynamic imports return `any`"
    ],
    correct: 1,
    explanation: "Dynamic `import()` is a runtime expression. Bundlers like webpack and Rollup split the dynamically imported module into a separate chunk that is fetched on demand. This reduces initial bundle size."
  },
  {
    id: "modules-namespaces-024",
    module: "modules-namespaces",
    difficulty: 2,
    question: "Which of these correctly merges a namespace with a function?",
    code: `function validate(x: string): boolean { return x.length > 0; }
namespace validate {
  export const minLength = 1;
}`,
    options: [
      "Compile error: a namespace cannot share a name with a function",
      "Valid; `validate` is both callable and has a `.minLength` property",
      "Valid, but the namespace members are inaccessible at runtime",
      "The namespace silently overwrites the function"
    ],
    correct: 1,
    explanation: "TypeScript supports declaration merging between a function and a namespace of the same name. The result is a callable function that also carries namespace members as properties. This pattern is used in libraries like `moment`."
  },
  {
    id: "modules-namespaces-025",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the key difference between `import type` and a regular `import` when the `isolatedModules` flag is enabled?",
    options: [
      "There is no difference; both are treated identically",
      "With `isolatedModules`, a regular import of a type-only symbol triggers an error unless `import type` is used",
      "`import type` is forbidden when `isolatedModules` is true",
      "`isolatedModules` converts all imports to `import type` automatically"
    ],
    correct: 1,
    explanation: "With `isolatedModules: true`, each file is transpiled in isolation without type information. If you import a symbol that turns out to be type-only (e.g., an interface), the transpiler cannot know to elide it. TypeScript enforces using `import type` in such cases to make the erasure explicit and safe."
  },
  {
    id: "modules-namespaces-026",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does this code demonstrate?",
    code: `// types.ts
export interface User { id: number; name: string; }

// app.ts
import { type User } from './types';
const users: User[] = [];`,
    options: [
      "An inline type-only import using the `type` modifier on an individual specifier",
      "A syntax error: `type` cannot appear inside curly braces",
      "A re-export of the `User` type",
      "A declaration merge between `User` and an empty array"
    ],
    correct: 0,
    explanation: "TypeScript 4.5 introduced inline `type` modifiers on individual named imports: `import { type User }`. This marks only that specifier as type-only without making the entire import statement type-only, useful when mixing type and value imports."
  },
  {
    id: "modules-namespaces-027",
    module: "modules-namespaces",
    difficulty: 2,
    question: "How do you declare an ambient module for a package that has no type definitions?",
    code: `// global.d.ts
declare module 'untyped-lib';`,
    options: [
      "This gives `untyped-lib` exports the type `never`",
      "This declares `untyped-lib` as having type `any` for all imports, suppressing errors",
      "This is a no-op; TypeScript still reports errors for the missing types",
      "This exports an empty object type from `untyped-lib`"
    ],
    correct: 1,
    explanation: "A bare `declare module 'name'` (with no body) is a shorthand ambient module declaration. TypeScript treats all imports from that module as `any`, suppressing type errors. A module with a body provides more precise types."
  },
  {
    id: "modules-namespaces-028",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the `module` compiler option used for?",
    options: [
      "It determines which module format (CommonJS, ESM, etc.) TypeScript emits",
      "It sets the module resolution algorithm",
      "It controls which version of the ECMAScript spec is targeted",
      "It specifies which modules are included in the compilation"
    ],
    correct: 0,
    explanation: "The `module` compiler option specifies the output module format. Common values include `commonjs`, `esnext`, `es2022`, `node16`, and `nodenext`. This affects how `import`/`export` statements are compiled to JavaScript."
  },
  {
    id: "modules-namespaces-029",
    module: "modules-namespaces",
    difficulty: 2,
    question: "In Node.js ESM mode (`\"type\": \"module\"` in package.json), what happens when you omit the file extension in an import?",
    code: `import { foo } from './utils'; // no extension`,
    options: [
      "Node.js automatically tries .ts, .js, and .json extensions",
      "TypeScript resolves it but Node.js will throw an error at runtime",
      "Both TypeScript and Node.js will error because extensions are required",
      "The import is treated as a bare specifier and looked up in node_modules"
    ],
    correct: 1,
    explanation: "Node.js ESM requires explicit file extensions in relative imports. TypeScript with `moduleResolution: 'node16'` or `'nodenext'` enforces this at compile time. Without the extension, Node.js will throw `ERR_MODULE_NOT_FOUND` at runtime."
  },
  {
    id: "modules-namespaces-030",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does `export type { Foo }` ensure?",
    options: [
      "That `Foo` is only accessible as a type, making it impossible to use as a value",
      "That the export is erased at compile time and never included in the emitted JavaScript",
      "That `Foo` is exported as an interface rather than a class",
      "That `Foo` can only be imported using `import type`"
    ],
    correct: 1,
    explanation: "`export type { Foo }` is a type-only export. TypeScript guarantees it will be erased during emit and never become a runtime value. It also signals to tools like Babel and esbuild that the export can be safely dropped."
  },
  {
    id: "modules-namespaces-031",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the purpose of `/// <reference types=\"node\" />`?",
    options: [
      "It imports the Node.js standard library at runtime",
      "It includes the `@types/node` type definitions for the current file",
      "It creates a namespace alias for Node.js built-ins",
      "It enables Node.js-specific compiler options"
    ],
    correct: 1,
    explanation: "`/// <reference types=\"node\" />` is a triple-slash types directive that pulls in the `@types/node` package type declarations. It's equivalent to adding `\"node\"` to `types` in `tsconfig.json`, but scoped to a single file."
  },
  {
    id: "modules-namespaces-032",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the result of this re-export pattern?",
    code: `// a.ts
export const x = 1;
export default 'hello';

// b.ts
export * from './a';`,
    options: [
      "`b.ts` exports both `x` and the default export from `a.ts`",
      "`b.ts` exports only `x` from `a.ts`; the default export is not re-exported",
      "`b.ts` exports a namespace containing `x` and the default",
      "Compile error: you cannot use `export *` with modules that have default exports"
    ],
    correct: 1,
    explanation: "`export *` re-exports all named exports but explicitly skips the default export. To re-export the default, you must write `export { default } from './a'` or `export { default as myName } from './a'`."
  },
  {
    id: "modules-namespaces-033",
    module: "modules-namespaces",
    difficulty: 2,
    question: "How does TypeScript resolve a non-relative module specifier like `import 'lodash'`?",
    options: [
      "It searches upward through parent directories for a `node_modules/lodash` folder",
      "It looks in the `baseUrl` directory only",
      "It uses the `paths` mapping exclusively",
      "It treats it as a URL and fetches it from the network"
    ],
    correct: 0,
    explanation: "For non-relative (bare) specifiers, TypeScript uses the Node.js resolution algorithm by default: it searches for `node_modules/lodash` starting in the current directory and traversing up the directory tree, mirroring how Node.js resolves packages."
  },
  {
    id: "modules-namespaces-034",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does `allowSyntheticDefaultImports` enable?",
    options: [
      "Importing CommonJS modules with default import syntax even when they lack a proper `default` export",
      "Automatically generating default exports for all modules",
      "Importing JSON files as default imports",
      "Allowing `import *` from modules without named exports"
    ],
    correct: 0,
    explanation: "`allowSyntheticDefaultImports` lets you write `import React from 'react'` for modules that use `module.exports = ...` (CommonJS) without a `.default` property. It only affects type checking — the actual interop depends on the bundler or `esModuleInterop`."
  },

  // --- Difficulty 3 ---
  {
    id: "modules-namespaces-035",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is wrong with this circular import, and what happens at runtime?",
    code: `// a.ts
import { b } from './b';
export const a = b + 1;

// b.ts
import { a } from './a';
export const b = a + 1;`,
    options: [
      "TypeScript errors; circular imports are forbidden",
      "At runtime, one module will see `undefined` for the import from the other, likely producing `NaN`",
      "Both modules see correct values because ES modules hoist all exports",
      "The values are computed lazily so both resolve correctly"
    ],
    correct: 1,
    explanation: "ES modules handle circular dependencies by providing live bindings, but the binding may be `undefined` when first evaluated. In this case, the module evaluated second will see `undefined` for the import from the first, causing `undefined + 1` = `NaN`. TypeScript does not error on circular imports."
  },
  {
    id: "modules-namespaces-036",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does this declaration accomplish?",
    code: `declare global {
  interface Window {
    myPlugin: { init(): void };
  }
}
export {};`,
    options: [
      "It creates a new `Window` interface in the module scope only",
      "It merges a `myPlugin` property into the global `Window` interface from within a module file",
      "It re-declares the global `Window` type, replacing the built-in definition",
      "It exports a type-only module with a global side effect"
    ],
    correct: 1,
    explanation: "`declare global { ... }` inside a module file performs global augmentation. The `export {}` makes the file a module (otherwise global augmentation isn't necessary). The `Window` interface is merged with TypeScript's built-in `lib.dom.d.ts` definition, adding `myPlugin`."
  },
  {
    id: "modules-namespaces-037",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the effect of `esModuleInterop: true` in `tsconfig.json`?",
    options: [
      "It allows TypeScript to target older ECMAScript versions",
      "It emits helper code enabling default and namespace imports of CommonJS modules",
      "It enables ES module syntax in `.js` files processed by TypeScript",
      "It makes all imports type-only by default"
    ],
    correct: 1,
    explanation: "With `esModuleInterop: true`, TypeScript emits `__importDefault` and `__importStar` helpers (or uses `tslib` with `importHelpers`). These wrap CJS `require()` results so that `import React from 'react'` works correctly even though React uses `module.exports`. It also sets `allowSyntheticDefaultImports` to `true`."
  },
  {
    id: "modules-namespaces-038",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does this pattern achieve?",
    code: `// index.ts
import * as _self from './index';
export = _self;`,
    options: [
      "A circular import that causes infinite recursion",
      "A CJS-style `module.exports` assignment using TypeScript's `export =` syntax",
      "A namespace re-export of the entire module",
      "A compile error: `export =` cannot be used with `import *`"
    ],
    correct: 1,
    explanation: "`export =` is TypeScript's syntax for CommonJS-style `module.exports`. It is incompatible with named exports in the same file. This pattern is unusual; `export =` is typically used in `.d.ts` files describing CJS modules."
  },
  {
    id: "modules-namespaces-039",
    module: "modules-namespaces",
    difficulty: 3,
    question: "With `moduleResolution: 'node16'`, what file does TypeScript look for when you write `import './utils.js'` in a `.ts` file?",
    options: [
      "Only `utils.js`",
      "Only `utils.ts`",
      "`utils.ts`, then `utils.tsx`, then `utils.d.ts`",
      "`utils.js` at runtime, but TypeScript checks `utils.ts` (or `utils.d.ts`) for types"
    ],
    correct: 3,
    explanation: "With `node16`/`nodenext` module resolution, TypeScript requires you to write the final JavaScript extension in your import (`.js`). TypeScript then maps that to the corresponding `.ts` or `.d.ts` source file for type checking, while the emitted `.js` keeps the `.js` extension Node.js expects."
  },
  {
    id: "modules-namespaces-040",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What happens when two barrel files re-export the same name?",
    code: `// a/index.ts
export const value = 'a';

// b/index.ts
export const value = 'b';

// index.ts
export * from './a';
export * from './b';`,
    options: [
      "A compile error: duplicate identifier `value`",
      "The last export wins; `value` is `'b'`",
      "TypeScript silently makes `value` ambiguous and types it as `never`",
      "Both exports are silently dropped; `value` is not exported from `index.ts`"
    ],
    correct: 3,
    explanation: "When two `export *` statements produce the same name, TypeScript silently drops both conflicting exports (it does NOT error). The resulting module does not export `value` at all. You must resolve the conflict explicitly, e.g., `export { value as aValue } from './a'`."
  },
  {
    id: "modules-namespaces-041",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does `import.meta.url` give you and in what context is it valid?",
    options: [
      "The URL of the current script; valid in any TypeScript file",
      "The URL of the current module; only valid in ES module context (not CommonJS)",
      "The entry point URL of the application",
      "A compile-time constant that TypeScript replaces with the file path"
    ],
    correct: 1,
    explanation: "`import.meta.url` is a standard ES module feature that returns the URL of the currently executing module. It is only available in ESM context. In CommonJS, `import.meta` does not exist. TypeScript exposes it when `module` is set to `es2020`, `esnext`, `node16`, or `nodenext`."
  },
  {
    id: "modules-namespaces-042",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does this module augmentation do?",
    code: `// augment-lodash.ts
import 'lodash';

declare module 'lodash' {
  interface LoDashStatic {
    customMixin(arr: unknown[]): unknown[];
  }
}`,
    options: [
      "It replaces lodash's type definitions entirely",
      "It adds `customMixin` to lodash's existing `LoDashStatic` interface via declaration merging",
      "It creates a new ambient module that shadows the real lodash",
      "Compile error: you cannot augment third-party modules"
    ],
    correct: 1,
    explanation: "Module augmentation (`declare module 'lodash' { ... }` inside a module file) merges additional declarations into an existing module's types. The top-level `import 'lodash'` is required to make this file a module and to ensure the original types are loaded before augmentation."
  },
  {
    id: "modules-namespaces-043",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the difference between `import('./mod')` and `import('./mod').then(m => m.default)`?",
    options: [
      "No difference; dynamic imports always return the default export",
      "The first gives the full module namespace object; the second extracts just the default export",
      "The first is synchronous; the second is asynchronous",
      "The second is invalid TypeScript syntax"
    ],
    correct: 1,
    explanation: "Dynamic `import('./mod')` resolves to the module namespace object — an object with all named exports as properties and `default` as the default. To get only the default export, you must access `.default` on the resolved value (or destructure: `const { default: mod } = await import('./mod')`)."
  },
  {
    id: "modules-namespaces-044",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is an `export =` and `import = require()` pair used for?",
    code: `// legacy.d.ts
declare function legacy(x: string): void;
export = legacy;

// consumer.ts
import legacy = require('./legacy');`,
    options: [
      "It is the TypeScript equivalent of ES module default exports",
      "It describes the CommonJS `module.exports = ...` pattern and must be imported with `import =` syntax",
      "It is deprecated syntax that behaves identically to `export default`",
      "It allows circular dependencies in CommonJS modules"
    ],
    correct: 1,
    explanation: "`export =` describes a module that sets `module.exports` directly (not `module.exports.something`). The paired `import legacy = require('./legacy')` syntax is the correct way to consume it in TypeScript without `esModuleInterop`. It cannot coexist with named exports."
  },
  {
    id: "modules-namespaces-045",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does the `verbatimModuleSyntax` compiler option enforce?",
    options: [
      "All import/export statements are emitted exactly as written, without any transformation",
      "Every import that is only used as a type must use `import type`; value imports are emitted as-is",
      "TypeScript never elides any imports, even unused ones",
      "It prevents the use of dynamic imports"
    ],
    correct: 1,
    explanation: "`verbatimModuleSyntax` (TypeScript 5.0) is a stricter replacement for `isolatedModules`. It requires that any import used only for type positions must be written as `import type`. Imports not using `type` are always emitted verbatim, making the output predictable without needing type information."
  },
  {
    id: "modules-namespaces-046",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does this pattern using `satisfies` and a namespace accomplish?",
    code: `namespace Config {
  export interface Options { debug: boolean; timeout: number; }
}

const config = {
  debug: true,
  timeout: 3000,
} satisfies Config.Options;`,
    options: [
      "It narrows `config` to the `Config.Options` interface type, losing the literal types",
      "It validates `config` against `Config.Options` at compile time while preserving the literal types of the object",
      "It is a syntax error; `satisfies` cannot be used with namespace types",
      "It merges `config` into the `Config` namespace"
    ],
    correct: 1,
    explanation: "`satisfies` checks that the expression conforms to the given type without widening the inferred type. Here `config.debug` remains typed as `true` (not `boolean`) and `config.timeout` as `3000` (not `number`), while still being validated against `Config.Options`."
  },
  {
    id: "modules-namespaces-047",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the correct way to type a dynamically imported module when the path is a variable?",
    code: `async function load(name: 'chartsModule' | 'tableModule') {
  const mod = await import(\`./widgets/\${name}\`);
}`,
    options: [
      "TypeScript infers a union type from all matching modules automatically",
      "`mod` is typed as `any` because TypeScript cannot statically resolve template literal import paths",
      "This is a compile error; dynamic imports require string literals",
      "`mod` is typed as `Promise<unknown>` which must be cast manually"
    ],
    correct: 1,
    explanation: "TypeScript can only statically analyze dynamic import paths that are string literals. When the path is a template literal or variable, TypeScript types the result as `any` because it cannot determine which module(s) might be loaded. You would need to use explicit type assertions or overloads."
  },
  {
    id: "modules-namespaces-048",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does `export namespace Foo {}` inside a module file do differently than a top-level `namespace Foo {}`?",
    code: `// module.ts (has other imports/exports)
export namespace Foo {
  export const x = 1;
}`,
    options: [
      "Nothing; they are identical",
      "The `export` makes `Foo` a named export of the module, accessible to importers",
      "The `export` causes the namespace to be emitted as an ES module",
      "`export namespace` is only valid in `.d.ts` files"
    ],
    correct: 1,
    explanation: "In a module file, `export namespace Foo {}` makes `Foo` a named export. Consumers can `import { Foo } from './module'` and use `Foo.x`. Without `export`, `Foo` is local to the file. In script files (no imports/exports), all namespaces are already global."
  },
  {
    id: "modules-namespaces-049",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What happens here with interface declaration merging across a module boundary?",
    code: `// base.ts
export interface Plugin { name: string; }

// extend.ts
import { Plugin } from './base';
interface Plugin { version: string; } // ?`,
    options: [
      "The local `Plugin` interface merges with the imported one, adding `version`",
      "A new local `Plugin` interface shadows the import; they do not merge",
      "Compile error: you cannot redeclare an imported interface",
      "Both interfaces merge globally across all files"
    ],
    correct: 1,
    explanation: "Declaration merging only works within the same scope/module. A local `interface Plugin` in `extend.ts` creates a separate, unrelated local type that shadows the imported `Plugin`. The original `Plugin` from `base.ts` is unchanged. To augment it, you must use module augmentation (`declare module './base' { interface Plugin { version: string } }`)."
  },
  {
    id: "modules-namespaces-050",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does `/// <reference lib=\"dom\" />` do, and when would you use it?",
    options: [
      "It imports the DOM API at runtime for Node.js",
      "It includes the TypeScript built-in `lib.dom.d.ts` type definitions in a specific file, without adding `dom` to `tsconfig.json` `lib` for all files",
      "It declares an ambient module for DOM elements",
      "It enables the DOM strict mode for the current file"
    ],
    correct: 1,
    explanation: "`/// <reference lib=\"dom\" />` is a triple-slash lib directive that includes the named built-in lib file (e.g., `lib.dom.d.ts`) for the current file. This is useful for libraries that ship `.d.ts` files needing DOM types but don't want to require consumers to add `dom` to their `tsconfig.json` `lib` array."
  },
];
