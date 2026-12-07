import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobFlowStateSchema, type JobFlowState } from "./job-flow-state.js";

export type DescribeJobFlowsInput = {
  /** Return only job flows created after this date and time. */
  createdAfter?: Date;
  /** Return only job flows created before this date and time. */
  createdBefore?: Date;
  /** Return only job flows whose job flow ID is contained in this list. */
  jobFlowIds?: string[];
  /** Return only job flows whose state is contained in this list. */
  jobFlowStates?: JobFlowState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobFlowsInputSchema: Schema<DescribeJobFlowsInput> = s.object<DescribeJobFlowsInput>(
  {
    createdAfter: s.optional(s.dateTime()),
    createdBefore: s.optional(s.dateTime()),
    jobFlowIds: s.optional(s.array(s.string())),
    jobFlowStates: s.optional(s.array(s.lazy(() => jobFlowStateSchema))),
    _keysMap: {
      createdAfter: "CreatedAfter",
      createdBefore: "CreatedBefore",
      jobFlowIds: "JobFlowIds",
      jobFlowStates: "JobFlowStates",
    },
  },
  { additionalProperties: s.json() },
);
