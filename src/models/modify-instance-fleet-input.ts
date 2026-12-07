import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceFleetModifyConfigSchema,
  type InstanceFleetModifyConfig,
} from "./instance-fleet-modify-config.js";

export type ModifyInstanceFleetInput = {
  /** The unique identifier of the cluster. */
  clusterId: string;
  instanceFleet: InstanceFleetModifyConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceFleetInputSchema: Schema<ModifyInstanceFleetInput> =
  s.object<ModifyInstanceFleetInput>(
    {
      clusterId: s.string(),
      instanceFleet: instanceFleetModifyConfigSchema,
      _keysMap: {
        clusterId: "ClusterId",
        instanceFleet: "InstanceFleet",
      },
    },
    { additionalProperties: s.json() },
  );
