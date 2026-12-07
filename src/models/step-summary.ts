import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionOnFailureStepSummarySchema,
  type ActionOnFailureStepSummary,
} from "./action-on-failure-step-summary.js";
import { hadoopStepConfigSchema, type HadoopStepConfig } from "./hadoop-step-config.js";
import { stepAdditionalInfoSchema, type StepAdditionalInfo } from "./step-additional-info.js";
import { stepStatusSchema, type StepStatus } from "./step-status.js";

export type StepSummary = {
  /** The identifier of the cluster step. */
  id?: string;
  /** The name of the cluster step. */
  name?: string;
  config?: HadoopStepConfig;
  /**
   * The action to take when the cluster step fails. Possible values are TERMINATE_CLUSTER,
   * CANCEL_AND_WAIT, and CONTINUE. TERMINATE_JOB_FLOW is available for backward compatibility.
   */
  actionOnFailure?: ActionOnFailureStepSummary;
  status?: StepStatus;
  /** The Amazon S3 destination URI for log publishing. */
  logUri?: string;
  /** The KMS key ARN to encrypt the logs published to the given Amazon S3 destination. */
  encryptionKeyArn?: string;
  additionalInfo?: StepAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepSummarySchema: Schema<StepSummary> = s.object<StepSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    config: s.optional(s.lazy(() => hadoopStepConfigSchema)),
    actionOnFailure: s.optional(s.lazy(() => actionOnFailureStepSummarySchema)),
    status: s.optional(s.lazy(() => stepStatusSchema)),
    logUri: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    additionalInfo: s.optional(s.lazy(() => stepAdditionalInfoSchema)),
    _keysMap: {
      id: "Id",
      name: "Name",
      config: "Config",
      actionOnFailure: "ActionOnFailure",
      status: "Status",
      logUri: "LogUri",
      encryptionKeyArn: "EncryptionKeyArn",
      additionalInfo: "AdditionalInfo",
    },
  },
  { additionalProperties: s.json() },
);
