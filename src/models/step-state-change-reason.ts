import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeAmazonEmrStepApiSchema, type CodeAmazonEmrStepApi } from "./code-amazon-emr-step-api.js";

export type StepStateChangeReason = {
  /**
   * The programmable code for the state change reason. Note: Currently, the service provides no
   * code for the state change.
   */
  code?: CodeAmazonEmrStepApi;
  /** The descriptive message for the state change reason. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepStateChangeReasonSchema: Schema<StepStateChangeReason> = s.object<StepStateChangeReason>(
  {
    code: s.optional(s.lazy(() => codeAmazonEmrStepApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
