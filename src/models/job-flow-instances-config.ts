import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceFleetConfigSchema, type InstanceFleetConfig } from "./instance-fleet-config.js";
import { instanceGroupConfigSchema, type InstanceGroupConfig } from "./instance-group-config.js";
import { placementTypeSchema, type PlacementType } from "./placement-type.js";

export type JobFlowInstancesConfig = {
  /** The Amazon EC2 instance type of the master node. */
  masterInstanceType?: string;
  /** The Amazon EC2 instance type of the core and task nodes. */
  slaveInstanceType?: string;
  /** The number of Amazon EC2 instances in the cluster. */
  instanceCount?: number;
  /** Configuration for the instance groups in a cluster. */
  instanceGroups?: InstanceGroupConfig[];
  /**
   * The instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later,
   * excluding 5.0.x versions. Describes the Amazon EC2 instances and instance configurations for
   * clusters that use the instance fleet configuration.
   */
  instanceFleets?: InstanceFleetConfig[];
  /**
   * The name of the Amazon EC2 key pair that can be used to connect to the master node using SSH as
   * the user called "hadoop."
   */
  ec2KeyName?: string;
  placement?: PlacementType;
  /**
   * Specifies whether the cluster should remain available after completing all steps. Defaults to
   * false. For more information about configuring cluster termination, see Control Cluster
   * Termination in the EMR Management Guide.
   */
  keepJobFlowAliveWhenNoSteps?: boolean;
  /**
   * Specifies whether to lock the cluster to prevent the Amazon EC2 instances from being terminated
   * by API call, user intervention, or in the event of a job-flow error.
   */
  terminationProtected?: boolean;
  /**
   * Indicates whether Amazon EMR should gracefully replace core nodes that have degraded within the
   * cluster.
   */
  unhealthyNodeReplacement?: boolean;
  /**
   * Applies only to Amazon EMR release versions earlier than 4.0. The Hadoop version for the
   * cluster. Valid inputs are "0.18" (no longer maintained), "0.20" (no longer maintained),
   * "0.20.205" (no longer maintained), "1.0.3", "2.2.0", or "2.4.0". If you do not set this value,
   * the default of 0.18 is used, unless the AmiVersion parameter is set in the RunJobFlow call, in
   * which case the default version of Hadoop for that AMI version is used.
   */
  hadoopVersion?: string;
  /**
   * Applies to clusters that use the uniform instance group configuration. To launch the cluster in
   * Amazon Virtual Private Cloud (Amazon VPC), set this parameter to the identifier of the Amazon
   * VPC subnet where you want the cluster to launch. If you do not specify this value and your
   * account supports EC2-Classic, the cluster launches in EC2-Classic.
   */
  ec2SubnetId?: string;
  /**
   * Applies to clusters that use the instance fleet configuration. When multiple Amazon EC2 subnet
   * IDs are specified, Amazon EMR evaluates them and launches instances in the optimal subnet. The
   * instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later,
   * excluding 5.0.x versions.
   */
  ec2SubnetIds?: string[];
  /**
   * The identifier of the Amazon EC2 security group for the master node. If you specify
   * EmrManagedMasterSecurityGroup, you must also specify EmrManagedSlaveSecurityGroup.
   */
  emrManagedMasterSecurityGroup?: string;
  /**
   * The identifier of the Amazon EC2 security group for the core and task nodes. If you specify
   * EmrManagedSlaveSecurityGroup, you must also specify EmrManagedMasterSecurityGroup.
   */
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

export const jobFlowInstancesConfigSchema: Schema<JobFlowInstancesConfig> = s.object<JobFlowInstancesConfig>(
  {
    masterInstanceType: s.optional(s.string()),
    slaveInstanceType: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    instanceGroups: s.optional(s.array(s.lazy(() => instanceGroupConfigSchema))),
    instanceFleets: s.optional(s.array(s.lazy(() => instanceFleetConfigSchema))),
    ec2KeyName: s.optional(s.string()),
    placement: s.optional(s.lazy(() => placementTypeSchema)),
    keepJobFlowAliveWhenNoSteps: s.optional(s.boolean()),
    terminationProtected: s.optional(s.boolean()),
    unhealthyNodeReplacement: s.optional(s.boolean()),
    hadoopVersion: s.optional(s.string()),
    ec2SubnetId: s.optional(s.string()),
    ec2SubnetIds: s.optional(s.array(s.string())),
    emrManagedMasterSecurityGroup: s.optional(s.string()),
    emrManagedSlaveSecurityGroup: s.optional(s.string()),
    serviceAccessSecurityGroup: s.optional(s.string()),
    additionalMasterSecurityGroups: s.optional(s.array(s.string())),
    additionalSlaveSecurityGroups: s.optional(s.array(s.string())),
    _keysMap: {
      masterInstanceType: "MasterInstanceType",
      slaveInstanceType: "SlaveInstanceType",
      instanceCount: "InstanceCount",
      instanceGroups: "InstanceGroups",
      instanceFleets: "InstanceFleets",
      ec2KeyName: "Ec2KeyName",
      placement: "Placement",
      keepJobFlowAliveWhenNoSteps: "KeepJobFlowAliveWhenNoSteps",
      terminationProtected: "TerminationProtected",
      unhealthyNodeReplacement: "UnhealthyNodeReplacement",
      hadoopVersion: "HadoopVersion",
      ec2SubnetId: "Ec2SubnetId",
      ec2SubnetIds: "Ec2SubnetIds",
      emrManagedMasterSecurityGroup: "EmrManagedMasterSecurityGroup",
      emrManagedSlaveSecurityGroup: "EmrManagedSlaveSecurityGroup",
      serviceAccessSecurityGroup: "ServiceAccessSecurityGroup",
      additionalMasterSecurityGroups: "AdditionalMasterSecurityGroups",
      additionalSlaveSecurityGroups: "AdditionalSlaveSecurityGroups",
    },
  },
  { additionalProperties: s.json() },
);
