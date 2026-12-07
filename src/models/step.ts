import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionOnFailureAmazonEmrStepApiSchema,
  type ActionOnFailureAmazonEmrStepApi,
} from "./action-on-failure-amazon-emr-step-api.js";
import { hadoopStepConfigSchema, type HadoopStepConfig } from "./hadoop-step-config.js";
import { stepAdditionalInfoSchema, type StepAdditionalInfo } from "./step-additional-info.js";
import { stepStatusSchema, type StepStatus } from "./step-status.js";

export type Step = {
  /** The identifier of the cluster step. */
  id?: string;
  /** The name of the cluster step. */
  name?: string;
  config?: HadoopStepConfig;
  /**
   * The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER,
   * CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is provided for backward compatibility. We
   * recommend using TERMINATE_CLUSTER instead. If a cluster's StepConcurrencyLevel is greater than
   * 1, do not use AddJobFlowSteps to submit a step with this parameter set to CANCEL_AND_WAIT or
   * TERMINATE_CLUSTER. The step is not submitted and the action fails with a message that the
   * ActionOnFailure setting is not valid. If you change a cluster's StepConcurrencyLevel to be
   * greater than 1 while a step is running, the ActionO
   */
  actionOnFailure?: ActionOnFailureAmazonEmrStepApi;
  status?: StepStatus;
  /**
   * The Amazon Resource Name (ARN) of the runtime role for a step on the cluster. The runtime role
   * can be a cross-account IAM role. The runtime role ARN is a combination of account ID, role
   * name, and role type using the following format: arn:partition:service:region:account:resource.
   * For example, arn:aws:IAM::1234567890:role/ReadOnly is a correctly formatted runtime role ARN.
   */
  executionRoleArn?: string;
  /** The Amazon S3 destination URI for log publishing. */
  logUri?: string;
  /** The KMS key ARN to encrypt the logs published to the given Amazon S3 destination. */
  encryptionKeyArn?: string;
  additionalInfo?: StepAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepSchema: Schema<Step> = s.object<Step>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    config: s.optional(s.lazy(() => hadoopStepConfigSchema)),
    actionOnFailure: s.optional(s.lazy(() => actionOnFailureAmazonEmrStepApiSchema)),
    status: s.optional(s.lazy(() => stepStatusSchema)),
    executionRoleArn: s.optional(s.string()),
    logUri: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    additionalInfo: s.optional(s.lazy(() => stepAdditionalInfoSchema)),
    _keysMap: {
      id: "Id",
      name: "Name",
      config: "Config",
      actionOnFailure: "ActionOnFailure",
      status: "Status",
      executionRoleArn: "ExecutionRoleArn",
      logUri: "LogUri",
      encryptionKeyArn: "EncryptionKeyArn",
      additionalInfo: "AdditionalInfo",
    },
  },
  { additionalProperties: s.json() },
);
