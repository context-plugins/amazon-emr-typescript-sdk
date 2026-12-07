import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationOverridesSchema, type ConfigurationOverrides } from "./configuration-overrides.js";
import { jobDriverSchema, type JobDriver } from "./job-driver.js";
import {
  retryPolicyConfigurationSchema,
  type RetryPolicyConfiguration,
} from "./retry-policy-configuration.js";

export type VirtualclustersJobrunsRequest = {
  /** The name of the job run. */
  name?: string;
  /** The client idempotency token of the job run request. */
  clientToken: string;
  /** The execution role ARN for the job run. */
  executionRoleArn?: string;
  /** The Amazon EMR release version to use for the job run. */
  releaseLabel?: string;
  jobDriver?: JobDriver;
  configurationOverrides?: ConfigurationOverrides;
  /** The tags assigned to job runs. */
  tags?: Record<string, string>;
  /** The job template ID to be used to start the job run. */
  jobTemplateId?: string;
  /** The values of job template parameters to start a job run. */
  jobTemplateParameters?: Record<string, string>;
  retryPolicyConfiguration?: RetryPolicyConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const virtualclustersJobrunsRequestSchema: Schema<VirtualclustersJobrunsRequest> =
  s.object<VirtualclustersJobrunsRequest>(
    {
      name: s.optional(s.string()),
      clientToken: s.string(),
      executionRoleArn: s.optional(s.string()),
      releaseLabel: s.optional(s.string()),
      jobDriver: s.optional(s.lazy(() => jobDriverSchema)),
      configurationOverrides: s.optional(s.lazy(() => configurationOverridesSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      jobTemplateId: s.optional(s.string()),
      jobTemplateParameters: s.optional(s.record(s.string(), s.string())),
      retryPolicyConfiguration: s.optional(s.lazy(() => retryPolicyConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
