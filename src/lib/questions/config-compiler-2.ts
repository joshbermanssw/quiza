import { Question } from "@/types";

export const configCompilerQuestions2: Question[] = [
  {
    id: "config-compiler-051",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `moduleDetection: 'force'` do in tsconfig.json?",
    options: [
      "Forces all files to be treated as CommonJS modules",
      "Forces every file to be treated as a module regardless of imports/exports",
      "Forces TypeScript to detect the module format from package.json",
      "Forces strict ES module resolution"
    ],
    correct: 1,
    explanation: "`moduleDetection: 'force'` instructs TypeScript to treat every file as a module (i.e., as if it has at least one import or export), even if it contains no top-level import or export statements. This prevents global-scope pollution issues in projects where every file should be a module."
  },
  {
    id: "config-compiler-052",
    module: "config-compiler",
    difficulty: 1,
    question: "What is the default value of `moduleDetection` in TypeScript?",
    options: ["'force'", "'legacy'", "'auto'", "'none'"],
    correct: 2,
    explanation: "The default value of `moduleDetection` is `'auto'`. In auto mode, TypeScript uses heuristics: if the `module` setting is `node16` or `nodenext`, it reads `package.json` type fields; otherwise it treats files with top-level imports/exports as modules and everything else as scripts."
  },
  {
    id: "config-compiler-053",
    module: "config-compiler",
    difficulty: 1,
    question: "Which compiler option allows you to import `.json` files directly in TypeScript?",
    options: ["allowJsonImports", "resolveJsonModule", "importJson", "jsonSupport"],
    correct: 1,
    explanation: "`resolveJsonModule: true` allows TypeScript to import `.json` files. TypeScript will infer the type of the imported JSON based on its shape, giving you full type safety when accessing properties of the imported object."
  },
  {
    id: "config-compiler-054",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `emitDeclarationOnly: true` produce?",
    options: [
      "Only `.js` files with no `.d.ts` files",
      "Only `.d.ts` declaration files with no `.js` files",
      "Only `.js.map` source map files",
      "Only a single bundled `.d.ts` file"
    ],
    correct: 1,
    explanation: "`emitDeclarationOnly: true` tells TypeScript to emit only `.d.ts` declaration files and skip emitting JavaScript. This is useful in library projects where a separate bundler (e.g., Rollup, esbuild) handles the JS output but you still need TypeScript declaration files for consumers."
  },
  {
    id: "config-compiler-055",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `incremental: true` do in tsconfig.json?",
    code: `// tsconfig.json
{
  "compilerOptions": {
    "incremental": true,
    "tsBuildInfoFile": ".tsbuildinfo"
  }
}`,
    options: [
      "Enables watch mode automatically",
      "Saves compilation state to a .tsbuildinfo file to speed up subsequent builds",
      "Incrementally migrates JavaScript files to TypeScript",
      "Enables incremental type narrowing"
    ],
    correct: 1,
    explanation: "`incremental: true` saves a build-state snapshot (by default to `tsconfig.tsbuildinfo`) after each compilation. On subsequent runs TypeScript reads that file to determine which files changed and only recompiles what is necessary, significantly speeding up rebuilds."
  },
  {
    id: "config-compiler-056",
    module: "config-compiler",
    difficulty: 1,
    question: "What TypeScript compiler flag enables watch mode from the command line?",
    options: ["tsc --watch", "tsc --live", "tsc --observe", "tsc --hot"],
    correct: 0,
    explanation: "`tsc --watch` (or `tsc -w`) starts the TypeScript compiler in watch mode. It monitors source files for changes and automatically recompiles when it detects modifications, reporting any new errors immediately."
  },
  {
    id: "config-compiler-057",
    module: "config-compiler",
    difficulty: 1,
    question: "Which option allows you to write import paths with `.ts` extensions in your source files?",
    options: [
      "allowTsExtensions",
      "allowImportingTsExtensions",
      "resolveWithTsExtensions",
      "importTsFiles"
    ],
    correct: 1,
    explanation: "`allowImportingTsExtensions: true` lets you write imports like `import { foo } from './foo.ts'`. This is useful in environments (e.g., Deno, bundlers with native TS support) that can resolve `.ts` extensions directly. It requires either `noEmit` or `emitDeclarationOnly` because TypeScript will not rewrite the extension in emitted JS."
  },
  {
    id: "config-compiler-058",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `noUncheckedIndexedAccess: true` add to array and index-signature access?",
    options: [
      "It throws a runtime error when an index is out of bounds",
      "It adds `undefined` to the type of any value accessed via an index or string key",
      "It prevents negative array indexes",
      "It requires all arrays to have a fixed length"
    ],
    correct: 1,
    explanation: "With `noUncheckedIndexedAccess: true`, TypeScript widens the return type of indexed access (e.g., `arr[0]` or `obj[key]`) to include `undefined`. This forces you to handle the possibility that the element doesn't exist, catching a common class of runtime errors."
  },
  {
    id: "config-compiler-059",
    module: "config-compiler",
    difficulty: 1,
    question: "What is the purpose of `exactOptionalPropertyTypes: true`?",
    code: `interface Config {
  timeout?: number;
}
const c: Config = { timeout: undefined }; // ?`,
    options: [
      "Optional properties must be explicitly marked with | undefined to accept undefined",
      "Setting an optional property to undefined becomes a type error; the property must be absent or set to a valid value",
      "All optional properties become required",
      "Optional properties are erased from the emitted JS"
    ],
    correct: 1,
    explanation: "With `exactOptionalPropertyTypes: true`, assigning `undefined` to an optional property (e.g., `{ timeout: undefined }`) is a type error. The option distinguishes between 'property is absent' and 'property is explicitly set to undefined', which are two different runtime states."
  },
  {
    id: "config-compiler-060",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `declaration: true` in tsconfig.json instruct TypeScript to emit?",
    options: [
      "A single bundled declaration file for the whole project",
      "Separate `.d.ts` files alongside each compiled `.js` file",
      "A `declarations.json` manifest",
      "JSDoc comment blocks in the output JS"
    ],
    correct: 1,
    explanation: "`declaration: true` tells the TypeScript compiler to generate `.d.ts` type declaration files next to the emitted JavaScript output. These files allow other TypeScript projects to consume your library with full type information without needing access to your source."
  },
  {
    id: "config-compiler-061",
    module: "config-compiler",
    difficulty: 2,
    question: "Given this tsconfig, what happens when you access `data[0]` without checking for undefined?",
    code: `// tsconfig: { "noUncheckedIndexedAccess": true }
const data: string[] = ["hello"];
const first = data[0];
const upper = first.toUpperCase(); // ?`,
    options: [
      "No error — TypeScript knows arrays always have index 0",
      "Type error — `first` is `string | undefined` so `.toUpperCase()` may fail",
      "Runtime error only, no compile-time error",
      "Error only if the array is empty at runtime"
    ],
    correct: 1,
    explanation: "With `noUncheckedIndexedAccess: true`, `data[0]` has type `string | undefined`. Calling `.toUpperCase()` on `string | undefined` is a compile-time error because `undefined` does not have that method. You must narrow the type first (e.g., `if (first !== undefined)`)."
  },
  {
    id: "config-compiler-062",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `resolvePackageJsonExports: true` tell the TypeScript resolver to do?",
    options: [
      "Read the `exports` field in package.json to resolve package entry points",
      "Automatically generate an `exports` field for your package.json",
      "Resolve only packages that have an `exports` field",
      "Ignore the `main` field in package.json"
    ],
    correct: 0,
    explanation: "`resolvePackageJsonExports: true` instructs TypeScript's module resolver to consult the `exports` field in a dependency's `package.json` when resolving imports. This matches how Node.js and modern bundlers resolve packages and enables TypeScript to correctly resolve subpath exports and conditional exports."
  },
  {
    id: "config-compiler-063",
    module: "config-compiler",
    difficulty: 2,
    question: "Which option enables TypeScript to honour `customConditions` when resolving a package's `exports` map?",
    code: `// tsconfig.json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "customConditions": ["my-custom-condition"]
  }
}`,
    options: [
      "You must set `resolvePackageJsonExports: true` separately",
      "`customConditions` is automatically active when `moduleResolution` is `bundler`, `node16`, or `nodenext`",
      "`customConditions` only works with CommonJS modules",
      "`customConditions` requires `strict: true`"
    ],
    correct: 1,
    explanation: "`customConditions` is supported when `moduleResolution` is `node16`, `nodenext`, or `bundler`. TypeScript adds those strings to the set of conditions checked against the `exports` (and `imports`) map in `package.json`, letting you match custom export conditions alongside the standard ones like `import` and `require`."
  },
  {
    id: "config-compiler-064",
    module: "config-compiler",
    difficulty: 2,
    question: "What error does `noPropertyAccessFromIndexSignature: true` prevent?",
    code: `interface StringMap {
  [key: string]: string;
}
const m: StringMap = {};
const val = m.someKey; // ?`,
    options: [
      "Accessing a property on a possibly-undefined value",
      "Using dot-notation to access a key covered only by an index signature — bracket notation is required",
      "Writing to an index-signature property",
      "Declaring an interface with both named properties and an index signature"
    ],
    correct: 1,
    explanation: "With `noPropertyAccessFromIndexSignature: true`, TypeScript requires bracket notation (`m['someKey']`) instead of dot notation (`m.someKey`) when accessing a property whose type comes only from an index signature. This makes it explicit that the access might not correspond to a known named property."
  },
  {
    id: "config-compiler-065",
    module: "config-compiler",
    difficulty: 2,
    question: "What is `tsBuildInfoFile` used for?",
    options: [
      "Specifying the output directory for declaration files",
      "Specifying the path where TypeScript stores its incremental build state file",
      "Providing a manifest of all compiled files for CI",
      "Configuring composite project output metadata"
    ],
    correct: 1,
    explanation: "`tsBuildInfoFile` lets you customise the location and name of the `.tsbuildinfo` file that TypeScript creates when `incremental: true` (or `composite: true`) is set. In monorepos each package typically points `tsBuildInfoFile` to a unique path to avoid conflicts between packages."
  },
  {
    id: "config-compiler-066",
    module: "config-compiler",
    difficulty: 2,
    question: "In a monorepo using TypeScript project references, what does `composite: true` require that `incremental: true` alone does not?",
    options: [
      "A `rootDir` that matches the `src` directory",
      "Declaration emit (`declaration: true`) and that all input files are listed or matched by include/files",
      "The `isolatedModules` flag",
      "The `noEmit` flag"
    ],
    correct: 1,
    explanation: "`composite: true` implies `declaration: true` (declarations must be emitted), requires `rootDir` to be set or inferrable, and ensures all source files are covered by the project's `include`/`files` configuration. This allows dependent projects to use the `.d.ts` output without recompiling the referenced project from source."
  },
  {
    id: "config-compiler-067",
    module: "config-compiler",
    difficulty: 2,
    question: "How do you declare a project reference in tsconfig.json?",
    code: `// packages/app/tsconfig.json — refers to packages/utils`,
    options: [
      `"references": [{ "path": "../utils" }]`,
      `"extends": ["../utils/tsconfig.json"]`,
      `"include": ["../utils/src/**/*"]`,
      `"paths": { "@utils/*": ["../utils/src/*"] }`
    ],
    correct: 0,
    explanation: "Project references are declared using the `references` array, where each entry has a `path` pointing to the folder (or tsconfig file) of the referenced project. TypeScript build mode (`tsc -b`) uses these to build dependencies in the correct order."
  },
  {
    id: "config-compiler-068",
    module: "config-compiler",
    difficulty: 2,
    question: "What is the primary purpose of `tsc --build` (or `tsc -b`)?",
    options: [
      "It bundles TypeScript into a single JS file",
      "It builds projects and their dependencies in topological order using project references",
      "It rebuilds the entire project from scratch, ignoring caches",
      "It compiles TypeScript and runs the output immediately"
    ],
    correct: 1,
    explanation: "`tsc --build` understands project references and builds all referenced projects in dependency order. It checks `.tsbuildinfo` files to skip up-to-date projects, making it far more efficient than running `tsc` in each package separately in a monorepo."
  },
  {
    id: "config-compiler-069",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `watchOptions.watchFile` control?",
    options: [
      "Which files are included in watch mode compilation",
      "The strategy TypeScript uses to watch individual files for changes",
      "The polling interval for the output directory",
      "The file extension filter for watch mode"
    ],
    correct: 1,
    explanation: "`watchOptions.watchFile` configures how TypeScript watches individual files. Options include `'useFsEvents'` (default on most platforms, uses OS-level file system events), `'fixedPollingInterval'`, `'priorityPollingInterval'`, and others. Choosing the right strategy can improve performance in large projects or on file systems that don't support FS events well."
  },
  {
    id: "config-compiler-070",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `generateTrace` (or `--generateTrace`) do in TypeScript?",
    options: [
      "Generates a runtime stack trace on type errors",
      "Emits a performance trace directory that can be loaded in Chrome DevTools to analyse compilation performance",
      "Generates a dependency graph of all imports",
      "Adds source map entries for type declarations"
    ],
    correct: 1,
    explanation: "`--generateTrace <dir>` tells the TypeScript compiler to write trace JSON files to the specified directory. You can load `trace.json` in `chrome://tracing` or the Edge DevTools performance panel to identify which files, types, or operations are slowing down your build."
  },
  {
    id: "config-compiler-071",
    module: "config-compiler",
    difficulty: 2,
    question: "What constraint does `allowImportingTsExtensions: true` impose on the compiler configuration?",
    options: [
      "It requires `module: 'ESNext'`",
      "It requires either `noEmit: true` or `emitDeclarationOnly: true`",
      "It requires `isolatedModules: true`",
      "It requires `moduleResolution: 'node16'`"
    ],
    correct: 1,
    explanation: "Because TypeScript cannot rewrite `.ts` extensions to `.js` in emitted output, `allowImportingTsExtensions` is only allowed when TypeScript is not responsible for emitting JavaScript — i.e., when `noEmit: true` or `emitDeclarationOnly: true` is set. Violating this constraint is a compile-time configuration error."
  },
  {
    id: "config-compiler-072",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `resolveJsonModule` require about your `module` or `moduleResolution` setting to work correctly with bundlers?",
    code: `// import data from './config.json';`,
    options: [
      "It works with any module setting without restrictions",
      "When using `moduleResolution: 'node16'` or `'nodenext'`, the importing file must be ESM (use .mts or have package type: module)",
      "It requires `module: 'CommonJS'`",
      "It requires `isolatedModules: false`"
    ],
    correct: 1,
    explanation: "Under `node16`/`nodenext` module resolution, `resolveJsonModule` only works from ESM files because Node.js does not allow `require()` of JSON via the ESM `import` statement without an import assertion/attribute in older versions. In `bundler` mode this restriction is relaxed since bundlers handle the transform."
  },
  {
    id: "config-compiler-073",
    module: "config-compiler",
    difficulty: 2,
    question: "Which `watchOptions` setting controls how TypeScript watches entire directories?",
    options: [
      "watchOptions.watchDirectory",
      "watchOptions.directoryStrategy",
      "watchOptions.watchDir",
      "watchOptions.fsWatch"
    ],
    correct: 0,
    explanation: "`watchOptions.watchDirectory` specifies the strategy for watching directories. Common values are `'useFsEvents'` (default, OS file system events), `'fixedPollingInterval'`, and `'dynamicPriorityPolling'`. This is separate from `watchFile` which controls per-file watching."
  },
  {
    id: "config-compiler-074",
    module: "config-compiler",
    difficulty: 2,
    question: "In TypeScript 5.8+, what does `erasableSyntaxOnly: true` restrict?",
    code: `// Is this allowed with erasableSyntaxOnly: true?
enum Direction { Up, Down }`,
    options: [
      "It prevents use of any TypeScript syntax; only plain JavaScript is allowed",
      "It prevents TypeScript-specific syntax that requires code generation (like enums and namespaces), allowing only type-level constructs",
      "It removes all type annotations from output",
      "It prevents decorators and metadata"
    ],
    correct: 1,
    explanation: "Introduced in TypeScript 5.8, `erasableSyntaxOnly: true` disallows TypeScript constructs that require emitting JavaScript beyond simple type erasure. This includes `enum`, `namespace`, parameter properties in constructors, and legacy decorators. The motivation is compatibility with tools that strip types without compiling (e.g., via `--experimental-strip-types` in Node.js)."
  },
  {
    id: "config-compiler-075",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `declarationMap: true` emit alongside `.d.ts` files?",
    options: [
      "A JSON file mapping every exported symbol to its source location",
      "A `.d.ts.map` source map that links declaration positions back to the original TypeScript source",
      "A `.d.ts.json` file with type metadata",
      "Inline JSDoc comments in the declaration file"
    ],
    correct: 1,
    explanation: "`declarationMap: true` generates `.d.ts.map` files. These are source maps for declaration files that allow editors to navigate from a symbol in a consuming project directly to the original TypeScript source (rather than to the `.d.ts`), greatly improving the 'Go to Definition' experience in monorepos."
  },
  {
    id: "config-compiler-076",
    module: "config-compiler",
    difficulty: 3,
    question: "What happens in this scenario with `exactOptionalPropertyTypes: true`?",
    code: `// tsconfig: { "exactOptionalPropertyTypes": true, "strict": true }
interface User {
  nickname?: string;
}

function clearNickname(user: User) {
  user.nickname = undefined; // ?
}`,
    options: [
      "No error — assigning undefined to an optional property is always valid",
      "Type error — with exactOptionalPropertyTypes, `undefined` cannot be assigned to an optional property; the property must be deleted or set to a string",
      "Runtime error only",
      "Error only if strict: true is also set"
    ],
    correct: 1,
    explanation: "With `exactOptionalPropertyTypes: true`, the type of `user.nickname` when writing is `string` (not `string | undefined`), because the `?` means 'may be absent' not 'may be undefined'. Assigning `undefined` is therefore a type error. To clear the value you should use `delete user.nickname` or widen the type to `nickname?: string | undefined`."
  },
  {
    id: "config-compiler-077",
    module: "config-compiler",
    difficulty: 3,
    question: "A monorepo has packages A → B → C (A depends on B which depends on C). You run `tsc -b packages/A`. In what order does TypeScript build them?",
    options: [
      "A, B, C",
      "C, B, A",
      "B, C, A",
      "All three in parallel"
    ],
    correct: 1,
    explanation: "`tsc -b` performs a topological sort of the project reference graph. Since A depends on B and B depends on C, the leaf dependency (C) must be built first, then B (which now has C's declarations available), and finally A. This ensures each project sees up-to-date `.d.ts` outputs from its dependencies."
  },
  {
    id: "config-compiler-078",
    module: "config-compiler",
    difficulty: 3,
    question: "With `moduleDetection: 'auto'` and `module: 'commonjs'`, what is the type of a file with no imports or exports?",
    code: `// helpers.ts — no import or export statements
const x = 42;`,
    options: [
      "A module (its declarations are local)",
      "A script (its declarations are global)",
      "An ambient declaration file",
      "It depends on tsconfig `rootDir`"
    ],
    correct: 1,
    explanation: "With `moduleDetection: 'auto'` and a non-Node16/NodeNext `module` setting, TypeScript treats a file with no top-level `import` or `export` as a script. In script context all declarations are added to the global scope, which can cause naming conflicts and is usually unintended in application code."
  },
  {
    id: "config-compiler-079",
    module: "config-compiler",
    difficulty: 3,
    question: "What problem does `noUncheckedIndexedAccess` create for tuple access, and how does TypeScript handle it?",
    code: `// tsconfig: { "noUncheckedIndexedAccess": true }
const pair: [string, number] = ["hello", 42];
const first = pair[0]; // what type?`,
    options: [
      "`first` is `string` — tuples have known element types that override the flag",
      "`first` is `string | undefined` — the flag applies to all index access including tuples",
      "`first` is `string | number | undefined` — the entire tuple element union",
      "Compile error — tuples cannot be indexed with noUncheckedIndexedAccess"
    ],
    correct: 0,
    explanation: "TypeScript is smart enough to recognise that named tuple positions (index 0, 1, etc.) have known types. For a `[string, number]` tuple, `pair[0]` is still typed as `string` (not `string | undefined`) because TypeScript knows statically that position 0 always holds a `string`. The `undefined` widening only applies to index-signature-style access beyond the known tuple length."
  },
  {
    id: "config-compiler-080",
    module: "config-compiler",
    difficulty: 3,
    question: "You have `composite: true` in a library package. A colleague adds a new exported function but does NOT run `tsc -b` before committing. What problem will downstream packages experience?",
    options: [
      "No problem — TypeScript always reads source files directly when composite is true",
      "The downstream packages will see stale `.d.ts` files and may miss the new function or get type errors until the library is rebuilt",
      "TypeScript will automatically rebuild the dependency inline",
      "The downstream build will fail with a missing module error"
    ],
    correct: 1,
    explanation: "With `composite: true` and project references, TypeScript resolves the dependency's types from its emitted `.d.ts` files, not from source. If those files are stale (not yet rebuilt), consumers see outdated types. Running `tsc -b` (or `tsc -b --force`) in the library package regenerates the declarations so downstream projects pick up the changes."
  },
  {
    id: "config-compiler-081",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `--explainFiles` do when passed to `tsc`?",
    options: [
      "Prints why each file was included in the compilation and through which reference chain",
      "Generates inline comments explaining each type in the output JS",
      "Lists all tsconfig options currently in effect",
      "Outputs a dependency graph in DOT format"
    ],
    correct: 0,
    explanation: "`tsc --explainFiles` prints a detailed explanation for why each file was included in the compilation — for instance, whether it was listed in `include`, referenced by a triple-slash directive, or pulled in via a transitive module import. It is invaluable for debugging unexpected files appearing in (or missing from) your build."
  },
  {
    id: "config-compiler-082",
    module: "config-compiler",
    difficulty: 3,
    question: "With `moduleResolution: 'bundler'` and `resolvePackageJsonExports: true`, how does TypeScript resolve `import { foo } from 'mylib/utils'`?",
    options: [
      "It reads `mylib/utils.js` directly from `node_modules/mylib/`",
      "It consults the `exports` field of `node_modules/mylib/package.json` for the `./utils` subpath",
      "It falls back to `node_modules/mylib/utils/index.ts`",
      "It throws because subpath imports require `moduleResolution: 'node16'`"
    ],
    correct: 1,
    explanation: "With `resolvePackageJsonExports: true` (implied by `moduleResolution: 'bundler'`, `'node16'`, or `'nodenext'`), TypeScript looks up the `exports` map in the package's `package.json` for the subpath `./utils`. If a matching condition is found (e.g., `types` or `import`), TypeScript uses the mapped `.d.ts` file for type checking."
  },
  {
    id: "config-compiler-083",
    module: "config-compiler",
    difficulty: 3,
    question: "What is the behaviour difference when `moduleDetection` is `'legacy'` vs `'auto'` for a file with no imports/exports under `module: 'node16'`?",
    options: [
      "No difference — both treat the file as a module under node16",
      "With 'legacy' the file is always a script; with 'auto' TypeScript also checks the package.json `type` field, potentially treating it as a module",
      "With 'legacy' the file is always a module; with 'auto' it depends on the file extension",
      "With 'auto' the file is always a script; 'legacy' checks package.json"
    ],
    correct: 1,
    explanation: "Under `'legacy'`, TypeScript 1.x/2.x behaviour is used: files with no imports/exports are scripts. Under `'auto'` with `module: 'node16'` or `'nodenext'`, TypeScript additionally consults the nearest `package.json` `type` field. A file in a `\"type\": \"module\"` package is treated as ESM (a module) even without explicit imports/exports."
  },
  {
    id: "config-compiler-084",
    module: "config-compiler",
    difficulty: 3,
    question: "What are the implications of setting `isolatedModules: true` for a file that uses `const enum`?",
    code: `// tsconfig: { "isolatedModules": true }
const enum Status { Active = 1, Inactive = 2 }
export function getStatus(): Status {
  return Status.Active;
}`,
    options: [
      "No issue — const enums are always safe",
      "Error — const enums cannot be used when isolatedModules is true because they require cross-file inlining that single-file transpilers cannot perform",
      "Warning only — the code still compiles",
      "Error only if the enum is exported"
    ],
    correct: 1,
    explanation: "`isolatedModules: true` requires that each file can be safely transpiled in isolation without knowledge of other files. `const enum` values are inlined at call sites during full TypeScript compilation — single-file transpilers (like Babel or esbuild) cannot do this cross-file inlining, so TypeScript flags `const enum` usage as an error under `isolatedModules`."
  },
  {
    id: "config-compiler-085",
    module: "config-compiler",
    difficulty: 3,
    question: "In TypeScript 5.8+, which of the following would be flagged as an error with `erasableSyntaxOnly: true`?",
    code: `class Service {
  constructor(private readonly name: string) {}
}`,
    options: [
      "No error — parameter properties are valid TypeScript",
      "Error — parameter properties (e.g., `private readonly name`) generate code and cannot be erased by type stripping",
      "Error only if `strict: true` is also enabled",
      "Error only if the class is exported"
    ],
    correct: 1,
    explanation: "Parameter properties like `private readonly name: string` in a constructor are transformed by the TypeScript compiler into a property declaration plus an assignment statement. Because they generate code (not just erase types), they are disallowed by `erasableSyntaxOnly: true`. The equivalent with this flag would be to declare the property and assign it manually."
  },
  {
    id: "config-compiler-086",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `tsc -b --clean` do in a project reference setup?",
    options: [
      "Deletes all source TypeScript files",
      "Deletes all output files and `.tsbuildinfo` files produced by the project and its references",
      "Resets the watch mode cache",
      "Removes unused imports from source files"
    ],
    correct: 1,
    explanation: "`tsc -b --clean` removes the outputs (`.js`, `.d.ts`, `.map`, `.tsbuildinfo`) that would be produced by the referenced projects without rebuilding. It is the counterpart to `tsc -b` and is useful for forcing a completely fresh build or cleaning up before packaging."
  },
  {
    id: "config-compiler-087",
    module: "config-compiler",
    difficulty: 3,
    question: "Which option controls where TypeScript looks for additional type declaration packages beyond `@types`?",
    code: `// tsconfig.json
{
  "compilerOptions": {
    "typeRoots": ["./typings", "./node_modules/@types"]
  }
}`,
    options: [
      "`types`",
      "`typeRoots`",
      "`typings`",
      "`lib`"
    ],
    correct: 1,
    explanation: "`typeRoots` is an array of directories from which TypeScript automatically includes type packages. By default it contains `node_modules/@types`. You can add custom directories (e.g., `./typings`) to make TypeScript pick up hand-written or vendored type declarations without explicitly listing them in `types`."
  },
  {
    id: "config-compiler-088",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `verbatimModuleSyntax: true` (introduced in TypeScript 5.0) enforce?",
    code: `import { SomeType } from './types';
export { SomeType };`,
    options: [
      "All imports must use `import type` or `export type` for type-only imports/exports",
      "Module syntax is preserved as-is in output without transformation",
      "Both A and B — it enforces type-only syntax for type imports AND preserves the module format verbatim",
      "It requires explicit file extensions on all imports"
    ],
    correct: 2,
    explanation: "`verbatimModuleSyntax: true` unifies and replaces `importsNotUsedAsValues` and `preserveValueImports`. It requires that type-only imports use `import type` (not plain `import`), and it preserves the module format (ESM stays ESM, CJS stays CJS) without TypeScript silently converting between them. This helps tools that do single-file transpilation."
  },
  {
    id: "config-compiler-089",
    module: "config-compiler",
    difficulty: 3,
    question: "When TypeScript uses `customConditions: ['development']`, what part of a package's `package.json` does it search?",
    code: `// node_modules/mylib/package.json
{
  "exports": {
    ".": {
      "development": "./src/index.ts",
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    }
  }
}`,
    options: [
      "The `browser` field only",
      "The `exports` (and `imports`) conditional export map",
      "The `peerDependencies` field",
      "The `typesVersions` field"
    ],
    correct: 1,
    explanation: "`customConditions` adds entries to the set of conditions evaluated against the package's `exports` (and `imports`) map. In the example, with `'development'` as a custom condition, TypeScript would resolve `'.'` to `./src/index.ts` instead of the production `.d.ts`, giving you source-level types in development."
  },
  {
    id: "config-compiler-090",
    module: "config-compiler",
    difficulty: 3,
    question: "A project sets `noPropertyAccessFromIndexSignature: true`. Which of the following is the ONLY valid way to read the `age` key from this type?",
    code: `// tsconfig: { "noPropertyAccessFromIndexSignature": true }
interface Record {
  [key: string]: number;
}
const r: Record = { age: 30 };`,
    options: [
      "`r.age`",
      "`r['age']`",
      "Both are valid",
      "Neither — index-signature types cannot be read at all"
    ],
    correct: 1,
    explanation: "With `noPropertyAccessFromIndexSignature: true`, dot-notation access (`r.age`) is an error for keys that exist only through an index signature rather than as explicitly declared named properties. You must use bracket notation (`r['age']`) to signal that you are performing a dynamic key lookup."
  },
  {
    id: "config-compiler-091",
    module: "config-compiler",
    difficulty: 1,
    question: "What does the `sourceMap: true` compiler option cause TypeScript to emit?",
    options: [
      "Inline source maps embedded in the `.js` file",
      "Separate `.js.map` files that map compiled JS back to original TypeScript source",
      "A single `sourcemaps.json` file for all compiled files",
      "Source maps only for files with errors"
    ],
    correct: 1,
    explanation: "`sourceMap: true` generates `.js.map` files alongside the compiled JavaScript. These source maps allow debuggers and error reporters to translate positions in the compiled JS back to the original TypeScript source, making debugging much easier."
  },
  {
    id: "config-compiler-092",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `skipLibCheck: true` do?",
    options: [
      "Skips type checking of your own `.ts` files",
      "Skips type checking of all `.d.ts` declaration files",
      "Skips type checking of files inside `node_modules`",
      "Skips checking for missing library files"
    ],
    correct: 1,
    explanation: "`skipLibCheck: true` skips type checking of all `.d.ts` files, including those in `node_modules/@types` and your own project. This can significantly speed up compilation and works around conflicts between incompatible type definitions in third-party packages."
  },
  {
    id: "config-compiler-093",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `outDir` in tsconfig.json specify?",
    options: [
      "Where TypeScript looks for source files",
      "The output directory where compiled JavaScript files are written",
      "The directory for type declaration files only",
      "The root directory of the TypeScript source"
    ],
    correct: 1,
    explanation: "`outDir` specifies the directory where TypeScript writes its compiled output files (`.js`, `.d.ts`, `.map`). The directory structure of the source is mirrored under `outDir`. For example, `src/utils/helpers.ts` would compile to `dist/utils/helpers.js` if `outDir` is `./dist`."
  },
  {
    id: "config-compiler-094",
    module: "config-compiler",
    difficulty: 1,
    question: "Which tsconfig option controls whether TypeScript allows importing CommonJS modules in an ESM project using default import syntax?",
    options: [
      "esModuleInterop",
      "allowSyntheticDefaultImports",
      "allowCjsImports",
      "moduleInterop"
    ],
    correct: 0,
    explanation: "`esModuleInterop: true` enables emit helpers that allow default imports from CommonJS modules (e.g., `import fs from 'fs'` instead of `import * as fs from 'fs'`). It also implicitly enables `allowSyntheticDefaultImports`. This option aligns TypeScript's behaviour with how Babel and other tools handle CJS/ESM interop."
  },
  {
    id: "config-compiler-095",
    module: "config-compiler",
    difficulty: 1,
    question: "What is the purpose of the `lib` compiler option?",
    options: [
      "It specifies the output library format (UMD, ESM, etc.)",
      "It specifies the built-in type definition sets TypeScript includes, such as DOM APIs and ES2020 features",
      "It points TypeScript to a directory of custom `.d.ts` files",
      "It enables third-party library type checking"
    ],
    correct: 1,
    explanation: "`lib` lets you explicitly specify which built-in type definition files TypeScript includes. For example, `[\"ES2020\", \"DOM\"]` gives you ES2020 language features plus browser DOM types. If omitted, TypeScript infers an appropriate set from the `target` setting."
  },
  {
    id: "config-compiler-096",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `watchOptions.excludeDirectories` help with in large projects?",
    code: `// tsconfig.json
{
  "watchOptions": {
    "excludeDirectories": ["**/node_modules", "dist"]
  }
}`,
    options: [
      "It prevents TypeScript from compiling files in those directories",
      "It prevents TypeScript's file watcher from monitoring those directories, reducing OS resource usage",
      "It excludes those directories from source maps",
      "It prevents declaration emit into those directories"
    ],
    correct: 1,
    explanation: "`watchOptions.excludeDirectories` tells TypeScript's watch mode not to set up file system watchers inside those directories. This is important for directories like `node_modules` and `dist` which can contain thousands of files — watching them unnecessarily consumes file descriptors and CPU."
  },
  {
    id: "config-compiler-097",
    module: "config-compiler",
    difficulty: 2,
    question: "What is `typesVersions` in package.json used for?",
    code: `// package.json
{
  "typesVersions": {
    ">=4.0": { "*": ["./types/ts4.0/*"] },
    "*": { "*": ["./types/ts3/*"] }
  }
}`,
    options: [
      "Specifying which version of the types package to install",
      "Redirecting TypeScript to different `.d.ts` files based on the TypeScript compiler version",
      "Versioning the package's public API",
      "Specifying the minimum TypeScript version required"
    ],
    correct: 1,
    explanation: "`typesVersions` in a library's `package.json` lets package authors ship different `.d.ts` files for different TypeScript compiler versions. TypeScript reads this field to select the appropriate types directory, allowing libraries to use newer TypeScript features in declarations without breaking older TypeScript users."
  },
  {
    id: "config-compiler-098",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `tsc --showConfig` do?",
    options: [
      "Opens the tsconfig.json in the default editor",
      "Prints the fully resolved tsconfig (including all extended configs and defaults) to stdout",
      "Shows a diff between the current config and the recommended config",
      "Displays all available compiler options with their descriptions"
    ],
    correct: 1,
    explanation: "`tsc --showConfig` prints the fully resolved compiler configuration as JSON, after processing all `extends` chains and applying defaults. It is extremely useful for debugging configuration issues, particularly in projects that use multiple layers of config inheritance."
  },
  {
    id: "config-compiler-099",
    module: "config-compiler",
    difficulty: 3,
    question: "Given a monorepo where package B has `composite: true` and package A references B. You modify only a type in B and run `tsc -b A`. What does TypeScript rebuild?",
    options: [
      "Only package A, reading B's existing `.d.ts` output",
      "Only package B (to update its `.d.ts`), then package A",
      "Only package A, because source files are never read for referenced projects",
      "Nothing — tsBuildInfo indicates B is unchanged"
    ],
    correct: 1,
    explanation: "When you run `tsc -b A`, TypeScript checks whether B's inputs are newer than its outputs by comparing timestamps and the `.tsbuildinfo` file. Since you modified a source file in B, it rebuilds B first (updating the `.d.ts` files), then rebuilds A using B's updated declarations. This topological rebuild is the core value of project references."
  },
  {
    id: "config-compiler-100",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `--diagnostics` flag output when running `tsc`, and how is it different from `--extendedDiagnostics`?",
    options: [
      "`--diagnostics` shows only errors; `--extendedDiagnostics` shows warnings too",
      "`--diagnostics` prints a summary of timing and memory statistics; `--extendedDiagnostics` adds granular per-phase breakdowns and file counts",
      "`--diagnostics` is identical to `--extendedDiagnostics` in modern TypeScript",
      "`--diagnostics` shows type errors only; `--extendedDiagnostics` includes config errors"
    ],
    correct: 1,
    explanation: "`--diagnostics` emits a summary after compilation: total time, memory used, number of files, lines, and identifiers. `--extendedDiagnostics` provides a much more detailed breakdown including time spent in each compiler phase (I/O, parsing, binding, checking, emit), making it the go-to flag for diagnosing slow TypeScript builds."
  }
];
