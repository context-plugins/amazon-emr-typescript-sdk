import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetKeepJobFlowAliveWhenNoStepsInput = {
  /**
   * A list of strings that uniquely identify the clusters to protect. This identifier is returned
   * by RunJobFlow and can also be obtained from DescribeJobFlows.
   */
  jobFlowIds: string[];
  /** A Boolean that indicates whether to terminate the cluster after all steps are executed. */
  keepJobFlowAliveWhenNoSteps: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setKeepJobFlowAliveWhenNoStepsInputSchema: Schema<SetKeepJobFlowAliveWhenNoStepsInput> =
  s.object<SetKeepJobFlowAliveWhenNoStepsInput>(
    {
      jobFlowIds: s.array(s.string()),
      keepJobFlowAliveWhenNoSteps: s.boolean(),
      _keysMap: {
        jobFlowIds: "JobFlowIds",
        keepJobFlowAliveWhenNoSteps: "KeepJobFlowAliveWhenNoSteps",
      },
    },
    { additionalProperties: s.json() },
  );
