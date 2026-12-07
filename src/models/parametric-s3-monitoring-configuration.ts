import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParametricS3MonitoringConfiguration = {
  /** Amazon S3 destination URI for log publishing. */
  logUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parametricS3MonitoringConfigurationSchema: Schema<ParametricS3MonitoringConfiguration> =
  s.object<ParametricS3MonitoringConfiguration>(
    {
      logUri: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
