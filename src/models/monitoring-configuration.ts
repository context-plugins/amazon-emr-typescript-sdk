import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLogConfigurationSchema,
  type CloudWatchLogConfiguration,
} from "./cloud-watch-log-configuration.js";
import { s3LoggingConfigurationSchema, type S3LoggingConfiguration } from "./s3-logging-configuration.js";

export type MonitoringConfiguration = {
  cloudWatchLogConfiguration?: CloudWatchLogConfiguration;
  s3LoggingConfiguration?: S3LoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitoringConfigurationSchema: Schema<MonitoringConfiguration> =
  s.object<MonitoringConfiguration>(
    {
      cloudWatchLogConfiguration: s.optional(s.lazy(() => cloudWatchLogConfigurationSchema)),
      s3LoggingConfiguration: s.optional(s.lazy(() => s3LoggingConfigurationSchema)),
      _keysMap: {
        cloudWatchLogConfiguration: "CloudWatchLogConfiguration",
        s3LoggingConfiguration: "S3LoggingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
