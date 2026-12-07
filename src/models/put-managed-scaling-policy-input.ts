import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedScalingPolicySchema, type ManagedScalingPolicy } from "./managed-scaling-policy.js";

export type PutManagedScalingPolicyInput = {
  /** Specifies the ID of an Amazon EMR cluster where the managed scaling policy is attached. */
  clusterId: string;
  managedScalingPolicy: ManagedScalingPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putManagedScalingPolicyInputSchema: Schema<PutManagedScalingPolicyInput> =
  s.object<PutManagedScalingPolicyInput>(
    {
      clusterId: s.string(),
      managedScalingPolicy: managedScalingPolicySchema,
      _keysMap: {
        clusterId: "ClusterId",
        managedScalingPolicy: "ManagedScalingPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
