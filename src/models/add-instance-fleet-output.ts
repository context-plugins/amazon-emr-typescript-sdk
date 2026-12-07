import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddInstanceFleetOutput = {
  /** The unique identifier of the cluster. */
  clusterId?: string;
  /** The unique identifier of the instance fleet. */
  instanceFleetId?: string;
  /** The Amazon Resource Name of the cluster. */
  clusterArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addInstanceFleetOutputSchema: Schema<AddInstanceFleetOutput> = s.object<AddInstanceFleetOutput>(
  {
    clusterId: s.optional(s.string()),
    instanceFleetId: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    _keysMap: {
      clusterId: "ClusterId",
      instanceFleetId: "InstanceFleetId",
      clusterArn: "ClusterArn",
    },
  },
  { additionalProperties: s.json() },
);
