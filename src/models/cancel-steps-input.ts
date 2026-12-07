import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepCancellationOptionSchema, type StepCancellationOption } from "./step-cancellation-option.js";

export type CancelStepsInput = {
  /**
   * The ClusterID for the specified steps that will be canceled. Use RunJobFlow and ListClusters to
   * get ClusterIDs.
   */
  clusterId: string;
  /**
   * The list of StepIDs to cancel. Use ListSteps to get steps and their states for the specified
   * cluster.
   */
  stepIds: string[];
  /** The option to choose to cancel RUNNING steps. By default, the value is SEND_INTERRUPT. */
  stepCancellationOption?: StepCancellationOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelStepsInputSchema: Schema<CancelStepsInput> = s.object<CancelStepsInput>(
  {
    clusterId: s.string(),
    stepIds: s.array(s.string()),
    stepCancellationOption: s.optional(s.lazy(() => stepCancellationOptionSchema)),
    _keysMap: {
      clusterId: "ClusterId",
      stepIds: "StepIds",
      stepCancellationOption: "StepCancellationOption",
    },
  },
  { additionalProperties: s.json() },
);
