import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingPolicySchema, type AutoScalingPolicy } from "./auto-scaling-policy.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { ebsConfigurationSchema, type EbsConfiguration } from "./ebs-configuration.js";
import {
  instanceRoleInstanceGroupConfigSchema,
  type InstanceRoleInstanceGroupConfig,
} from "./instance-role-instance-group-config.js";
import {
  marketInstanceGroupConfigSchema,
  type MarketInstanceGroupConfig,
} from "./market-instance-group-config.js";

export type InstanceGroupConfig = {
  /** Friendly name given to the instance group. */
  name?: string;
  /** Market type of the Amazon EC2 instances used to create a cluster node. */
  market?: MarketInstanceGroupConfig;
  /** The role of the instance group in the cluster. */
  instanceRole: InstanceRoleInstanceGroupConfig;
  /**
   * The bid price for each Amazon EC2 Spot Instance type as defined by InstanceType. Expressed in
   * USD. If neither BidPrice nor BidPriceAsPercentageOfOnDemandPrice is provided,
   * BidPriceAsPercentageOfOnDemandPrice defaults to 100%.
   */
  bidPrice?: string;
  /** The Amazon EC2 instance type for all instances in the instance group. */
  instanceType: string;
  /** Target number of instances for the instance group. */
  instanceCount: number;
  /**
   * Amazon EMR releases 4.x or later. The list of configurations supplied for an Amazon EMR cluster
   * instance group. You can specify a separate configuration for each instance group (master, core,
   * and task).
   */
  configurations?: Configuration[];
  ebsConfiguration?: EbsConfiguration;
  autoScalingPolicy?: AutoScalingPolicy;
  /** The custom AMI ID to use for the provisioned instance group. */
  customAmiId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceGroupConfigSchema: Schema<InstanceGroupConfig> = s.object<InstanceGroupConfig>(
  {
    name: s.optional(s.string()),
    market: s.optional(s.lazy(() => marketInstanceGroupConfigSchema)),
    instanceRole: instanceRoleInstanceGroupConfigSchema,
    bidPrice: s.optional(s.string()),
    instanceType: s.string(),
    instanceCount: s.int(),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    ebsConfiguration: s.optional(s.lazy(() => ebsConfigurationSchema)),
    autoScalingPolicy: s.optional(s.lazy(() => autoScalingPolicySchema)),
    customAmiId: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      market: "Market",
      instanceRole: "InstanceRole",
      bidPrice: "BidPrice",
      instanceType: "InstanceType",
      instanceCount: "InstanceCount",
      configurations: "Configurations",
      ebsConfiguration: "EbsConfiguration",
      autoScalingPolicy: "AutoScalingPolicy",
      customAmiId: "CustomAmiId",
    },
  },
  { additionalProperties: s.json() },
);
