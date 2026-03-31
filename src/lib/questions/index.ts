import { Question } from "@/types";
import { basicTypesQuestions } from "./basic-types";
import { basicTypesQuestions2 } from "./basic-types-2";
import { variablesDeclarationsQuestions } from "./variables-declarations";
import { variablesDeclarationsQuestions2 } from "./variables-declarations-2";
import { arraysTuplesQuestions } from "./arrays-tuples";
import { arraysTuplesQuestions2 } from "./arrays-tuples-2";
import { enumsQuestions } from "./enums";
import { enumsQuestions2 } from "./enums-2";
import { functionsQuestions } from "./functions";
import { functionsQuestions2 } from "./functions-2";
import { interfacesQuestions } from "./interfaces";
import { interfacesQuestions2 } from "./interfaces-2";
import { classesQuestions } from "./classes";
import { classesQuestions2 } from "./classes-2";
import { typeAliasesUnionsQuestions } from "./type-aliases-unions";
import { typeAliasesUnionsQuestions2 } from "./type-aliases-unions-2";
import { genericsQuestions } from "./generics";
import { genericsQuestions2 } from "./generics-2";
import { typeGuardsNarrowingQuestions } from "./type-guards-narrowing";
import { typeGuardsNarrowingQuestions2 } from "./type-guards-narrowing-2";
import { advancedTypesQuestions } from "./advanced-types";
import { advancedTypesQuestions2 } from "./advanced-types-2";
import { modulesNamespacesQuestions } from "./modules-namespaces";
import { modulesNamespacesQuestions2 } from "./modules-namespaces-2";
import { decoratorsMetadataQuestions } from "./decorators-metadata";
import { decoratorsMetadataQuestions2 } from "./decorators-metadata-2";
import { utilityTypesQuestions } from "./utility-types";
import { utilityTypesQuestions2 } from "./utility-types-2";
import { configCompilerQuestions } from "./config-compiler";
import { configCompilerQuestions2 } from "./config-compiler-2";

export const allQuestions: Question[] = [
  ...basicTypesQuestions,
  ...basicTypesQuestions2,
  ...variablesDeclarationsQuestions,
  ...variablesDeclarationsQuestions2,
  ...arraysTuplesQuestions,
  ...arraysTuplesQuestions2,
  ...enumsQuestions,
  ...enumsQuestions2,
  ...functionsQuestions,
  ...functionsQuestions2,
  ...interfacesQuestions,
  ...interfacesQuestions2,
  ...classesQuestions,
  ...classesQuestions2,
  ...typeAliasesUnionsQuestions,
  ...typeAliasesUnionsQuestions2,
  ...genericsQuestions,
  ...genericsQuestions2,
  ...typeGuardsNarrowingQuestions,
  ...typeGuardsNarrowingQuestions2,
  ...advancedTypesQuestions,
  ...advancedTypesQuestions2,
  ...modulesNamespacesQuestions,
  ...modulesNamespacesQuestions2,
  ...decoratorsMetadataQuestions,
  ...decoratorsMetadataQuestions2,
  ...utilityTypesQuestions,
  ...utilityTypesQuestions2,
  ...configCompilerQuestions,
  ...configCompilerQuestions2,
];

export function getQuestionsByModule(moduleId: string): Question[] {
  return allQuestions.filter((q) => q.module === moduleId);
}
