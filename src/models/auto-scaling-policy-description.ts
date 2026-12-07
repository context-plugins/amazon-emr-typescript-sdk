import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingPolicyStatusSchema, type AutoScalingPolicyStatus } from "./auto-scaling-policy-status.js";
import { scalingConstraintsSchema, type ScalingConstraints } from "./scaling-constraints.js";
import { scalingRuleSchema, type ScalingRule } from "./scaling-rule.js";

export type AutoScalingPolicyDescription = {
  status?: AutoScalingPolicyStatus;
  constraints?: ScalingConstraints;
  /** The scale-in and scale-out rules that comprise the automatic scaling policy. */
  rules?: ScalingRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingPolicyDescriptionSchema: Schema<AutoScalingPolicyDescription> =
  s.object<AutoScalingPolicyDescription>(
    {
      status: s.optional(s.lazy(() => autoScalingPolicyStatusSchema)),
      constraints: s.optional(s.lazy(() => scalingConstraintsSchema)),
      rules: s.optional(s.array(s.lazy(() => scalingRuleSchema))),
      _keysMap: {
        status: "Status",
        constraints: "Constraints",
        rules: "Rules",
      },
    },
    { additionalProperties: s.json() },
  );
