import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAmazonEmrStepApiSchema, type StatusAmazonEmrStepApi } from "./status-amazon-emr-step-api.js";

export type CancelStepsInfo = {
  /** The encrypted StepId of a step. */
  stepId?: string;
  /** The status of a CancelSteps Request. The value may be SUBMITTED or FAILED. */
  status?: StatusAmazonEmrStepApi;
  /** The reason for the failure if the CancelSteps request fails. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelStepsInfoSchema: Schema<CancelStepsInfo> = s.object<CancelStepsInfo>(
  {
    stepId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonEmrStepApiSchema)),
    reason: s.optional(s.string()),
    _keysMap: {
      stepId: "StepId",
      status: "Status",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
