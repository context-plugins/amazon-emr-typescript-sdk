import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunJobFlowOutput = {
  /** A unique identifier for the job flow. */
  jobFlowId?: string;
  /** The Amazon Resource Name (ARN) of the cluster. */
  clusterArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runJobFlowOutputSchema: Schema<RunJobFlowOutput> = s.object<RunJobFlowOutput>(
  {
    jobFlowId: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    _keysMap: {
      jobFlowId: "JobFlowId",
      clusterArn: "ClusterArn",
    },
  },
  { additionalProperties: s.json() },
);
