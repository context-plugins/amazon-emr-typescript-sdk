import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEmrNotebookExecutionApi = {
  ElasticMapReduceDescribeNotebookExecution: "ElasticMapReduce.DescribeNotebookExecution",
} as const;
export type XAmzTargetAmazonEmrNotebookExecutionApi =
  | (typeof XAmzTargetAmazonEmrNotebookExecutionApi)[keyof typeof XAmzTargetAmazonEmrNotebookExecutionApi]
  | (string & {});

export const xAmzTargetAmazonEmrNotebookExecutionApiSchema: EnumSchema<XAmzTargetAmazonEmrNotebookExecutionApi> =
  s.enumOf<XAmzTargetAmazonEmrNotebookExecutionApi>(XAmzTargetAmazonEmrNotebookExecutionApi);
