import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scalingActionSchema, type ScalingAction } from "./scaling-action.js";
import { scalingTriggerSchema, type ScalingTrigger } from "./scaling-trigger.js";

export type ScalingRule = {
  /**
   * The name used to identify an automatic scaling rule. Rule names must be unique within a scaling
   * policy.
   */
  name: string;
  /** A friendly, more verbose description of the automatic scaling rule. */
  description?: string;
  action: ScalingAction;
  trigger: ScalingTrigger;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingRuleSchema: Schema<ScalingRule> = s.object<ScalingRule>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    action: scalingActionSchema,
    trigger: scalingTriggerSchema,
    _keysMap: {
      name: "Name",
      description: "Description",
      action: "Action",
      trigger: "Trigger",
    },
  },
  { additionalProperties: s.json() },
);
