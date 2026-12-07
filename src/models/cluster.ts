import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSchema, type Application } from "./application.js";
import { clusterStatusSchema, type ClusterStatus } from "./cluster-status.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { ec2InstanceAttributesSchema, type Ec2InstanceAttributes } from "./ec2-instance-attributes.js";
import { instanceCollectionTypeSchema, type InstanceCollectionType } from "./instance-collection-type.js";
import { kerberosAttributesSchema, type KerberosAttributes } from "./kerberos-attributes.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import { placementGroupConfigSchema, type PlacementGroupConfig } from "./placement-group-config.js";
import { repoUpgradeOnBootSchema, type RepoUpgradeOnBoot } from "./repo-upgrade-on-boot.js";
import { scaleDownBehaviorSchema, type ScaleDownBehavior } from "./scale-down-behavior.js";
import { tagSchema, type Tag } from "./tag.js";

export type Cluster = {
  /** The unique identifier for the cluster. */
  id?: string;
  /**
   * The name of the cluster. This parameter can't contain the characters , $, |, or ` (backtick).
   */
  name?: string;
  status?: ClusterStatus;
  ec2InstanceAttributes?: Ec2InstanceAttributes;
  /**
   * The instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later,
   * excluding 5.0.x versions. The instance group configuration of the cluster. A value of
   * INSTANCE_GROUP indicates a uniform instance group configuration. A value of INSTANCE_FLEET
   * indicates an instance fleets configuration.
   */
  instanceCollectionType?: InstanceCollectionType;
  /** The path to the Amazon S3 location where logs for this cluster are stored. */
  logUri?: string;
  /**
   * The KMS key used for encrypting log files. This attribute is only available with Amazon EMR
   * 5.30.0 and later, excluding Amazon EMR 6.0.0.
   */
  logEncryptionKmsKeyId?: string;
  /** The AMI version requested for this cluster. */
  requestedAmiVersion?: string;
  /** The AMI version running on this cluster. */
  runningAmiVersion?: string;
  /**
   * The Amazon EMR release label, which determines the version of open-source application packages
   * installed on the cluster. Release labels are in the form emr-x.x.x, where x.x.x is an Amazon
   * EMR release version such as emr-5.14.0. For more information about Amazon EMR release versions
   * and included application versions and features, see
   * https://docs.aws.amazon.com/emr/latest/ReleaseGuide/. The release label applies only to Amazon
   * EMR releases version 4.0 and later. Earlier versions use AmiVersion.
   */
  releaseLabel?: string;
  /** Specifies whether the cluster should terminate after completing all steps. */
  autoTerminate?: boolean;
  /**
   * Indicates whether Amazon EMR will lock the cluster to prevent the Amazon EC2 instances from
   * being terminated by an API call or user intervention, or in the event of a cluster error.
   */
  terminationProtected?: boolean;
  /**
   * Indicates whether Amazon EMR should gracefully replace Amazon EC2 core instances that have
   * degraded within the cluster.
   */
  unhealthyNodeReplacement?: boolean;
  /**
   * Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account
   * associated with the cluster. When true, IAM principals in the Amazon Web Services account can
   * perform Amazon EMR cluster actions on the cluster that their IAM policies allow. When false,
   * only the IAM principal that created the cluster and the Amazon Web Services account root user
   * can perform Amazon EMR actions, regardless of IAM permissions policies attached to other IAM
   * principals. The default value is true if a value is not provided when creating a cluster using
   * the Amazon EMR API RunJobFlow command
   */
  visibleToAllUsers?: boolean;
  /** The applications installed on this cluster. */
  applications?: Application[];
  /** A list of tags associated with a cluster. */
  tags?: Tag[];
  /**
   * The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your
   * behalf.
   */
  serviceRole?: string;
  /**
   * An approximation of the cost of the cluster, represented in m1.small/hours. This value is
   * incremented one time for every hour an m1.small instance runs. Larger instances are weighted
   * more, so an Amazon EC2 instance that is roughly four times more expensive would result in the
   * normalized instance hours being incremented by four. This result is only an approximation and
   * does not reflect the actual billing rate.
   */
  normalizedInstanceHours?: number;
  /**
   * The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS
   * name. On a public subnet, this is the public DNS name.
   */
  masterPublicDnsName?: string;
  /**
   * Applies only to Amazon EMR releases 4.x and later. The list of configurations that are supplied
   * to the Amazon EMR cluster.
   */
  configurations?: Configuration[];
  /** The name of the security configuration applied to the cluster. */
  securityConfiguration?: string;
  /**
   * An IAM role for automatic scaling policies. The default role is EMR_AutoScaling_DefaultRole.
   * The IAM role provides permissions that the automatic scaling feature requires to launch and
   * terminate Amazon EC2 instances in an instance group.
   */
  autoScalingRole?: string;
  /**
   * The way that individual Amazon EC2 instances terminate when an automatic scale-in activity
   * occurs or an instance group is resized. TERMINATE_AT_INSTANCE_HOUR indicates that Amazon EMR
   * terminates nodes at the instance-hour boundary, regardless of when the request to terminate the
   * instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is
   * the default for clusters created using that version. TERMINATE_AT_TASK_COMPLETION indicates
   * that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the
   * Amazon EC2 instances, regardless of the in
   */
  scaleDownBehavior?: ScaleDownBehavior;
  /**
   * Available only in Amazon EMR releases 5.7.0 and later. The ID of a custom Amazon EBS-backed
   * Linux AMI if the cluster uses a custom AMI.
   */
  customAmiId?: string;
  /**
   * The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each
   * Amazon EC2 instance. Available in Amazon EMR releases 4.x and later.
   */
  ebsRootVolumeSize?: number;
  /**
   * Applies only when CustomAmiID is used. Specifies the type of updates that the Amazon Linux AMI
   * package repositories apply when an instance boots using the AMI.
   */
  repoUpgradeOnBoot?: RepoUpgradeOnBoot;
  kerberosAttributes?: KerberosAttributes;
  /** The Amazon Resource Name of the cluster. */
  clusterArn?: string;
  /** The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. */
  outpostArn?: string;
  /** Specifies the number of steps that can be executed concurrently. */
  stepConcurrencyLevel?: number;
  /** Placement group configured for an Amazon EMR cluster. */
  placementGroups?: PlacementGroupConfig[];
  /**
   * The Amazon Linux release specified in a cluster launch RunJobFlow request. If no Amazon Linux
   * release was specified, the default Amazon Linux release is shown in the response.
   */
  osReleaseLabel?: string;
  /**
   * The IOPS, of the Amazon EBS root device volume of the Linux AMI that is used for each Amazon
   * EC2 instance. Available in Amazon EMR releases 6.15.0 and later.
   */
  ebsRootVolumeIops?: number;
  /**
   * The throughput, in MiB/s, of the Amazon EBS root device volume of the Linux AMI that is used
   * for each Amazon EC2 instance. Available in Amazon EMR releases 6.15.0 and later.
   */
  ebsRootVolumeThroughput?: number;
  /** Reserved. */
  extendedSupport?: boolean;
  monitoringConfiguration?: MonitoringConfiguration;
  /** Indicates whether Spark Connect sessions are enabled on the cluster. */
  sessionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSchema: Schema<Cluster> = s.object<Cluster>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => clusterStatusSchema)),
    ec2InstanceAttributes: s.optional(s.lazy(() => ec2InstanceAttributesSchema)),
    instanceCollectionType: s.optional(s.lazy(() => instanceCollectionTypeSchema)),
    logUri: s.optional(s.string()),
    logEncryptionKmsKeyId: s.optional(s.string()),
    requestedAmiVersion: s.optional(s.string()),
    runningAmiVersion: s.optional(s.string()),
    releaseLabel: s.optional(s.string()),
    autoTerminate: s.optional(s.boolean()),
    terminationProtected: s.optional(s.boolean()),
    unhealthyNodeReplacement: s.optional(s.boolean()),
    visibleToAllUsers: s.optional(s.boolean()),
    applications: s.optional(s.array(s.lazy(() => applicationSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    serviceRole: s.optional(s.string()),
    normalizedInstanceHours: s.optional(s.int()),
    masterPublicDnsName: s.optional(s.string()),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    securityConfiguration: s.optional(s.string()),
    autoScalingRole: s.optional(s.string()),
    scaleDownBehavior: s.optional(s.lazy(() => scaleDownBehaviorSchema)),
    customAmiId: s.optional(s.string()),
    ebsRootVolumeSize: s.optional(s.int()),
    repoUpgradeOnBoot: s.optional(s.lazy(() => repoUpgradeOnBootSchema)),
    kerberosAttributes: s.optional(s.lazy(() => kerberosAttributesSchema)),
    clusterArn: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    stepConcurrencyLevel: s.optional(s.int()),
    placementGroups: s.optional(s.array(s.lazy(() => placementGroupConfigSchema))),
    osReleaseLabel: s.optional(s.string()),
    ebsRootVolumeIops: s.optional(s.int()),
    ebsRootVolumeThroughput: s.optional(s.int()),
    extendedSupport: s.optional(s.boolean()),
    monitoringConfiguration: s.optional(s.lazy(() => monitoringConfigurationSchema)),
    sessionEnabled: s.optional(s.boolean()),
    _keysMap: {
      id: "Id",
      name: "Name",
      status: "Status",
      ec2InstanceAttributes: "Ec2InstanceAttributes",
      instanceCollectionType: "InstanceCollectionType",
      logUri: "LogUri",
      logEncryptionKmsKeyId: "LogEncryptionKmsKeyId",
      requestedAmiVersion: "RequestedAmiVersion",
      runningAmiVersion: "RunningAmiVersion",
      releaseLabel: "ReleaseLabel",
      autoTerminate: "AutoTerminate",
      terminationProtected: "TerminationProtected",
      unhealthyNodeReplacement: "UnhealthyNodeReplacement",
      visibleToAllUsers: "VisibleToAllUsers",
      applications: "Applications",
      tags: "Tags",
      serviceRole: "ServiceRole",
      normalizedInstanceHours: "NormalizedInstanceHours",
      masterPublicDnsName: "MasterPublicDnsName",
      configurations: "Configurations",
      securityConfiguration: "SecurityConfiguration",
      autoScalingRole: "AutoScalingRole",
      scaleDownBehavior: "ScaleDownBehavior",
      customAmiId: "CustomAmiId",
      ebsRootVolumeSize: "EbsRootVolumeSize",
      repoUpgradeOnBoot: "RepoUpgradeOnBoot",
      kerberosAttributes: "KerberosAttributes",
      clusterArn: "ClusterArn",
      outpostArn: "OutpostArn",
      stepConcurrencyLevel: "StepConcurrencyLevel",
      placementGroups: "PlacementGroups",
      osReleaseLabel: "OSReleaseLabel",
      ebsRootVolumeIops: "EbsRootVolumeIops",
      ebsRootVolumeThroughput: "EbsRootVolumeThroughput",
      extendedSupport: "ExtendedSupport",
      monitoringConfiguration: "MonitoringConfiguration",
      sessionEnabled: "SessionEnabled",
    },
  },
  { additionalProperties: s.json() },
);
