import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emrServerlessConfigurationOverridesSchema,
  type EmrServerlessConfigurationOverrides,
} from "./emr-serverless-configuration-overrides.js";
import { emrServerlessJobDriverSchema, type EmrServerlessJobDriver } from "./emr-serverless-job-driver.js";
import { imageConfigurationSchema, type ImageConfiguration } from "./image-configuration.js";
import {
  jobRunExecutionIamPolicySchema,
  type JobRunExecutionIamPolicy,
} from "./job-run-execution-iam-policy.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { resourceUtilizationSchema, type ResourceUtilization } from "./resource-utilization.js";
import { retryPolicySchema, type RetryPolicy } from "./retry-policy.js";
import {
  totalResourceUtilizationSchema,
  type TotalResourceUtilization,
} from "./total-resource-utilization.js";
import { workerTypeSpecificationSchema, type WorkerTypeSpecification } from "./worker-type-specification.js";

export type EmrServerlessJobRun = {
  /** The ID of the application the job is running on. */
  applicationId: string;
  /** The ID of the job run. */
  jobRunId: string;
  /** The optional job run name. This doesn't have to be unique. */
  name?: string;
  /** The execution role ARN of the job run. */
  arn: string;
  /** The user who created the job run. */
  createdBy: string;
  /** The date and time when the job run was created. */
  createdAt: Date;
  /** The date and time when the job run was updated. */
  updatedAt: Date;
  /** The execution role ARN of the job run. */
  executionRole: string;
  executionIamPolicy?: JobRunExecutionIamPolicy;
  /** The state of the job run. */
  state: string;
  /** The state details of the job run. */
  stateDetails: string;
  /** The Amazon EMR release associated with the application your job is running on. */
  releaseLabel: string;
  configurationOverrides?: EmrServerlessConfigurationOverrides;
  /** Exactly one member is set. */
  jobDriver: EmrServerlessJobDriver;
  /** The tags assigned to the job run. */
  tags?: Record<string, string>;
  totalResourceUtilization?: TotalResourceUtilization;
  networkConfiguration?: NetworkConfiguration;
  /**
   * The job run total execution duration in seconds. This field is only available for job runs in a
   * COMPLETED, FAILED, or CANCELLED state.
   */
  totalExecutionDurationSeconds?: number;
  /**
   * Returns the job run timeout value from the StartJobRun call. If you didn't specify a timeout,
   * this value defaults to 720 minutes. For BATCH mode job runs, the maximum value is 10080 minutes
   * (7 days) starting with Amazon EMR release 7.11.
   */
  executionTimeoutMinutes?: number;
  billedResourceUtilization?: ResourceUtilization;
  /** The mode of the job run. */
  mode?: string;
  retryPolicy?: RetryPolicy;
  /** The attempt of the job run. */
  attempt?: number;
  /** The date and time of when the job run attempt was created. */
  attemptCreatedAt?: Date;
  /** The date and time of when the job run attempt was last updated. */
  attemptUpdatedAt?: Date;
  /** The date and time when the job moved to the RUNNING state. */
  startedAt?: Date;
  /** The date and time when the job was terminated. */
  endedAt?: Date;
  /** The total time for a job in the QUEUED state in milliseconds. */
  queuedDurationMilliseconds?: number;
  imageConfiguration?: ImageConfiguration;
  /**
   * The specification applied to each worker type. Includes the JobRun-level ImageConfiguration
   * when the applicationLevelDigestResolution is false for the application.
   */
  workerTypeSpecifications?: Record<string, WorkerTypeSpecification>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessJobRunSchema: Schema<EmrServerlessJobRun> = s.object<EmrServerlessJobRun>(
  {
    applicationId: s.string(),
    jobRunId: s.string(),
    name: s.optional(s.string()),
    arn: s.string(),
    createdBy: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    executionRole: s.string(),
    executionIamPolicy: s.optional(s.lazy(() => jobRunExecutionIamPolicySchema)),
    state: s.string(),
    stateDetails: s.string(),
    releaseLabel: s.string(),
    configurationOverrides: s.optional(s.lazy(() => emrServerlessConfigurationOverridesSchema)),
    jobDriver: emrServerlessJobDriverSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    totalResourceUtilization: s.optional(s.lazy(() => totalResourceUtilizationSchema)),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    totalExecutionDurationSeconds: s.optional(s.int()),
    executionTimeoutMinutes: s.optional(s.int()),
    billedResourceUtilization: s.optional(s.lazy(() => resourceUtilizationSchema)),
    mode: s.optional(s.string()),
    retryPolicy: s.optional(s.lazy(() => retryPolicySchema)),
    attempt: s.optional(s.int()),
    attemptCreatedAt: s.optional(s.dateTime()),
    attemptUpdatedAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    queuedDurationMilliseconds: s.optional(s.int()),
    imageConfiguration: s.optional(s.lazy(() => imageConfigurationSchema)),
    workerTypeSpecifications: s.optional(
      s.record(
        s.string(),
        s.lazy(() => workerTypeSpecificationSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
