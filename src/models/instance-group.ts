import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingPolicyDescriptionSchema,
  type AutoScalingPolicyDescription,
} from "./auto-scaling-policy-description.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { ebsBlockDeviceSchema, type EbsBlockDevice } from "./ebs-block-device.js";
import { instanceGroupStatusSchema, type InstanceGroupStatus } from "./instance-group-status.js";
import { instanceGroupTypeSchema, type InstanceGroupType } from "./instance-group-type.js";
import { marketInstanceGroupSchema, type MarketInstanceGroup } from "./market-instance-group.js";
import { shrinkPolicySchema, type ShrinkPolicy } from "./shrink-policy.js";

export type InstanceGroup = {
  /** The identifier of the instance group. */
  id?: string;
  /** The name of the instance group. */
  name?: string;
  /** The marketplace to provision instances for this group. Valid values are ON_DEMAND or SPOT. */
  market?: MarketInstanceGroup;
  /** The type of the instance group. Valid values are MASTER, CORE or TASK. */
  instanceGroupType?: InstanceGroupType;
  /**
   * The bid price for each Amazon EC2 Spot Instance type as defined by InstanceType. Expressed in
   * USD. If neither BidPrice nor BidPriceAsPercentageOfOnDemandPrice is provided,
   * BidPriceAsPercentageOfOnDemandPrice defaults to 100%.
   */
  bidPrice?: string;
  /** The Amazon EC2 instance type for all instances in the instance group. */
  instanceType?: string;
  /** The target number of instances for the instance group. */
  requestedInstanceCount?: number;
  /** The number of instances currently running in this instance group. */
  runningInstanceCount?: number;
  status?: InstanceGroupStatus;
  /**
   * Amazon EMR releases 4.x or later. The list of configurations supplied for an Amazon EMR cluster
   * instance group. You can specify a separate configuration for each instance group (master, core,
   * and task).
   */
  configurations?: Configuration[];
  /** The version number of the requested configuration specification for this instance group. */
  configurationsVersion?: number;
  /** A list of configurations that were successfully applied for an instance group last time. */
  lastSuccessfullyAppliedConfigurations?: Configuration[];
  /**
   * The version number of a configuration specification that was successfully applied for an
   * instance group last time.
   */
  lastSuccessfullyAppliedConfigurationsVersion?: number;
  /** The EBS block devices that are mapped to this instance group. */
  ebsBlockDevices?: EbsBlockDevice[];
  /**
   * If the instance group is EBS-optimized. An Amazon EBS-optimized instance uses an optimized
   * configuration stack and provides additional, dedicated capacity for Amazon EBS I/O.
   */
  ebsOptimized?: boolean;
  shrinkPolicy?: ShrinkPolicy;
  autoScalingPolicy?: AutoScalingPolicyDescription;
  /** The custom AMI ID to use for the provisioned instance group. */
  customAmiId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceGroupSchema: Schema<InstanceGroup> = s.object<InstanceGroup>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    market: s.optional(s.lazy(() => marketInstanceGroupSchema)),
    instanceGroupType: s.optional(s.lazy(() => instanceGroupTypeSchema)),
    bidPrice: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    requestedInstanceCount: s.optional(s.int()),
    runningInstanceCount: s.optional(s.int()),
    status: s.optional(s.lazy(() => instanceGroupStatusSchema)),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    configurationsVersion: s.optional(s.int()),
    lastSuccessfullyAppliedConfigurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    lastSuccessfullyAppliedConfigurationsVersion: s.optional(s.int()),
    ebsBlockDevices: s.optional(s.array(s.lazy(() => ebsBlockDeviceSchema))),
    ebsOptimized: s.optional(s.boolean()),
    shrinkPolicy: s.optional(s.lazy(() => shrinkPolicySchema)),
    autoScalingPolicy: s.optional(s.lazy(() => autoScalingPolicyDescriptionSchema)),
    customAmiId: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      name: "Name",
      market: "Market",
      instanceGroupType: "InstanceGroupType",
      bidPrice: "BidPrice",
      instanceType: "InstanceType",
      requestedInstanceCount: "RequestedInstanceCount",
      runningInstanceCount: "RunningInstanceCount",
      status: "Status",
      configurations: "Configurations",
      configurationsVersion: "ConfigurationsVersion",
      lastSuccessfullyAppliedConfigurations: "LastSuccessfullyAppliedConfigurations",
      lastSuccessfullyAppliedConfigurationsVersion: "LastSuccessfullyAppliedConfigurationsVersion",
      ebsBlockDevices: "EbsBlockDevices",
      ebsOptimized: "EbsOptimized",
      shrinkPolicy: "ShrinkPolicy",
      autoScalingPolicy: "AutoScalingPolicy",
      customAmiId: "CustomAmiId",
    },
  },
  { additionalProperties: s.json() },
);
