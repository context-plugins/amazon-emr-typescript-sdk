import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TerminateJobFlowsInput = {
  /** A list of job flows to be shut down. */
  jobFlowIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateJobFlowsInputSchema: Schema<TerminateJobFlowsInput> = s.object<TerminateJobFlowsInput>(
  {
    jobFlowIds: s.array(s.string()),
    _keysMap: {
      jobFlowIds: "JobFlowIds",
    },
  },
  { additionalProperties: s.json() },
);
