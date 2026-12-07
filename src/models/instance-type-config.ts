import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { ebsConfigurationSchema, type EbsConfiguration } from "./ebs-configuration.js";

export type InstanceTypeConfig = {
  /** An Amazon EC2 instance type, such as m3.xlarge. */
  instanceType: string;
  /**
   * The number of units that a provisioned instance of this type provides toward fulfilling the
   * target capacities defined in InstanceFleetConfig. This value is 1 for a master instance fleet,
   * and must be 1 or greater for core and task instance fleets. Defaults to 1 if not specified.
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
   * by InstanceType. Expressed as a number (for example, 20 specifies 20%). If neither BidPrice nor
   * BidPriceAsPercentageOfOnDemandPrice is provided, BidPriceAsPercentageOfOnDemandPrice defaults
   * to 100%.
   */
  bidPriceAsPercentageOfOnDemandPrice?: number;
  ebsConfiguration?: EbsConfiguration;
  /**
   * A configuration classification that applies when provisioning cluster instances, which can
   * include configurations for applications and software that run on the cluster.
   */
  configurations?: Configuration[];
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

export const instanceTypeConfigSchema: Schema<InstanceTypeConfig> = s.object<InstanceTypeConfig>(
  {
    instanceType: s.string(),
    weightedCapacity: s.optional(s.int()),
    bidPrice: s.optional(s.string()),
    bidPriceAsPercentageOfOnDemandPrice: s.optional(s.float64()),
    ebsConfiguration: s.optional(s.lazy(() => ebsConfigurationSchema)),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    customAmiId: s.optional(s.string()),
    priority: s.optional(s.float64()),
    _keysMap: {
      instanceType: "InstanceType",
      weightedCapacity: "WeightedCapacity",
      bidPrice: "BidPrice",
      bidPriceAsPercentageOfOnDemandPrice: "BidPriceAsPercentageOfOnDemandPrice",
      ebsConfiguration: "EbsConfiguration",
      configurations: "Configurations",
      customAmiId: "CustomAmiId",
      priority: "Priority",
    },
  },
  { additionalProperties: s.json() },
);
