import { ModuleDefinition } from "@/types";

export const XP_PER_CORRECT = 10;
export const XP_STREAK_BONUS = 5;
export const STREAK_BONUS_THRESHOLD = 5;
export const QUESTIONS_PER_SESSION = 10;
export const UNLOCK_ACCURACY_THRESHOLD = 0.7;
export const UNLOCK_COMPLETION_THRESHOLD = 0.8;

export const MODULES: ModuleDefinition[] = [
  { id: "basic-types", name: "Basic Types", description: "number, string, boolean, any, void, null, undefined", order: 1, totalQuestions: 120 },
  { id: "variables-declarations", name: "Variables & Declarations", description: "let, const, var, type inference, destructuring", order: 2, totalQuestions: 100 },
  { id: "arrays-tuples", name: "Arrays & Tuples", description: "Array types, tuple types, readonly arrays", order: 3, totalQuestions: 140 },
  { id: "enums", name: "Enums", description: "Numeric enums, string enums, const enums", order: 4, totalQuestions: 100 },
  { id: "functions", name: "Functions", description: "Parameter types, return types, overloads, rest params", order: 5, totalQuestions: 160 },
  { id: "interfaces", name: "Interfaces", description: "Properties, optional, readonly, extending, implements", order: 6, totalQuestions: 160 },
  { id: "classes", name: "Classes", description: "Constructors, access modifiers, abstract, inheritance", order: 7, totalQuestions: 160 },
  { id: "type-aliases-unions", name: "Type Aliases & Unions", description: "Type aliases, union types, intersection types, literals", order: 8, totalQuestions: 140 },
  { id: "generics", name: "Generics", description: "Generic functions, constraints, generic classes, utility types", order: 9, totalQuestions: 200 },
  { id: "type-guards-narrowing", name: "Type Guards & Narrowing", description: "typeof, instanceof, in, discriminated unions", order: 10, totalQuestions: 140 },
  { id: "advanced-types", name: "Advanced Types", description: "Mapped types, conditional types, template literals, infer", order: 11, totalQuestions: 160 },
  { id: "modules-namespaces", name: "Modules & Namespaces", description: "Import/export, default exports, declaration merging", order: 12, totalQuestions: 100 },
  { id: "decorators-metadata", name: "Decorators & Metadata", description: "Class, method, property, and parameter decorators", order: 13, totalQuestions: 80 },
  { id: "utility-types", name: "Utility Types", description: "Partial, Required, Pick, Omit, Record, Exclude, Extract", order: 14, totalQuestions: 200 },
  { id: "config-compiler", name: "Config & Compiler", description: "tsconfig options, strict mode, declaration files", order: 15, totalQuestions: 100 },
];
