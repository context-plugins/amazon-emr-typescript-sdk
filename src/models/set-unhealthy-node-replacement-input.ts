import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetUnhealthyNodeReplacementInput = {
  /**
   * The list of strings that uniquely identify the clusters for which to turn on unhealthy node
   * replacement. You can get these identifiers by running the RunJobFlow or the DescribeJobFlows
   * operations.
   */
  jobFlowIds: string[];
  /** Indicates whether to turn on or turn off graceful unhealthy node replacement. */
  unhealthyNodeReplacement: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUnhealthyNodeReplacementInputSchema: Schema<SetUnhealthyNodeReplacementInput> =
  s.object<SetUnhealthyNodeReplacementInput>(
    {
      jobFlowIds: s.array(s.string()),
      unhealthyNodeReplacement: s.boolean(),
      _keysMap: {
        jobFlowIds: "JobFlowIds",
        unhealthyNodeReplacement: "UnhealthyNodeReplacement",
      },
    },
    { additionalProperties: s.json() },
  );
