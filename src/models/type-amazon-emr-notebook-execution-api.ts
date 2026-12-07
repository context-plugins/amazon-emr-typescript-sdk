import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of execution engine. A value of EMR specifies an Amazon EMR cluster. */
export const TypeAmazonEmrNotebookExecutionApi = {
  Emr: "EMR",
} as const;
export type TypeAmazonEmrNotebookExecutionApi =
  | (typeof TypeAmazonEmrNotebookExecutionApi)[keyof typeof TypeAmazonEmrNotebookExecutionApi]
  | (string & {});

export const typeAmazonEmrNotebookExecutionApiSchema: EnumSchema<TypeAmazonEmrNotebookExecutionApi> =
  s.enumOf<TypeAmazonEmrNotebookExecutionApi>(TypeAmazonEmrNotebookExecutionApi);
