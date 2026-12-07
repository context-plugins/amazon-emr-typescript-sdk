import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobFlowDetailSchema, type JobFlowDetail } from "./job-flow-detail.js";

export type DescribeJobFlowsOutput = {
  /** A list of job flows matching the parameters supplied. */
  jobFlows?: JobFlowDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobFlowsOutputSchema: Schema<DescribeJobFlowsOutput> = s.object<DescribeJobFlowsOutput>(
  {
    jobFlows: s.optional(s.array(s.lazy(() => jobFlowDetailSchema))),
    _keysMap: {
      jobFlows: "JobFlows",
    },
  },
  { additionalProperties: s.json() },
);
