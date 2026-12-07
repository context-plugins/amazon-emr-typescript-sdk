import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingPolicyDescriptionSchema,
  type AutoScalingPolicyDescription,
} from "./auto-scaling-policy-description.js";

export type PutAutoScalingPolicyOutput = {
  /**
   * Specifies the ID of a cluster. The instance group to which the automatic scaling policy is
   * applied is within this cluster.
   */
  clusterId?: string;
  /** Specifies the ID of the instance group to which the scaling policy is applied. */
  instanceGroupId?: string;
  autoScalingPolicy?: AutoScalingPolicyDescription;
  /** The Amazon Resource Name (ARN) of the cluster. */
  clusterArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAutoScalingPolicyOutputSchema: Schema<PutAutoScalingPolicyOutput> =
  s.object<PutAutoScalingPolicyOutput>(
    {
      clusterId: s.optional(s.string()),
      instanceGroupId: s.optional(s.string()),
      autoScalingPolicy: s.optional(s.lazy(() => autoScalingPolicyDescriptionSchema)),
      clusterArn: s.optional(s.string()),
      _keysMap: {
        clusterId: "ClusterId",
        instanceGroupId: "InstanceGroupId",
        autoScalingPolicy: "AutoScalingPolicy",
        clusterArn: "ClusterArn",
      },
    },
    { additionalProperties: s.json() },
  );
