import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddInstanceGroupsOutput = {
  /** The job flow ID in which the instance groups are added. */
  jobFlowId?: string;
  /** Instance group IDs of the newly created instance groups. */
  instanceGroupIds?: string[];
  /** The Amazon Resource Name of the cluster. */
  clusterArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addInstanceGroupsOutputSchema: Schema<AddInstanceGroupsOutput> =
  s.object<AddInstanceGroupsOutput>(
    {
      jobFlowId: s.optional(s.string()),
      instanceGroupIds: s.optional(s.array(s.string())),
      clusterArn: s.optional(s.string()),
      _keysMap: {
        jobFlowId: "JobFlowId",
        instanceGroupIds: "InstanceGroupIds",
        clusterArn: "ClusterArn",
      },
    },
    { additionalProperties: s.json() },
  );
