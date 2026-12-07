import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceRoleAmazonEmrOperationsApiSchema,
  type InstanceRoleAmazonEmrOperationsApi,
} from "./instance-role-amazon-emr-operations-api.js";
import { marketVariantOlrmzaSchema, type MarketVariantOlrmza } from "./market-variant-olrmza.js";
import {
  stateInstanceGroupDetailSchema,
  type StateInstanceGroupDetail,
} from "./state-instance-group-detail.js";

export type InstanceGroupDetail = {
  /** Unique identifier for the instance group. */
  instanceGroupId?: string;
  /** Friendly name for the instance group. */
  name?: string;
  /** Market type of the Amazon EC2 instances used to create a cluster node. */
  market: MarketVariantOlrmza;
  /** Instance group role in the cluster */
  instanceRole: InstanceRoleAmazonEmrOperationsApi;
  /**
   * The bid price for each Amazon EC2 Spot Instance type as defined by InstanceType. Expressed in
   * USD. If neither BidPrice nor BidPriceAsPercentageOfOnDemandPrice is provided,
   * BidPriceAsPercentageOfOnDemandPrice defaults to 100%.
   */
  bidPrice?: string;
  /** Amazon EC2 instance type. */
  instanceType: string;
  /** Target number of instances to run in the instance group. */
  instanceRequestCount: number;
  /** Actual count of running instances. */
  instanceRunningCount: number;
  /**
   * State of instance group. The following values are no longer supported: STARTING, TERMINATED,
   * and FAILED.
   */
  state: StateInstanceGroupDetail;
  /** Details regarding the state of the instance group. */
  lastStateChangeReason?: string;
  /** The date/time the instance group was created. */
  creationDateTime: Date;
  /** The date/time the instance group was started. */
  startDateTime?: Date;
  /** The date/time the instance group was available to the cluster. */
  readyDateTime?: Date;
  /** The date/time the instance group was terminated. */
  endDateTime?: Date;
  /** The custom AMI ID to use for the provisioned instance group. */
  customAmiId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceGroupDetailSchema: Schema<InstanceGroupDetail> = s.object<InstanceGroupDetail>(
  {
    instanceGroupId: s.optional(s.string()),
    name: s.optional(s.string()),
    market: marketVariantOlrmzaSchema,
    instanceRole: instanceRoleAmazonEmrOperationsApiSchema,
    bidPrice: s.optional(s.string()),
    instanceType: s.string(),
    instanceRequestCount: s.int(),
    instanceRunningCount: s.int(),
    state: stateInstanceGroupDetailSchema,
    lastStateChangeReason: s.optional(s.string()),
    creationDateTime: s.dateTime(),
    startDateTime: s.optional(s.dateTime()),
    readyDateTime: s.optional(s.dateTime()),
    endDateTime: s.optional(s.dateTime()),
    customAmiId: s.optional(s.string()),
    _keysMap: {
      instanceGroupId: "InstanceGroupId",
      name: "Name",
      market: "Market",
      instanceRole: "InstanceRole",
      bidPrice: "BidPrice",
      instanceType: "InstanceType",
      instanceRequestCount: "InstanceRequestCount",
      instanceRunningCount: "InstanceRunningCount",
      state: "State",
      lastStateChangeReason: "LastStateChangeReason",
      creationDateTime: "CreationDateTime",
      startDateTime: "StartDateTime",
      readyDateTime: "ReadyDateTime",
      endDateTime: "EndDateTime",
      customAmiId: "CustomAmiId",
    },
  },
  { additionalProperties: s.json() },
);
