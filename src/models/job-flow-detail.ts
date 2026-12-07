import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bootstrapActionDetailSchema, type BootstrapActionDetail } from "./bootstrap-action-detail.js";
import {
  jobFlowExecutionStatusDetailSchema,
  type JobFlowExecutionStatusDetail,
} from "./job-flow-execution-status-detail.js";
import { jobFlowInstancesDetailSchema, type JobFlowInstancesDetail } from "./job-flow-instances-detail.js";
import { scaleDownBehaviorSchema, type ScaleDownBehavior } from "./scale-down-behavior.js";
import { stepDetailSchema, type StepDetail } from "./step-detail.js";

export type JobFlowDetail = {
  /** The job flow identifier. */
  jobFlowId: string;
  /** The name of the job flow. */
  name: string;
  /** The location in Amazon S3 where log files for the job are stored. */
  logUri?: string;
  /**
   * The KMS key used for encrypting log files. This attribute is only available with Amazon EMR
   * 5.30.0 and later, excluding 6.0.0.
   */
  logEncryptionKmsKeyId?: string;
  /**
   * Applies only to Amazon EMR AMI versions 3.x and 2.x. For Amazon EMR releases 4.0 and later,
   * ReleaseLabel is used. To specify a custom AMI, use CustomAmiID.
   */
  amiVersion?: string;
  executionStatusDetail: JobFlowExecutionStatusDetail;
  instances: JobFlowInstancesDetail;
  /** A list of steps run by the job flow. */
  steps?: StepDetail[];
  /** A list of the bootstrap actions run by the job flow. */
  bootstrapActions?: BootstrapActionDetail[];
  /**
   * A list of strings set by third-party software when the job flow is launched. If you are not
   * using third-party software to manage the job flow, this value is empty.
   */
  supportedProducts?: string[];
  /**
   * Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account
   * associated with the cluster. When true, IAM principals in the Amazon Web Services account can
   * perform Amazon EMR cluster actions that their IAM policies allow. When false, only the IAM
   * principal that created the cluster and the Amazon Web Services account root user can perform
   * Amazon EMR actions, regardless of IAM permissions policies attached to other IAM principals.
   * The default value is true if a value is not provided when creating a cluster using the Amazon
   * EMR API RunJobFlow command, the CLI creat
   */
  visibleToAllUsers?: boolean;
  /**
   * The IAM role that was specified when the job flow was launched. The Amazon EC2 instances of the
   * job flow assume this role.
   */
  jobFlowRole?: string;
  /**
   * The IAM role that is assumed by the Amazon EMR service to access Amazon Web Services resources
   * on your behalf.
   */
  serviceRole?: string;
  /**
   * An IAM role for automatic scaling policies. The default role is EMR_AutoScaling_DefaultRole.
   * The IAM role provides a way for the automatic scaling feature to get the required permissions
   * it needs to launch and terminate Amazon EC2 instances in an instance group.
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobFlowDetailSchema: Schema<JobFlowDetail> = s.object<JobFlowDetail>(
  {
    jobFlowId: s.string(),
    name: s.string(),
    logUri: s.optional(s.string()),
    logEncryptionKmsKeyId: s.optional(s.string()),
    amiVersion: s.optional(s.string()),
    executionStatusDetail: jobFlowExecutionStatusDetailSchema,
    instances: jobFlowInstancesDetailSchema,
    steps: s.optional(s.array(s.lazy(() => stepDetailSchema))),
    bootstrapActions: s.optional(s.array(s.lazy(() => bootstrapActionDetailSchema))),
    supportedProducts: s.optional(s.array(s.string())),
    visibleToAllUsers: s.optional(s.boolean()),
    jobFlowRole: s.optional(s.string()),
    serviceRole: s.optional(s.string()),
    autoScalingRole: s.optional(s.string()),
    scaleDownBehavior: s.optional(s.lazy(() => scaleDownBehaviorSchema)),
    _keysMap: {
      jobFlowId: "JobFlowId",
      name: "Name",
      logUri: "LogUri",
      logEncryptionKmsKeyId: "LogEncryptionKmsKeyId",
      amiVersion: "AmiVersion",
      executionStatusDetail: "ExecutionStatusDetail",
      instances: "Instances",
      steps: "Steps",
      bootstrapActions: "BootstrapActions",
      supportedProducts: "SupportedProducts",
      visibleToAllUsers: "VisibleToAllUsers",
      jobFlowRole: "JobFlowRole",
      serviceRole: "ServiceRole",
      autoScalingRole: "AutoScalingRole",
      scaleDownBehavior: "ScaleDownBehavior",
    },
  },
  { additionalProperties: s.json() },
);
