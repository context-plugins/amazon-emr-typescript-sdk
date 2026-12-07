import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionCloudWatchLoggingConfigurationSchema,
  type SessionCloudWatchLoggingConfiguration,
} from "./session-cloud-watch-logging-configuration.js";
import {
  sessionManagedLoggingConfigurationSchema,
  type SessionManagedLoggingConfiguration,
} from "./session-managed-logging-configuration.js";
import {
  sessionS3LoggingConfigurationSchema,
  type SessionS3LoggingConfiguration,
} from "./session-s3-logging-configuration.js";

export type SessionMonitoringConfiguration = {
  cloudWatchLoggingConfiguration?: SessionCloudWatchLoggingConfiguration;
  managedLoggingConfiguration?: SessionManagedLoggingConfiguration;
  s3LoggingConfiguration?: SessionS3LoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionMonitoringConfigurationSchema: Schema<SessionMonitoringConfiguration> =
  s.object<SessionMonitoringConfiguration>(
    {
      cloudWatchLoggingConfiguration: s.optional(s.lazy(() => sessionCloudWatchLoggingConfigurationSchema)),
      managedLoggingConfiguration: s.optional(s.lazy(() => sessionManagedLoggingConfigurationSchema)),
      s3LoggingConfiguration: s.optional(s.lazy(() => sessionS3LoggingConfigurationSchema)),
      _keysMap: {
        cloudWatchLoggingConfiguration: "CloudWatchLoggingConfiguration",
        managedLoggingConfiguration: "ManagedLoggingConfiguration",
        s3LoggingConfiguration: "S3LoggingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
