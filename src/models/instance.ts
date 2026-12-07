import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsVolumeSchema, type EbsVolume } from "./ebs-volume.js";
import { instanceStatusSchema, type InstanceStatus } from "./instance-status.js";
import { marketInstanceSchema, type MarketInstance } from "./market-instance.js";

export type Instance = {
  /** The unique identifier for the instance in Amazon EMR. */
  id?: string;
  /** The unique identifier of the instance in Amazon EC2. */
  ec2InstanceId?: string;
  /** The public DNS name of the instance. */
  publicDnsName?: string;
  /** The public IP address of the instance. */
  publicIpAddress?: string;
  /** The private DNS name of the instance. */
  privateDnsName?: string;
  /** The private IP address of the instance. */
  privateIpAddress?: string;
  status?: InstanceStatus;
  /** The identifier of the instance group to which this instance belongs. */
  instanceGroupId?: string;
  /** The unique identifier of the instance fleet to which an Amazon EC2 instance belongs. */
  instanceFleetId?: string;
  /** The instance purchasing option. Valid values are ON_DEMAND or SPOT. */
  market?: MarketInstance;
  /** The Amazon EC2 instance type, for example m3.xlarge. */
  instanceType?: string;
  /** The list of Amazon EBS volumes that are attached to this instance. */
  ebsVolumes?: EbsVolume[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    id: s.optional(s.string()),
    ec2InstanceId: s.optional(s.string()),
    publicDnsName: s.optional(s.string()),
    publicIpAddress: s.optional(s.string()),
    privateDnsName: s.optional(s.string()),
    privateIpAddress: s.optional(s.string()),
    status: s.optional(s.lazy(() => instanceStatusSchema)),
    instanceGroupId: s.optional(s.string()),
    instanceFleetId: s.optional(s.string()),
    market: s.optional(s.lazy(() => marketInstanceSchema)),
    instanceType: s.optional(s.string()),
    ebsVolumes: s.optional(s.array(s.lazy(() => ebsVolumeSchema))),
    _keysMap: {
      id: "Id",
      ec2InstanceId: "Ec2InstanceId",
      publicDnsName: "PublicDnsName",
      publicIpAddress: "PublicIpAddress",
      privateDnsName: "PrivateDnsName",
      privateIpAddress: "PrivateIpAddress",
      status: "Status",
      instanceGroupId: "InstanceGroupId",
      instanceFleetId: "InstanceFleetId",
      market: "Market",
      instanceType: "InstanceType",
      ebsVolumes: "EbsVolumes",
    },
  },
  { additionalProperties: s.json() },
);
