import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceGroupDetailSchema, type InstanceGroupDetail } from "./instance-group-detail.js";
import { placementTypeSchema, type PlacementType } from "./placement-type.js";

export type JobFlowInstancesDetail = {
  /** The Amazon EC2 master node instance type. */
  masterInstanceType: string;
  /**
   * The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS
   * name. On a public subnet, this is the public DNS name.
   */
  masterPublicDnsName?: string;
  /** The Amazon EC2 instance identifier of the master node. */
  masterInstanceId?: string;
  /** The Amazon EC2 core and task node instance type. */
  slaveInstanceType: string;
  /**
   * The number of Amazon EC2 instances in the cluster. If the value is 1, the same instance serves
   * as both the master and core and task node. If the value is greater than 1, one instance is the
   * master node and all others are core and task nodes.
   */
  instanceCount: number;
  /** Details about the instance groups in a cluster. */
  instanceGroups?: InstanceGroupDetail[];
  /**
   * An approximation of the cost of the cluster, represented in m1.small/hours. This value is
   * increased one time for every hour that an m1.small instance runs. Larger instances are weighted
   * more heavily, so an Amazon EC2 instance that is roughly four times more expensive would result
   * in the normalized instance hours being increased incrementally four times. This result is only
   * an approximation and does not reflect the actual billing rate.
   */
  normalizedInstanceHours?: number;
  /**
   * The name of an Amazon EC2 key pair that can be used to connect to the master node using SSH.
   */
  ec2KeyName?: string;
  /**
   * For clusters launched within Amazon Virtual Private Cloud, this is the identifier of the subnet
   * where the cluster was launched.
   */
  ec2SubnetId?: string;
  placement?: PlacementType;
  /** Specifies whether the cluster should remain available after completing all steps. */
  keepJobFlowAliveWhenNoSteps?: boolean;
  /**
   * Specifies whether the Amazon EC2 instances in the cluster are protected from termination by API
   * calls, user intervention, or in the event of a job-flow error.
   */
  terminationProtected?: boolean;
  /**
   * Indicates whether Amazon EMR should gracefully replace core nodes that have degraded within the
   * cluster.
   */
  unhealthyNodeReplacement?: boolean;
  /** The Hadoop version for the cluster. */
  hadoopVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobFlowInstancesDetailSchema: Schema<JobFlowInstancesDetail> = s.object<JobFlowInstancesDetail>(
  {
    masterInstanceType: s.string(),
    masterPublicDnsName: s.optional(s.string()),
    masterInstanceId: s.optional(s.string()),
    slaveInstanceType: s.string(),
    instanceCount: s.int(),
    instanceGroups: s.optional(s.array(s.lazy(() => instanceGroupDetailSchema))),
    normalizedInstanceHours: s.optional(s.int()),
    ec2KeyName: s.optional(s.string()),
    ec2SubnetId: s.optional(s.string()),
    placement: s.optional(s.lazy(() => placementTypeSchema)),
    keepJobFlowAliveWhenNoSteps: s.optional(s.boolean()),
    terminationProtected: s.optional(s.boolean()),
    unhealthyNodeReplacement: s.optional(s.boolean()),
    hadoopVersion: s.optional(s.string()),
    _keysMap: {
      masterInstanceType: "MasterInstanceType",
      masterPublicDnsName: "MasterPublicDnsName",
      masterInstanceId: "MasterInstanceId",
      slaveInstanceType: "SlaveInstanceType",
      instanceCount: "InstanceCount",
      instanceGroups: "InstanceGroups",
      normalizedInstanceHours: "NormalizedInstanceHours",
      ec2KeyName: "Ec2KeyName",
      ec2SubnetId: "Ec2SubnetId",
      placement: "Placement",
      keepJobFlowAliveWhenNoSteps: "KeepJobFlowAliveWhenNoSteps",
      terminationProtected: "TerminationProtected",
      unhealthyNodeReplacement: "UnhealthyNodeReplacement",
      hadoopVersion: "HadoopVersion",
    },
  },
  { additionalProperties: s.json() },
);
