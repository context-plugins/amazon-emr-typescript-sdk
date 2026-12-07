import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveAutoScalingPolicyInput = {
  /**
   * Specifies the ID of a cluster. The instance group to which the automatic scaling policy is
   * applied is within this cluster.
   */
  clusterId: string;
  /** Specifies the ID of the instance group to which the scaling policy is applied. */
  instanceGroupId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeAutoScalingPolicyInputSchema: Schema<RemoveAutoScalingPolicyInput> =
  s.object<RemoveAutoScalingPolicyInput>(
    {
      clusterId: s.string(),
      instanceGroupId: s.string(),
      _keysMap: {
        clusterId: "ClusterId",
        instanceGroupId: "InstanceGroupId",
      },
    },
    { additionalProperties: s.json() },
  );
