import { Question } from "@/types";

export const configCompilerQuestions: Question[] = [
  {
    id: "config-compiler-001",
    module: "config-compiler",
    difficulty: 1,
    question: "What is the name of the TypeScript configuration file that the compiler looks for by default?",
    options: ["typescript.json", "tsconfig.json", "ts.config.json", ".tsrc"],
    correct: 1,
    explanation: "The TypeScript compiler (tsc) automatically looks for a file named tsconfig.json in the current directory and walks up the directory tree to find one. This file controls all compiler options and which files are included in the compilation."
  },
  {
    id: "config-compiler-002",
    module: "config-compiler",
    difficulty: 1,
    question: "Which tsconfig option sets the JavaScript version that TypeScript compiles down to?",
    options: ["lib", "module", "target", "output"],
    correct: 2,
    explanation: "The `target` option specifies the ECMAScript version for the emitted JavaScript. For example, `\"target\": \"ES2015\"` means TypeScript will downcompile features like arrow functions and classes to their ES5 equivalents when necessary."
  },
  {
    id: "config-compiler-003",
    module: "config-compiler",
    difficulty: 1,
    question: "What does enabling `strict: true` in tsconfig.json do?",
    options: [
      "It only enables noImplicitAny",
      "It enables a single meta-flag that turns on a set of strict type-checking options",
      "It makes all files read-only",
      "It prevents any JavaScript files from being compiled"
    ],
    correct: 1,
    explanation: "`strict: true` is a shorthand that enables a group of strict type-checking flags including `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `noImplicitThis`, and `alwaysStrict`."
  },
  {
    id: "config-compiler-004",
    module: "config-compiler",
    difficulty: 1,
    question: "What does the `noEmit` compiler option do?",
    options: [
      "Prevents TypeScript from emitting declaration files",
      "Prevents TypeScript from emitting any output files at all",
      "Prevents TypeScript from emitting source maps",
      "Prevents TypeScript from emitting JavaScript to node_modules"
    ],
    correct: 1,
    explanation: "When `noEmit: true` is set, TypeScript performs type checking but does not write any output files (no .js, .d.ts, or .map files). This is useful when another tool (like Babel or esbuild) handles the emit step."
  },
  {
    id: "config-compiler-005",
    module: "config-compiler",
    difficulty: 1,
    question: "Which of the following correctly sets `include` in tsconfig.json to compile only files inside the `src` directory?",
    code: `// tsconfig.json
{
  "compilerOptions": { "target": "ES2020" },
  "include": ???
}`,
    options: [
      "\"src/**/*\"",
      "[\"src/**/*\"]",
      "{ \"path\": \"src\" }",
      "\"./src\""
    ],
    correct: 1,
    explanation: "The `include` field takes an array of glob patterns. `[\"src/**/*\"]` matches all files recursively under the `src` directory. TypeScript supports glob patterns: `*` matches any file, `**` matches any directory recursively, and `?` matches any single character."
  },
  {
    id: "config-compiler-006",
    module: "config-compiler",
    difficulty: 1,
    question: "What is the purpose of the `outDir` compiler option?",
    options: [
      "It specifies a single output file path",
      "It specifies the directory to place compiled output files",
      "It specifies the directory for declaration files only",
      "It specifies the directory TypeScript reads source files from"
    ],
    correct: 1,
    explanation: "`outDir` redirects all output files (.js, .d.ts, .map) into the specified directory, preserving the source directory structure. For example, `\"outDir\": \"dist\"` places all compiled output under the `dist/` folder."
  },
  {
    id: "config-compiler-007",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `allowJs: true` enable in a TypeScript project?",
    options: [
      "It allows importing JSON files",
      "It allows .js and .jsx files to be included in the TypeScript compilation",
      "It disables type checking for all files",
      "It allows TypeScript to run in the browser"
    ],
    correct: 1,
    explanation: "`allowJs: true` lets the TypeScript compiler include and process `.js` and `.jsx` files. This is useful when migrating a JavaScript project to TypeScript incrementally — you can add TypeScript files alongside existing JS files."
  },
  {
    id: "config-compiler-008",
    module: "config-compiler",
    difficulty: 1,
    question: "What does the `declaration: true` compiler option generate?",
    options: [
      "A JavaScript declaration of all exported constants",
      "A `.d.ts` file for each compiled TypeScript file",
      "A manifest JSON of all exported symbols",
      "A type summary appended to each .js output file"
    ],
    correct: 1,
    explanation: "When `declaration: true` is set, TypeScript generates a `.d.ts` declaration file alongside each `.js` output file. These files describe the types of exported members, enabling consumers of your library to get type checking without the original source."
  },
  {
    id: "config-compiler-009",
    module: "config-compiler",
    difficulty: 1,
    question: "Which tsconfig field lists specific files to include in the compilation (as opposed to glob patterns)?",
    options: ["include", "files", "sources", "entries"],
    correct: 1,
    explanation: "The `files` array accepts an explicit list of file paths to include. Unlike `include` which supports globs, `files` requires exact paths. If a listed file is not found, it is an error. Both `files` and `include` can be used together."
  },
  {
    id: "config-compiler-010",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `esModuleInterop: true` change about how default imports work?",
    options: [
      "It allows importing ES modules from CommonJS files",
      "It adds helper functions so that default imports from CommonJS modules work like ES module default imports",
      "It converts all imports to require() calls",
      "It enables top-level await in CommonJS modules"
    ],
    correct: 1,
    explanation: "`esModuleInterop: true` emits helper code (or uses tslib helpers) that bridges CommonJS and ES module semantics. Without it, a CJS module with `module.exports = x` requires `import * as x from 'x'` syntax. With it, `import x from 'x'` works as expected."
  },
  {
    id: "config-compiler-011",
    module: "config-compiler",
    difficulty: 1,
    question: "What is a `.d.ts` file?",
    options: [
      "A TypeScript data file for storing configuration",
      "A type declaration file that describes the shape of a module without containing implementation",
      "A compiled JavaScript file with embedded type comments",
      "A dependency tracking file generated by the TypeScript compiler"
    ],
    correct: 1,
    explanation: "A `.d.ts` file (declaration file) contains only type information — no runtime code. It tells the TypeScript compiler about the types of a JavaScript library or module so that consumers get type checking and IntelliSense without needing the original TypeScript source."
  },
  {
    id: "config-compiler-012",
    module: "config-compiler",
    difficulty: 1,
    question: "What does the `exclude` field in tsconfig.json do?",
    options: [
      "It prevents listed files from being type-checked but still compiles them",
      "It removes files that would otherwise be matched by `include` or `files`",
      "It excludes packages from node_modules",
      "It hides files from IDE IntelliSense only"
    ],
    correct: 1,
    explanation: "`exclude` takes an array of glob patterns and removes matching files from the compilation. By default, `node_modules`, `bower_components`, `jspm_packages`, and `outDir` are excluded. Note that `exclude` cannot remove files explicitly listed in `files`."
  },
  {
    id: "config-compiler-013",
    module: "config-compiler",
    difficulty: 1,
    question: "What is the default value of `target` if it is not specified in tsconfig.json?",
    options: ["ES3", "ES5", "ES2015", "ESNext"],
    correct: 1,
    explanation: "When `target` is not specified, TypeScript defaults to `ES3`. However, many modern project templates default to `ES5`. Using `ES3` means very old syntax output — most projects should explicitly set a modern target like `ES2020` or `ESNext`."
  },
  {
    id: "config-compiler-014",
    module: "config-compiler",
    difficulty: 1,
    question: "Which compiler option, when enabled, causes TypeScript to report an error when a variable is implicitly typed as `any`?",
    options: ["strictNullChecks", "noImplicitAny", "strict", "noAny"],
    correct: 1,
    explanation: "`noImplicitAny` makes TypeScript error when it cannot infer a more specific type and would fall back to `any`. For example, a function parameter with no type annotation in a context where its type cannot be inferred will trigger this error. It is included in `strict: true`."
  },
  {
    id: "config-compiler-015",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `sourceMap: true` produce?",
    options: [
      "An inline source map embedded in the .js file",
      "A separate .js.map file that maps compiled JavaScript back to TypeScript source",
      "A .map.ts file that lists all type mappings",
      "A JSON file describing the project structure"
    ],
    correct: 1,
    explanation: "`sourceMap: true` generates a `.js.map` file alongside each `.js` output file. Source maps allow debuggers and error reporting tools to show the original TypeScript source locations even when running the compiled JavaScript."
  },
  {
    id: "config-compiler-016",
    module: "config-compiler",
    difficulty: 1,
    question: "What does `checkJs: true` do when used alongside `allowJs: true`?",
    options: [
      "It compiles JavaScript files to a newer JS version",
      "It enables type checking on .js files using JSDoc annotations and inference",
      "It converts JavaScript files to TypeScript",
      "It prevents .js files from being included in output"
    ],
    correct: 1,
    explanation: "`checkJs: true` enables TypeScript's type checker on `.js` files (requires `allowJs: true`). TypeScript uses JSDoc annotations and type inference to check JavaScript. Errors can be suppressed per-file with `// @ts-nocheck`."
  },
  {
    id: "config-compiler-017",
    module: "config-compiler",
    difficulty: 1,
    question: "What does the `lib` compiler option configure?",
    options: [
      "The path to the TypeScript standard library source",
      "The set of built-in API type definitions included in the compilation",
      "The list of third-party libraries to type-check",
      "The output directory for declaration files"
    ],
    correct: 1,
    explanation: "`lib` specifies which built-in type definitions TypeScript includes, such as `DOM`, `ES2015`, `ES2020.Promise`, etc. If `lib` is not set, TypeScript uses a default set based on `target`. Setting `lib` overrides those defaults entirely."
  },
  {
    id: "config-compiler-018",
    module: "config-compiler",
    difficulty: 2,
    question: "What is the effect of `strictNullChecks: true`?",
    code: `let name: string;
name = null; // ???`,
    options: [
      "No change — null is always assignable to string",
      "TypeScript errors: Type 'null' is not assignable to type 'string'",
      "TypeScript converts null to an empty string automatically",
      "TypeScript infers the type as string | null"
    ],
    correct: 1,
    explanation: "With `strictNullChecks: true`, `null` and `undefined` are not assignable to other types unless explicitly included (e.g., `string | null`). Without this flag, `null` is assignable to any type, which is a common source of runtime errors."
  },
  {
    id: "config-compiler-019",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `moduleResolution: \"node\"` tell the TypeScript compiler?",
    options: [
      "To only resolve modules from node_modules",
      "To use Node.js-style resolution: check node_modules, index files, and package.json main field",
      "To transpile modules to CommonJS format",
      "To resolve modules relative to the tsconfig.json file"
    ],
    correct: 1,
    explanation: "`moduleResolution: \"node\"` makes TypeScript resolve modules the same way Node.js does: looking in `node_modules`, following `package.json` `main` field, and checking for `index.ts`/`index.js`. This is the most commonly used resolution strategy."
  },
  {
    id: "config-compiler-020",
    module: "config-compiler",
    difficulty: 2,
    question: "What is the purpose of `paths` in tsconfig.json?",
    code: `{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@utils/*": ["src/utils/*"]
    }
  }
}`,
    options: [
      "It renames exported symbols during compilation",
      "It maps import aliases to actual file paths for module resolution",
      "It sets the output path for each file individually",
      "It defines which paths are excluded from type checking"
    ],
    correct: 1,
    explanation: "`paths` allows you to define import aliases that map to actual file paths. In the example, `import x from '@utils/helpers'` resolves to `src/utils/helpers`. Note: `baseUrl` must be set when using `paths`, and paths do not affect the emitted JavaScript — a bundler must also be configured."
  },
  {
    id: "config-compiler-021",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `isolatedModules: true` enforce?",
    options: [
      "Each file must be a module (have at least one import or export)",
      "Each file must be compilable in isolation without cross-file type information",
      "Modules cannot import from other modules in the same project",
      "All imports must use the `type` keyword"
    ],
    correct: 1,
    explanation: "`isolatedModules: true` ensures each file can be safely transpiled in isolation (as Babel and esbuild do). It errors on constructs that require full type information to emit correctly, such as re-exporting a type without `export type`, or using `const enum` across files."
  },
  {
    id: "config-compiler-022",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `composite: true` enable in a TypeScript project?",
    options: [
      "It enables composing multiple tsconfig files with `extends`",
      "It enables project references by enforcing constraints needed for incremental builds",
      "It combines all output files into a single bundle",
      "It enables composite types like union and intersection"
    ],
    correct: 1,
    explanation: "`composite: true` is required for project references. It enforces: `declaration: true` must be set, `rootDir` must be explicitly set, and all input files must be listed via `include`, `files`, or `rootDir`. This enables TypeScript to build referenced projects independently and cache results."
  },
  {
    id: "config-compiler-023",
    module: "config-compiler",
    difficulty: 2,
    question: "What is the purpose of `incremental: true`?",
    options: [
      "It incrementally adds type strictness over time",
      "It saves compilation state to a .tsbuildinfo file and reuses it to speed up subsequent builds",
      "It compiles files one at a time to reduce memory usage",
      "It enables partial compilation when only some files have changed"
    ],
    correct: 1,
    explanation: "`incremental: true` makes TypeScript save a `.tsbuildinfo` file that stores information about the last compilation. On subsequent runs, TypeScript reads this file and only recompiles files that have changed, significantly speeding up large project builds."
  },
  {
    id: "config-compiler-024",
    module: "config-compiler",
    difficulty: 2,
    question: "What does a triple-slash directive like `/// <reference types=\"node\" />` do?",
    options: [
      "It imports the Node.js runtime into the file",
      "It instructs TypeScript to include the type declarations from @types/node for this file",
      "It marks the file as a Node.js-only module",
      "It disables browser DOM types in the current file"
    ],
    correct: 1,
    explanation: "Triple-slash directives are single-line comments starting with `///` that act as compiler directives. `/// <reference types=\"node\" />` tells TypeScript to include the `@types/node` package's types. They are processed before any other content in the file and are mainly used in declaration files."
  },
  {
    id: "config-compiler-025",
    module: "config-compiler",
    difficulty: 2,
    question: "What is the difference between `/// <reference path=\"...\"/>` and `/// <reference types=\"...\"/>`?",
    options: [
      "There is no difference — they are interchangeable",
      "`path` references a specific .d.ts file; `types` references a @types package by name",
      "`path` references a @types package; `types` references a file path",
      "`path` is for JavaScript files; `types` is for TypeScript files"
    ],
    correct: 1,
    explanation: "`/// <reference path=\"./foo.d.ts\" />` explicitly includes a specific declaration file by file path. `/// <reference types=\"lodash\" />` includes the `@types/lodash` package (an entry from the `@types` scope). Use `path` for local files and `types` for npm type packages."
  },
  {
    id: "config-compiler-026",
    module: "config-compiler",
    difficulty: 2,
    question: "Which `module` option should you use when targeting modern Node.js with native ES module support?",
    options: ["CommonJS", "ES2015", "Node16", "UMD"],
    correct: 2,
    explanation: "`module: \"Node16\"` (or `\"NodeNext\"`) tells TypeScript to use Node.js's native ES module resolution, which respects `package.json` `type` field and `.mjs`/`.cjs` extensions. It enforces correct import semantics for Node.js ESM, including the need for file extensions in relative imports."
  },
  {
    id: "config-compiler-027",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `baseUrl` do when set in tsconfig.json?",
    code: `{
  "compilerOptions": {
    "baseUrl": "./src"
  }
}`,
    options: [
      "It sets the root URL for the project's web server",
      "It sets the base directory for resolving non-relative module names",
      "It sets the root directory for all TypeScript source files",
      "It configures the URL TypeScript uses to fetch type definitions"
    ],
    correct: 1,
    explanation: "`baseUrl` sets the base directory for resolving non-relative imports. With `baseUrl: \"./src\"`, an import like `import { foo } from 'utils/helpers'` resolves to `./src/utils/helpers.ts`. This is required when using `paths`."
  },
  {
    id: "config-compiler-028",
    module: "config-compiler",
    difficulty: 2,
    question: "What does the `extends` field in tsconfig.json do?",
    code: `{
  "extends": "./tsconfig.base.json",
  "compilerOptions": {
    "outDir": "dist"
  }
}`,
    options: [
      "It imports compiler options from another config, which can be overridden locally",
      "It merges two tsconfig files and errors on conflicts",
      "It requires the parent config to have been compiled first",
      "It inherits file inclusion lists but not compiler options"
    ],
    correct: 0,
    explanation: "`extends` lets a tsconfig inherit settings from another file. The inheriting config can override individual options. Arrays like `include` and `exclude` are not merged — the child's value completely replaces the parent's. This enables sharing base configurations across a monorepo."
  },
  {
    id: "config-compiler-029",
    module: "config-compiler",
    difficulty: 2,
    question: "What is `strictPropertyInitialization` and which class pattern does it flag?",
    code: `class User {
  name: string; // no initializer, not set in constructor
}`,
    options: [
      "It flags properties assigned in the constructor before super()",
      "It errors when a class property has no initializer and is not definitely assigned in the constructor",
      "It errors when a property is initialized with a non-literal value",
      "It prevents properties from being reassigned after construction"
    ],
    correct: 1,
    explanation: "`strictPropertyInitialization` (part of `strict`) errors when a class property is declared but never initialized. In the example, `name: string` has no initializer and is not assigned in a constructor, so TypeScript errors. Fix with an initializer, assignment in constructor, or the definite assignment assertion `name!: string`."
  },
  {
    id: "config-compiler-030",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `noUnusedLocals: true` do?",
    options: [
      "It removes unused local variables from emitted JavaScript",
      "It reports an error for any declared local variable that is never read",
      "It prevents declaring variables with `let` instead of `const`",
      "It errors when a local variable shadows an outer-scope variable"
    ],
    correct: 1,
    explanation: "`noUnusedLocals: true` makes TypeScript report an error when a local variable is declared but never used. This helps keep code clean and catches typos (e.g., importing `useEfffect` instead of `useEffect`). It does not affect emitted code."
  },
  {
    id: "config-compiler-031",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `noUnusedParameters: true` check?",
    options: [
      "Function parameters that are declared but never referenced inside the function body",
      "Function parameters that are not passed when calling the function",
      "Parameters that have no default value",
      "Parameters that are typed as `any`"
    ],
    correct: 0,
    explanation: "`noUnusedParameters` errors when a function parameter is declared but never used inside the function body. A common workaround is to prefix the parameter with `_` (e.g., `_event`) to signal intentional non-use, which TypeScript accepts without erroring."
  },
  {
    id: "config-compiler-032",
    module: "config-compiler",
    difficulty: 2,
    question: "What does the `rootDir` option do?",
    options: [
      "It sets the root directory TypeScript uses when resolving modules",
      "It specifies the root of the input source tree, preserving the directory structure in outDir",
      "It restricts TypeScript from reading files outside this directory",
      "It sets the working directory for the TypeScript language server"
    ],
    correct: 1,
    explanation: "`rootDir` specifies the root of the input source tree. TypeScript uses it to compute the structure of the output in `outDir`. If `rootDir` is `src` and `outDir` is `dist`, then `src/foo/bar.ts` compiles to `dist/foo/bar.js`."
  },
  {
    id: "config-compiler-033",
    module: "config-compiler",
    difficulty: 2,
    question: "What is the `project references` feature in TypeScript (using `references` in tsconfig)?",
    code: `// tsconfig.json
{
  "references": [
    { "path": "./packages/core" },
    { "path": "./packages/utils" }
  ]
}`,
    options: [
      "It re-exports types from referenced packages into the current project",
      "It lets one TypeScript project depend on another, enabling separate compilation and faster builds",
      "It declares that the current project should be compiled after the referenced ones",
      "It extends compiler options from multiple tsconfig files"
    ],
    correct: 1,
    explanation: "Project references (via the `references` field) let you structure TypeScript code as interdependent projects. Each referenced project must have `composite: true`. TypeScript can build them in order and cache results, enabling faster incremental builds in monorepos."
  },
  {
    id: "config-compiler-034",
    module: "config-compiler",
    difficulty: 2,
    question: "What does `verbatimModuleSyntax: true` enforce?",
    options: [
      "All imports must use quotes instead of backticks",
      "Imports that are only used as types must use `import type`, and type-only exports must use `export type`",
      "Module syntax cannot be transformed by the compiler",
      "All modules must use ES module syntax (no CommonJS)"
    ],
    correct: 1,
    explanation: "`verbatimModuleSyntax` (introduced in TypeScript 5.0) replaces `importsNotUsedAsValues` and `preserveValueImports`. It requires that any import only used as a type must be written as `import type`, and emits imports exactly as written. This ensures correctness when using single-file transpilers."
  },
  {
    id: "config-compiler-035",
    module: "config-compiler",
    difficulty: 2,
    question: "In a `.d.ts` file, which of the following is valid?",
    code: `// math.d.ts
declare function add(a: number, b: number): number;
export { add };`,
    options: [
      "This is invalid — .d.ts files cannot use declare",
      "This is valid — it declares a function type and exports it for consumers",
      "This is invalid — .d.ts files cannot use export",
      "This is valid but the function body must be provided as { return a + b; }"
    ],
    correct: 1,
    explanation: "Declaration files use `declare` to describe the shape of code without implementation. Functions, classes, variables, and modules can all be declared. The `export` statement makes them available to importers. Declaration files never contain executable code."
  },
  {
    id: "config-compiler-036",
    module: "config-compiler",
    difficulty: 3,
    question: "What happens when `isolatedModules: true` is set and you write the following?",
    code: `// re-exports.ts
export { SomeType } from './types';`,
    options: [
      "No error — re-exporting a type is always allowed",
      "TypeScript errors because a type-only re-export requires `export type` under isolatedModules",
      "TypeScript silently drops the export at compile time",
      "TypeScript errors only if SomeType is used as a value somewhere"
    ],
    correct: 1,
    explanation: "Under `isolatedModules`, each file is transpiled independently without cross-file type knowledge. A plain `export { SomeType }` could be a value or type export — the transpiler can't know. TypeScript requires `export type { SomeType }` so the transpiler knows to drop it safely."
  },
  {
    id: "config-compiler-037",
    module: "config-compiler",
    difficulty: 3,
    question: "What is the `moduleResolution: \"bundler\"` option and when was it introduced?",
    options: [
      "It was introduced in TypeScript 3.0 for webpack projects",
      "It was introduced in TypeScript 5.0 to model how bundlers resolve modules, allowing extensionless imports with ESM-style syntax",
      "It was introduced in TypeScript 4.7 as an alias for node16",
      "It was introduced in TypeScript 5.0 and requires file extensions on all imports"
    ],
    correct: 1,
    explanation: "`moduleResolution: \"bundler\"` was introduced in TypeScript 5.0. It models bundler resolution: allows extensionless imports (like `node` resolution) but with ESM-style `import/export` syntax (unlike `node16` which requires `.js` extensions). It is designed for projects using Vite, esbuild, or webpack."
  },
  {
    id: "config-compiler-038",
    module: "config-compiler",
    difficulty: 3,
    question: "What is the difference between `tsc --build` and plain `tsc` when project references are involved?",
    options: [
      "They are identical — `--build` is an alias for the default behavior",
      "`--build` (or `-b`) respects project references, builds in dependency order, and uses .tsbuildinfo for incremental compilation",
      "`--build` compiles all .ts files in the repo regardless of tsconfig",
      "`--build` only generates declaration files, not JavaScript output"
    ],
    correct: 1,
    explanation: "`tsc --build` (or `tsc -b`) is a special mode that understands project references. It reads the `references` array, builds referenced projects first in topological order, uses `.tsbuildinfo` files for incremental compilation, and skips up-to-date projects. Plain `tsc` ignores `references` and compiles the current project in isolation."
  },
  {
    id: "config-compiler-039",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `strictFunctionTypes: true` change about function type compatibility?",
    code: `type Handler = (event: MouseEvent) => void;
const fn: Handler = (event: Event) => {}; // ???`,
    options: [
      "No change — function parameter types are always checked bivariantly",
      "TypeScript errors — function parameters are checked contravariantly: Handler expects MouseEvent but fn accepts the broader Event",
      "TypeScript errors — return types must also be identical",
      "No error — the parameter type is a supertype, so it is safely assignable"
    ],
    correct: 3,
    explanation: "With `strictFunctionTypes`, function parameters are checked contravariantly. A function that accepts a broader type (Event) IS assignable to one that requires a narrower type (MouseEvent) because the handler will always receive at least a MouseEvent — this is safe. The reverse would be an error. So `(event: Event) => void` is assignable to `(event: MouseEvent) => void`."
  },
  {
    id: "config-compiler-040",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `declarationMap: true` generate and what is it used for?",
    options: [
      "It generates a .d.ts.map file that maps declaration file positions back to original TypeScript source, enabling Go-to-Definition in monorepos",
      "It generates a map of all exported types to their module paths",
      "It generates source maps for declaration files so browsers can show types",
      "It creates a JSON index of all .d.ts files in the project"
    ],
    correct: 0,
    explanation: "`declarationMap: true` generates `.d.ts.map` files alongside `.d.ts` files. These source maps link declaration file positions back to original `.ts` source. IDEs use them so that Go-to-Definition on a symbol in a referenced project navigates to the original TypeScript source rather than the generated `.d.ts`."
  },
  {
    id: "config-compiler-041",
    module: "config-compiler",
    difficulty: 3,
    question: "What error does TypeScript produce if `composite: true` is set but `declaration` is not?",
    options: [
      "No error — TypeScript enables declaration automatically when composite is set",
      "TS6310: Referenced project must have setting `declaration: true`",
      "TS5055: Cannot write file because it would overwrite input file",
      "TS18003: No inputs were found in config file"
    ],
    correct: 0,
    explanation: "When `composite: true` is set, TypeScript automatically implies `declaration: true`. This is required because project references work through `.d.ts` files — the referencing project reads the referenced project's declarations rather than re-parsing its source files."
  },
  {
    id: "config-compiler-042",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `noImplicitOverride: true` enforce in TypeScript classes?",
    code: `class Base {
  greet() { return "hello"; }
}
class Child extends Base {
  greet() { return "hi"; } // ???
}`,
    options: [
      "An error: method overriding is not allowed without an interface",
      "An error: overriding methods must use the `override` keyword",
      "No error: TypeScript never requires explicit override markers",
      "An error: overriding methods must call super()"
    ],
    correct: 1,
    explanation: "`noImplicitOverride: true` (added in TypeScript 4.3) requires that methods which override a base class method must be marked with the `override` keyword. This prevents accidental overrides (e.g., if the base method is renamed, the child's `override` keyword causes a compile error)."
  },
  {
    id: "config-compiler-043",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `useUnknownInCatchVariables: true` change?",
    code: `try {
  // ...
} catch (e) {
  console.log(e.message); // ???
}`,
    options: [
      "No change — catch variables are always typed as unknown",
      "The catch variable `e` is typed as `unknown` instead of `any`, requiring a type check before accessing properties",
      "TypeScript errors if the catch block is empty",
      "TypeScript infers the type of `e` from the thrown expression"
    ],
    correct: 1,
    explanation: "`useUnknownInCatchVariables` (part of `strict` since TypeScript 4.4) types catch clause variables as `unknown` instead of `any`. This forces you to check the type before using `e.message`, since anything can be thrown in JavaScript. Without it, `e` is `any` and `.message` would not error."
  },
  {
    id: "config-compiler-044",
    module: "config-compiler",
    difficulty: 3,
    question: "What is the effect of `skipLibCheck: true`?",
    options: [
      "TypeScript skips type checking of all .ts files in node_modules",
      "TypeScript skips type checking of all .d.ts declaration files",
      "TypeScript skips type checking of files listed in the `lib` option",
      "TypeScript skips loading @types packages from node_modules"
    ],
    correct: 1,
    explanation: "`skipLibCheck: true` skips type checking of all `.d.ts` files. This can significantly speed up compilation and avoids errors from third-party declaration files with type bugs. It is widely used but trades correctness for speed — type errors in your own `.d.ts` files will also be skipped."
  },
  {
    id: "config-compiler-045",
    module: "config-compiler",
    difficulty: 3,
    question: "What happens when both `include` and `files` are absent from tsconfig.json?",
    options: [
      "TypeScript compiles nothing and exits with an error",
      "TypeScript compiles all TypeScript files in the directory tree rooted at the tsconfig.json location, excluding node_modules and outDir",
      "TypeScript only compiles files explicitly referenced via triple-slash directives",
      "TypeScript prompts the user to specify files"
    ],
    correct: 1,
    explanation: "When neither `include` nor `files` is specified, TypeScript defaults to including all TypeScript files (`.ts`, `.tsx`, `.d.ts`) found by recursively searching from the tsconfig directory, while excluding `node_modules`, `bower_components`, `jspm_packages`, and the `outDir` (if set)."
  },
  {
    id: "config-compiler-046",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `allowSyntheticDefaultImports: true` allow without changing emitted code?",
    options: [
      "Importing JSON files as default imports",
      "Using `import x from 'x'` syntax for modules that have no ES default export, without changing the emit",
      "Importing `.js` files without explicit extensions",
      "Using `import()` dynamic imports in all module modes"
    ],
    correct: 1,
    explanation: "`allowSyntheticDefaultImports` allows `import x from 'x'` when a module has no default export (e.g., CommonJS modules or legacy AMD modules). It only affects type checking — it does not change emitted code. `esModuleInterop: true` implies `allowSyntheticDefaultImports: true`."
  },
  {
    id: "config-compiler-047",
    module: "config-compiler",
    difficulty: 3,
    question: "Given this tsconfig, what is the resolved path for `import { parse } from 'csv/parser'`?",
    code: `{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "csv/*": ["lib/csv/*", "fallback/csv/*"]
    }
  }
}`,
    options: [
      "./src/csv/parser",
      "./src/lib/csv/parser (first match), falling back to ./src/fallback/csv/parser",
      "./lib/csv/parser (absolute path)",
      "./src/paths/csv/parser"
    ],
    correct: 1,
    explanation: "When `paths` has an array of alternatives, TypeScript tries each in order. `csv/*` maps to `['lib/csv/*', 'fallback/csv/*']`. With `baseUrl: \"./src\"`, the first attempt is `./src/lib/csv/parser.ts`. If that file doesn't exist, TypeScript tries `./src/fallback/csv/parser.ts`."
  },
  {
    id: "config-compiler-048",
    module: "config-compiler",
    difficulty: 3,
    question: "What is the purpose of `/// <reference lib=\"dom\" />` in a `.ts` file?",
    options: [
      "It imports the DOM API at runtime",
      "It tells TypeScript to include the built-in DOM type library for this file, regardless of the tsconfig lib setting",
      "It creates a reference to a local dom.d.ts file",
      "It enables the use of JSX in the current file"
    ],
    correct: 1,
    explanation: "`/// <reference lib=\"dom\" />` is a triple-slash lib reference that adds built-in library types for a specific file. It uses the same library names as the `lib` tsconfig option (e.g., `dom`, `es2020`, `es2020.promise`). Useful in declaration files that need DOM types regardless of the project's tsconfig."
  },
  {
    id: "config-compiler-049",
    module: "config-compiler",
    difficulty: 3,
    question: "What does `exactOptionalPropertyTypes: true` change about optional properties?",
    code: `interface Config {
  timeout?: number;
}
const c: Config = { timeout: undefined }; // ???`,
    options: [
      "No change — undefined is always assignable to optional properties",
      "TypeScript errors: with exactOptionalPropertyTypes, optional means the key may be absent, but if present it must match the declared type (not undefined unless explicitly `number | undefined`)",
      "TypeScript errors only if strictNullChecks is also enabled",
      "TypeScript converts undefined to the property's default value"
    ],
    correct: 1,
    explanation: "`exactOptionalPropertyTypes: true` (TypeScript 4.4+) tightens optional property semantics. `timeout?: number` means the property can be absent, but if present it must be `number` — not `undefined`. To allow `undefined` explicitly, you'd write `timeout?: number | undefined`. This prevents accidentally writing `{ timeout: undefined }` when you meant to omit the key."
  },
  {
    id: "config-compiler-050",
    module: "config-compiler",
    difficulty: 3,
    question: "In a monorepo with project references, the `core` package tsconfig is shown below. What requirement does `composite: true` impose that is NOT shown but is automatically implied?",
    code: `// packages/core/tsconfig.json
{
  "compilerOptions": {
    "composite": true,
    "outDir": "dist"
  },
  "include": ["src/**/*"]
}`,
    options: [
      "`sourceMap: true` is implied",
      "`declaration: true` is implied — composite projects must emit .d.ts files so referencing projects can consume their types",
      "`noEmit: false` must be explicitly set",
      "`strict: true` is implied for all composite projects"
    ],
    correct: 1,
    explanation: "`composite: true` automatically implies `declaration: true`. This is a hard requirement: project references work by having the referencing project read the referenced project's `.d.ts` output rather than re-parsing its source. If you try to set `declaration: false` while `composite: true` is set, TypeScript will error."
  }
];
