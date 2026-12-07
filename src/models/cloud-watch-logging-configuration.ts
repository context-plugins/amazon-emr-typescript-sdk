import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLoggingConfiguration = {
  /** Enables CloudWatch logging. */
  enabled: boolean;
  /** The name of the log group in Amazon CloudWatch Logs where you want to publish your logs. */
  logGroupName?: string;
  /** Prefix for the CloudWatch log stream name. */
  logStreamNamePrefix?: string;
  /**
   * The Key Management Service (KMS) key ARN to encrypt the logs that you store in CloudWatch Logs.
   */
  encryptionKeyArn?: string;
  /**
   * The types of logs that you want to publish to CloudWatch. If you don't specify any log types,
   * driver STDOUT and STDERR logs will be published to CloudWatch Logs by default. For more
   * information including the supported worker types for Hive and Spark, see Logging for EMR
   * Serverless with CloudWatch. Key Valid Values: SPARK_DRIVER, SPARK_EXECUTOR, HIVE_DRIVER,
   * TEZ_TASK Array Members Valid Values: STDOUT, STDERR, HIVE_LOG, TEZ_AM, SYSTEM_LOGS
   */
  logTypes?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLoggingConfigurationSchema: Schema<CloudWatchLoggingConfiguration> =
  s.object<CloudWatchLoggingConfiguration>(
    {
      enabled: s.boolean(),
      logGroupName: s.optional(s.string()),
      logStreamNamePrefix: s.optional(s.string()),
      encryptionKeyArn: s.optional(s.string()),
      logTypes: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
