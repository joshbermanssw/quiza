import { Question } from "@/types";
import { basicTypesQuestions } from "./basic-types";
import { variablesDeclarationsQuestions } from "./variables-declarations";
import { arraysTuplesQuestions } from "./arrays-tuples";
import { enumsQuestions } from "./enums";
import { functionsQuestions } from "./functions";
import { interfacesQuestions } from "./interfaces";
import { classesQuestions } from "./classes";
import { typeAliasesUnionsQuestions } from "./type-aliases-unions";
import { genericsQuestions } from "./generics";
import { typeGuardsNarrowingQuestions } from "./type-guards-narrowing";
import { advancedTypesQuestions } from "./advanced-types";
import { modulesNamespacesQuestions } from "./modules-namespaces";
import { decoratorsMetadataQuestions } from "./decorators-metadata";
import { utilityTypesQuestions } from "./utility-types";
import { configCompilerQuestions } from "./config-compiler";

export const allQuestions: Question[] = [
  ...basicTypesQuestions,
  ...variablesDeclarationsQuestions,
  ...arraysTuplesQuestions,
  ...enumsQuestions,
  ...functionsQuestions,
  ...interfacesQuestions,
  ...classesQuestions,
  ...typeAliasesUnionsQuestions,
  ...genericsQuestions,
  ...typeGuardsNarrowingQuestions,
  ...advancedTypesQuestions,
  ...modulesNamespacesQuestions,
  ...decoratorsMetadataQuestions,
  ...utilityTypesQuestions,
  ...configCompilerQuestions,
];

export function getQuestionsByModule(moduleId: string): Question[] {
  return allQuestions.filter((q) => q.module === moduleId);
}
