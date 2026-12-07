import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { ebsBlockDeviceSchema, type EbsBlockDevice } from "./ebs-block-device.js";

export type InstanceTypeSpecification = {
  /** The Amazon EC2 instance type, for example m3.xlarge. */
  instanceType?: string;
  /**
   * The number of units that a provisioned instance of this type provides toward fulfilling the
   * target capacities defined in InstanceFleetConfig. Capacity values represent performance
   * characteristics such as vCPUs, memory, or I/O. If not specified, the default value is 1.
   */
  weightedCapacity?: number;
  /**
   * The bid price for each Amazon EC2 Spot Instance type as defined by InstanceType. Expressed in
   * USD. If neither BidPrice nor BidPriceAsPercentageOfOnDemandPrice is provided,
   * BidPriceAsPercentageOfOnDemandPrice defaults to 100%.
   */
  bidPrice?: string;
  /**
   * The bid price, as a percentage of On-Demand price, for each Amazon EC2 Spot Instance as defined
   * by InstanceType. Expressed as a number (for example, 20 specifies 20%).
   */
  bidPriceAsPercentageOfOnDemandPrice?: number;
  /**
   * A configuration classification that applies when provisioning cluster instances, which can
   * include configurations for applications and software bundled with Amazon EMR.
   */
  configurations?: Configuration[];
  /**
   * The configuration of Amazon Elastic Block Store (Amazon EBS) attached to each instance as
   * defined by InstanceType.
   */
  ebsBlockDevices?: EbsBlockDevice[];
  /** Evaluates to TRUE when the specified InstanceType is EBS-optimized. */
  ebsOptimized?: boolean;
  /** The custom AMI ID to use for the instance type. */
  customAmiId?: string;
  /**
   * The priority at which Amazon EMR launches the Amazon EC2 instances with this instance type.
   * Priority starts at 0, which is the highest priority. Amazon EMR considers the highest priority
   * first.
   */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeSpecificationSchema: Schema<InstanceTypeSpecification> =
  s.object<InstanceTypeSpecification>(
    {
      instanceType: s.optional(s.string()),
      weightedCapacity: s.optional(s.int()),
      bidPrice: s.optional(s.string()),
      bidPriceAsPercentageOfOnDemandPrice: s.optional(s.float64()),
      configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
      ebsBlockDevices: s.optional(s.array(s.lazy(() => ebsBlockDeviceSchema))),
      ebsOptimized: s.optional(s.boolean()),
      customAmiId: s.optional(s.string()),
      priority: s.optional(s.float64()),
      _keysMap: {
        instanceType: "InstanceType",
        weightedCapacity: "WeightedCapacity",
        bidPrice: "BidPrice",
        bidPriceAsPercentageOfOnDemandPrice: "BidPriceAsPercentageOfOnDemandPrice",
        configurations: "Configurations",
        ebsBlockDevices: "EbsBlockDevices",
        ebsOptimized: "EbsOptimized",
        customAmiId: "CustomAmiId",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
