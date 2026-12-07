import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobDriverSchema, type JobDriver } from "./job-driver.js";
import {
  parametricConfigurationOverridesSchema,
  type ParametricConfigurationOverrides,
} from "./parametric-configuration-overrides.js";
import {
  templateParameterConfigurationSchema,
  type TemplateParameterConfiguration,
} from "./template-parameter-configuration.js";

export type JobTemplateData = {
  /** The execution role ARN of the job run. */
  executionRoleArn: string;
  /** The release version of Amazon EMR. */
  releaseLabel: string;
  configurationOverrides?: ParametricConfigurationOverrides;
  jobDriver: JobDriver;
  /** The configuration of parameters existing in the job template. */
  parameterConfiguration?: Record<string, TemplateParameterConfiguration>;
  /** The tags assigned to jobs started using the job template. */
  jobTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobTemplateDataSchema: Schema<JobTemplateData> = s.object<JobTemplateData>(
  {
    executionRoleArn: s.string(),
    releaseLabel: s.string(),
    configurationOverrides: s.optional(s.lazy(() => parametricConfigurationOverridesSchema)),
    jobDriver: jobDriverSchema,
    parameterConfiguration: s.optional(
      s.record(
        s.string(),
        s.lazy(() => templateParameterConfigurationSchema),
      ),
    ),
    jobTags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
