import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceGroupConfigSchema, type InstanceGroupConfig } from "./instance-group-config.js";

export type AddInstanceGroupsInput = {
  /** Instance groups to add. */
  instanceGroups: InstanceGroupConfig[];
  /** Job flow in which to add the instance groups. */
  jobFlowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addInstanceGroupsInputSchema: Schema<AddInstanceGroupsInput> = s.object<AddInstanceGroupsInput>(
  {
    instanceGroups: s.array(s.lazy(() => instanceGroupConfigSchema)),
    jobFlowId: s.string(),
    _keysMap: {
      instanceGroups: "InstanceGroups",
      jobFlowId: "JobFlowId",
    },
  },
  { additionalProperties: s.json() },
);
