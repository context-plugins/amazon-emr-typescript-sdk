import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionCloudWatchLoggingConfiguration = {
  /** Whether CloudWatch Logs is enabled for the session. */
  enabled?: boolean;
  /** The name of the log group where session logs are published. */
  logGroup?: string;
  /** The prefix applied to the log stream name where session logs are published. */
  logStreamNamePrefix?: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt the logs published to CloudWatch
   * Logs.
   */
  encryptionKeyArn?: string;
  /**
   * A map of log component names (for example, SPARK_DRIVER, SPARK_EXECUTOR) to the list of log
   * types to publish for that component (for example, stdout, stderr).
   */
  logTypes?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionCloudWatchLoggingConfigurationSchema: Schema<SessionCloudWatchLoggingConfiguration> =
  s.object<SessionCloudWatchLoggingConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      logGroup: s.optional(s.string()),
      logStreamNamePrefix: s.optional(s.string()),
      encryptionKeyArn: s.optional(s.string()),
      logTypes: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        enabled: "Enabled",
        logGroup: "LogGroup",
        logStreamNamePrefix: "LogStreamNamePrefix",
        encryptionKeyArn: "EncryptionKeyArn",
        logTypes: "LogTypes",
      },
    },
    { additionalProperties: s.json() },
  );
