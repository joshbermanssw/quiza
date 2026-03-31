import { Question } from "@/types";

export const modulesNamespacesQuestions2: Question[] = [
  // --- Difficulty 1 (questions 051-067) ---
  {
    id: "modules-namespaces-051",
    module: "modules-namespaces",
    difficulty: 1,
    question: "Which field in package.json defines subpath exports for a package?",
    code: `// package.json
{
  "name": "my-lib",
  "exports": {
    ".": "./dist/index.js",
    "./utils": "./dist/utils.js"
  }
}`,
    options: [
      "\"main\"",
      "\"exports\"",
      "\"module\"",
      "\"typings\""
    ],
    correct: 1,
    explanation: "The `exports` field in package.json defines the public API of the package, including subpath exports. It supersedes `main` and `module` when present and allows fine-grained control over which entry points are accessible."
  },
  {
    id: "modules-namespaces-052",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does this triple-slash directive do?",
    code: `/// <reference types="node" />`,
    options: [
      "Imports the Node.js runtime into the bundle",
      "Tells TypeScript to include type definitions from @types/node",
      "Creates a namespace alias for the node module",
      "Enables Node.js-specific compiler options"
    ],
    correct: 1,
    explanation: "The `/// <reference types=\"node\" />` directive instructs TypeScript to include the type declarations from the `@types/node` package, making Node.js globals like `process`, `Buffer`, and `__dirname` available in the file."
  },
  {
    id: "modules-namespaces-053",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What is the purpose of a `.d.ts` file?",
    options: [
      "To provide a compiled JavaScript output with embedded type comments",
      "To declare the types of a module without containing runtime code",
      "To define a TypeScript namespace for use in a browser",
      "To configure the TypeScript compiler for a specific directory"
    ],
    correct: 1,
    explanation: "A `.d.ts` file is a TypeScript declaration file. It describes the shape (types, interfaces, function signatures) of a module or library without containing any executable JavaScript. It allows TypeScript to type-check usage of code written in JavaScript."
  },
  {
    id: "modules-namespaces-054",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does this re-export syntax do?",
    code: `export { foo, bar } from './internal';`,
    options: [
      "Imports `foo` and `bar` then immediately deletes the local bindings",
      "Re-exports `foo` and `bar` from `./internal` without creating local bindings",
      "Creates local constants `foo` and `bar` and exports them",
      "Merges the `./internal` module namespace into the current module"
    ],
    correct: 1,
    explanation: "`export { foo, bar } from './internal'` is an aggregating re-export. It passes `foo` and `bar` from `./internal` through the current module as named exports without ever creating local bindings for them."
  },
  {
    id: "modules-namespaces-055",
    module: "modules-namespaces",
    difficulty: 1,
    question: "Which TypeScript compiler option controls how module import paths are resolved?",
    options: [
      "\"target\"",
      "\"moduleResolution\"",
      "\"paths\"",
      "\"rootDir\""
    ],
    correct: 1,
    explanation: "The `moduleResolution` compiler option tells TypeScript which algorithm to use when resolving module specifiers to files on disk. Common values are `node`, `node16`, `nodenext`, and `bundler`."
  },
  {
    id: "modules-namespaces-056",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What happens when you write `import './side-effects'`?",
    code: `import './side-effects';`,
    options: [
      "TypeScript throws an error because no bindings are imported",
      "The module is executed for its side effects; no bindings are imported",
      "A default export is imported with the name `side-effects`",
      "The module's namespace object is imported and discarded"
    ],
    correct: 1,
    explanation: "A bare import `import './side-effects'` evaluates the module for its side effects (e.g., modifying globals, registering service workers) without importing any of its exports. This is a valid and common pattern."
  },
  {
    id: "modules-namespaces-057",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `export * from './utils'` do?",
    code: `// index.ts
export * from './utils';`,
    options: [
      "Exports all named exports from `./utils`, excluding its default export",
      "Exports all exports from `./utils`, including its default export",
      "Imports everything from `./utils` into the current module's scope",
      "Creates a namespace object called `utils` and exports it"
    ],
    correct: 0,
    explanation: "`export * from './utils'` re-exports all named exports from `./utils` but does NOT re-export the default export. To also re-export a default, you need an explicit `export { default } from './utils'`."
  },
  {
    id: "modules-namespaces-058",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What is a TypeScript namespace?",
    code: `namespace Validation {
  export interface StringValidator {
    isAcceptable(s: string): boolean;
  }
}`,
    options: [
      "A way to declare ES module exports in a named group",
      "A compile-time construct that wraps declarations into a named scope, emitting an IIFE",
      "A runtime module format equivalent to CommonJS",
      "An alias for a module path configured in tsconfig.json"
    ],
    correct: 1,
    explanation: "TypeScript `namespace` is an older internal module system. At compile time it emits an immediately-invoked function expression (IIFE) that creates an object acting as the namespace. In modern code, ES modules are preferred over namespaces."
  },
  {
    id: "modules-namespaces-059",
    module: "modules-namespaces",
    difficulty: 1,
    question: "How do you import a type only, ensuring it is erased at runtime?",
    options: [
      "import { type Foo } from './foo';",
      "import typeof Foo from './foo';",
      "import Foo as type from './foo';",
      "type import { Foo } from './foo';"
    ],
    correct: 0,
    explanation: "`import { type Foo }` (or `import type { Foo }`) is a type-only import. TypeScript completely erases this import at emit time, guaranteeing no runtime side effect. This is useful for avoiding circular dependencies and reducing bundle size."
  },
  {
    id: "modules-namespaces-060",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does the `paths` option in tsconfig.json allow you to do?",
    code: `// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@utils/*": ["src/utils/*"]
    }
  }
}`,
    options: [
      "Rename TypeScript declaration files",
      "Create import path aliases that map to real file locations",
      "Define the output structure of compiled JavaScript",
      "Configure Node.js module resolution at runtime"
    ],
    correct: 1,
    explanation: "The `paths` option maps import specifiers to actual file system locations for type resolution. For example, `@utils/format` resolves to `src/utils/format`. Note that `paths` only affects TypeScript; bundlers need separate alias configuration."
  },
  {
    id: "modules-namespaces-061",
    module: "modules-namespaces",
    difficulty: 1,
    question: "Which statement correctly uses `declare module` to augment an existing module?",
    code: `// augment.d.ts
declare module 'express' {
  interface Request {
    user?: { id: string };
  }
}`,
    options: [
      "This is invalid; you cannot augment third-party modules",
      "This performs module augmentation, adding a `user` property to Express's `Request` interface",
      "This replaces the entire `express` module declaration",
      "This creates a new module named `express` that shadows the real one"
    ],
    correct: 1,
    explanation: "Module augmentation via `declare module 'express'` merges additional declarations into the existing module's types. This is commonly used to extend third-party interfaces (like adding custom properties to Express `Request`) without modifying the original package."
  },
  {
    id: "modules-namespaces-062",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `export type { Foo }` guarantee that `export { Foo }` does not?",
    options: [
      "That `Foo` is only exported from `.d.ts` files",
      "That the export is completely erased at emit and cannot be used as a value",
      "That `Foo` must be an interface rather than a type alias",
      "That `Foo` is tree-shaken by all bundlers"
    ],
    correct: 1,
    explanation: "`export type { Foo }` is a type-only export, guaranteed to be erased during compilation. A plain `export { Foo }` might still carry a value if `Foo` is a class or enum, whereas `export type` makes the intent and erasure explicit and enforced."
  },
  {
    id: "modules-namespaces-063",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What is the `\"types\"` field in package.json used for?",
    options: [
      "Listing all TypeScript files in the package",
      "Pointing to the main declaration file (.d.ts) for the package",
      "Specifying which TypeScript version the package requires",
      "Declaring peer dependencies on @types packages"
    ],
    correct: 1,
    explanation: "The `\"types\"` (or `\"typings\"`) field in package.json points TypeScript to the root declaration file for the package. Without it, TypeScript looks for `index.d.ts` or falls back to `@types/` scoped packages."
  },
  {
    id: "modules-namespaces-064",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does a `/// <reference path=\"...\">` directive do?",
    code: `/// <reference path="./helpers.d.ts" />`,
    options: [
      "Imports `helpers.d.ts` as a runtime dependency",
      "Tells the TypeScript compiler to include `helpers.d.ts` in the compilation",
      "Creates a module alias from the current file to `helpers.d.ts`",
      "Specifies that `helpers.d.ts` should be excluded from the output"
    ],
    correct: 1,
    explanation: "A `/// <reference path=\"...\" />` directive is a file-level declaration dependency. It instructs the TypeScript compiler to include the referenced file in the compilation, useful in non-module (script) contexts or for manual dependency ordering."
  },
  {
    id: "modules-namespaces-065",
    module: "modules-namespaces",
    difficulty: 1,
    question: "How does TypeScript locate types for a package like `lodash` when `@types/lodash` is installed?",
    options: [
      "It reads `lodash/index.d.ts` from the package itself",
      "It automatically searches `node_modules/@types/lodash` for declaration files",
      "You must add a `/// <reference types=\"lodash\" />` directive manually",
      "It uses the `typeRoots` field inside the lodash package.json"
    ],
    correct: 1,
    explanation: "TypeScript automatically looks in `node_modules/@types/` for ambient type declarations. When `@types/lodash` is installed, TypeScript finds and uses its declaration files without any explicit configuration, unless `typeRoots` or `types` in tsconfig.json restrict lookups."
  },
  {
    id: "modules-namespaces-066",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What is the difference between `import` and `require` in a TypeScript file?",
    options: [
      "They are identical; TypeScript converts both to the same output",
      "`import` is the ES module static syntax; `require` is the CommonJS runtime function",
      "`require` is only valid in `.d.ts` files",
      "`import` can only be used for type-only imports"
    ],
    correct: 1,
    explanation: "`import` is the static ES module syntax processed at parse time, enabling static analysis and tree-shaking. `require` is a CommonJS runtime function that is dynamic and synchronous. TypeScript compiles `import` to `require` when `module` is set to `commonjs`."
  },
  {
    id: "modules-namespaces-067",
    module: "modules-namespaces",
    difficulty: 1,
    question: "What does `isolatedModules: true` enforce?",
    options: [
      "Each file must be a valid standalone module that can be transpiled without type info from other files",
      "Modules cannot import from other modules in the project",
      "All imports must use absolute paths",
      "The compiler will produce one output file per input directory"
    ],
    correct: 0,
    explanation: "`isolatedModules: true` enforces that every file can be safely transpiled in isolation (e.g., by esbuild or Babel). It bans constructs that require cross-file type information at emit time, such as re-exporting a type without the `type` keyword."
  },

  // --- Difficulty 2 (questions 068-084) ---
  {
    id: "modules-namespaces-068",
    module: "modules-namespaces",
    difficulty: 2,
    question: "With `moduleResolution: \"node16\"`, what extension must relative imports use when targeting ESM output?",
    code: `// tsconfig.json: { "module": "node16" }
// What is correct?
import { helper } from './helper'; // (a)
import { helper } from './helper.js'; // (b)`,
    options: [
      "No extension is needed — Node 16 resolves extensionless imports",
      "The `.js` extension is required even though the source file is `.ts`",
      "The `.ts` extension must be used explicitly",
      "Either `.js` or `.ts` extension works; TypeScript normalizes them"
    ],
    correct: 1,
    explanation: "Under `moduleResolution: \"node16\"` (or `nodenext`) for ESM, Node.js does not perform automatic extension resolution. You must write `.js` extensions in import paths even though the source file is `.ts`. TypeScript understands this and resolves `./helper.js` to `./helper.ts`."
  },
  {
    id: "modules-namespaces-069",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does the `\"exports\"` field's `\"types\"` condition do?",
    code: `// package.json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    }
  }
}`,
    options: [
      "Specifies the TypeScript source file for the package",
      "Tells TypeScript which declaration file to use when resolving the package",
      "Lists all type definitions bundled in the package",
      "Overrides the `\"types\"` field at the package root"
    ],
    correct: 1,
    explanation: "The `\"types\"` condition inside `\"exports\"` tells TypeScript which `.d.ts` file corresponds to each export path. It is the per-subpath equivalent of the root `\"types\"` field, allowing separate type declarations for different entry points."
  },
  {
    id: "modules-namespaces-070",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does the `\"node16\"` module resolution algorithm add over the classic `\"node\"` algorithm?",
    options: [
      "Support for path mapping in tsconfig",
      "Support for the `exports` field in package.json and enforcement of ESM/CJS file extension rules",
      "Automatic discovery of `@types` packages",
      "Resolution of URL imports (e.g., `https://...`)"
    ],
    correct: 1,
    explanation: "`moduleResolution: \"node16\"` adds support for the `exports` field in package.json (including conditional exports) and enforces extension and mode requirements for ESM vs CJS, mirroring actual Node.js 16+ resolution behaviour. The classic `\"node\"` algorithm predates these features."
  },
  {
    id: "modules-namespaces-071",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the purpose of `.d.mts` and `.d.cts` files?",
    options: [
      "They are minified versions of `.d.ts` files for faster loading",
      "They declare the types for `.mts` (ESM) and `.cts` (CJS) source files respectively, preserving module format",
      "They are used only for browser-targeted packages",
      "They replace `.d.ts` files in TypeScript 5.0 and later"
    ],
    correct: 1,
    explanation: "`.d.mts` accompanies `.mts` (forced-ESM) files and `.d.cts` accompanies `.cts` (forced-CJS) files. Using these extensions tells TypeScript the module format explicitly, preventing mixed-mode errors. `.d.ts` is format-ambiguous and inferred from context."
  },
  {
    id: "modules-namespaces-072",
    module: "modules-namespaces",
    difficulty: 2,
    question: "How does TypeScript resolve the type for `import('some-pkg/utils')` when the package uses the `exports` field?",
    code: `// package.json of some-pkg
{
  "exports": {
    "./utils": {
      "types": "./dist/utils.d.ts",
      "default": "./dist/utils.js"
    }
  }
}`,
    options: [
      "TypeScript looks for `some-pkg/utils.d.ts` in node_modules directly",
      "TypeScript reads the `exports` map, finds the `types` condition for `./utils`, and uses `./dist/utils.d.ts`",
      "TypeScript falls back to `@types/some-pkg/utils.d.ts`",
      "TypeScript raises an error; subpath exports are not supported"
    ],
    correct: 1,
    explanation: "With `moduleResolution: \"bundler\"`, `\"node16\"`, or `\"nodenext\"`, TypeScript resolves subpath imports through the `exports` map. It uses the `types` condition (when present) to find the corresponding declaration file, in this case `./dist/utils.d.ts`."
  },
  {
    id: "modules-namespaces-073",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is a dual CJS/ESM package and what problem does it solve?",
    code: `// package.json
{
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    }
  }
}`,
    options: [
      "A package that works in both browsers and Node.js environments",
      "A package that ships both an ESM build and a CJS build, letting Node.js pick the right format automatically",
      "A package with two entry points: one for development and one for production",
      "A package that uses TypeScript's `module: \"CommonJS\"` and `module: \"ESNext\"` outputs simultaneously"
    ],
    correct: 1,
    explanation: "A dual CJS/ESM package ships two builds and uses conditional exports to serve the correct format. Node.js `require()` gets the `.cjs` build and `import` gets the `.mjs` build, avoiding the `ERR_REQUIRE_ESM` error while also supporting tree-shaking in bundlers."
  },
  {
    id: "modules-namespaces-074",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does `declare global` allow you to do inside a module file?",
    code: `// globals.d.ts
export {};

declare global {
  interface Window {
    analytics: { track(event: string): void };
  }
}`,
    options: [
      "Define a namespace that is automatically merged into all other namespaces",
      "Augment the global scope from within a module file, adding or extending global declarations",
      "Re-export all declarations as global types",
      "Suppress TypeScript errors about missing global types"
    ],
    correct: 1,
    explanation: "`declare global { ... }` inside a module file (a file with at least one import/export) augments the global scope. Without it, the file would be a script and affect the global scope by default. The `export {}` turns the file into a module so `declare global` is needed."
  },
  {
    id: "modules-namespaces-075",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What happens when two separate `export * from` statements export a name collision?",
    code: `// a.ts
export const value = 'a';
// b.ts
export const value = 'b';
// index.ts
export * from './a';
export * from './b';`,
    options: [
      "TypeScript picks the last declaration (b.ts wins)",
      "TypeScript picks the first declaration (a.ts wins)",
      "TypeScript raises an error: ambiguous re-export of `value`",
      "Both values are exported as an array under the name `value`"
    ],
    correct: 2,
    explanation: "When two `export * from` statements re-export the same name, TypeScript reports an error: `'value' is exported from two files`. To resolve it, you must explicitly re-export one, e.g. `export { value } from './a'`, which takes precedence over the star exports."
  },
  {
    id: "modules-namespaces-076",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does the `\"bundler\"` value for `moduleResolution` change compared to `\"node16\"`?",
    options: [
      "It disables support for the `exports` field in package.json",
      "It allows extensionless and directory imports like bundlers do, while still supporting the `exports` field",
      "It requires all imports to be absolute URLs",
      "It treats all files as CommonJS regardless of the `type` field in package.json"
    ],
    correct: 1,
    explanation: "`moduleResolution: \"bundler\"` is designed for code processed by bundlers like Vite or webpack. It supports the `exports` field and conditional exports but relaxes Node16's strict extension requirements, allowing extensionless relative imports that bundlers handle natively."
  },
  {
    id: "modules-namespaces-077",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the TypeScript `import()` type and how is it used?",
    code: `type RouterConfig = import('vue-router').RouteConfig;`,
    options: [
      "It performs a dynamic import at runtime and infers the return type",
      "It is a static type-level import that extracts a type from another module without adding a runtime import",
      "It is equivalent to `typeof import('vue-router')`",
      "It creates a lazy-loaded module and types its resolved value"
    ],
    correct: 1,
    explanation: "The `import()` type syntax is a type-level import that retrieves a type from another module without emitting any runtime code. It is useful in declaration files or for avoiding import cycles when only a type (not a value) is needed."
  },
  {
    id: "modules-namespaces-078",
    module: "modules-namespaces",
    difficulty: 2,
    question: "How should you write declaration files for a dual CJS/ESM package to avoid the 'types' duplication problem?",
    code: `// package.json
{
  "exports": {
    ".": {
      "import": { "types": "./dist/index.d.mts", "default": "./dist/index.mjs" },
      "require": { "types": "./dist/index.d.cts", "default": "./dist/index.cjs" }
    }
  }
}`,
    options: [
      "Share one `.d.ts` file for both the CJS and ESM builds",
      "Provide separate `.d.mts` and `.d.cts` files so TypeScript knows the module format of each build",
      "Use a single `types` field at the root of package.json pointing to a shared declaration",
      "Declare all types inline in the package.json using a `typesInline` field"
    ],
    correct: 1,
    explanation: "For dual CJS/ESM packages, providing `.d.mts` for ESM and `.d.cts` for CJS avoids ambiguity about module format. TypeScript 4.7+ understands these extensions and uses them to correctly type-check `import` vs `require` usage of the package."
  },
  {
    id: "modules-namespaces-079",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does the `\"exports\"` field `\"#\"` prefix convention signify?",
    code: `// package.json
{
  "imports": {
    "#internal/*": "./src/internal/*.js"
  }
}`,
    options: [
      "It marks a subpath as deprecated",
      "It defines package-internal import maps (`imports` field) that are private and cannot be imported by external consumers",
      "It creates an alias for the `@types` package",
      "It enables conditional exports only in browser environments"
    ],
    correct: 1,
    explanation: "The `imports` field in package.json (using `#`-prefixed keys) defines package-internal subpath imports. Unlike `exports`, these `#`-prefixed specifiers are only resolvable within the same package, providing a way to alias internal paths without exposing them publicly."
  },
  {
    id: "modules-namespaces-080",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the `\"types\"` condition ordering rule when writing conditional exports for TypeScript?",
    code: `// package.json
{
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "types": "./dist/index.d.ts",
      "require": "./dist/index.cjs"
    }
  }
}`,
    options: [
      "The order does not matter; TypeScript always finds `types` regardless of position",
      "The `types` condition must appear before other runtime conditions, or TypeScript may not find it",
      "The `types` condition must appear last to act as a fallback",
      "TypeScript ignores the `types` condition and always uses the root `types` field"
    ],
    correct: 1,
    explanation: "TypeScript's documentation recommends placing the `types` condition first (before `import`, `require`, etc.) because some tools process conditions in order and stop at the first match. If `types` appears after `import`, Node.js-style resolvers might match `import` first and never reach `types`."
  },
  {
    id: "modules-namespaces-081",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does `import type` enforce that a plain `import` does not?",
    code: `import type { EventEmitter } from 'events';
const emitter: EventEmitter = new EventEmitter(); // ?`,
    options: [
      "Nothing; `import type` and `import` behave identically at runtime",
      "The import is erased at compile time; using `EventEmitter` as a value (e.g. `new EventEmitter()`) is a compile error",
      "`EventEmitter` can only be used in `.d.ts` files",
      "The import runs asynchronously to avoid blocking the event loop"
    ],
    correct: 1,
    explanation: "`import type` makes the imported binding type-only. TypeScript erases it completely at emit. Using `EventEmitter` as a value with `new` would produce a compile error: `'EventEmitter' cannot be used as a value because it was imported using 'import type'`."
  },
  {
    id: "modules-namespaces-082",
    module: "modules-namespaces",
    difficulty: 2,
    question: "How do you augment the types of a module that has no existing declaration file (a plain JS file)?",
    code: `// no-types-package.d.ts
declare module 'no-types-package' {
  export function doSomething(x: number): string;
}`,
    options: [
      "You must fork the package and add TypeScript to it",
      "Create an ambient module declaration using `declare module 'name'` in a `.d.ts` file included in your compilation",
      "Set `allowJs: true` in tsconfig.json; TypeScript infers the types automatically",
      "Add `// @ts-check` to the JavaScript file"
    ],
    correct: 1,
    explanation: "An ambient module declaration in a `.d.ts` file (`declare module 'name' { ... }`) tells TypeScript the shape of a module that has no declaration file. The `.d.ts` file must be included in the compilation (e.g., via `include` in tsconfig.json or a `/// <reference />` directive)."
  },
  {
    id: "modules-namespaces-083",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What is the effect of setting `\"type\": \"module\"` in package.json?",
    options: [
      "All `.ts` files in the package are treated as TypeScript modules",
      "All `.js` files in the package are treated as ESM; `.cjs` files remain CommonJS",
      "TypeScript uses `module: \"ESNext\"` automatically for the package",
      "The package can only be imported with `import`, not `require`"
    ],
    correct: 1,
    explanation: "Setting `\"type\": \"module\"` in package.json makes Node.js treat all `.js` files in that package as ECMAScript modules. Files with `.cjs` extension are still treated as CommonJS. Without this field, `.js` files default to CommonJS (Node.js < 20 behaviour)."
  },
  {
    id: "modules-namespaces-084",
    module: "modules-namespaces",
    difficulty: 2,
    question: "What does the `allowImportingTsExtensions` compiler option enable?",
    code: `// With allowImportingTsExtensions: true
import { foo } from './foo.ts';`,
    options: [
      "Allows importing `.ts` files from inside `.d.ts` declaration files",
      "Allows using `.ts` (and `.tsx`, `.mts`, `.cts`) extensions in import specifiers, requiring `noEmit` or `emitDeclarationOnly`",
      "Lets bundlers import TypeScript files without preprocessing",
      "Enables TypeScript to compile `.ts` extension imports to `.js` extension imports automatically"
    ],
    correct: 1,
    explanation: "`allowImportingTsExtensions` (TypeScript 5.0+) allows writing `.ts`/`.tsx` extensions in import paths. Because TypeScript cannot emit these paths as-is (a `.js` file importing `.ts` would break), it requires `noEmit` or `emitDeclarationOnly` to be set. It is primarily useful with bundlers that handle the rewriting."
  },

  // --- Difficulty 3 (questions 085-100) ---
  {
    id: "modules-namespaces-085",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What TypeScript error does this code produce under `isolatedModules: true`, and why?",
    code: `// re-export.ts
export { SomeType } from './types';
// types.ts
export type SomeType = { id: string };`,
    options: [
      "No error; re-exporting a type is always safe under isolatedModules",
      "Error: `SomeType` is a type and must be re-exported with `export type { SomeType }` to be safe for isolated transpilation",
      "Error: `SomeType` is declared in another file and cannot be re-exported",
      "Error: isolated modules require all exports to be in the same file"
    ],
    correct: 1,
    explanation: "Under `isolatedModules: true`, each file is transpiled independently without type information from other files. A transpiler cannot know whether `SomeType` is a type or a value, so it cannot safely decide whether to erase the re-export. TypeScript enforces `export type { SomeType }` to make the intent unambiguous."
  },
  {
    id: "modules-namespaces-086",
    module: "modules-namespaces",
    difficulty: 3,
    question: "In the Node16 module resolution algorithm, how does TypeScript determine if a `.ts` file is CJS or ESM?",
    options: [
      "By inspecting whether the file uses `import` or `require` syntax",
      "By walking up the directory tree to find the nearest package.json and checking its `\"type\"` field, and by the file's own extension (`.mts` → ESM, `.cts` → CJS)",
      "By reading the `module` option in tsconfig.json exclusively",
      "All `.ts` files are treated as CJS; only `.mts` files are ESM"
    ],
    correct: 1,
    explanation: "With `moduleResolution: \"node16\"` / `\"nodenext\"`, TypeScript mirrors Node.js: it walks up to find the closest `package.json` and checks `\"type\": \"module\"` (makes `.ts` → ESM) or its absence (CJS). Explicit `.mts` files are always ESM and `.cts` files are always CJS, overriding the package.json `type` field."
  },
  {
    id: "modules-namespaces-087",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the \"Dual Package Hazard\" in Node.js and how can TypeScript help mitigate it?",
    options: [
      "A package that exposes both types and values causing bundle duplication",
      "When CJS and ESM builds of the same package are both loaded in one process, creating two separate instances of module-level state",
      "TypeScript errors caused by mismatched `.d.ts` and `.d.mts` files",
      "A package that exports both named and default exports from the same entry point"
    ],
    correct: 1,
    explanation: "The Dual Package Hazard occurs when a package's CJS and ESM builds are both instantiated in the same Node.js process (e.g., via `require` and `import`), resulting in two separate singletons. TypeScript's `\"types\"` condition in exports helps ensure consumers get consistent type-checking, but the runtime hazard must be addressed by package authors (e.g., using stateless builds or a singleton wrapper)."
  },
  {
    id: "modules-namespaces-088",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does this conditional export configuration achieve and what is the `\"development\"`/`\"production\"` condition?",
    code: `// package.json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "development": "./dist/index.development.js",
      "production": "./dist/index.production.min.js",
      "default": "./dist/index.js"
    }
  }
}`,
    options: [
      "TypeScript selects among conditions automatically based on `NODE_ENV`",
      "These are custom conditions; runtimes/bundlers must opt-in to resolve them; `default` is the fallback if no condition matches",
      "Node.js automatically serves the production build when `NODE_ENV=production`",
      "This configuration is invalid; only `import`, `require`, and `types` are permitted condition names"
    ],
    correct: 1,
    explanation: "`development` and `production` are custom export conditions. They are not handled by Node.js by default; bundlers (e.g., webpack with `--mode production`) or runtimes must be configured to match them. The `default` condition is the unconditional fallback. TypeScript uses its own condition set (including `types`) and ignores unknown conditions unless configured."
  },
  {
    id: "modules-namespaces-089",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does `import attributes` (previously `import assertions`) syntax do, and how does TypeScript handle it?",
    code: `import data from './data.json' with { type: 'json' };`,
    options: [
      "It is purely a TypeScript-specific syntax for attaching type metadata to imports",
      "It passes runtime hints to the host environment about how to interpret the imported module; TypeScript type-checks the attribute syntax and passes it through to the emit",
      "It causes TypeScript to validate the JSON structure against a type",
      "It instructs the TypeScript compiler to inline the JSON at build time"
    ],
    correct: 1,
    explanation: "Import attributes (the `with` keyword, replacing the earlier `assert` keyword from TC39 Stage 3) are a host-level mechanism to communicate the expected module type (e.g., `json`). TypeScript validates the syntax and emits it verbatim. It does not interpret or enforce the attribute semantics — that is the runtime's responsibility."
  },
  {
    id: "modules-namespaces-090",
    module: "modules-namespaces",
    difficulty: 3,
    question: "How does TypeScript resolve a `paths` alias at type-check time vs. at runtime?",
    code: `// tsconfig.json
{ "compilerOptions": { "baseUrl": ".", "paths": { "@lib/*": ["src/lib/*"] } } }
import { util } from '@lib/util';`,
    options: [
      "`paths` affects both type-checking and runtime resolution in Node.js",
      "`paths` only affects TypeScript's type resolution; at runtime the alias must be resolved separately (e.g., by a bundler plugin or tsconfig-paths)",
      "`paths` is converted to Node.js `--experimental-specifier-resolution` flags at compile time",
      "TypeScript replaces `@lib/util` with the real path in the emitted JavaScript"
    ],
    correct: 1,
    explanation: "TypeScript `paths` aliases are purely a compile-time type resolution mechanism. The emitted JavaScript still contains the original `@lib/util` specifier. At runtime, a separate mechanism is needed: bundlers (webpack/Vite alias config), `tsconfig-paths` for Node.js, or equivalent tools."
  },
  {
    id: "modules-namespaces-091",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What TypeScript feature enables type safety when using Module Federation across separately compiled applications?",
    code: `// federation-types.d.ts
declare module 'remote/Button' {
  import { ComponentType } from 'react';
  const Button: ComponentType<{ label: string }>;
  export default Button;
}`,
    options: [
      "TypeScript automatically infers federation types from webpack.config.js",
      "Manually authored ambient module declarations (`.d.ts`) that describe the shape of federated modules, consumed by the host application",
      "The `moduleResolution: \"federation\"` option generates type stubs automatically",
      "Using `export type *` in the remote application makes types available in the host"
    ],
    correct: 1,
    explanation: "Webpack Module Federation loads modules at runtime from separate builds; TypeScript has no native awareness of federation. The standard approach is to write (or auto-generate) ambient `declare module 'remote/Component'` declarations in `.d.ts` files that the host includes, providing static type safety for dynamically federated modules."
  },
  {
    id: "modules-namespaces-092",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the difference between a wildcard ambient module declaration and a precise one?",
    code: `// precise
declare module 'lodash' { export function chunk<T>(arr: T[], size: number): T[][]; }

// wildcard
declare module '*.svg' {
  const content: string;
  export default content;
}`,
    options: [
      "Wildcard declarations apply to any module specifier matching the pattern and provide a single shared type; precise declarations type a specific module exactly",
      "Wildcard declarations are only valid in tsconfig.json, not in .d.ts files",
      "Wildcard declarations generate runtime module stubs that import the matched files",
      "Precise declarations take precedence only when `strict: true` is enabled"
    ],
    correct: 0,
    explanation: "A wildcard ambient module `declare module '*.svg'` matches any import ending in `.svg` and gives all such imports the same declared type. A precise ambient module `declare module 'lodash'` only applies to that exact specifier. Wildcard declarations are commonly used for non-JS assets like CSS, SVG, and images."
  },
  {
    id: "modules-namespaces-093",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does `verbatimModuleSyntax` enforce and what does it replace?",
    options: [
      "It requires all imports to use the `import()` dynamic form and replaces `allowSyntheticDefaultImports`",
      "It requires using `import type` for type-only imports and `export type` for type-only exports, replacing `importsNotUsedAsValues` and `preserveValueImports`",
      "It preserves all import statements verbatim in the emitted JavaScript, replacing TypeScript's import elision",
      "It validates that all imported identifiers match their declaration names exactly, replacing `esModuleInterop`"
    ],
    correct: 1,
    explanation: "`verbatimModuleSyntax` (TypeScript 5.0+) unifies and replaces `importsNotUsedAsValues` and `preserveValueImports`. It enforces that type-only imports/exports use the `type` keyword, and it preserves module syntax verbatim in the emit (no import elision), making the output predictable for tools that process JS without type information."
  },
  {
    id: "modules-namespaces-094",
    module: "modules-namespaces",
    difficulty: 3,
    question: "How does TypeScript handle the `\"exports\"` field when `moduleResolution` is set to the legacy `\"node\"` value?",
    options: [
      "It fully supports the `exports` field, including conditional exports",
      "It ignores the `exports` field entirely and falls back to `main` and directory index files",
      "It supports only the `\".\"` entry in `exports` and ignores subpath exports",
      "It reads `exports` but only for type resolution, not for runtime path mapping"
    ],
    correct: 1,
    explanation: "The legacy `moduleResolution: \"node\"` algorithm predates the `exports` field. TypeScript with this setting ignores `exports` completely and resolves packages using `main`, `types`/`typings`, and `index` file fallbacks. You need `\"node16\"`, `\"nodenext\"`, or `\"bundler\"` to get `exports` field support."
  },
  {
    id: "modules-namespaces-095",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the `\"typesVersions\"` field in package.json used for?",
    code: `// package.json
{
  "typesVersions": {
    ">=4.0": {
      "*": ["types/ts4.0/*"]
    },
    "*": {
      "*": ["types/ts3.x/*"]
    }
  }
}`,
    options: [
      "It specifies the minimum TypeScript version required to use the package",
      "It maps subpath imports to different declaration files based on the consumer's TypeScript version",
      "It lists which `.d.ts` files should be bundled in the npm package",
      "It provides version-specific compiler option overrides"
    ],
    correct: 1,
    explanation: "`typesVersions` lets a package ship different `.d.ts` files for different TypeScript compiler versions, redirecting type resolution based on `>=X.Y` selectors. It is a predecessor/complement to subpath exports for types and allows packages to use newer TypeScript features in types while staying compatible with older consumers."
  },
  {
    id: "modules-namespaces-096",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What problem does `esModuleInterop` solve, and what does it emit?",
    code: `// With esModuleInterop: true
import fs from 'fs';
fs.readFileSync('file.txt');`,
    options: [
      "It allows importing ESM packages from CJS files by converting `import` to dynamic `import()`",
      "It adds synthetic default imports for CJS modules that don't have a default export, emitting a `__importDefault` helper to wrap the module",
      "It makes `require()` calls type-safe by wrapping them in a typed generic",
      "It converts all named imports to default imports to reduce bundle size"
    ],
    correct: 1,
    explanation: "`esModuleInterop` enables importing CommonJS modules with a default import syntax. Without it, `import fs from 'fs'` would fail since `fs` has no ES default export. With it, TypeScript emits a `__importDefault` helper that wraps the `require()` result, exposing the module as `.default`. It also emits `__importStar` for namespace imports."
  },
  {
    id: "modules-namespaces-097",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What does this pattern achieve, and when is it used?",
    code: `// index.d.ts
export = MyLibrary;
export as namespace MyLibrary;

declare namespace MyLibrary {
  function doThing(x: string): void;
  interface Config { verbose: boolean; }
}`,
    options: [
      "It creates a standard ES module that also exports a namespace",
      "It declares a UMD module that can be both `require`'d as a CommonJS module and used as a global in browser script tags",
      "It augments an existing namespace called `MyLibrary`",
      "It creates a module that can only be used via triple-slash references"
    ],
    correct: 1,
    explanation: "`export =` declares CommonJS/AMD module.exports style export. `export as namespace` adds a UMD global declaration, making the library available as `window.MyLibrary` in browser script tag usage. This pattern is standard for UMD libraries (like lodash, jQuery) that work both as Node modules and browser globals."
  },
  {
    id: "modules-namespaces-098",
    module: "modules-namespaces",
    difficulty: 3,
    question: "Why does this code fail to compile even though it looks correct?",
    code: `// file: utils.mts (module: node16, type: module)
import { readFileSync } from 'fs';

export async function loadConfig() {
  const raw = readFileSync('./config.json', 'utf8');
  const mod = await import('./parser'); // no extension
  return mod.parse(raw);
}`,
    options: [
      "You cannot mix synchronous and asynchronous code in `.mts` files",
      "The relative import `'./parser'` is missing a `.js` extension, which is required for ESM under node16 resolution",
      "`readFileSync` is not available in ESM modules",
      "Dynamic `import()` cannot be used inside an `async` function"
    ],
    correct: 1,
    explanation: "Under `moduleResolution: \"node16\"` with ESM (`.mts` or `\"type\": \"module\"`), relative imports must include explicit file extensions. Node.js ESM does not perform extension resolution, so `'./parser'` would fail at runtime. TypeScript enforces this at compile time, requiring `'./parser.js'` (which resolves to `parser.ts` during compilation)."
  },
  {
    id: "modules-namespaces-099",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the `resolvePackageJsonImports` option and when does it take effect?",
    options: [
      "It enables TypeScript to read `dependencies` from package.json to resolve bare specifiers",
      "It enables TypeScript to resolve `#`-prefixed package-internal import map entries defined in the `imports` field of package.json",
      "It makes TypeScript use the `exports` field of package.json for module resolution",
      "It controls whether TypeScript checks the `peerDependencies` field for type compatibility"
    ],
    correct: 1,
    explanation: "`resolvePackageJsonImports` (TypeScript 5.2+, enabled by default with `node16`/`nodenext`/`bundler` resolution) makes TypeScript respect the `imports` field in package.json for `#`-prefixed specifiers. This enables type-safe package-internal import maps, mirroring how Node.js resolves self-referencing subpath imports."
  },
  {
    id: "modules-namespaces-100",
    module: "modules-namespaces",
    difficulty: 3,
    question: "What is the effect of this pattern and what TypeScript version introduced it?",
    code: `// Using 'resolution-mode' in a triple-slash directive (TS 4.7+)
/// <reference types=\"pkg\" resolution-mode=\"require\" />`,
    options: [
      "It forces TypeScript to use the `require` condition when resolving types for `pkg`, overriding any `import` condition",
      "It marks the reference as optional; TypeScript will only use it if `pkg` is installed",
      "It causes TypeScript to generate both CJS and ESM declaration files for `pkg`",
      "It is a bundler hint that instructs webpack to use the CommonJS version of `pkg`"
    ],
    correct: 0,
    explanation: "Introduced in TypeScript 4.7, the `resolution-mode` attribute on `/// <reference types>` directives allows specifying whether the `import` or `require` export condition should be used when resolving the referenced package's types. This is useful in `.d.ts` files that need to reference types from a dual-mode package using a specific format."
  },
];
