import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { reconfigurationTypeSchema, type ReconfigurationType } from "./reconfiguration-type.js";
import { shrinkPolicySchema, type ShrinkPolicy } from "./shrink-policy.js";

export type InstanceGroupModifyConfig = {
  /** Unique ID of the instance group to modify. */
  instanceGroupId: string;
  /** Target size for the instance group. */
  instanceCount?: number;
  /**
   * The Amazon EC2 InstanceIds to terminate. After you terminate the instances, the instance group
   * will not return to its original requested size.
   */
  ec2InstanceIdsToTerminate?: string[];
  shrinkPolicy?: ShrinkPolicy;
  /** Type of reconfiguration requested. Valid values are MERGE and OVERWRITE. */
  reconfigurationType?: ReconfigurationType;
  /** A list of new or modified configurations to apply for an instance group. */
  configurations?: Configuration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceGroupModifyConfigSchema: Schema<InstanceGroupModifyConfig> =
  s.object<InstanceGroupModifyConfig>(
    {
      instanceGroupId: s.string(),
      instanceCount: s.optional(s.int()),
      ec2InstanceIdsToTerminate: s.optional(s.array(s.string())),
      shrinkPolicy: s.optional(s.lazy(() => shrinkPolicySchema)),
      reconfigurationType: s.optional(s.lazy(() => reconfigurationTypeSchema)),
      configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
      _keysMap: {
        instanceGroupId: "InstanceGroupId",
        instanceCount: "InstanceCount",
        ec2InstanceIdsToTerminate: "EC2InstanceIdsToTerminate",
        shrinkPolicy: "ShrinkPolicy",
        reconfigurationType: "ReconfigurationType",
        configurations: "Configurations",
      },
    },
    { additionalProperties: s.json() },
  );
