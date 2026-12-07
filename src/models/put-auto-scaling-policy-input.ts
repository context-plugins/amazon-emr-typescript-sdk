import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingPolicySchema, type AutoScalingPolicy } from "./auto-scaling-policy.js";

export type PutAutoScalingPolicyInput = {
  /**
   * Specifies the ID of a cluster. The instance group to which the automatic scaling policy is
   * applied is within this cluster.
   */
  clusterId: string;
  /** Specifies the ID of the instance group to which the automatic scaling policy is applied. */
  instanceGroupId: string;
  autoScalingPolicy: AutoScalingPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAutoScalingPolicyInputSchema: Schema<PutAutoScalingPolicyInput> =
  s.object<PutAutoScalingPolicyInput>(
    {
      clusterId: s.string(),
      instanceGroupId: s.string(),
      autoScalingPolicy: autoScalingPolicySchema,
      _keysMap: {
        clusterId: "ClusterId",
        instanceGroupId: "InstanceGroupId",
        autoScalingPolicy: "AutoScalingPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
