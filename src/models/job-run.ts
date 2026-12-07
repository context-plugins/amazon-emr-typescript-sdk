import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationOverridesSchema, type ConfigurationOverrides } from "./configuration-overrides.js";
import {
  failureReasonAmazonEmrJobrunsApiSchema,
  type FailureReasonAmazonEmrJobrunsApi,
} from "./failure-reason-amazon-emr-jobruns-api.js";
import { jobDriverSchema, type JobDriver } from "./job-driver.js";
import {
  retryPolicyConfigurationSchema,
  type RetryPolicyConfiguration,
} from "./retry-policy-configuration.js";
import { retryPolicyExecutionSchema, type RetryPolicyExecution } from "./retry-policy-execution.js";
import {
  stateAmazonEmrJobrunsApiSchema,
  type StateAmazonEmrJobrunsApi,
} from "./state-amazon-emr-jobruns-api.js";

export type JobRun = {
  /** The ID of the job run. */
  id?: string;
  /** The name of the job run. */
  name?: string;
  /** The ID of the job run's virtual cluster. */
  virtualClusterId?: string;
  /** The ARN of job run. */
  arn?: string;
  /** The state of the job run. */
  state?: StateAmazonEmrJobrunsApi;
  /** The client token used to start a job run. */
  clientToken?: string;
  /** The execution role ARN of the job run. */
  executionRoleArn?: string;
  /** The release version of Amazon EMR. */
  releaseLabel?: string;
  configurationOverrides?: ConfigurationOverrides;
  jobDriver?: JobDriver;
  /** The date and time when the job run was created. */
  createdAt?: Date;
  /** The user who created the job run. */
  createdBy?: string;
  /** The date and time when the job run has finished. */
  finishedAt?: Date;
  /** Additional details of the job run state. */
  stateDetails?: string;
  /** The reasons why the job run has failed. */
  failureReason?: FailureReasonAmazonEmrJobrunsApi;
  /** The assigned tags of the job run. */
  tags?: Record<string, string>;
  retryPolicyConfiguration?: RetryPolicyConfiguration;
  retryPolicyExecution?: RetryPolicyExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunSchema: Schema<JobRun> = s.object<JobRun>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    virtualClusterId: s.optional(s.string()),
    arn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonEmrJobrunsApiSchema)),
    clientToken: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    releaseLabel: s.optional(s.string()),
    configurationOverrides: s.optional(s.lazy(() => configurationOverridesSchema)),
    jobDriver: s.optional(s.lazy(() => jobDriverSchema)),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    finishedAt: s.optional(s.dateTime()),
    stateDetails: s.optional(s.string()),
    failureReason: s.optional(s.lazy(() => failureReasonAmazonEmrJobrunsApiSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    retryPolicyConfiguration: s.optional(s.lazy(() => retryPolicyConfigurationSchema)),
    retryPolicyExecution: s.optional(s.lazy(() => retryPolicyExecutionSchema)),
  },
  { additionalProperties: s.json() },
);
