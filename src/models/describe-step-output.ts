import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepSchema, type Step } from "./step.js";

export type DescribeStepOutput = {
  step?: Step;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStepOutputSchema: Schema<DescribeStepOutput> = s.object<DescribeStepOutput>(
  {
    step: s.optional(s.lazy(() => stepSchema)),
    _keysMap: {
      step: "Step",
    },
  },
  { additionalProperties: s.json() },
);
