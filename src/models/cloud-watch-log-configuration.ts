import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLogConfiguration = {
  /** Specifies if CloudWatch logging is enabled. */
  enabled: boolean;
  /** The name of the CloudWatch log group where logs are published. */
  logGroupName?: string;
  /** The prefix of the log stream name. */
  logStreamNamePrefix?: string;
  /** The ARN of the encryption key used to encrypt the logs. */
  encryptionKeyArn?: string;
  /**
   * A map of log types to file names for publishing logs to the standard output or standard error
   * streams for CloudWatch. Valid log types include STEP_LOGS, SPARK_DRIVER, and SPARK_EXECUTOR.
   * Valid file names for each type include STDOUT and STDERR.
   */
  logTypes?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogConfigurationSchema: Schema<CloudWatchLogConfiguration> =
  s.object<CloudWatchLogConfiguration>(
    {
      enabled: s.boolean(),
      logGroupName: s.optional(s.string()),
      logStreamNamePrefix: s.optional(s.string()),
      encryptionKeyArn: s.optional(s.string()),
      logTypes: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        enabled: "Enabled",
        logGroupName: "LogGroupName",
        logStreamNamePrefix: "LogStreamNamePrefix",
        encryptionKeyArn: "EncryptionKeyArn",
        logTypes: "LogTypes",
      },
    },
    { additionalProperties: s.json() },
  );
