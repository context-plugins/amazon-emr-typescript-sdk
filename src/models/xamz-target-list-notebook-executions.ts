import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListNotebookExecutions = {
  ElasticMapReduceListNotebookExecutions: "ElasticMapReduce.ListNotebookExecutions",
} as const;
export type XAmzTargetListNotebookExecutions =
  | (typeof XAmzTargetListNotebookExecutions)[keyof typeof XAmzTargetListNotebookExecutions]
  | (string & {});

export const xAmzTargetListNotebookExecutionsSchema: EnumSchema<XAmzTargetListNotebookExecutions> =
  s.enumOf<XAmzTargetListNotebookExecutions>(XAmzTargetListNotebookExecutions);
