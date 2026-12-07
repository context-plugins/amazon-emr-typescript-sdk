import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceFleetConfigSchema, type InstanceFleetConfig } from "./instance-fleet-config.js";

export type AddInstanceFleetInput = {
  /** The unique identifier of the cluster. */
  clusterId: string;
  instanceFleet: InstanceFleetConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addInstanceFleetInputSchema: Schema<AddInstanceFleetInput> = s.object<AddInstanceFleetInput>(
  {
    clusterId: s.string(),
    instanceFleet: instanceFleetConfigSchema,
    _keysMap: {
      clusterId: "ClusterId",
      instanceFleet: "InstanceFleet",
    },
  },
  { additionalProperties: s.json() },
);
