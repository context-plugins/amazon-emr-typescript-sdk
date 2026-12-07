import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emrServerlessConfigurationOverridesSchema,
  type EmrServerlessConfigurationOverrides,
} from "./emr-serverless-configuration-overrides.js";
import { emrServerlessJobDriverSchema, type EmrServerlessJobDriver } from "./emr-serverless-job-driver.js";
import {
  jobRunExecutionIamPolicySchema,
  type JobRunExecutionIamPolicy,
} from "./job-run-execution-iam-policy.js";
import { retryPolicySchema, type RetryPolicy } from "./retry-policy.js";

export type ApplicationsJobrunsRequest = {
  /**
   * The client idempotency token of the job run to start. Its value must be unique for each
   * request.
   */
  clientToken: string;
  /** The execution role ARN for the job run. */
  executionRoleArn: string;
  executionIamPolicy?: JobRunExecutionIamPolicy;
  /** Exactly one member is set. */
  jobDriver?: EmrServerlessJobDriver;
  configurationOverrides?: EmrServerlessConfigurationOverrides;
  /** The tags assigned to the job run. */
  tags?: Record<string, string>;
  /**
   * The maximum duration, in minutes, for the job run. If the job run exceeds this duration, Amazon
   * EMR Serverless cancels it automatically. For BATCH mode job runs, the maximum value is 10080
   * minutes (7 days) starting with Amazon EMR release 7.11. Setting a value of 0 to disable the
   * timeout is no longer supported for BATCH mode job runs.
   */
  executionTimeoutMinutes?: number;
  /** The optional job run name. This doesn't have to be unique. */
  name?: string;
  /** The mode of the job run when it starts. */
  mode?: string;
  retryPolicy?: RetryPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsJobrunsRequestSchema: Schema<ApplicationsJobrunsRequest> =
  s.object<ApplicationsJobrunsRequest>(
    {
      clientToken: s.string(),
      executionRoleArn: s.string(),
      executionIamPolicy: s.optional(s.lazy(() => jobRunExecutionIamPolicySchema)),
      jobDriver: s.optional(s.lazy(() => emrServerlessJobDriverSchema)),
      configurationOverrides: s.optional(s.lazy(() => emrServerlessConfigurationOverridesSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      executionTimeoutMinutes: s.optional(s.int()),
      name: s.optional(s.string()),
      mode: s.optional(s.string()),
      retryPolicy: s.optional(s.lazy(() => retryPolicySchema)),
    },
    { additionalProperties: s.json() },
  );
