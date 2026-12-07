import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepConfigSchema, type StepConfig } from "./step-config.js";

export type AddJobFlowStepsInput = {
  /**
   * A string that uniquely identifies the job flow. This identifier is returned by RunJobFlow and
   * can also be obtained from ListClusters.
   */
  jobFlowId: string;
  /** A list of StepConfig to be executed by the job flow. */
  steps: StepConfig[];
  /**
   * The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role
   * can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role
   * name, and role type using the following format: arn:partition:service:region:account:resource.
   * For example, arn:aws:IAM::1234567890:role/ReadOnly is a correctly formatted runtime role ARN.
   */
  executionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addJobFlowStepsInputSchema: Schema<AddJobFlowStepsInput> = s.object<AddJobFlowStepsInput>(
  {
    jobFlowId: s.string(),
    steps: s.array(s.lazy(() => stepConfigSchema)),
    executionRoleArn: s.optional(s.string()),
    _keysMap: {
      jobFlowId: "JobFlowId",
      steps: "Steps",
      executionRoleArn: "ExecutionRoleArn",
    },
  },
  { additionalProperties: s.json() },
);
