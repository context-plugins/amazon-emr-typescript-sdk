import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopNotebookExecution = {
  ElasticMapReduceStopNotebookExecution: "ElasticMapReduce.StopNotebookExecution",
} as const;
export type XAmzTargetStopNotebookExecution =
  | (typeof XAmzTargetStopNotebookExecution)[keyof typeof XAmzTargetStopNotebookExecution]
  | (string & {});

export const xAmzTargetStopNotebookExecutionSchema: EnumSchema<XAmzTargetStopNotebookExecution> =
  s.enumOf<XAmzTargetStopNotebookExecution>(XAmzTargetStopNotebookExecution);
