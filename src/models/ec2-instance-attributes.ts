import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2InstanceAttributes = {
  /**
   * The name of the Amazon EC2 key pair to use when connecting with SSH into the master node as a
   * user named "hadoop".
   */
  ec2KeyName?: string;
  /**
   * Set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to
   * launch. If you do not specify this value, and your account supports EC2-Classic, the cluster
   * launches in EC2-Classic.
   */
  ec2SubnetId?: string;
  /**
   * Applies to clusters configured with the instance fleets option. Specifies the unique identifier
   * of one or more Amazon EC2 subnets in which to launch Amazon EC2 cluster instances. Subnets must
   * exist within the same VPC. Amazon EMR chooses the Amazon EC2 subnet with the best fit from
   * among the list of RequestedEc2SubnetIds, and then launches all cluster instances within that
   * Subnet. If this value is not specified, and the account and Region support EC2-Classic
   * networks, the cluster launches instances in the EC2-Classic network and uses
   * RequestedEc2AvailabilityZones instead of this setting. If EC
   */
  requestedEc2SubnetIds?: string[];
  /** The Availability Zone in which the cluster will run. */
  ec2AvailabilityZone?: string;
  /**
   * Applies to clusters configured with the instance fleets option. Specifies one or more
   * Availability Zones in which to launch Amazon EC2 cluster instances when the EC2-Classic network
   * configuration is supported. Amazon EMR chooses the Availability Zone with the best fit from
   * among the list of RequestedEc2AvailabilityZones, and then launches all cluster instances within
   * that Availability Zone. If you do not specify this value, Amazon EMR chooses the Availability
   * Zone for you. RequestedEc2SubnetIDs and RequestedEc2AvailabilityZones cannot be specified
   * together.
   */
  requestedEc2AvailabilityZones?: string[];
  /**
   * The IAM role that was specified when the cluster was launched. The Amazon EC2 instances of the
   * cluster assume this role.
   */
  iamInstanceProfile?: string;
  /** The identifier of the Amazon EC2 security group for the master node. */
  emrManagedMasterSecurityGroup?: string;
  /** The identifier of the Amazon EC2 security group for the core and task nodes. */
  emrManagedSlaveSecurityGroup?: string;
  /**
   * The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters
   * in VPC private subnets.
   */
  serviceAccessSecurityGroup?: string;
  /** A list of additional Amazon EC2 security group IDs for the master node. */
  additionalMasterSecurityGroups?: string[];
  /** A list of additional Amazon EC2 security group IDs for the core and task nodes. */
  additionalSlaveSecurityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceAttributesSchema: Schema<Ec2InstanceAttributes> = s.object<Ec2InstanceAttributes>(
  {
    ec2KeyName: s.optional(s.string()),
    ec2SubnetId: s.optional(s.string()),
    requestedEc2SubnetIds: s.optional(s.array(s.string())),
    ec2AvailabilityZone: s.optional(s.string()),
    requestedEc2AvailabilityZones: s.optional(s.array(s.string())),
    iamInstanceProfile: s.optional(s.string()),
    emrManagedMasterSecurityGroup: s.optional(s.string()),
    emrManagedSlaveSecurityGroup: s.optional(s.string()),
    serviceAccessSecurityGroup: s.optional(s.string()),
    additionalMasterSecurityGroups: s.optional(s.array(s.string())),
    additionalSlaveSecurityGroups: s.optional(s.array(s.string())),
    _keysMap: {
      ec2KeyName: "Ec2KeyName",
      ec2SubnetId: "Ec2SubnetId",
      requestedEc2SubnetIds: "RequestedEc2SubnetIds",
      ec2AvailabilityZone: "Ec2AvailabilityZone",
      requestedEc2AvailabilityZones: "RequestedEc2AvailabilityZones",
      iamInstanceProfile: "IamInstanceProfile",
      emrManagedMasterSecurityGroup: "EmrManagedMasterSecurityGroup",
      emrManagedSlaveSecurityGroup: "EmrManagedSlaveSecurityGroup",
      serviceAccessSecurityGroup: "ServiceAccessSecurityGroup",
      additionalMasterSecurityGroups: "AdditionalMasterSecurityGroups",
      additionalSlaveSecurityGroups: "AdditionalSlaveSecurityGroups",
    },
  },
  { additionalProperties: s.json() },
);
