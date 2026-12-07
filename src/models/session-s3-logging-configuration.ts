import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionS3LoggingConfiguration = {
  /** Whether Amazon S3 logging is enabled for the session. */
  enabled?: boolean;
  /** The Amazon S3 destination URI where session logs are published. */
  logUri?: string;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt logs published to Amazon S3. */
  encryptionKeyArn?: string;
  /**
   * A map of log component names (for example, SPARK_DRIVER, SPARK_EXECUTOR) to the list of log
   * types to publish for that component (for example, stdout, stderr).
   */
  logTypes?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionS3LoggingConfigurationSchema: Schema<SessionS3LoggingConfiguration> =
  s.object<SessionS3LoggingConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      logUri: s.optional(s.string()),
      encryptionKeyArn: s.optional(s.string()),
      logTypes: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        enabled: "Enabled",
        logUri: "LogUri",
        encryptionKeyArn: "EncryptionKeyArn",
        logTypes: "LogTypes",
      },
    },
    { additionalProperties: s.json() },
  );
