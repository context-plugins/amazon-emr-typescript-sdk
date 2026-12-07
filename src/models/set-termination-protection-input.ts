import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetTerminationProtectionInput = {
  /**
   * A list of strings that uniquely identify the clusters to protect. This identifier is returned
   * by RunJobFlow and can also be obtained from DescribeJobFlows .
   */
  jobFlowIds: string[];
  /**
   * A Boolean that indicates whether to protect the cluster and prevent the Amazon EC2 instances in
   * the cluster from shutting down due to API calls, user intervention, or job-flow error.
   */
  terminationProtected: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setTerminationProtectionInputSchema: Schema<SetTerminationProtectionInput> =
  s.object<SetTerminationProtectionInput>(
    {
      jobFlowIds: s.array(s.string()),
      terminationProtected: s.boolean(),
      _keysMap: {
        jobFlowIds: "JobFlowIds",
        terminationProtected: "TerminationProtected",
      },
    },
    { additionalProperties: s.json() },
  );
