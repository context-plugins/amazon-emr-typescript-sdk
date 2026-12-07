import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParametricCloudWatchMonitoringConfiguration = {
  /** The name of the log group for log publishing. */
  logGroupName?: string;
  /** The specified name prefix for log streams. */
  logStreamNamePrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parametricCloudWatchMonitoringConfigurationSchema: Schema<ParametricCloudWatchMonitoringConfiguration> =
  s.object<ParametricCloudWatchMonitoringConfiguration>(
    {
      logGroupName: s.optional(s.string()),
      logStreamNamePrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
