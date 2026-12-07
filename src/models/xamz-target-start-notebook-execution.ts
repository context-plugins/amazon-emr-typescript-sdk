import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartNotebookExecution = {
  ElasticMapReduceStartNotebookExecution: "ElasticMapReduce.StartNotebookExecution",
} as const;
export type XAmzTargetStartNotebookExecution =
  | (typeof XAmzTargetStartNotebookExecution)[keyof typeof XAmzTargetStartNotebookExecution]
  | (string & {});

export const xAmzTargetStartNotebookExecutionSchema: EnumSchema<XAmzTargetStartNotebookExecution> =
  s.enumOf<XAmzTargetStartNotebookExecution>(XAmzTargetStartNotebookExecution);
