import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeStepInput = {
  /** The identifier of the cluster with steps to describe. */
  clusterId: string;
  /** The identifier of the step to describe. */
  stepId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStepInputSchema: Schema<DescribeStepInput> = s.object<DescribeStepInput>(
  {
    clusterId: s.string(),
    stepId: s.string(),
    _keysMap: {
      clusterId: "ClusterId",
      stepId: "StepId",
    },
  },
  { additionalProperties: s.json() },
);
