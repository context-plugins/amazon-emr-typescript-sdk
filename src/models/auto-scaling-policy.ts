import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scalingConstraintsSchema, type ScalingConstraints } from "./scaling-constraints.js";
import { scalingRuleSchema, type ScalingRule } from "./scaling-rule.js";

export type AutoScalingPolicy = {
  constraints: ScalingConstraints;
  /** The scale-in and scale-out rules that comprise the automatic scaling policy. */
  rules: ScalingRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingPolicySchema: Schema<AutoScalingPolicy> = s.object<AutoScalingPolicy>(
  {
    constraints: scalingConstraintsSchema,
    rules: s.array(s.lazy(() => scalingRuleSchema)),
    _keysMap: {
      constraints: "Constraints",
      rules: "Rules",
    },
  },
  { additionalProperties: s.json() },
);
