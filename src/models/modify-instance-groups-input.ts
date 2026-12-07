import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceGroupModifyConfigSchema,
  type InstanceGroupModifyConfig,
} from "./instance-group-modify-config.js";

export type ModifyInstanceGroupsInput = {
  /** The ID of the cluster to which the instance group belongs. */
  clusterId?: string;
  /** Instance groups to change. */
  instanceGroups?: InstanceGroupModifyConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceGroupsInputSchema: Schema<ModifyInstanceGroupsInput> =
  s.object<ModifyInstanceGroupsInput>(
    {
      clusterId: s.optional(s.string()),
      instanceGroups: s.optional(s.array(s.lazy(() => instanceGroupModifyConfigSchema))),
      _keysMap: {
        clusterId: "ClusterId",
        instanceGroups: "InstanceGroups",
      },
    },
    { additionalProperties: s.json() },
  );
