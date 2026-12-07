import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSchema, type Application } from "./application.js";
import { autoTerminationPolicySchema, type AutoTerminationPolicy } from "./auto-termination-policy.js";
import { bootstrapActionConfigSchema, type BootstrapActionConfig } from "./bootstrap-action-config.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { jobFlowInstancesConfigSchema, type JobFlowInstancesConfig } from "./job-flow-instances-config.js";
import { kerberosAttributesSchema, type KerberosAttributes } from "./kerberos-attributes.js";
import { managedScalingPolicySchema, type ManagedScalingPolicy } from "./managed-scaling-policy.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import {
  placementGroupConfigAmazonEmrOperationsApiSchema,
  type PlacementGroupConfigAmazonEmrOperationsApi,
} from "./placement-group-config-amazon-emr-operations-api.js";
import {
  repoUpgradeOnBootRunJobFlowInputSchema,
  type RepoUpgradeOnBootRunJobFlowInput,
} from "./repo-upgrade-on-boot-run-job-flow-input.js";
import {
  scaleDownBehaviorRunJobFlowInputSchema,
  type ScaleDownBehaviorRunJobFlowInput,
} from "./scale-down-behavior-run-job-flow-input.js";
import { stepConfigSchema, type StepConfig } from "./step-config.js";
import { supportedProductConfigSchema, type SupportedProductConfig } from "./supported-product-config.js";
import { tagSchema, type Tag } from "./tag.js";

export type RunJobFlowInputAmazonEmrOperationsApi = {
  /** The name of the job flow. */
  name: string;
  /**
   * The location in Amazon S3 to write the log files of the job flow. If a value is not provided,
   * logs are not created.
   */
  logUri?: string;
  /**
   * The KMS key used for encrypting log files. If a value is not provided, the logs remain
   * encrypted by AES-256. This attribute is only available with Amazon EMR releases 5.30.0 and
   * later, excluding Amazon EMR 6.0.0.
   */
  logEncryptionKmsKeyId?: string;
  /** A JSON string for selecting additional features. */
  additionalInfo?: string;
  /**
   * Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later,
   * ReleaseLabel is used. To specify a custom AMI, use CustomAmiID.
   */
  amiVersion?: string;
  /**
   * The Amazon EMR release label, which determines the version of open-source application packages
   * installed on the cluster. Release labels are in the form emr-x.x.x, where x.x.x is an Amazon
   * EMR release version such as emr-5.14.0. For more information about Amazon EMR release versions
   * and included application versions and features, see
   * https://docs.aws.amazon.com/emr/latest/ReleaseGuide/. The release label applies only to Amazon
   * EMR releases version 4.0 and later. Earlier versions use AmiVersion.
   */
  releaseLabel?: string;
  instances: JobFlowInstancesConfig;
  /** A list of steps to run. */
  steps?: StepConfig[];
  /**
   * The Amazon Resource Name (ARN) of the runtime role for steps specified in the RunJobFlow
   * request. The runtime role can be a cross-account IAM role. The runtime role ARN is a
   * combination of account ID, role name, and role type using the following format:
   * arn:partition:iam::account-id:role/role-name. For example,
   * arn:aws:iam::1234567890:role/ReadOnly is a correctly formatted runtime role ARN. This parameter
   * applies only to steps included in the Steps parameter of this RunJobFlow request. It does not
   * apply to steps added later to the cluster.
   */
  stepExecutionRoleArn?: string;
  /** A list of bootstrap actions to run before Hadoop starts on the cluster nodes. */
  bootstrapActions?: BootstrapActionConfig[];
  /**
   * For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications. A
   * list of strings that indicates third-party software to use. For more information, see the
   * Amazon EMR Developer Guide. Currently supported values are: "mapr-m3" - launch the job flow
   * using MapR M3 Edition. "mapr-m5" - launch the job flow using MapR M5 Edition.
   */
  supportedProducts?: string[];
  /**
   * For Amazon EMR releases 3.x and 2.x. For Amazon EMR releases 4.x and later, use Applications. A
   * list of strings that indicates third-party software to use with the job flow that accepts a
   * user argument list. Amazon EMR accepts and forwards the argument list to the corresponding
   * installation script as bootstrap action arguments. For more information, see "Launch a Job Flow
   * on the MapR Distribution for Hadoop" in the Amazon EMR Developer Guide. Supported values are:
   * "mapr-m3" - launch the cluster using MapR M3 Edition. "mapr-m5" - launch the cluster using MapR
   * M5 Edition. "mapr" with the user ar
   */
  newSupportedProducts?: SupportedProductConfig[];
  /**
   * Applies to Amazon EMR releases 4.0 and later. A case-insensitive list of applications for
   * Amazon EMR to install and configure when launching the cluster. For a list of applications
   * available for each Amazon EMR release version, see the Amazon EMRRelease Guide.
   */
  applications?: Application[];
  /**
   * For Amazon EMR releases 4.0 and later. The list of configurations supplied for the Amazon EMR
   * cluster that you are creating.
   */
  configurations?: Configuration[];
  /**
   * The VisibleToAllUsers parameter is no longer supported. By default, the value is set to true.
   * Setting it to false now has no effect. Set this value to true so that IAM principals in the
   * Amazon Web Services account associated with the cluster can perform Amazon EMR actions on the
   * cluster that their IAM policies allow. This value defaults to true for clusters created using
   * the Amazon EMR API or the CLI create-cluster command. When set to false, only the IAM principal
   * that created the cluster and the Amazon Web Services account root user can perform Amazon EMR
   * actions for the cluster, regardless
   */
  visibleToAllUsers?: boolean;
  /**
   * Also called instance profile and Amazon EC2 role. An IAM role for an Amazon EMR cluster. The
   * Amazon EC2 instances of the cluster assume this role. The default role is EMR_EC2_DefaultRole.
   * In order to use the default role, you must have already created it using the CLI or console.
   */
  jobFlowRole?: string;
  /**
   * The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your
   * behalf. If you've created a custom service role path, you must specify it for the service role
   * when you launch your cluster.
   */
  serviceRole?: string;
  /** A list of tags to associate with a cluster and propagate to Amazon EC2 instances. */
  tags?: Tag[];
  /** The name of a security configuration to apply to the cluster. */
  securityConfiguration?: string;
  /**
   * An IAM role for automatic scaling policies. The default role is EMR_AutoScaling_DefaultRole.
   * The IAM role provides permissions that the automatic scaling feature requires to launch and
   * terminate Amazon EC2 instances in an instance group.
   */
  autoScalingRole?: string;
  /**
   * Specifies the way that individual Amazon EC2 instances terminate when an automatic scale-in
   * activity occurs or an instance group is resized. TERMINATE_AT_INSTANCE_HOUR indicates that
   * Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to
   * terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and
   * later and is the default for clusters created using that version. TERMINATE_AT_TASK_COMPLETION
   * indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before
   * terminating the Amazon EC2 instances, regardless
   */
  scaleDownBehavior?: ScaleDownBehaviorRunJobFlowInput;
  /**
   * Available only in Amazon EMR releases 5.7.0 and later. The ID of a custom Amazon EBS-backed
   * Linux AMI. If specified, Amazon EMR uses this AMI when it launches cluster Amazon EC2
   * instances. For more information about custom AMIs in Amazon EMR, see Using a Custom AMI in the
   * Amazon EMR Management Guide. If omitted, the cluster uses the base Linux AMI for the
   * ReleaseLabel specified. For Amazon EMR releases 2.x and 3.x, use AmiVersion instead. For
   * information about creating a custom AMI, see Creating an Amazon EBS-Backed Linux AMI in the
   * Amazon Elastic Compute Cloud User Guide for Linux Instances.
   */
  customAmiId?: string;
  /**
   * The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each
   * Amazon EC2 instance. Available in Amazon EMR releases 4.x and later.
   */
  ebsRootVolumeSize?: number;
  /**
   * Applies only when CustomAmiID is used. Specifies which updates from the Amazon Linux AMI
   * package repositories to apply automatically when the instance boots using the AMI. If omitted,
   * the default is SECURITY, which indicates that only security updates are applied. If NONE is
   * specified, no updates are applied, and all updates must be applied manually.
   */
  repoUpgradeOnBoot?: RepoUpgradeOnBootRunJobFlowInput;
  kerberosAttributes?: KerberosAttributes;
  /**
   * Specifies the number of steps that can be executed concurrently. The default value is 1. The
   * maximum value is 256.
   */
  stepConcurrencyLevel?: number;
  managedScalingPolicy?: ManagedScalingPolicy;
  /** The specified placement group configuration for an Amazon EMR cluster. */
  placementGroupConfigs?: PlacementGroupConfigAmazonEmrOperationsApi[];
  autoTerminationPolicy?: AutoTerminationPolicy;
  /**
   * Specifies a particular Amazon Linux release for all nodes in a cluster launch RunJobFlow
   * request. If a release is not specified, Amazon EMR uses the latest validated Amazon Linux
   * release for cluster launch.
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
  /**
   * Indicates whether Spark Connect sessions are enabled on the cluster. When set to true, you can
   * start Spark Connect sessions using the StartSession operation.
   */
  sessionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runJobFlowInputAmazonEmrOperationsApiSchema: Schema<RunJobFlowInputAmazonEmrOperationsApi> =
  s.object<RunJobFlowInputAmazonEmrOperationsApi>(
    {
      name: s.string(),
      logUri: s.optional(s.string()),
      logEncryptionKmsKeyId: s.optional(s.string()),
      additionalInfo: s.optional(s.string()),
      amiVersion: s.optional(s.string()),
      releaseLabel: s.optional(s.string()),
      instances: jobFlowInstancesConfigSchema,
      steps: s.optional(s.array(s.lazy(() => stepConfigSchema))),
      stepExecutionRoleArn: s.optional(s.string()),
      bootstrapActions: s.optional(s.array(s.lazy(() => bootstrapActionConfigSchema))),
      supportedProducts: s.optional(s.array(s.string())),
      newSupportedProducts: s.optional(s.array(s.lazy(() => supportedProductConfigSchema))),
      applications: s.optional(s.array(s.lazy(() => applicationSchema))),
      configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
      visibleToAllUsers: s.optional(s.boolean()),
      jobFlowRole: s.optional(s.string()),
      serviceRole: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      securityConfiguration: s.optional(s.string()),
      autoScalingRole: s.optional(s.string()),
      scaleDownBehavior: s.optional(s.lazy(() => scaleDownBehaviorRunJobFlowInputSchema)),
      customAmiId: s.optional(s.string()),
      ebsRootVolumeSize: s.optional(s.int()),
      repoUpgradeOnBoot: s.optional(s.lazy(() => repoUpgradeOnBootRunJobFlowInputSchema)),
      kerberosAttributes: s.optional(s.lazy(() => kerberosAttributesSchema)),
      stepConcurrencyLevel: s.optional(s.int()),
      managedScalingPolicy: s.optional(s.lazy(() => managedScalingPolicySchema)),
      placementGroupConfigs: s.optional(
        s.array(s.lazy(() => placementGroupConfigAmazonEmrOperationsApiSchema)),
      ),
      autoTerminationPolicy: s.optional(s.lazy(() => autoTerminationPolicySchema)),
      osReleaseLabel: s.optional(s.string()),
      ebsRootVolumeIops: s.optional(s.int()),
      ebsRootVolumeThroughput: s.optional(s.int()),
      extendedSupport: s.optional(s.boolean()),
      monitoringConfiguration: s.optional(s.lazy(() => monitoringConfigurationSchema)),
      sessionEnabled: s.optional(s.boolean()),
      _keysMap: {
        name: "Name",
        logUri: "LogUri",
        logEncryptionKmsKeyId: "LogEncryptionKmsKeyId",
        additionalInfo: "AdditionalInfo",
        amiVersion: "AmiVersion",
        releaseLabel: "ReleaseLabel",
        instances: "Instances",
        steps: "Steps",
        stepExecutionRoleArn: "StepExecutionRoleArn",
        bootstrapActions: "BootstrapActions",
        supportedProducts: "SupportedProducts",
        newSupportedProducts: "NewSupportedProducts",
        applications: "Applications",
        configurations: "Configurations",
        visibleToAllUsers: "VisibleToAllUsers",
        jobFlowRole: "JobFlowRole",
        serviceRole: "ServiceRole",
        tags: "Tags",
        securityConfiguration: "SecurityConfiguration",
        autoScalingRole: "AutoScalingRole",
        scaleDownBehavior: "ScaleDownBehavior",
        customAmiId: "CustomAmiId",
        ebsRootVolumeSize: "EbsRootVolumeSize",
        repoUpgradeOnBoot: "RepoUpgradeOnBoot",
        kerberosAttributes: "KerberosAttributes",
        stepConcurrencyLevel: "StepConcurrencyLevel",
        managedScalingPolicy: "ManagedScalingPolicy",
        placementGroupConfigs: "PlacementGroupConfigs",
        autoTerminationPolicy: "AutoTerminationPolicy",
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
