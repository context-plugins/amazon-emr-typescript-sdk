import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveManagedScalingPolicyInput = {
  /** Specifies the ID of the cluster from which the managed scaling policy will be removed. */
  clusterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeManagedScalingPolicyInputSchema: Schema<RemoveManagedScalingPolicyInput> =
  s.object<RemoveManagedScalingPolicyInput>(
    {
      clusterId: s.string(),
      _keysMap: {
        clusterId: "ClusterId",
      },
    },
    { additionalProperties: s.json() },
  );
