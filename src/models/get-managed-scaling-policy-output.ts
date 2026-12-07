import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedScalingPolicySchema, type ManagedScalingPolicy } from "./managed-scaling-policy.js";

export type GetManagedScalingPolicyOutput = {
  managedScalingPolicy?: ManagedScalingPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getManagedScalingPolicyOutputSchema: Schema<GetManagedScalingPolicyOutput> =
  s.object<GetManagedScalingPolicyOutput>(
    {
      managedScalingPolicy: s.optional(s.lazy(() => managedScalingPolicySchema)),
      _keysMap: {
        managedScalingPolicy: "ManagedScalingPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
